import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  optimizeDeps: { include: ["react", "react/jsx-runtime", "react/jsx-dev-runtime", "react-dom", "react-dom/client", "react-router", "react-router/dom", "axios", "@tiptap/react", "@tiptap/starter-kit", "@tiptap/extension-image", "@tiptap/markdown", "react-markdown", "framer-motion", "lucide-react"] },
  server: { port: 5173, strictPort: true },
});
