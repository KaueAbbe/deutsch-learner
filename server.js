/* Servidor local mínimo do Deutsch Lerner — sem dependências.
   Serve os arquivos da própria pasta em http://localhost:4321
   (necessário só para INSTALAR o PWA; depois o app roda offline pelo ícone).
   Tudo 100% local: nada sai da sua máquina. */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = 4321;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".css": "text/css; charset=utf-8"
};

http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split("?")[0]);
  if (urlPath === "/" || urlPath === "") urlPath = "/index.html";

  const filePath = path.normalize(path.join(ROOT, urlPath));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403); res.end("Forbidden"); return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end("Não encontrado"); return; }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": TYPES[ext] || "application/octet-stream",
      "Cache-Control": "no-cache"
    });
    res.end(data);
  });
}).listen(PORT, "127.0.0.1", () => {
  console.log("");
  console.log("  Deutsch Lerner rodando em:  http://localhost:" + PORT);
  console.log("");
  console.log("  1) O navegador deve abrir sozinho.");
  console.log("  2) Clique no ícone de instalar na barra de endereço (\"Instalar Deutsch Lerner\").");
  console.log("  3) Depois de instalado, use o ícone do app — funciona offline, sem este servidor.");
  console.log("");
  console.log("  Para fechar o servidor: feche esta janela.");
});