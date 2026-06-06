import { defineConfig } from "vite";

const rawPort = process.env.PORT;
const port = rawPort ? Number(rawPort) : 5173;
const basePath = process.env.BASE_PATH || "/";
const domains = process.env.REPLIT_DOMAINS || "";
const publicUrl = domains ? `https://${domains.split(",")[0]}` : "";

export default defineConfig({
  base: basePath,
  build: {
    outDir: "dist/public",
    emptyOutDir: true,
  },
  plugins: [
    {
      name: "html-inject-public-url",
      transformIndexHtml(html: string) {
        return html.replace(/__PUBLIC_URL__/g, publicUrl);
      },
    },
  ],
  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
