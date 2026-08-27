import os
import SwiftUI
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
        webView.isOpaque = false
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
        webView.load(URLRequest(url: WebSchemeHandler.rootURL))
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
        let handler = WebSchemeHandler()
        private let log = Logger(subsystem: "com.anthonytaves.starlink", category: "web")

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
            guard let body = message.body as? [String: Any] else { return }
            let level = body["level"] as? String ?? "log"
            let text = body["message"] as? String ?? ""
            switch level {
            case "error": log.error("\(text, privacy: .public)")
            case "warn": log.warning("\(text, privacy: .public)")
            default: log.info("\(text, privacy: .public)")
            }
        }
    }
}
