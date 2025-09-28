import tsconfigPaths from "vite-tsconfig-paths";
import wasm from "vite-plugin-wasm";
import topLevelAwait from "vite-plugin-top-level-await";
import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
    assetsInclude: ['**/*.wasm', '**/*.glb'],

    // publicDir: "static",
    base: './', // use relative paths for production
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"), // Map @/ to the src/ directory
        },
    },
    build: {

        target: 'esnext',
        outDir: 'dist',

        // sourcemap: false, // Disable source maps
    },
    define: {
        // 'globalThis.Recast': 'window.Recast',
    },
    plugins: [
        {
            name: 'fix-recast',
            transform(code, id) {
              if (id.includes('recast-detour.js')) {
                return code.replace(`this["Recast"]`, 'window["Recast"]');
              }
            }
        } ,
        wasm(), topLevelAwait(), tsconfigPaths()],
    optimizeDeps: {
      exclude: ["@babylonjs/havok", "@babylonjs/core"],
    },
});
