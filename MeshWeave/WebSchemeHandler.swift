import Foundation
import WebKit

final class WebSchemeHandler: NSObject, WKURLSchemeHandler {
    static let scheme = "starlinkweb"
    static let rootURL = URL(string: "starlinkweb://localhost/index.html")!

    private let lock = NSLock()
    private var stopped: Set<ObjectIdentifier> = []

    func webView(_ webView: WKWebView, start urlSchemeTask: any WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url else {
            urlSchemeTask.didFailWithError(URLError(.badURL))
            return
        }

        var path = url.path
        if path.isEmpty || path == "/" {
            path = "/index.html"
        }

        if path == "/api/supgp" || path == "/api/gp" {
            proxy(urlSchemeTask, path: path)
            return
        }

        if path == "/api/dish" {
            proxyDish(urlSchemeTask)
            return
        }

        serveFile(urlSchemeTask, path: path)
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: any WKURLSchemeTask) {
        lock.lock()
        stopped.insert(ObjectIdentifier(urlSchemeTask))
        lock.unlock()
    }

    private func isStopped(_ task: any WKURLSchemeTask) -> Bool {
        lock.lock()
        defer { lock.unlock() }
        return stopped.contains(ObjectIdentifier(task))
    }

    private func serveFile(_ task: any WKURLSchemeTask, path: String) {
        guard let file = locate(path) else {
            fail(task, URLError(.fileDoesNotExist))
            return
        }
        do {
            let data = try Data(contentsOf: file)
            let mime = mimeType(for: file.pathExtension)
            finish(task, data: data, mime: mime, status: 200, cache: "public, max-age=60")
        } catch {
            fail(task, error)
        }
    }

    private func proxyDish(_ task: any WKURLSchemeTask) {
        Task {
            let data = await DishGrpc.poll()
            await MainActor.run {
                self.finish(task, data: data, mime: "application/json", status: 200, cache: "no-store")
            }
        }
    }

    private func proxy(_ task: any WKURLSchemeTask, path: String) {
        let remote: URL? = switch path {
        case "/api/supgp":
            URL(string: "https://celestrak.org/NORAD/elements/supplemental/sup-gp.php?FILE=starlink&FORMAT=json")
        case "/api/gp":
            URL(string: "https://celestrak.org/NORAD/elements/gp.php?GROUP=starlink&FORMAT=json")
        default:
            nil
        }
        guard let remote else {
            fail(task, URLError(.badURL))
            return
        }

        /* CelesTrak updates every 2 hours and answers 403 to repeat pulls inside that window.
           Keep the last good catalog on disk: serve it while fresh, and fall back to it on any error. */
        let cacheFile = Self.cacheURL(for: path)
        if let cacheFile, let cached = Self.readCache(cacheFile, maxAge: 2 * 3600) {
            finish(task, data: cached, mime: "application/json", status: 200, cache: "no-store")
            return
        }

        var request = URLRequest(url: remote, timeoutInterval: 45)
        request.setValue("MeshWeave/1.0 (iOS)", forHTTPHeaderField: "User-Agent")
        URLSession.shared.dataTask(with: request) { [weak self] data, response, error in
            let status = (response as? HTTPURLResponse)?.statusCode ?? (error == nil ? 200 : 0)
            let payload = data ?? Data()
            let good = error == nil && status == 200 && Self.looksLikeCatalog(payload)
            if good, let cacheFile { try? payload.write(to: cacheFile, options: .atomic) }
            let stale = good ? nil : cacheFile.flatMap { Self.readCache($0, maxAge: .infinity) }
            DispatchQueue.main.async {
                guard let self else { return }
                if good {
                    self.finish(task, data: payload, mime: "application/json", status: 200, cache: "public, max-age=60")
                } else if let stale {
                    self.finish(task, data: stale, mime: "application/json", status: 200, cache: "no-store")
                } else if let error {
                    self.fail(task, error)
                } else {
                    let mime = (response as? HTTPURLResponse).flatMap { $0.value(forHTTPHeaderField: "Content-Type") } ?? "text/plain"
                    self.finish(task, data: payload, mime: mime, status: status == 200 ? 502 : status, cache: "no-store")
                }
            }
        }.resume()
    }

