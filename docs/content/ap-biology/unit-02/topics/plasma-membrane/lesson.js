import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "The fluid mosaic model, and the roles of phospholipids, proteins, cholesterol, and carbohydrates.",
  minutes: 7,
  learningGoals: [
    "2.3.A Describe the roles of each of the components of the cell membrane in maintaining the internal environment of the cell.",
    "2.3.B Describe the fluid mosaic model of cell membranes.",
  ],
  bigIdea:
    "A membrane builds itself. Drop phospholipids in water, and their tails hide while their heads face out.",
  context:
    "This is the topic that Fiveable students miss most in Unit 2, at about 40 percent. The key is to track what is polar and what is not.",
  sections: [
    section(
      "bilayer",
      "Heads out, tails in.",
      [
        "A phospholipid has a hydrophilic head and two hydrophobic tails. There is water on both sides of a membrane, so the molecules form two layers. The heads face the water on each side, and the tails face each other in the middle.",
        image(
          "membrane",
          "A cross-section of a membrane. Two rows of phospholipids have round heads facing outward, to the water, and tails in the middle. A large protein passes through both layers. Cholesterol sits among the tails. A chain of sugars is attached to a protein on the outside of the cell.",
          "The middle of the membrane is oily. Both surfaces are watery.",
          [
            "Which part of the large protein would you expect to be hydrophobic?",
            "The part that passes through the middle, next to the tails. The parts that touch water on either side are hydrophilic.",
          ],
        ),
        sort(
          "Which region?",
          "Would you find it near the heads or among the tails?",
          ["Near the heads", "Among the tails"],
          [
            ["Water molecules", 0, "Water is polar."],
            [
              "The nonpolar R groups of a membrane protein",
              1,
              "They fit with the oily middle.",
            ],
            ["Most of a cholesterol molecule", 1, "Its rings and tail are nonpolar."],
            ["Charged R groups of a membrane protein", 0, "They are drawn to water."],
          ],
        ),
      ],
      "Hydrophilic heads face water. Hydrophobic tails hide from it.",
    ),
    section(
      "mosaic",
      "Fluid, and a mosaic.",
      [
        "The fluid mosaic model says two things. The membrane is fluid, because its molecules drift sideways. It is a mosaic, because many kinds of pieces are set into it.",
        table(
          "The pieces",
          ["Piece", "What it does"],
          [
            ["Phospholipids", "Make the barrier"],
            ["Proteins", "Move things across, receive signals, and speed up reactions"],
            [
              "Cholesterol (in animals)",
              "Keeps the membrane from getting too stiff or too loose",
            ],
            [
              "Glycoproteins and glycolipids",
              "Carry sugar chains that let cells recognize each other",
            ],
          ],
        ),
      ],
      "Fluid: it moves. Mosaic: it has many parts.",
    ),
    section(
      "fluidity",
      "Keeping it fluid.",
      [
        "Cold makes a membrane stiff, as it does butter. Unsaturated tails are bent, so they cannot pack tightly, and the membrane stays loose. Fish in icy water have more unsaturated tails than fish in warm water.",
        "Cholesterol works both ways. When it is warm, it holds the phospholipids still. When it is cold, it keeps them from packing.",
        table(
          "What makes a membrane more fluid?",
          ["Change", "Effect"],
          [
            ["Higher temperature", "More fluid"],
            ["More unsaturated tails", "More fluid"],
            ["More saturated tails", "Less fluid"],
            ["Cholesterol", "Steadies it against changes in temperature"],
          ],
        ),
      ],
      "Bent tails keep a cold membrane loose.",
    ),
  ],
  terms: {
    "Phospholipid bilayer": "Two layers of phospholipids with the tails in the middle.",
    "Fluid mosaic model":
      "The model of a membrane as a moving sheet of phospholipids with many other molecules set into it.",
    "Membrane protein": "A protein that is set into a membrane or attached to it.",
    Glycoprotein:
      "A protein with a chain of sugars attached, which can help cells recognize each other.",
    Cholesterol: "A steroid that steadies the fluidity of animal cell membranes.",
    Hydrophilic: "Attracted to water.",
    Hydrophobic: "Not attracted to water.",
  },
  connections: [
    {
      type: "Data",
      title: "The mouse and the human",
      body: "In 1970, two scientists joined a mouse cell to a human cell. Glowing labels, green for mouse proteins and red for human ones, began on separate halves. After 40 minutes at body temperature, the colors were mixed. At low temperature, they stayed apart.",
      transferQuestion:
        "Which part of the fluid mosaic model does this support, and what does the cold tell you?",
      feedback:
        "It supports “fluid,” because proteins drifted from one half to the other. The cold experiment shows that the movement depends on the membrane being loose, since stiff membranes kept the colors apart.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
