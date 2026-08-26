import http2 from "node:http2";

const DISH_HOST = "192.168.100.1";
const PATH = "/SpaceX.API.Device.Device/Handle";

function encodeVarint(n) {
  const out = [];
  let v = n >>> 0;
  while (v > 0x7f) {
    out.push((v & 0x7f) | 0x80);
    v >>>= 7;
  }
  out.push(v);
  return Buffer.from(out);
}

function grpcFrame(field) {
  const tag = encodeVarint((field << 3) | 2);
  const proto = Buffer.concat([tag, Buffer.from([0])]);
  const frame = Buffer.alloc(5 + proto.length);
  frame.writeUInt32BE(proto.length, 1);
  proto.copy(frame, 5);
  return frame;
}

function withTimeout(promise, ms, label) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(`${label} timeout`)), ms);
    promise.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e) => {
        clearTimeout(t);
        reject(e);
      },
    );
  });
}

function unaryHttp2(field, timeoutMs = 2200) {
  const frame = grpcFrame(field);
  return withTimeout(
    new Promise((resolve, reject) => {
      const client = http2.connect(`http://${DISH_HOST}:9200`);
      client.on("error", (err) => {
        try {
          client.close();
        } catch {
          /* ignore */
        }
        reject(err);
      });
      const req = client.request({
        ":method": "POST",
        ":path": PATH,
        ":scheme": "http",
        ":authority": `${DISH_HOST}:9200`,
        "content-type": "application/grpc",
        te: "trailers",
        "grpc-encoding": "identity",
      });
      const chunks = [];
      req.on("data", (c) => chunks.push(c));
      req.on("error", reject);
      req.on("end", () => {
        try {
          client.close();
        } catch {
          /* ignore */
        }
        resolve(Buffer.concat(chunks));
      });
      req.end(frame);
    }),
    timeoutMs,
    "http2",
  );
}

async function unaryGrpcWeb(field, timeoutMs = 2200) {
  const frame = grpcFrame(field);
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), timeoutMs);
  try {
    const res = await fetch(`http://${DISH_HOST}:9201${PATH}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/grpc-web+proto",
        "X-Grpc-Web": "1",
        "X-User-Agent": "grpc-web-javascript/0.1",
      },
      body: frame,
      signal: ac.signal,
      referrer: "",
    });
    if (!res.ok) throw new Error(`grpc-web ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  } finally {
    clearTimeout(t);
  }
}

async function unary(field) {
  try {
    return await unaryHttp2(field);
  } catch {
    return unaryGrpcWeb(field);
  }
}

export async function pollDishFrames() {
  const fields = { diagnostics: 6000, status: 1004, location: 1017 };
  const out = { ok: false, error: undefined, diagnostics: undefined, status: undefined, location: undefined };
  const results = await Promise.allSettled([
    unary(fields.diagnostics),
    unary(fields.status),
    unary(fields.location),
  ]);
  const keys = ["diagnostics", "status", "location"];
  let any = false;
  for (let i = 0; i < keys.length; i++) {
    const r = results[i];
    if (r.status === "fulfilled" && r.value && r.value.length > 5) {
      out[keys[i]] = r.value.toString("base64");
      any = true;
    }
  }
  out.ok = any;
  if (!any) {
    const err = results.find((r) => r.status === "rejected");
    out.error = err && err.status === "rejected" ? String(err.reason?.message || err.reason) : "dish unreachable";
  }
  return out;
}
