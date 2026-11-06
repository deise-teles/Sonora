import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Não há backend; o Vite mantém seus hosts seguros padrão e aceita exceções locais
// por __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS, sem fixar nomes temporários de túnel.
export default defineConfig({
  plugins: [react()],
  base: "/",
});
