import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Não há backend: os arquivos de produção são estáticos e podem ser hospedados via HTTPS.
export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    allowedHosts: ["found-bargains-wet-gui.trycloudflare.com"],
  },
});
