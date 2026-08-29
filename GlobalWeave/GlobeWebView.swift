import os
import Photos
import SwiftUI
import UIKit
import WebKit

struct GlobeWebView: UIViewRepresentable {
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
        webView.load(URLRequest(url: WebSchemeHandler.rootURL))
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
        let handler = WebSchemeHandler()
        weak var webView: WKWebView?
        private let log = Logger(subsystem: "com.anthonytaves.starlink", category: "web")
        private let store = OrbitStore.shared

        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
            log.error("nav fail \(error.localizedDescription, privacy: .public)")
        }

        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            log.error("provisional fail \(error.localizedDescription, privacy: .public)")
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            log.info("loaded \(webView.url?.absoluteString ?? "", privacy: .public)")
        }

        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            if message.name == "globalweave" || message.name == "orbitweave" {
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
            case "subscribe":
                Task { @MainActor in await store.purchase() }
            case "restore":
                Task { @MainActor in await store.restore() }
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
                message: "Allow GlobalWeave to add the globe image to Photos, or share it another way.",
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
            let js = "window.dispatchEvent(new CustomEvent('globalweave-photos',{detail:\(Self.jsString(detail))}))"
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
