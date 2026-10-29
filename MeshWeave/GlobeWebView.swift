import os
import SwiftUI
import UIKit
import WebKit

struct GlobeWebView: UIViewRepresentable {
    /// Duo posture from ContentView, mirrored into the page as `html[data-duo-posture]`.
    var posture: String = "single"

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
        context.coordinator.posture = posture
        context.coordinator.installZoomGestures(on: webView)
        webView.load(URLRequest(url: WebSchemeHandler.rootURL))
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {
        context.coordinator.setPosture(posture)
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler, UIGestureRecognizerDelegate {
        let handler = WebSchemeHandler()
        weak var webView: WKWebView?
        var posture = "single"

        func setPosture(_ p: String) {
            guard p != posture else { return }
            posture = p
            pushPosture()
        }

        func pushPosture() {
            let js = "document.documentElement.dataset.duoPosture='\(posture)';window.dispatchEvent(new Event('duoposture'))"
            webView?.evaluateJavaScript(js, completionHandler: nil)
        }
        private let log = Logger(subsystem: "com.anthonytaves.starlink", category: "web")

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
            case "capture":
                shareCapture(dataUrl: payload["dataUrl"] as? String, rect: payload["rect"] as? [String: Any])
            default:
                break
            }
        }

        /// Capture: the page hands over the rendered JPEG; it is written to a real .jpg file and offered in
        /// the system share sheet (Messages, Mail, AirDrop, Save to Files, Save Image to Photos, ...).
        /// `rect` is the Capture button in page points, the popover anchor on iPad / Duo-sized layouts.
        private func shareCapture(dataUrl: String?, rect: [String: Any]?) {
            guard let dataUrl, let data = Self.imageData(from: dataUrl), UIImage(data: data) != nil else {
                notifyWeb("failed")
                return
            }
            let stamp = Self.fileStamp.string(from: Date())
            let url = FileManager.default.temporaryDirectory.appendingPathComponent("MeshWeave \(stamp).jpg")
            do {
                try data.write(to: url, options: .atomic)
            } catch {
                log.error("capture file \(error.localizedDescription, privacy: .public)")
                notifyWeb("failed")
                return
            }
            DispatchQueue.main.async { self.presentShare(url, rect: rect) }
        }

        private static let fileStamp: DateFormatter = {
            let f = DateFormatter()
            f.locale = Locale(identifier: "en_US_POSIX")
            f.dateFormat = "yyyy-MM-dd 'at' HH.mm.ss"
            return f
        }()

        private func presentShare(_ file: URL, rect: [String: Any]?) {
            guard let host = hostController(), let webView else { return }
            var top = host
            while let shown = top.presentedViewController, !shown.isBeingDismissed { top = shown }
            let sheet = UIActivityViewController(activityItems: [file], applicationActivities: nil)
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
                try? FileManager.default.removeItem(at: file)
                guard let self else { return }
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
