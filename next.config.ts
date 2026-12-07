import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Motor de calificación web (perfil `web-dom-quickjs`): se cargan tal
  // cual desde node_modules en el servidor, sin empaquetarlos.
  serverExternalPackages: [
    "happy-dom",
    "quickjs-emscripten-core",
    "@jitl/quickjs-singlefile-cjs-release-sync",
  ],
};

export default nextConfig;
