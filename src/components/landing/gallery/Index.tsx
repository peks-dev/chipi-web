import GallerySectionClient from "./SectionClient";
import type { ComponentProps } from "react";

type GalleryItem = ComponentProps<typeof GallerySectionClient>["items"][number];

const galleryItems: GalleryItem[] = [
   {
      id: "colonial-1",
      title: "Ciudades coloniales",
      subtitle: "Arquitectura, plazas y calles con ritmo lento.",
      desktopImageSrc: "/destinys-gallery/colonial/colonial-desktop.webp",
      mobileImageSrc: "/destinys-gallery/colonial/colonial-mobile.webp",
      imageAlt: "Ciudad colonial de la península mexicana",
      accent: "--colonial",
   },
   {
      id: "pueblo-2",
      title: "Pueblos mágicos",
      subtitle: "Color, tradición y capas de historia cotidiana.",
      desktopImageSrc: "/destinys-gallery/pueblo/pueblo-desktop.webp",
      mobileImageSrc: "/destinys-gallery/pueblo/pueblo-mobile.webp",
      imageAlt: "Pueblo mágico de la península mexicana",
      accent: "--pueblo-magico",
   },
   {
      id: "cenote-3",
      title: "Cenotes cristalinos",
      subtitle: "Agua fresca, piedra caliza, oasis natural",
      desktopImageSrc: "/destinys-gallery/cenote/cenote-desktop.webp",
      mobileImageSrc: "/destinys-gallery/cenote/cenote-mobile.webp",
      imageAlt: "Cenote natural en la península mexicana",
      accent: "--cenote",
   },
   {
      id: "playa-4",
      title: "Playas hermosas",
      subtitle: "Horizonte abierto, sal marina y luz intensa.",
      desktopImageSrc: "/destinys-gallery/playa/playa-desktop.webp",
      mobileImageSrc: "/destinys-gallery/playa/playa-mobile.webp",
      imageAlt: "Playa de la península mexicana",
      accent: "--playa",
   },
   {
      id: "ruina-5",
      title: "Zonas arqueológicas",
      subtitle: "Piedra, escala monumental y memoria viva.",
      desktopImageSrc: "/destinys-gallery/ruina/ruina-desktop.webp",
      mobileImageSrc: "/destinys-gallery/ruina/ruina-mobile.webp",
      imageAlt: "Zona arqueológica de la península mexicana",
      accent: "--ruinas",
   },
   {
      id: "selva-6",
      title: "Selvas y fauna",
      subtitle: "Senderos húmedos y naturaleza cerrada.",
      desktopImageSrc: "/destinys-gallery/selva/celestun-desktop.webp",
      mobileImageSrc: "/destinys-gallery/selva/celestun-mobile.webp",
      imageAlt: "Paisaje natural de selva en la península mexicana",
      accent: "--selva",
   },
   {
      id: "hacienda-7",
      title: "Haciendas coloniales",
      subtitle: "Arquitectura detallada y herencia material.",
      desktopImageSrc: "/destinys-gallery/haciendas/hacienda-desktop.webp",
      mobileImageSrc: "/destinys-gallery/haciendas/hacienda-mobile.webp",
      imageAlt: "Hacienda histórica de la península mexicana",
      accent: "--hacienda",
   },
   {
      id: "museo-8",
      title: "Museos interesantes",
      subtitle: "Objetos, narrativa curada y detalle histórico.",
      desktopImageSrc: "/destinys-gallery/museo/museo-desktop.webp",
      mobileImageSrc: "/destinys-gallery/museo/museo-mobile.webp",
      imageAlt: "Museo representativo de la península mexicana",
      accent: "--museo",
   },
];

export default function GallerySection() {
   return (
      <section
         className="relative py-10 sm:py-14"
         aria-labelledby="gallery-section-title"
      >
         <GallerySectionClient items={galleryItems} />
      </section>
   );
}
