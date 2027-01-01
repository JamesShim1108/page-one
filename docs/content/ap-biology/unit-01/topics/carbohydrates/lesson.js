import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "How monosaccharides and the linkages between them determine the structure and function of carbohydrates.",
  minutes: 7,
  learningGoals: ["1.4.A Describe the structure and function of carbohydrates."],
  bigIdea:
    "Starch, glycogen, and cellulose are all made of glucose. What differs is how the glucose units are linked, and that decides if you can eat it or build a tree with it.",
  context:
    "This is the first of the four groups. For each one, ask the same two questions: what is it made of, and how does its shape fit its job?",
  sections: [
    section(
      "sugars",
      "From one sugar to a chain.",
      [
        "A monosaccharide is a single sugar, such as glucose or fructose. It is the monomer of carbohydrates. It is polar, so it dissolves in water, and cells break it down for energy.",
        "Covalent bonds join monosaccharides into polysaccharides. The chain can be straight, or it can branch.",
        [
          "Not on the exam",
          "You do not need to draw or memorize the structure of any one carbohydrate. You do need to explain how a structure that you are shown fits its function.",
        ],
      ],
      "Monosaccharides are the monomers. Polysaccharides are the polymers.",
    ),
    section(
      "three-polymers",
      "Same unit, different links.",
      [
        table(
          "Three polymers of glucose",
          ["Polymer", "Made by", "Shape", "Job"],
          [
            ["Starch", "Plants", "Coiled, some branches", "Stores energy"],
            ["Glycogen", "Animals", "Many branches", "Stores energy for quick use"],
            ["Cellulose", "Plants", "Straight chains side by side", "Builds cell walls"],
          ],
        ),
        "In starch and glycogen, the links make the chain curl. In cellulose, every other glucose is flipped over, so the chain stays straight. Straight chains lie side by side, and hydrogen bonds hold them together in strong fibers.",
        sort(
          "Which polymer?",
          "Use the clue about its shape or its job.",
          ["Starch", "Glycogen", "Cellulose"],
          [
            [
              "Muscle cells break it down during a sprint.",
              1,
              "Animals store glucose as glycogen.",
            ],
            [
              "It makes up most of a cotton shirt.",
              2,
              "Cotton fibers are nearly pure cellulose.",
            ],
            [
              "A potato stores it for the next season.",
              0,
              "Plants store glucose as starch.",
            ],
            [
              "Hydrogen bonds hold its straight chains in fibers.",
              2,
              "Straight chains can line up.",
            ],
            [
              "It has the most branches of the three.",
              1,
              "Many ends mean that glucose can be released quickly.",
            ],
          ],
        ),
      ],
      "Curled or branched chains store energy. Straight chains build walls.",
    ),
    section(
      "shape-and-function",
      "Why the link matters to an enzyme.",
      [
        "An enzyme fits one shape. The enzymes that cut starch do not fit the links in cellulose. That is why you can digest a potato but not the paper bag that it came in, though both are made of glucose.",
        "Branches matter too. Enzymes remove glucose from the ends of a chain. Glycogen has many branches, so it has many ends, and many units can be released at the same time.",
        [
          "A cow cannot digest cellulose by itself either",
          "Microbes that live in its stomach have an enzyme that fits the links. The cow lives on what they release.",
        ],
      ],
      "Structure decides which enzymes fit and how fast glucose comes off.",
    ),
  ],
  terms: {
    Monosaccharide:
      "A single sugar, such as glucose. It is the monomer of carbohydrates.",
    Polysaccharide: "A long chain of monosaccharides.",
    Starch: "A glucose polymer that plants use to store energy.",
    Glycogen: "A highly branched glucose polymer that animals use to store energy.",
    Cellulose: "A straight glucose polymer that strengthens the cell walls of plants.",
  },
  connections: [
    {
      type: "Everyday",
      title: "Why fiber is good for you",
      body: "The “fiber” on a food label is largely cellulose and similar polymers. Your enzymes cannot cut it, so it gives you almost no energy. It still helps to move food along the gut.",
      transferQuestion:
        "Glycogen is stored inside cells as one large molecule instead of thousands of glucose molecules. Suggest one benefit.",
      feedback:
        "Thousands of dissolved glucose molecules would draw water into the cell by osmosis. One large molecule has much less effect. You will study this in Unit 2.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
