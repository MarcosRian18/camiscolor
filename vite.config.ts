// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // Pin Nitro to Vercel for Git/CI deploys (Lovable sandbox still overrides via LOVABLE_NITRO_PRESET).
  nitro: {
    preset: "vercel",
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },

  vite: {
    // Pre-bundle UI/form deps up front so the dev server never re-optimizes mid-session
    // (a mid-session re-optimize leaves the browser with two React copies -> blank screen).
    optimizeDeps: {
      include: [
        "@radix-ui/react-dialog",
        "@radix-ui/react-slot",
        "@radix-ui/react-label",
        "@radix-ui/react-select",
        "class-variance-authority",
        "clsx",
        "tailwind-merge",
        "lucide-react",
        "sonner",
        "react-hook-form",
        "@hookform/resolvers/zod",
        "zod",
      ],
    },
  },
});
