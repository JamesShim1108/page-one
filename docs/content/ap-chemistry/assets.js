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
];
