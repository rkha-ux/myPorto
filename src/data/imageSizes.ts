/** Pixel sizes of the photographs in public/images, so each frame takes its picture's own shape. */
export const IMAGE_SIZES: Record<string, [number, number]> = {
  "/images/telkom-university-cohort.jpg": [720, 1280],
  "/images/jeju-summer-school.jpg": [960, 1280],
  "/images/bpm-if.jpg": [
    1024,
    768
  ],
  "/images/cutouts/rakha-fushimi.webp": [
    154,
    466
  ],
  "/images/cutouts/rakha-sea.webp": [
    408,
    533
  ],
  "/images/cutouts/rakha-seoul.webp": [
    535,
    700
  ],
  "/images/cutouts/rakha-snow.webp": [
    180,
    509
  ],
  "/images/hanyang-exchange.jpg": [
    768,
    1024
  ],
  "/images/hero/hero-1-japan-snow.jpg": [
    768,
    1024
  ],
  "/images/hero/hero-2-seoul-tower.jpg": [
    681,
    1024
  ],
  "/images/hero/hero-3-city-grass.jpg": [
    576,
    1024
  ],
  "/images/hero/hero-4-fushimi-inari.jpg": [
    768,
    1024
  ],
  "/images/informatics-lab-os.jpg": [
    1024,
    358
  ],
  "/images/international-orientation.jpg": [
    1024,
    712
  ],
  "/images/logos/hanyang-university.png": [
    239,
    242
  ],
  "/images/logos/jeju-national-university.png": [
    750,
    529
  ],
  "/images/logos/telkom-university.png": [
    839,
    1024
  ],
  "/images/multimedia-lab-cinema.jpg": [
    1024,
    768
  ],
  "/images/profile-portrait.jpg": [
    768,
    1024
  ],
  "/images/projects/interlect-compare.jpg": [
    1600,
    900
  ],
  "/images/projects/interlect-consult-ai.jpg": [
    1600,
    900
  ],
  "/images/projects/interlect-hero.jpg": [
    1600,
    900
  ],
  "/images/projects/interlect-search.jpg": [
    1600,
    900
  ],
  "/images/projects/shp-catalogue-filter.jpg": [
    1600,
    900
  ],
  "/images/projects/shp-ethics.jpg": [
    1600,
    900
  ],
  "/images/projects/shp-hero.jpg": [
    1600,
    900
  ],
  "/images/projects/shp-mobile.jpg": [
    1600,
    900
  ],
  "/images/projects/wepay-cards-qris.jpg": [
    1600,
    900
  ],
  "/images/projects/wepay-hero.jpg": [
    1600,
    900
  ],
  "/images/projects/wepay-onboarding-ai.jpg": [
    1600,
    900
  ],
  "/images/projects/wepay-split-transfer.jpg": [
    1600,
    900
  ]
};

export const ratioOf = (src?: string) => {
  const s = src ? IMAGE_SIZES[src] : undefined;
  return s ? s[0] / s[1] : 4 / 3;
};
