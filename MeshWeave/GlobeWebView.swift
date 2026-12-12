import ImageIO
import os
import SwiftUI
import UIKit
import WebKit

struct GlobeWebView: UIViewRepresentable {
    /// Device family, Duo posture and crease from ContentView (MWRouting), mirrored into the page.
    var shell = MWShell()

    func makeCoordinator() -> Coordinator {
        Coordinator()
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(context.coordinator.handler, forURLScheme: WebSchemeHandler.scheme)
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.suppressesIncrementalRendering = false
        config.userContentController.add(context.coordinator, name: "log")
        config.userContentController.add(context.coordinator, name: "meshweave")
        config.userContentController.add(context.coordinator, name: "globalweave")
        config.userContentController.add(context.coordinator, name: "orbitweave")
        config.userContentController.addUserScript(
            WKUserScript(
                source: """
                (function(){
                  const send = (level, args) => {
                    try {
                      window.webkit.messageHandlers.log.postMessage({
                        level,
                        message: Array.from(args).map(a => {
                          try { return typeof a === 'string' ? a : JSON.stringify(a); }
                          catch { return String(a); }
                        }).join(' ')
                      });
                    } catch (e) {}
                  };
                  const wrap = (fn, level) => function(){ send(level, arguments); return fn.apply(this, arguments); };
                  console.log = wrap(console.log.bind(console), 'log');
                  console.warn = wrap(console.warn.bind(console), 'warn');
                  console.error = wrap(console.error.bind(console), 'error');
                  window.addEventListener('error', e => send('error', [e.message, e.filename, e.lineno]));
                  window.addEventListener('unhandledrejection', e => send('error', [String(e.reason)]));
                })();
                """,
                injectionTime: .atDocumentStart,
                forMainFrameOnly: false
            )
        )

        // First frame: the page starts with the right device / posture (Hinge AC-STATE-04).
        config.userContentController.addUserScript(
            WKUserScript(source: shell.js, injectionTime: .atDocumentStart, forMainFrameOnly: true)
        )
        #if DEBUG
        // Hinge captures on bot-owned sims: `-HingeOpen equipment|note|ui|starlink` opens that page after load.
        if let open = UserDefaults.standard.string(forKey: "HingeOpen"), ["equipment", "note", "ui", "starlink"].contains(open) {
            let js = """
            (function(){const go=()=>{const q=s=>document.querySelector(s);
            if('\(open)'==='ui')q('#ui-toggle')?.click();
            else if('\(open)'==='starlink')q('#starlink-toggle')?.click();
            else{q('#net-toggle')?.click();if('\(open)'==='note')setTimeout(()=>q('.dock-tiles .layer')?.click(),900);}};
            const wait=()=>{const l=document.querySelector('#load');if(l&&getComputedStyle(l).display!=='none'&&!l.classList.contains('done')&&!l.classList.contains('hide')){setTimeout(wait,500);}else setTimeout(go,1500);};
            window.addEventListener('load',()=>setTimeout(wait,500));})();
            """
            config.userContentController.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentEnd, forMainFrameOnly: true))
        }
        #endif

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.isOpaque = true
        webView.backgroundColor = UIColor(red: 0.02, green: 0.02, blue: 0.024, alpha: 1)
        webView.scrollView.backgroundColor = webView.backgroundColor
        webView.scrollView.isScrollEnabled = false
        webView.scrollView.bounces = false
        webView.scrollView.alwaysBounceVertical = false
        webView.scrollView.alwaysBounceHorizontal = false
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.delaysContentTouches = false
        webView.scrollView.minimumZoomScale = 1
        webView.scrollView.maximumZoomScale = 1
        webView.isMultipleTouchEnabled = true
        webView.scrollView.isMultipleTouchEnabled = true
        webView.scrollView.pinchGestureRecognizer?.isEnabled = false
        webView.scrollView.panGestureRecognizer.isEnabled = false
        webView.scrollView.panGestureRecognizer.cancelsTouchesInView = false
        if #available(iOS 16.4, *) {
            webView.isInspectable = true
        }
        context.coordinator.webView = webView
        context.coordinator.shell = shell
        context.coordinator.installZoomGestures(on: webView)
        webView.load(URLRequest(url: WebSchemeHandler.rootURL))
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {
        context.coordinator.setShell(shell)
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler, UIGestureRecognizerDelegate {
        let handler = WebSchemeHandler()
        weak var webView: WKWebView?

        override init() {
            super.init()
            handler.onCapture = { [weak self] data, q in
                let rect: [String: Any]? = (q["rw"] ?? 0) > 0
                    ? ["x": q["rx"] ?? 0, "y": q["ry"] ?? 0, "w": q["rw"] ?? 0, "h": q["rh"] ?? 0] : nil
                self?.shareCapture(data: data, rect: rect, globe: CGPoint(x: q["gx"] ?? 0.5, y: q["gy"] ?? 0.5))
            }
        }
        var shell = MWShell()

        func setShell(_ s: MWShell) {
            guard s != shell else { return }
            shell = s
            pushPosture()
        }

        func pushPosture() {
            let js = shell.js + "window.dispatchEvent(new Event('duoposture'))"
            webView?.evaluateJavaScript(js, completionHandler: nil)
        }
        private let log = Logger(subsystem: "us.vibealive.meshweave", category: "web")

        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
            log.error("nav fail \(error.localizedDescription, privacy: .public)")
        }

        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            log.error("provisional fail \(error.localizedDescription, privacy: .public)")
        }

        private var lastPinch: CGFloat = 1

        /// Trackpad / mouse zoom. Touch pinch is handled in the page (OrbitControls); these only take
        /// indirect input: trackpad pinch and two-finger or wheel scroll, which the disabled web scroll view drops.
        func installZoomGestures(on webView: WKWebView) {
            let pinch = UIPinchGestureRecognizer(target: self, action: #selector(onPinch(_:)))
            pinch.allowedTouchTypes = [NSNumber(value: UITouch.TouchType.indirectPointer.rawValue)]
            pinch.cancelsTouchesInView = false
            pinch.delegate = self
            webView.addGestureRecognizer(pinch)

            let scroll = UIPanGestureRecognizer(target: self, action: #selector(onScroll(_:)))
            scroll.allowedScrollTypesMask = .all
            scroll.allowedTouchTypes = []
            scroll.cancelsTouchesInView = false
            scroll.delegate = self
            webView.addGestureRecognizer(scroll)
        }

        @objc private func onPinch(_ g: UIPinchGestureRecognizer) {
            switch g.state {
            case .began:
                lastPinch = g.scale
            case .changed:
                let s = max(0.01, g.scale)
                zoom(by: Double(lastPinch / s), at: g.location(in: g.view))
                lastPinch = s
            default:
                lastPinch = 1
            }
        }

        @objc private func onScroll(_ g: UIPanGestureRecognizer) {
            guard g.state == .changed, let view = g.view else { return }
            let dy = g.translation(in: view).y
            g.setTranslation(.zero, in: view)
            zoom(by: exp(Double(-dy) * 0.004), at: g.location(in: view))
        }

        private func zoom(by factor: Double, at p: CGPoint) {
            guard factor.isFinite, abs(factor - 1) > 1e-4 else { return }
            let js = "window.__meshweaveZoom && window.__meshweaveZoom(\(factor), \(Double(p.x)), \(Double(p.y)))"
            webView?.evaluateJavaScript(js)
        }

        func gestureRecognizer(
            _ gestureRecognizer: UIGestureRecognizer,
            shouldRecognizeSimultaneouslyWith other: UIGestureRecognizer
        ) -> Bool {
            true
        }

        /// Credit, source, privacy, and mail links leave the app for Safari or Mail; the globe never navigates away.
        func webView(
            _ webView: WKWebView,
            decidePolicyFor navigationAction: WKNavigationAction,
            decisionHandler: @escaping @MainActor (WKNavigationActionPolicy) -> Void
        ) {
            guard let url = navigationAction.request.url, let scheme = url.scheme?.lowercased() else {
                decisionHandler(.allow)
                return
            }
            if scheme == WebSchemeHandler.scheme {
                decisionHandler(.allow)
                return
            }
            if ["http", "https", "mailto"].contains(scheme) {
                if navigationAction.targetFrame?.isMainFrame ?? true {
                    UIApplication.shared.open(url)
                    decisionHandler(.cancel)
                    return
                }
            }
            decisionHandler(.allow)
        }

        /// target="_blank" links: open outside instead of silently doing nothing.
        func webView(
            _ webView: WKWebView,
            createWebViewWith configuration: WKWebViewConfiguration,
            for navigationAction: WKNavigationAction,
            windowFeatures: WKWindowFeatures
        ) -> WKWebView? {
            if let url = navigationAction.request.url, ["http", "https", "mailto"].contains(url.scheme?.lowercased() ?? "") {
                UIApplication.shared.open(url)
            }
            return nil
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            log.info("loaded \(webView.url?.absoluteString ?? "", privacy: .public)")
            pushPosture()
        }

        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            if message.name == "meshweave" || message.name == "globalweave" || message.name == "orbitweave" {
                handleNative(message.body)
                return
            }
            guard let body = message.body as? [String: Any] else { return }
            let level = body["level"] as? String ?? "log"
            let text = body["message"] as? String ?? ""
            switch level {
            case "error": log.error("\(text, privacy: .public)")
            case "warn": log.warning("\(text, privacy: .public)")
            default: log.info("\(text, privacy: .public)")
            }
        }

        private func handleNative(_ body: Any) {
            guard let payload = body as? [String: Any], let type = payload["type"] as? String else { return }
            switch type {
            case "haptic":
                // Light tap when a long press on an equipment button shows or hides that layer.
                UIImpactFeedbackGenerator(style: .light).impactOccurred()
            case "capture":
                if let dataUrl = payload["dataUrl"] as? String, let data = Self.imageData(from: dataUrl) {
                    shareCapture(
                        data: data, rect: payload["rect"] as? [String: Any],
                        globe: CGPoint(x: payload["gx"] as? Double ?? 0.5, y: payload["gy"] as? Double ?? 0.5)
                    )
                } else {
                    notifyWeb("failed")
                }
            default:
                break
            }
        }

        /// Capture: the page hands over the JPEG bytes (a POST to /__capture, or a data URL from an older page).
        /// They are written as-is to a real .jpg file (no decode, no re-encode; canvas JPEGs carry no EXIF,
        /// so the image is upright, .up) and the system share sheet opens at once: Messages, Mail, AirDrop,
        /// Save to Files, Save Image. Its extra "Watch Face Photo" action makes a portrait crop centred on
        /// the globe, so Create Watch Face gets an upright portrait picture.
        /// `rect` is the Capture button in page points, the popover anchor on iPad / Duo-sized layouts.
        private func shareCapture(data: Data, rect: [String: Any]?, globe: CGPoint) {
            let t0 = CACurrentMediaTime()
            let url = FileManager.default.temporaryDirectory
                .appendingPathComponent("MeshWeave \(Self.fileStamp.string(from: Date())).jpg")
            do {
                try data.write(to: url, options: .atomic)
            } catch {
                log.error("capture file \(error.localizedDescription, privacy: .public)")
                DispatchQueue.main.async { self.notifyWeb("failed") }
                return
            }
            let wrote = CACurrentMediaTime() - t0
            DispatchQueue.main.async {
                self.presentShare([url], rect: rect, watch: (url, globe))
                self.log.info("capture native: \(data.count) bytes, file \(Int(wrote * 1000)) ms, sheet presented \(Int((CACurrentMediaTime() - t0) * 1000)) ms")
            }
        }

        private static let fileStamp: DateFormatter = {
            let f = DateFormatter()
            f.locale = Locale(identifier: "en_US_POSIX")
            f.dateFormat = "yyyy-MM-dd 'at' HH.mm.ss"
            return f
        }()

        private func presentShare(_ files: [URL], rect: [String: Any]?, watch: (URL, CGPoint)?) {
            guard let host = hostController(), let webView else { return }
            var top = host
            while let shown = top.presentedViewController, !shown.isBeingDismissed { top = shown }
            let watchActivity = watch.map { _ in WatchFacePhotoActivity() }
            let sheet = UIActivityViewController(activityItems: files, applicationActivities: watchActivity.map { [$0] })
            if let pop = sheet.popoverPresentationController {
                /* iPad / Duo: a share sheet must be anchored or it crashes; anchor it on the Capture button. */
                pop.sourceView = webView
                if let x = rect?["x"] as? Double, let y = rect?["y"] as? Double,
                   let w = rect?["w"] as? Double, let h = rect?["h"] as? Double, w > 0, h > 0 {
                    pop.sourceRect = CGRect(x: x, y: y, width: w, height: h)
                    pop.permittedArrowDirections = .any
                } else {
                    pop.sourceRect = CGRect(x: webView.bounds.midX, y: webView.bounds.midY, width: 1, height: 1)
                    pop.permittedArrowDirections = []
                }
            }
            sheet.completionWithItemsHandler = { [weak self] type, completed, _, error in
                guard let self else { return }
                if type == WatchFacePhotoActivity.kind, completed, let (full, centre) = watch {
                    /* Portrait crop for a watch face, then a second sheet with only that picture. */
                    DispatchQueue.global(qos: .userInitiated).async {
                        let crop = Self.watchCrop(of: full, centre: centre)
                        try? FileManager.default.removeItem(at: full)
                        DispatchQueue.main.async {
                            if let crop {
                                self.presentShare([crop], rect: rect, watch: nil)
                            } else {
                                self.notifyWeb("failed")
                            }
                        }
                    }
                    return
                }
                for f in files { try? FileManager.default.removeItem(at: f) }
                if let error {
                    self.log.error("share \(error.localizedDescription, privacy: .public)")
                    UINotificationFeedbackGenerator().notificationOccurred(.error)
                    self.notifyWeb("failed")
                } else if !completed {
                    self.notifyWeb("cancelled")
                } else {
                    UINotificationFeedbackGenerator().notificationOccurred(.success)
                    self.notifyWeb(type == .saveToCameraRoll ? "saved" : "shared")
                }
            }
            top.present(sheet, animated: true)
        }

        /// Upright portrait crop at the Apple Watch screen shape (410 × 502, the largest watch), centred on
        /// the globe, at 3× that size. Drawn fresh, so its orientation is .up whatever the capture was.
        private static func watchCrop(of file: URL, centre: CGPoint) -> URL? {
            guard let src = CGImageSourceCreateWithURL(file as CFURL, nil),
                  let image = CGImageSourceCreateImageAtIndex(src, 0, nil) else { return nil }
            let W = CGFloat(image.width), H = CGFloat(image.height)
            let rect = watchCropRect(width: W, height: H, centre: centre)
            guard let cut = image.cropping(to: rect) else { return nil }
            let out = CGSize(width: 1230, height: 1506)
            let format = UIGraphicsImageRendererFormat()
            format.scale = 1
            format.opaque = true
            let jpeg = UIGraphicsImageRenderer(size: out, format: format).jpegData(withCompressionQuality: 0.92) { _ in
                UIImage(cgImage: cut, scale: 1, orientation: .up).draw(in: CGRect(origin: .zero, size: out))
            }
            let url = FileManager.default.temporaryDirectory
                .appendingPathComponent("MeshWeave watch face \(fileStamp.string(from: Date())).jpg")
            do {
                try jpeg.write(to: url, options: .atomic)
                return url
            } catch {
                return nil
            }
        }

        /// The largest 410:502 rectangle inside the image, centred on the globe and kept inside the image.
        static func watchCropRect(width W: CGFloat, height H: CGFloat, centre: CGPoint) -> CGRect {
            let ratio: CGFloat = 410.0 / 502.0
            var cw = W, ch = W / ratio
            if ch > H {
                ch = H
                cw = H * ratio
            }
            let x = min(max(0, centre.x * W - cw / 2), W - cw)
            let y = min(max(0, centre.y * H - ch / 2), H - ch)
            return CGRect(x: x.rounded(), y: y.rounded(), width: cw.rounded(), height: ch.rounded())
        }

        private func notifyWeb(_ detail: String) {
            let js = "window.dispatchEvent(new CustomEvent('meshweave-photos',{detail:\(Self.jsString(detail))}));window.dispatchEvent(new CustomEvent('globalweave-photos',{detail:\(Self.jsString(detail))}))"
            webView?.evaluateJavaScript(js, completionHandler: nil)
        }

        private static func jsString(_ value: String) -> String {
            let escaped = value
                .replacingOccurrences(of: "\\", with: "\\\\")
                .replacingOccurrences(of: "'", with: "\\'")
            return "'\(escaped)'"
        }

        private func hostController() -> UIViewController? {
            var responder: UIResponder? = webView
            while let current = responder {
                if let vc = current as? UIViewController { return vc }
                responder = current.next
            }
            return webView?.window?.rootViewController
        }

        private static func imageData(from dataUrl: String) -> Data? {
            let parts = dataUrl.split(separator: ",", maxSplits: 1).map(String.init)
            guard parts.count == 2 else { return nil }
            return Data(base64Encoded: parts[1])
        }
    }
}

/// Share-sheet action: hand the capture on as an upright portrait picture for a Photos watch face.
/// (Apps cannot create a watch face themselves; Create Watch Face on the picture makes a Photos face.)
final class WatchFacePhotoActivity: UIActivity {
    static let kind = UIActivity.ActivityType("us.vibealive.meshweave.watchFacePhoto")
    override class var activityCategory: UIActivity.Category { .action }
    override var activityType: UIActivity.ActivityType? { Self.kind }
    override var activityTitle: String? { "Watch Face Photo" }
    override var activityImage: UIImage? { UIImage(systemName: "applewatch") }
    override func canPerform(withActivityItems activityItems: [Any]) -> Bool { true }
    override func perform() { activityDidFinish(true) }
}
