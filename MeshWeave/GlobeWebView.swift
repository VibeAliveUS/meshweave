import os
import Photos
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
                saveCapture(dataUrl: payload["dataUrl"] as? String)
            default:
                break
            }
        }

        private func saveCapture(dataUrl: String?) {
            guard let dataUrl, let data = Self.imageData(from: dataUrl), let image = UIImage(data: data) else { return }
            DispatchQueue.main.async {
                PHPhotoLibrary.requestAuthorization(for: .addOnly) { status in
                    switch status {
                    case .authorized, .limited:
                        self.writeToPhotos(image)
                    default:
                        DispatchQueue.main.async { self.presentPhotosDenied(image: image) }
                    }
                }
            }
        }

        private func writeToPhotos(_ image: UIImage) {
            PHPhotoLibrary.shared().performChanges({
                PHAssetChangeRequest.creationRequestForAsset(from: image)
            }) { ok, error in
                DispatchQueue.main.async {
                    if ok {
                        UINotificationFeedbackGenerator().notificationOccurred(.success)
                        self.notifyWeb("saved")
                    } else {
                        self.log.error("photos save \(error?.localizedDescription ?? "", privacy: .public)")
                        UINotificationFeedbackGenerator().notificationOccurred(.error)
                        self.notifyWeb("failed")
                    }
                }
            }
        }

        private func presentPhotosDenied(image: UIImage) {
            guard let root = hostController() else { return }
            let alert = UIAlertController(
                title: "Photos Access",
                message: "Allow MeshWeave to add the globe image to Photos, or share it another way.",
                preferredStyle: .alert
            )
            alert.addAction(UIAlertAction(title: "Settings", style: .default) { _ in
                if let url = URL(string: UIApplication.openSettingsURLString) {
                    UIApplication.shared.open(url)
                }
            })
            alert.addAction(UIAlertAction(title: "Share", style: .default) { _ in
                self.presentShare(image)
            })
            alert.addAction(UIAlertAction(title: "Cancel", style: .cancel))
            root.present(alert, animated: true)
            notifyWeb("denied")
        }

        private func presentShare(_ image: UIImage) {
            guard let root = hostController() else { return }
            let sheet = UIActivityViewController(activityItems: [image], applicationActivities: nil)
            if let pop = sheet.popoverPresentationController {
                pop.sourceView = root.view
                pop.sourceRect = CGRect(x: root.view.bounds.midX, y: root.view.bounds.midY, width: 1, height: 1)
                pop.permittedArrowDirections = []
            }
            root.present(sheet, animated: true)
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
