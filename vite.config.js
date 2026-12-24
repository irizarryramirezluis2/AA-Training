import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import base44 from "@base44/vite-plugin";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const apiRoot = path.resolve(projectRoot, "Src", "api");

export default defineConfig({
  root: projectRoot,

  resolve: {
    alias: [
      {
        find: "@/lib/authReturnTo",
        replacement: path.resolve(apiRoot, "lib/AuthReturnTo.js"),
      },
      {
        find: "@/InactivictyAutoLogout",
        replacement: path.resolve(apiRoot, "InactivityAutoLogout.jsx"),
      },
      {
        find: "@/components/ui/dialog",
        replacement: path.resolve(apiRoot, "Components/ui/dialouge.jsx"),
      },
      {
        find: "@/components/ui/separator",
        replacement: path.resolve(apiRoot, "Components/ui/seperatoe.jsx"),
      },
      {
        find: "@/components/ui/skeleton",
        replacement: path.resolve(apiRoot, "Components/ui/skeeton.jsx"),
      },
      {
        find: "@/components/GoogleIcon",
        replacement: path.resolve(apiRoot, "Components/Googleicon.jsx"),
      },
      {
        find: "@/components/UserNotRegisteredError",
        replacement: path.resolve(apiRoot, "Components/UserNotRegistered.jsx"),
      },
      {
        find: "@/components",
        replacement: path.resolve(apiRoot, "Components"),
      },
      {
        find: "@/pages",
        replacement: path.resolve(apiRoot, "Pages"),
      },
      {
        find: "@/hooks",
        replacement: path.resolve(apiRoot, "Hooks"),
      },
      {
        find: "@/api",
        replacement: apiRoot,
      },
      {
        find: "@",
        replacement: apiRoot,
      },
    ],
  },

  plugins: [
    base44({
      legacySDKImports:
        process.env.BASE44_LEGACY_SDK_IMPORTS === "true",
      hmrNotifier: true,
      navigationNotifier: true,
      analyticsTracker: true,
      visualEditAgent: true,
    }),
    react(),
  ],

  build: {
    outDir: path.resolve(projectRoot, "dist"),
    emptyOutDir: true,
  },
});