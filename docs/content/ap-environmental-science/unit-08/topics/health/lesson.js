import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("8.14", {
  summary:
    "Why it is difficult to establish a causal link between pollutants and human health problems.",
  minutes: 5,
  learningGoals: [
    "EIN-3.C Identify sources of human health issues that are linked to pollution.",
  ],
  bigIdea:
    "Some diseases have a clear cause in pollution. For most, it is hard to prove, because people meet many pollutants at once.",
  context:
    "Learn three pairs of disease and cause, and be ready to say why proof is difficult.",
  sections: [
    section(
      "pairs",
      "Three pairs to know",
      [
        table(
          "Disease and cause",
          ["Health problem", "Linked to"],
          [
            ["Dysentery", "untreated sewage in streams and rivers"],
            ["Mesothelioma, a rare cancer", "asbestos fibers"],
            ["Trouble with breathing and weak lungs", "ozone near the ground"],
          ],
        ),
        sort(
          "Which pollutant?",
          "Match each case with the likely cause.",
          ["Untreated sewage", "Asbestos", "Ozone"],
          [
            [
              "A retired builder who once installed insulation has a rare cancer.",
              1,
              "Old insulation often held asbestos.",
            ],
            [
              "Children in a town with no sewage plant have severe diarrhea.",
              0,
              "They drink water with pathogens from human waste.",
            ],
            [
              "Asthma attacks rise on hot, sunny afternoons in a city.",
              2,
              "Ozone peaks at that time.",
            ],
            [
              "Shipyard workers become ill 40 years after they handled fibers.",
              1,
              "Mesothelioma can take decades to appear.",
            ],
          ],
        ),
      ],
      "Sewage: dysentery. Asbestos: mesothelioma. Ozone: lungs.",
    ),
    section(
      "proof",
      "Why proof is hard",
      [
        "A person may breathe smog, smoke, eat fish with mercury, and work with solvents, all in the same year. If that person falls ill, which one was to blame? People also move, and some diseases take decades to appear. And scientists cannot give people poison to see what happens.",
        table(
          "What scientists can do",
          ["Method", "Limit"],
          [
            [
              "Compare groups with high and low exposure",
              "the groups may differ in other ways",
            ],
            ["Test animals or cells", "people may react differently"],
            ["Follow the same people for many years", "it is slow and costly"],
          ],
        ),
        [
          "Correlation is not cause",
          "Suppose that people near a factory have more lung disease. They may also smoke more. A good study compares people who are alike except for where they live.",
        ],
      ],
      "Many exposures, long delays, no experiments on people.",
    ),
  ],
  terms: {
    Dysentery:
      "A disease of the intestines, with severe diarrhea, caused by water that is polluted with sewage.",
    Mesothelioma: "A cancer that is caused mainly by asbestos.",
    Exposure: "Contact with a substance by breathing, eating, drinking, or touching it.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Improve the study",
      body: "Researchers find that 12 of 100 people near a landfill have asthma, and 7 of 100 people in a rich suburb do. They conclude that the landfill causes asthma.",
      transferQuestion:
        "What is the weakness of the study, and how could it be improved?",
      feedback:
        "The two groups may differ in other ways, such as traffic, smoking, or old housing. The researchers should compare people with similar income, age, and habits who live near the landfill and far from it, and use a larger sample.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
