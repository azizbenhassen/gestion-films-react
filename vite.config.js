import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// L'API tourne sur le port 3000, donc React tourne sur 5173 (port par défaut de Vite)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
