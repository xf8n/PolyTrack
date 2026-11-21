import { defineConfig } from "vite";

const vpsTarget = process.env.VPS_PROXY_TARGET || "https://vps.kodub.com";
const vpsOrigin = "https://app-polytrack.kodub.com";
const vpsReferer = "https://app-polytrack.kodub.com/";

function createVpsProxy() {
  return {
    target: vpsTarget,
    changeOrigin: true,
    ws: true,
    headers: {
      origin: vpsOrigin,
      referer: vpsReferer,
    },
    rewrite: (path) => path.replace(/^\/vps/, ""),
    configure: (proxy) => {
      const setHeaders = (proxyReq) => {
        proxyReq.setHeader("origin", vpsOrigin);
        proxyReq.setHeader("referer", vpsReferer);
      };
      proxy.on("proxyReq", setHeaders);
      proxy.on("proxyReqWs", setHeaders);
    },
  };
}

export default defineConfig({
  base: "./",
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 10000,
  },
  worker: {
    format: "es",
  },
  server: {
    proxy: {
      "/vps": createVpsProxy(),
    },
  },
  preview: {
    proxy: {
      "/vps": createVpsProxy(),
    },
  },
});
