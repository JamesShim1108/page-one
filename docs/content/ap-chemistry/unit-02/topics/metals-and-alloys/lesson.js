import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.4", {
  summary: "The electron sea model of metals, and two ways to make an alloy.",
  minutes: 8,
  learningGoals: [
    "2.4.A Represent a metallic solid and/or alloy using a model to show essential characteristics of the structure and interactions present in the substance.",
  ],
  bigIdea:
    "A metal is a lattice of positive ions in a sea of electrons that can move. Adding a second element changes how easily the layers slide.",
  context:
    "Metals bend, and salts crack. The difference comes from where the electrons are.",
  sections: [
    section(
      "electron-sea",
      "Positive ions in a sea of electrons.",
      [
        "Metal atoms give up their valence electrons to the whole solid. What remains is an array of positive ions, surrounded by delocalized electrons that attract all of them.",
        table(
          "What the model explains",
          ["Property", "Reason"],
          [
            [
              "Conducts electricity",
              "Delocalized electrons can move when a voltage is applied",
            ],
            ["Conducts heat", "Moving electrons carry energy through the solid"],
            [
              "Malleable and ductile",
              "Layers of ions can slide, and the electrons still hold them together",
            ],
          ],
        ),
        [
          "Ions and electrons, not atoms",
          "In a drawing of magnesium, label the ions Mg²⁺ and show two electrons for each ion, so that the metal is neutral.",
        ],
      ],
      "Mobile electrons explain why metals conduct and bend.",
    ),
    section(
      "alloys",
      "Alloys: in the gaps, or in place.",
      [
        "An alloy is a mixture that contains a metal and at least one other element, and that keeps metallic properties.",
        image(
          "solids",
          "Four panels. A: an ionic lattice. B: a pure metal, with positive ions and scattered electrons. C: a grid of large atoms with much smaller atoms in some of the gaps. D: a grid in which some atoms are replaced by others of the same size.",
          "Panel B is a pure metal. Panels C and D are alloys, drawn without their electrons. Drawn by Page One.",
          [
            "Which panel could be steel, which is iron with a little carbon? Which could be brass, which is copper and zinc?",
            "C is steel. Carbon atoms are much smaller than iron atoms and fit in the gaps. D is brass. Zinc atoms are about the size of copper atoms and take their places.",
          ],
        ),
        table(
          "Two types of alloys",
          ["Feature", "Interstitial", "Substitutional"],
          [
            ["Added atoms", "Much smaller", "About the same size"],
            ["Where they go", "In the gaps", "In place of some atoms"],
            ["Example", "Steel: carbon in iron", "Brass: zinc in copper"],
          ],
        ),
        "The small atoms in an interstitial alloy keep the layers from sliding, so the alloy is harder and less malleable than the pure metal.",
        sort(
          "Interstitial or substitutional?",
          "Compare the atomic radii.",
          ["Interstitial", "Substitutional"],
          [
            [
              "Boron (85 pm) in iron (126 pm)",
              0,
              "Boron atoms are much smaller, so they fit in the gaps.",
            ],
            ["Nickel (124 pm) in copper (128 pm)", 1, "The radii are nearly equal."],
            [
              "Tin (139 pm) in copper (128 pm)",
              1,
              "The radii are close enough for tin to replace copper.",
            ],
            [
              "Carbon (77 pm) in titanium (147 pm)",
              0,
              "Carbon is about half the size of titanium.",
            ],
          ],
        ),
      ],
      "Much smaller atoms fill gaps. Atoms of similar size take the place of others.",
    ),
  ],
  terms: {
    "Electron sea model":
      "A model of a metal as positive ions surrounded by delocalized valence electrons.",
    Alloy:
      "A mixture of a metal with at least one other element that keeps metallic properties.",
    "Interstitial alloy":
      "An alloy in which small atoms fill the gaps between larger atoms.",
    "Substitutional alloy":
      "An alloy in which atoms of similar size replace some of the atoms of the metal.",
    Malleable: "Able to be hammered or pressed into shape without breaking.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use the radii as evidence",
      body: "When a question gives atomic radii, your reason should use them: “Chromium (128 pm) and iron (126 pm) have similar radii, so chromium atoms can replace iron atoms in the lattice.”",
      transferQuestion: "Why is steel harder than pure iron?",
      feedback:
        "Carbon atoms in the gaps make it harder for the layers of iron atoms to slide past one another.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2", "princeton"],
});
