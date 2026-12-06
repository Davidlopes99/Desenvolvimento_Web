import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { resolve, sep, extname } from "node:path";

const root = resolve("out");
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const port = Number(process.env.PORT ?? 3000);
const types = {".html":"text/html; charset=UTF-8",".js":"text/javascript; charset=UTF-8",".css":"text/css; charset=UTF-8",".txt":"text/plain; charset=UTF-8",".json":"application/json",".webp":"image/webp",".svg":"image/svg+xml",".ico":"image/x-icon"};

const server = createServer(async (request, response) => {
  let file = resolve(root, "404.html");
  let status = 404;
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
    if ((pathname === base || pathname.startsWith(base + "/")) && !pathname.includes("\\")) {
      const target = resolve(root, "." + (pathname.slice(base.length) || "/"));
      if (target === root || target.startsWith(root + sep)) {
        const info = await stat(target);
        file = info.isDirectory() ? resolve(target, "index.html") : target;
        if (!(await stat(file)).isFile()) throw new Error("Not a file");
        status = 200;
      }
    }
  } catch {
    file = resolve(root, "404.html");
  }
  const stream = createReadStream(file);
  stream.on("open", () => {
    response.writeHead(status, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
    if (request.method === "HEAD") { response.end(); stream.destroy(); }
    else stream.pipe(response);
  });
  stream.on("error", () => response.writeHead(404).end());
});
server.listen(port, "127.0.0.1", () => console.log(`Preview at http://127.0.0.1:${server.address().port}${base}/`));
