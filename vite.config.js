import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import contentSummary from "./build/contentSummary.js";
import staticPages from "./build/staticPages.js";

export default defineConfig({
  plugins: [react(), tailwindcss(), contentSummary(), staticPages()],
  build: {
    // O Vite embute no CSS, como `data:`, arquivos com menos de 4 KB. Alguns
    // subconjuntos das fontes (ex.: cirílico do Manrope) caem nessa regra, e o
    // CSP do vercel.json (`font-src 'self'`) bloqueia fontes `data:`. Fontes
    // vão sempre como arquivo; o resto segue a regra padrão.
    assetsInlineLimit: (file) =>
      /\.(woff2?|ttf|otf)$/.test(file) ? false : undefined,
  },
});
