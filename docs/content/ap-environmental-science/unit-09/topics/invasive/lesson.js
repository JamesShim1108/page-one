import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("9.8", {
  summary:
    "Zebra mussels came to the Great Lakes in the tanks of ships. Nothing there was ready to eat them.",
  minutes: 6,
  learningGoals: [
    "EIN-4.A Explain the environmental problems associated with invasive species and strategies to control them.",
  ],
  bigIdea:
    "An invasive species arrives without its enemies, breeds quickly, and takes what native species need.",
  context: "This topic joins two ideas from Unit 3: generalists and r-selected species.",
  sections: [
    section(
      "why",
      "Why they win",
      [
        table(
          "Traits of a typical invader",
          ["Trait", "Why it helps"],
          [
            ["Generalist", "it can eat many foods and live in many places"],
            ["r-selected", "it has many young, and they grow up fast"],
            ["No natural enemies in the new place", "nothing holds its population down"],
          ],
        ),
        "A new species is not always a problem. Wheat and honeybees came to North America from abroad, and people value them. A species is called invasive when it threatens native species.",
        sort(
          "Likely to become invasive?",
          "Judge each species by its traits.",
          ["More likely", "Less likely"],
          [
            [
              "A snail that eats 40 kinds of plants and lays hundreds of eggs",
              0,
              "It is a generalist with many young.",
            ],
            ["A panda, which eats almost only bamboo", 1, "It is a specialist."],
            [
              "A vine that grows 30 cm a day in most soils",
              0,
              "Kudzu grows like this in the southeastern United States.",
            ],
            [
              "A whale that has one calf every three years",
              1,
              "It is K-selected, so its population grows slowly.",
            ],
          ],
        ),
      ],
      "Generalist, fast to breed, and free of enemies.",
    ),
    section(
      "harm",
      "What they do",
      [
        "Zebra mussels filter so much plankton from the water that little is left for young fish. They also grow over native mussels and block water pipes. Kudzu covers trees and keeps light from them. Burmese pythons, once kept as pets, have eaten most of the small mammals in parts of the Everglades.",
      ],
      "They outcompete, smother, or eat native species.",
    ),
    section(
      "control",
      "How to control them",
      [
        table(
          "Methods, with a limit for each",
          ["Method", "Example", "Limit"],
          [
            [
              "Prevention",
              "treat ballast water, and wash boats",
              "has to be done every time",
            ],
            [
              "Physical removal",
              "trap pythons, or pull weeds",
              "takes a great deal of labor",
            ],
            ["Chemicals", "spray an herbicide on kudzu", "can harm native species"],
            [
              "Biological control",
              "bring in an insect that eats only the invader",
              "the new species may become a problem too",
            ],
          ],
        ),
        [
          "Be specific",
          "“Remove them” earns nothing. Name an action and say how it stops the spread: “Inspect and wash boats, so that mussels are not carried to other lakes.”",
        ],
      ],
      "Prevention is the cheapest.",
    ),
  ],
  terms: {
    "Invasive species":
      "A species that lives outside its normal range and threatens native species.",
    "Native species": "A species that lives in a place naturally.",
    "Ballast water": "Water that ships carry for balance and let out in other ports.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Propose and explain",
      body: "A thorny shrub from Asia is spreading over a prairie and shading out native flowers.",
      transferQuestion:
        "Propose one way to control it, explain how it works, and give one risk.",
      feedback:
        "Volunteers could cut the shrubs and dig out the roots, so that they cannot grow back, and native flowers would get light again. It takes a great deal of labor, and digging disturbs the soil, which may let new weeds sprout.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