    private static func cacheURL(for path: String) -> URL? {
        guard let dir = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask).first else { return nil }
        let name = path.trimmingCharacters(in: CharacterSet(charactersIn: "/")).replacingOccurrences(of: "/", with: "-")
        return dir.appendingPathComponent("celestrak-\(name).json")
    }

    private static func readCache(_ url: URL, maxAge: TimeInterval) -> Data? {
        guard let attrs = try? FileManager.default.attributesOfItem(atPath: url.path),
              let modified = attrs[.modificationDate] as? Date,
              Date().timeIntervalSince(modified) < maxAge,
              let data = try? Data(contentsOf: url),
              looksLikeCatalog(data) else { return nil }
        return data
    }

    /// A JSON array of OMM rows, not CelesTrak's plain-text "has not updated" notice.
    private static func looksLikeCatalog(_ data: Data) -> Bool {
        guard data.count > 10_000, let first = data.first(where: { $0 != 0x20 && $0 != 0x0A && $0 != 0x0D }) else { return false }
        return first == UInt8(ascii: "[")
    }

    private func finish(_ task: any WKURLSchemeTask, data: Data, mime: String, status: Int, cache: String) {
        if isStopped(task) { return }
        let response = HTTPURLResponse(
            url: task.request.url ?? WebSchemeHandler.rootURL,
            statusCode: status,
            httpVersion: "HTTP/1.1",
            headerFields: [
                "Content-Type": mime,
                "Content-Length": String(data.count),
                "Cache-Control": cache,
                "Access-Control-Allow-Origin": "*",
            ]
        )!
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    private func fail(_ task: any WKURLSchemeTask, _ error: Error) {
        if isStopped(task) { return }
        task.didFailWithError(error)
    }

    #if DEBUG && targetEnvironment(simulator)
    /// Mo's own Debug builds on the Simulator serve the private web bundle (with the umbrella data
    /// intake panel) straight from the checkout: `npm run ios:web` writes it to build/web-private.
    /// It is never copied into the app, and Release / TestFlight builds do not compile this at all.
    private static let privateWebRoot: URL? = {
        let repo = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent()
        let dir = repo.appendingPathComponent("build/web-private")
        guard FileManager.default.fileExists(atPath: dir.appendingPathComponent("index.html").path) else {
            NSLog("MeshWeave web: build/web-private missing, serving the public bundle")
            return nil
        }
        NSLog("MeshWeave web: serving private bundle %@", dir.path)
        return dir
    }()
    #endif

    private func locate(_ path: String) -> URL? {
        let relative = path.trimmingCharacters(in: CharacterSet(charactersIn: "/"))
        guard !relative.isEmpty, !relative.contains("..") else { return nil }
        let name = URL(fileURLWithPath: relative).lastPathComponent
        #if DEBUG && targetEnvironment(simulator)
        if let dev = Self.privateWebRoot {
            let file = dev.appendingPathComponent(relative)
            if FileManager.default.fileExists(atPath: file.path) { return file }
        }
        #endif
        let root = Bundle.main.resourceURL
        let candidates = [
            root?.appendingPathComponent("Web").appendingPathComponent(relative),
            root?.appendingPathComponent(relative),
            root?.appendingPathComponent(name),
            Bundle.main.bundleURL.appendingPathComponent("Web").appendingPathComponent(relative),
        ]
        return candidates.compactMap(\.self).first { FileManager.default.fileExists(atPath: $0.path) }
    }

    private func mimeType(for ext: String) -> String {
        switch ext.lowercased() {
        case "html": "text/html; charset=utf-8"
        case "js", "mjs": "text/javascript; charset=utf-8"
        case "css": "text/css; charset=utf-8"
        case "json": "application/json"
        case "jpg", "jpeg": "image/jpeg"
        case "png": "image/png"
        case "svg": "image/svg+xml"
        case "webp": "image/webp"
        case "wasm": "application/wasm"
        case "woff2": "font/woff2"
        case "map": "application/json"
        case "bin": "application/octet-stream"
        default: "application/octet-stream"
        }
    }
}
