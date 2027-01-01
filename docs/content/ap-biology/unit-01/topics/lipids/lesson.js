import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "The structure and functions of lipids, and how double bonds affect their physical properties.",
  minutes: 9,
  learningGoals: ["1.5.A Describe the structure and function of lipids."],
  bigIdea:
    "Lipids are grouped by how they behave with water and not by a shared monomer. Most of what they do follows from being nonpolar.",
  context:
    "Water is polar. Lipids are mostly nonpolar, so the two do not mix. In Unit 2, that fact builds the cell membrane.",
  sections: [
    section(
      "nonpolar",
      "Not a polymer, and not fond of water.",
      [
        "Lipids are mostly carbon and hydrogen, which share electrons almost equally. With no partial charges, they cannot form hydrogen bonds with water. They are hydrophobic, which means that water pushes them together and away.",
        "A fat is built from one glycerol and up to three fatty acids. A fatty acid is a long chain of carbon and hydrogen with a small acid group at one end.",
        table(
          "Four kinds of lipids",
          ["Lipid", "Structure", "Job"],
          [
            [
              "Fats",
              "Glycerol and three fatty acids",
              "Store energy, and insulate some mammals",
            ],
            [
              "Phospholipids",
              "Two fatty acid tails and a phosphate head",
              "Form membranes",
            ],
            [
              "Steroid hormones",
              "Four joined rings",
              "Carry signals for growth and metabolism",
            ],
            [
              "Cholesterol",
              "Also four joined rings",
              "Keeps animal cell membranes stable",
            ],
          ],
        ),
      ],
      "Lipids are hydrophobic because they are mostly nonpolar C–H chains and rings.",
    ),
    section(
      "saturation",
      "One double bond makes a kink.",
      [
        "In a saturated fatty acid, every bond between carbons is single, so the chain is straight. It holds all the hydrogen it can. In an unsaturated fatty acid, at least one bond between carbons is double, and the chain bends there.",
        image(
          "fatty-acids",
          "Left, four straight fatty acid tails packed closely side by side, labeled saturated. Right, four tails that each bend in the middle, with gaps between them, labeled unsaturated.",
          "Straight tails pack closely. Bent tails cannot.",
          [
            "Which side would be solid at room temperature?",
            "The left. The straight tails touch along their whole length, so many weak attractions hold them in place.",
          ],
        ),
        "Straight chains pack closely, so saturated fats, such as butter, are usually solid at room temperature. Kinked chains leave gaps, so unsaturated fats, such as olive oil, are liquid. More double bonds make a lipid more liquid.",
        sort(
          "Saturated or unsaturated?",
          "Use the bonds, the shape, or what you see.",
          ["Saturated", "Unsaturated"],
          [
            [
              "Every carbon-carbon bond is single.",
              0,
              "The chain has as much hydrogen as it can hold.",
            ],
            ["The tail has a bend in it.", 1, "A double bond causes the kink."],
            ["It is liquid at room temperature.", 1, "Kinked tails do not pack well."],
            ["Its tails pack closely together.", 0, "Straight tails fit side by side."],
            [
              "Three of its carbon-carbon bonds are double.",
              1,
              "One double bond would be enough.",
            ],
          ],
        ),
      ],
      "Double bonds, kinks, loose packing, liquid.",
    ),
    section(
      "phospholipids",
      "A molecule with two opinions.",
      [
        "A phospholipid has a head with a phosphate group, which is polar and faces water. It has two fatty acid tails, which are nonpolar and avoid water. One end is hydrophilic, and the other is hydrophobic.",
        "Put phospholipids in water, and they arrange themselves. The heads face the water on both sides, and the tails hide in the middle. This double layer, or bilayer, is the base of every cell membrane.",
        [
          "Give the whole chain",
          "On a “predict” question, go all the way: more double bonds, more kinks, looser packing, a more fluid membrane. Stopping at “more kinks” leaves out the function.",
        ],
      ],
      "Heads to the water, tails away: that is a bilayer.",
    ),
  ],
  terms: {
    Hydrophobic: "Not attracted to water. Nonpolar molecules are hydrophobic.",
    Hydrophilic: "Attracted to water. Polar and charged molecules are hydrophilic.",
    "Saturated fatty acid":
      "A fatty acid with only single bonds between its carbons. Its chain is straight.",
    "Unsaturated fatty acid":
      "A fatty acid with at least one double bond between carbons. The chain bends there.",
    Phospholipid: "A lipid with a polar phosphate head and two nonpolar tails.",
    Steroid: "A lipid with four joined carbon rings. Many hormones are steroids.",
    Cholesterol: "A lipid that makes animal cell membranes more stable.",
  },
  connections: [
    {
      type: "Real world",
      title: "Fish in cold water",
      body: "Cold makes membranes stiff. Many fish that live in cold water have more unsaturated phospholipids in their membranes than fish in warm water do. The kinks keep the membranes fluid.",
      transferQuestion:
        "Predict how the membranes of a bacterium might change after weeks in hotter water.",
      feedback:
        "A larger share of saturated tails would pack more closely and keep the membrane from becoming too fluid in the heat.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
