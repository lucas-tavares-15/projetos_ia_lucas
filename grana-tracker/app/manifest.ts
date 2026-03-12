import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Grana Track",
    short_name: "Grana",
    description: "Extrato financeiro simplificado",
    start_url: "/",
    display: "standalone",
    background_color: "#211511",
    theme_color: "#211511",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
