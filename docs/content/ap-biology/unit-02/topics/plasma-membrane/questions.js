import { bank as build, question, stimulus, table } from "../../../kit.js";

const fish = stimulus(
  table(
    "Membranes of one kind of fish after a month at each temperature (data made up for practice)",
    ["Water (°C)", "Unsaturated tails (%)", "Fluidity at 10 °C (relative)"],
    [
      ["5", "71", "9"],
      ["15", "56", "6"],
      ["25", "43", "3"],
    ],
  ),
);

export const bank = build("2.3", [
  question(
    "bilayer",
    2,
    "easy",
    "In a cell membrane, where are the hydrophobic tails of the phospholipids?",
    [
      ["On the outside surface, facing water", "Hydrophobic parts avoid water."],
      ["In the middle, facing each other", null],
      ["On the inside surface, facing the cytosol", "The cytosol is mostly water."],
      ["Spread evenly through both surfaces", "They remain in the middle."],
    ],
    "C",
    "There is water on both sides, so the tails turn inward.",
    "The cytosol is watery as well.",
  ),
  question(
    "mosaic",
    1,
    "easy",
    "What does “fluid” mean in the fluid mosaic model?",
    [
      [
        "The membrane is a layer made mostly of water.",
        "It is made mostly of lipids and proteins.",
      ],
      ["The membrane is filled with cytosol.", "The cytosol is inside the cell."],
      ["The membrane dissolves in water.", "It holds together in water."],
      ["The membrane’s parts can drift sideways.", null],
    ],
    "A",
    "Phospholipids and many proteins move within the layer.",
    "It is about movement rather than about water.",
  ),
  question(
    "mosaic",
    1,
    "easy",
    "Which molecules in the membrane help cells to recognize one another?",
    [
      ["Glycoproteins", null],
      ["Cholesterol molecules", "These steady the membrane."],
      ["Saturated tails", "These affect fluidity."],
      ["Water molecules", "These are outside of the bilayer."],
    ],
    "B",
    "Their sugar chains act like name tags on the outside of the cell.",
    "“Glyco” means sugar.",
  ),
  question(
    "fluidity",
    5,
    "medium",
    "Which of the following conclusions do the data best support?",
    [
      [
        "Fish in cold water have membranes with no cholesterol.",
        "The table does not measure cholesterol.",
      ],
      [
        "Fish in warm water have more fluid membranes at 10 °C.",
        "Theirs are the least fluid at 10 °C.",
      ],
      [
        "Fish in colder water have more unsaturated tails, which keep membranes fluid.",
        null,
      ],
      [
        "Fish cannot change what their membranes are made of.",
        "The percents differ after a month.",
      ],
    ],
    "B",
    "The first and second columns move in opposite directions, and fluidity rises with unsaturated tails.",
    "Read across a row, and then compare the rows.",
    fish,
  ),
  question(
    "bilayer",
    6,
    "medium",
    "A protein passes all the way through the membrane. Which amino acids are most likely found in the region that contacts the phospholipid tails?",
    [
      ["Ones with charged R groups", "These are drawn to water."],
      ["Ones with nonpolar R groups", null],
      ["Ones with polar R groups", "These are drawn to water."],
      ["Ones with no R groups at all", "Every amino acid has an R group."],
    ],
    "C",
    "Nonpolar R groups fit with the hydrophobic middle.",
    "Like goes with like.",
  ),
  question(
    "fluidity",
    6,
    "medium",
    "A cell is moved from 37 °C to 15 °C. Which change would best help its membrane function normally?",
    [
      [
        "Making more of the phospholipids with saturated tails",
        "Straight tails pack together and make the membrane stiffer.",
      ],
      ["Removing all of the proteins from the membrane", "The cell needs its proteins."],
      ["Adding a cell wall outside of the membrane", "A wall does not change fluidity."],
      ["Making more phospholipids with unsaturated tails", null],
    ],
    "A",
    "Bent tails keep the molecules from packing tightly in the cold.",
    "Will the cold make the membrane stiffer or looser? What works against that?",
  ),
  question(
    "mosaic",
    3,
    "hard",
    "Scientists label the proteins in one spot of a membrane with a dye that glows and then bleach the dye there with a laser. After a few minutes, the spot glows again. What is the best explanation?",
    [
      ["Labeled proteins from nearby drifted into the spot.", null],
      [
        "The bleached dye repaired itself and began to glow.",
        "Bleaching is permanent. The new glow comes from other molecules.",
      ],
      [
        "The cell made a new membrane in the spot.",
        "This would take longer, and new proteins would have no dye.",
      ],
      ["The laser made the proteins in the spot divide.", "Proteins do not divide."],
    ],
    "B",
    "It shows that the membrane is fluid.",
    "Where could working dye have come from?",
  ),
  question(
    "bilayer",
    1,
    "hard",
    "Why do phospholipids form a bilayer in water without any help from enzymes?",
    [
      [
        "Covalent bonds form between the heads and the water molecules.",
        "The attractions are much weaker than covalent bonds.",
      ],
      [
        "The tails are attracted to water more strongly than the heads are.",
        "This is backward.",
      ],
      [
        "The heads are attracted to water, and the tails are pushed together away from it.",
        null,
      ],
      [
        "The water breaks the phospholipids into separate heads and tails.",
        "The molecules stay whole.",
      ],
    ],
    "B",
    "This is the arrangement in which each part is where it is most stable.",
    "Consider what each end does near water.",
  ),
]);
