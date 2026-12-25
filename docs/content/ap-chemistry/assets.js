// Course images. All are original Page One drawings.

const drawing = (id, title, file, height, smallHeight) => ({
  id: `chem-${id}`,
  title,
  file: `./assets/${file}-1100.webp`,
  width: 1100,
  height,
  creator: "Page One",
  sourceUrl: "https://github.com/JamesShim1108/page-one",
  license: "Original work by Page One",
  variants: [{ file: `./assets/${file}-640.webp`, width: 640, height: smallHeight }],
});

export const assets = [
  drawing(
    "solids",
    "Models of an ionic solid, a metal, and two alloys",
    "solids",
    705,
    410,
  ),
  drawing("nitrate", "Resonance structures of the nitrate ion", "nitrate", 285, 166),
  drawing("lewis", "Lewis diagrams of three molecules", "lewis", 314, 183),
  drawing("shapes", "Six molecular shapes", "shapes", 636, 370),
  {
    id: "chem-phases",
    title: "A solid, a liquid, and a gas",
    file: "./assets/phases-1100.webp",
    width: 1100,
    height: 430,
    creator: "Page One",
    sourceUrl: "https://github.com/JamesShim1108/page-one",
    license: "Original work by Page One",
    variants: [{ file: "./assets/phases-640.webp", width: 640, height: 250 }],
  },
  {
    id: "chem-hydration",
    title: "Water molecules around Na⁺ and Cl⁻",
    file: "./assets/hydration-1100.webp",
    width: 1100,
    height: 550,
    creator: "Page One",
    sourceUrl: "https://github.com/JamesShim1108/page-one",
    license: "Original work by Page One",
    variants: [{ file: "./assets/hydration-640.webp", width: 640, height: 320 }],
  },
  {
    id: "chem-chromatogram",
    title: "A paper chromatogram",
    file: "./assets/chromatogram-1100.webp",
    width: 1100,
    height: 620,
    creator: "Page One",
    sourceUrl: "https://github.com/JamesShim1108/page-one",
    license: "Original work by Page One",
    variants: [{ file: "./assets/chromatogram-640.webp", width: 640, height: 361 }],
  },
];
