import type { MetadataRoute } from "next";

// display: 'standalone' otvara stranicu sa pocetnog ekrana kao aplikaciju, bez dijelova browsera
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "My movie archive",
    short_name: "Movie archive",
    description: "Your own archive for documenting watched movies and TV series",
    id: "/",
    start_url: "/",
    display: "standalone",
    background_color: "#0c0a0a",
    theme_color: "#0c0a0a",
    // 'maskable' dozvoljava Androidu da ikonicu izreze u krug ili drugi oblik
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
