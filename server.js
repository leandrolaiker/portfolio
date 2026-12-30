import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {extname} from "node:path";

const types = {".js":"text/javascript",".html":"text/html",".css":"text/css",".svg":"image/svg+xml",".jpg":"image/jpeg",".webp":"image/webp",".ttf":"font/ttf",".woff2":"font/woff2"};
export const server = createServer(async (request,response) => {
  const path = request.url.split("?")[0].slice(1) || "index.html";
  try {
    if (!/^[a-zA-Z0-9_.\/-]+$/.test(path) || path.includes("..") || !types[extname(path)]) throw Error();
    const data = await readFile(path);
    response.writeHead(200,{"Content-Type":types[extname(path)]});
    response.end(data);
  } catch {
    response.writeHead(404).end();
  }
});
if (import.meta.main) server.listen(4173,"127.0.0.1",()=>console.log("http://127.0.0.1:4173"));
