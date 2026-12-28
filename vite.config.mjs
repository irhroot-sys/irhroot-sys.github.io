import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  // Source maps are for Datadog only: the deploy uploads them, then deletes
  // them, and "hidden" leaves no reference to them in the public files.
  build: { sourcemap: "hidden" },
  plugins: [react()],
});
