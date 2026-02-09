// https://motion-primitives.com/docs/infinite-slider
import { InfiniteSlider } from "@/components/ui/infinite-slider";

export function LogoCloud() {
  return (
    <div className="mask-[linear-gradient(to_right,transparent,black,transparent)] overflow-hidden py-4">
      <InfiniteSlider gap={42} reverse speed={80} speedOnHover={25}>
        {logos.map((logo) => (
          <img
            alt={logo.alt}
            className="pointer-events-none h-4 select-none md:h-5 dark:brightness-0 dark:invert"
            height="auto"
            key={`logo-${logo.alt}`}
            loading="lazy"
            src={logo.src}
            width="auto"
          />
        ))}
      </InfiniteSlider>
    </div>
  );
}

const logos = [
  {
    src: "/clients/farmacias-del-ahorro.svg",
    alt: "Farmacias del Ahorro",
  },
  {
    src: "/clients/Aeromexico_Cargo_2024.png",
    alt: "Aeromexico",
  },
  {
    src: "/clients/adslogic.svg",
    alt: "Adslogic",
  },
  {
    src: "/clients/AyuntamientodeTijuana2021.png",
    alt: "Ayuntamiento de Tijuana",
  },
  {
    src: "/clients/banamex-2.svg",
    alt: "Banamex",
  },
  {
    src: "/clients/GMX-Logo_%282018-%29.svg",
    alt: "GMX",
  },
  {
    src: "/clients/jlbarrios.jpg",
    alt: "JL Barrios",
  },
];
