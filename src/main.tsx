import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// Inicialização do ponto de entrada da aplicação.
const root = document.getElementById("root");
if (!root) throw new Error("Elemento raiz do SONORA não foi encontrado.");
createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// O service worker só roda em produção; no desenvolvimento o Vite serve os arquivos.
// O acesso inicial precisa de rede. Depois, o shell pode abrir offline.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register("/sw.js").catch((error: unknown) => {
      console.warn("SONORA: service worker indisponível.", error);
    });
  });
}
