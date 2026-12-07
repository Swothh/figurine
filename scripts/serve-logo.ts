// Serves assets/logo/ for previewing the logo files: bun scripts/serve-logo.ts
const root = new URL("../assets/logo/", import.meta.url);
Bun.serve({
  port: 6070,
  fetch(req) {
    const path = new URL(req.url).pathname.replace(/^\/+/, "") || "preview.html";
    const file = Bun.file(new URL(path, root));
    return file.exists().then((ok) => (ok ? new Response(file) : new Response("Not found", { status: 404 })));
  },
});
console.log("logo preview on http://localhost:6070");
