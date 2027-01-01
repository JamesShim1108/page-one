import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.9", {
  summary:
    "How internal membranes separate incompatible processes and increase the efficiency of eukaryotic cells.",
  minutes: 5,
  learningGoals: [
    "2.9.A Describe the membrane-bound structures of the eukaryotic cell.",
    "2.9.B Explain how internal membranes and membrane-bound organelles contribute to compartmentalization of eukaryotic cell functions.",
  ],
  bigIdea:
    "A compartment lets one part of the cell be acidic, or full of enzymes, or low in oxygen, while the rest is not.",
  context:
    "Topic 2.1 gave the parts. This topic explains why having parts is an advantage.",
  sections: [
    section(
      "two-reasons",
      "Two good reasons for inner membranes.",
      [
        table(
          "What inner membranes do",
          ["Reason", "Example"],
          [
            [
              "Keep reactions apart",
              "Lysosome enzymes digest molecules at pH 5 and are kept away from the rest of the cell",
            ],
            [
              "Add surface for reactions",
              "Folds inside a mitochondrion hold thousands of the proteins that make ATP",
            ],
          ],
        ),
        "Some reactions would undo each other. A cell builds fatty acids in the cytosol and breaks them down in the mitochondrion. If both took place in one space, the cell would waste energy going in a circle.",
        sort(
          "Which reason?",
          "Separate reactions, or add surface?",
          ["Keeps reactions apart", "Adds surface"],
          [
            [
              "Digestive enzymes stay in lysosomes.",
              0,
              "They would damage the cell if they were loose.",
            ],
            [
              "Membranes in a chloroplast are stacked like coins.",
              1,
              "The stacks hold more of the proteins that catch light.",
            ],
            [
              "The inner membrane of a mitochondrion is folded.",
              1,
              "More membrane holds more proteins.",
            ],
            [
              "DNA is kept in the nucleus, away from ribosomes.",
              0,
              "RNA can be edited before it is used.",
            ],
          ],
        ),
      ],
      "Separate what conflicts, and make room for what needs a surface.",
    ),
    section(
      "conditions",
      "Each room has its own weather.",
      [
        "Enzymes work best at a certain pH. Lysosome enzymes work best at about pH 5. The cytosol is near pH 7.2. The membrane of the lysosome pumps in protons to keep its inside acidic.",
        "This is also a safety device. If a lysosome leaks a little, its enzymes meet a pH that does not suit them and work slowly.",
        [
          "Write the link",
          "“Compartments make the cell efficient” is a start. Add how: which reaction, which condition, and what would go wrong without the membrane.",
        ],
      ],
      "A membrane lets each reaction have the conditions that it needs.",
    ),
  ],
  terms: {
    Compartmentalization: "The division of a cell into separate spaces by membranes.",
    Eukaryote:
      "An organism whose cells have a nucleus and other organelles with membranes.",
    Nucleus: "The organelle that holds most of a eukaryotic cell’s DNA.",
    Cytosol: "The fluid inside a cell, outside of the organelles.",
  },
  connections: [
    {
      type: "Compare",
      title: "A house with one room",
      body: "Imagine a house in which the stove, the shower, the bed, and the trash share one space. You could live there, but steam would ruin your books, and smoke would fill your bed.",
      transferQuestion:
        "Which organelle is like the kitchen, and which is like the trash can? Where does the comparison fail?",
      feedback:
        "A mitochondrion is like a kitchen or a power plant, and a lysosome is like a trash can that recycles. The comparison fails because rooms stay still, while organelles move, change shape, and trade material by vesicles.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
