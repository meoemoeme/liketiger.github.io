import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";

export default defineConfig({
  plugins: [solid()],
  base: "/liketiger.github.io/",
  build: {
    outDir: "dist",
    sourcemap: false,
    emptyOutDir: true,
  },
});
