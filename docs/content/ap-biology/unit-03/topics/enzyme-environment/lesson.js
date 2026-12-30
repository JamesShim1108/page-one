import { graph, image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary:
    "How temperature, pH, concentration, and inhibitors affect the rate of enzyme activity.",
  minutes: 8,
  learningGoals: [
    "3.2.A Explain how changes to the structure of an enzyme may affect its function.",
    "3.2.B Explain how the cellular environment affects enzyme activity.",
  ],
  bigIdea:
    "Whatever changes an enzyme’s shape, or blocks its active site, changes how fast it works.",
  context:
    "This topic is a favorite for data questions. Ask of every graph: why does it go up, and why does it stop?",
  sections: [
    section(
      "temperature-ph",
      "Temperature and pH.",
      [
        "As it gets warmer, molecules move faster, and enzymes meet their substrates more often. The rate goes up. But past a certain point, the bonds that hold the enzyme in shape begin to break. The enzyme is denatured: it loses its shape, the substrate no longer fits, and the rate falls quickly.",
        "A pH that is too high or too low also denatures an enzyme, because it changes the charges that hold the shape together. Each enzyme has an optimum. Pepsin works in the stomach at about pH 2. Trypsin works in the small intestine at about pH 8.",
        [
          "Unfolded, not cut up",
          "Denaturing breaks the weak bonds that hold the fold. It does not break the peptide bonds of the chain. Sometimes the enzyme can fold again when the conditions return to normal.",
        ],
      ],
      "Faster up to the optimum, and then the shape is lost.",
    ),
    section(
      "concentration",
      "How much substrate?",
      [
        "With more substrate, the active sites are filled more often, so the rate goes up. When nearly every site is busy, the rate levels off. The enzyme is saturated.",
        graph(
          "Add an inhibitor",
          "Rate against the amount of substrate. The dashed curve, with no inhibitor, rises and levels off near 10. The solid curve has a competitive inhibitor. A slider changes the amount of the inhibitor. With more of it, the curve rises more slowly but still heads toward 10.",
          [0, 40],
          [0, 12],
          {
            axisLabels: { x: "substrate", y: "rate" },
            ticks: { x: 10, y: 2 },
            sliders: [
              {
                name: "I",
                label: "Competitive inhibitor",
                min: 0,
                max: 8,
                step: 1,
                value: 3,
              },
            ],
            functions: [
              { expr: "10*x/(x + 2*(1 + I))" },
              { expr: "10*x/(x + 2)", dashed: true },
            ],
          },
        ),
      ],
      "A plateau means that the active sites are full.",
    ),
    section(
      "inhibitors",
      "Two kinds of inhibitors.",
      [
        image(
          "inhibitors",
          "Three enzymes. First, normal: the substrate sits in the active site. Second, competitive: an inhibitor with a similar shape sits in the active site, and the substrate is shut out. Third, noncompetitive: an inhibitor is bound at another place, and the active site has changed shape, so the substrate does not fit.",
          "Look at where each inhibitor binds.",
          [
            "In which case would it help to add a great deal more substrate?",
            "In the competitive case. The substrate and the inhibitor want the same place, so if there is much more substrate, it wins most of the time. In the noncompetitive case, the site itself is changed.",
          ],
        ),
        table(
          "Compare",
          ["Question", "Competitive", "Noncompetitive"],
          [
            [
              "Where does it bind?",
              "The active site",
              "An allosteric site, somewhere else",
            ],
            ["What does it do?", "Blocks the substrate", "Changes the enzyme’s shape"],
            ["Does more substrate help?", "Yes", "No"],
          ],
        ),
        sort(
          "What is slowing the enzyme?",
          "Choose the best label.",
          ["Denatured", "Competitive", "Noncompetitive"],
          [
            [
              "An egg white turns solid in a hot pan.",
              0,
              "Heat has unfolded the proteins.",
            ],
            [
              "A drug that is shaped like the substrate fills the active site.",
              1,
              "They compete for one place.",
            ],
            [
              "The final product of a pathway binds to the first enzyme, away from its active site.",
              2,
              "It binds at an allosteric site. This lets a cell stop when it has enough.",
            ],
            [
              "Vinegar keeps pickles from spoiling.",
              0,
              "The acid destroys the shape of enzymes in bacteria.",
            ],
          ],
        ),
      ],
      "Same place, or a different place?",
    ),
  ],
  terms: {
    Denaturation: "The loss of a protein’s shape, and so of its function.",
    Optimum: "The temperature or pH at which an enzyme works fastest.",
    "Competitive inhibitor":
      "A molecule that binds to the active site and keeps the substrate out.",
    "Noncompetitive inhibitor":
      "A molecule that binds away from the active site and changes the enzyme’s shape.",
    "Allosteric site":
      "A place on an enzyme, away from the active site, where a molecule can bind and change the enzyme.",
    Saturation: "The state in which all of the active sites are in use.",
  },
  connections: [
    {
      type: "Medicine",
      title: "Treating one poison with another",
      body: "Methanol, found in some antifreeze, is not very harmful itself. An enzyme in the liver turns it into something that can blind or kill. Doctors may treat the patient with a drug that fills the active site of this enzyme.",
      transferQuestion:
        "Which kind of inhibitor is the drug, and how does it protect the patient?",
      feedback:
        "It is a competitive inhibitor. While the drug is in the active site, methanol cannot bind, so little of the harmful product is made. The body has time to get rid of the methanol unchanged.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
