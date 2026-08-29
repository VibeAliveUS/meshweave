import Foundation

enum DishGrpc {
    private static let host = "192.168.100.1"
    private static let rpc = "/SpaceX.API.Device.Device/Handle"
    private static let fields: [(key: String, field: UInt64)] = [
        ("diagnostics", 6000),
        ("status", 1004),
        ("location", 1017),
    ]

    static func poll() async -> Data {
        var payload: [String: Any] = ["ok": false]
        var any = false
        await withTaskGroup(of: (String, Data?).self) { group in
            for item in fields {
                group.addTask { (item.key, await unary(field: item.field)) }
            }
            for await (key, data) in group {
                guard let data, data.count > 5 else { continue }
                payload[key] = data.base64EncodedString()
                any = true
            }
        }
        payload["ok"] = any
        if !any { payload["error"] = "dish unreachable" }
        return (try? JSONSerialization.data(withJSONObject: payload)) ?? Data("{}".utf8)
    }

    private static func unary(field: UInt64) async -> Data? {
        let body = grpcWebFrame(field: field)
        if let data = await post(
            url: URL(string: "http://\(host):9201\(rpc)")!,
            body: body,
            contentType: "application/grpc-web+proto",
            extra: ["X-Grpc-Web": "1", "X-User-Agent": "grpc-web-javascript/0.1"]
        ) {
            return data
        }
        return await post(
            url: URL(string: "http://\(host):9200\(rpc)")!,
            body: body,
            contentType: "application/grpc",
            extra: ["TE": "trailers", "grpc-encoding": "identity"]
        )
    }

    private static func post(url: URL, body: Data, contentType: String, extra: [String: String]) async -> Data? {
        var request = URLRequest(url: url, timeoutInterval: 2.4)
        request.httpMethod = "POST"
        request.httpBody = body
        request.setValue(contentType, forHTTPHeaderField: "Content-Type")
        request.setValue("identity", forHTTPHeaderField: "Accept-Encoding")
        for (k, v) in extra { request.setValue(v, forHTTPHeaderField: k) }
        do {
            let (data, response) = try await URLSession.shared.data(for: request)
            let status = (response as? HTTPURLResponse)?.statusCode ?? 0
            if status >= 400 || data.isEmpty { return nil }
            return data
        } catch {
            return nil
        }
    }

    private static func grpcWebFrame(field: UInt64) -> Data {
        var proto = Data(varint((field << 3) | 2))
        proto.append(0)
        var header = Data([0])
        var len = UInt32(proto.count).bigEndian
        header.append(Data(bytes: &len, count: 4))
        header.append(proto)
        return header
    }

    private static func varint(_ value: UInt64) -> [UInt8] {
        var n = value
        var out: [UInt8] = []
        while n > 0x7f {
            out.append(UInt8(n & 0x7f) | 0x80)
            n >>= 7
        }
        out.append(UInt8(n))
        return out
    }
}
