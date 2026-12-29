import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.2", {
  summary:
    "Selection sees what an organism does and never what its genes say. Three curves show what it can do to a population.",
  minutes: 8,
  learningGoals: [
    "7.2.A Describe the importance of phenotypic variation in a population.",
    "7.2.B Explain how variation in molecules within cells connects to the fitness of an organism.",
  ],
  bigIdea:
    "The environment acts on phenotypes. Whether a trait helps or harms depends on where and when.",
  context:
    "The last lesson gave you the argument. This one looks at how the environment pushes, and in which direction.",
  sections: [
    section(
      "pressure",
      "The environment pushes",
      [
        "Anything that makes some phenotypes do better than others is a selective pressure. It may be a predator, a disease, a drought, or a poison sprayed on a field.",
        table(
          "Percent of people who live to be adults (made up for practice)",
          ["Genotype", "With malaria", "Without malaria"],
          [
            ["AA", "84%", "96%"],
            ["AS (one sickle allele)", "94%", "96%"],
            ["SS (sickle cell disease)", "18%", "20%"],
          ],
        ),
        "Two copies of the sickle allele cause a serious disease everywhere. One copy protects against malaria. So where malaria is common, people with one copy do best, and they pass the allele on. Where there is no malaria, there is no benefit, and the allele becomes rare.",
      ],
      "Ask: helpful where?",
    ),
    section(
      "shapes",
      "Three shapes",
      [
        image(
          "selection-modes-named",
          "Three graphs of the number of individuals against a trait, from small to large. A dashed curve shows the population before selection. In panel A, one extreme does best, and the curve moves to the right. In panel B, the middle does best, and the curve becomes narrower. In panel C, both extremes do best, and the curve has two peaks.",
          "Dashed: before selection. Solid: after. Original drawing by Page One.",
          [
            "Which panel would you expect for the weight of human babies at birth?",
            "Panel B. Very small and very large babies have had more trouble surviving, so the middle is favored.",
          ],
        ),
        table(
          "What to call them",
          ["Panel", "Name", "Who does best"],
          [
            ["A", "directional", "one extreme"],
            ["B", "stabilizing", "the middle"],
            ["C", "disruptive", "both extremes"],
          ],
        ),
        sort(
          "Name the pattern",
          "Which kind of selection is it?",
          ["Directional", "Stabilizing", "Disruptive"],
          [
            [
              "Light and dark crabs both hide well, and medium ones are eaten.",
              2,
              "Both ends are favored.",
            ],
            [
              "As a climate warms, plants that flower earlier leave more seeds.",
              0,
              "One extreme is favored.",
            ],
            [
              "Birds that lay a medium number of eggs raise the most young.",
              1,
              "Too few is a waste, and too many cannot be fed.",
            ],
            [
              "Each year, more insects survive a poison.",
              0,
              "The population moves toward resistance.",
            ],
          ],
        ),
      ],
      "Shift, squeeze, or split.",
    ),
    section(
      "molecules",
      "Variety inside a cell",
      [
        "Variation is not only about looks. A plant with two kinds of chlorophyll can use more colors of light than a plant with one. Some fish in the Antarctic make a set of proteins that keep ice from forming in their blood. Having more kinds of a molecule, or the right kind, can let an organism live where others cannot.",
        [
          "Remember the order",
          "The cold did not make the genes. Fish that happened to have them survived the cold.",
        ],
      ],
      "A different molecule can mean a different place to live.",
    ),
  ],
  terms: {
    "Selective pressure":
      "Something in the environment that makes some phenotypes do better than others.",
    "Directional selection": "Selection that favors one extreme of a trait.",
    "Stabilizing selection": "Selection that favors the middle of a trait.",
    "Disruptive selection": "Selection that favors both extremes of a trait.",
  },
  connections: [
    {
      type: "Look back",
      title: "Why the sickle allele persists",
      body: "In Unit 6, you saw that whether a mutation is helpful depends on the environment.",
      transferQuestion:
        "What would you expect to happen to the sickle allele if malaria were wiped out? How fast?",
      feedback:
        "It would become less common, because people with one copy would no longer have an advantage. It would be slow. Most copies are in people with only one, who are healthy, so selection hardly touches them.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
