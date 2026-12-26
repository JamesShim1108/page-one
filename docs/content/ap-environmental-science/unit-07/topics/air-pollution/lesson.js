import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.1", {
  summary:
    "Some pollutants come out of a pipe. Others are made in the sky from what came out of the pipe.",
  minutes: 7,
  learningGoals: ["STB-2.A Identify the sources and effects of air pollutants."],
  bigIdea:
    "For each pollutant, know where it comes from, what it does, and whether it is primary or secondary.",
  context:
    "“It causes pollution” earns nothing on this exam. Name the pollutant, name its source, and name one harm.",
  sections: [
    section(
      "types",
      "Primary or secondary",
      [
        "A primary pollutant leaves its source ready to do harm, such as carbon monoxide from a car. A secondary pollutant forms in the air when primary pollutants react with sunlight, water, or oxygen. Ozone near the ground and sulfuric acid are secondary.",
        sort(
          "Primary or secondary?",
          "Sort each pollutant.",
          ["Primary", "Secondary"],
          [
            [
              "Carbon monoxide from a car",
              0,
              "It comes straight out of the exhaust pipe.",
            ],
            [
              "Ozone near the ground",
              1,
              "It forms when nitrogen oxides and VOCs react in sunlight. Nothing emits it directly.",
            ],
            [
              "Sulfur dioxide from a coal plant",
              0,
              "It leaves the chimney in this form.",
            ],
            ["Sulfuric acid in rain", 1, "It forms from sulfur dioxide in the air."],
            [
              "Soot from a diesel truck",
              0,
              "Soot is a particulate that comes from the engine.",
            ],
          ],
        ),
        [
          "The usual mistake",
          "Ozone is the one to watch. No car or factory gives it off. It is always secondary.",
        ],
      ],
      "Out of a pipe, or made in the air?",
    ),
    section(
      "list",
      "The main pollutants",
      [
        image(
          "china-haze",
          "A satellite image. Gray haze covers a wide plain and hides the land. Brown mountains to the north and west are clear.",
          "Haze over eastern China in December 2013. NASA, public domain.",
          [
            "Why is the plain gray and the mountains clear?",
            "The cities, factories, and power plants are on the plain. The mountains hold the dirty air in place, so it does not spread.",
          ],
        ),
        table(
          "Source and harm",
          ["Pollutant", "Main sources", "Harm"],
          [
            [
              "Carbon monoxide (CO)",
              "engines and stoves",
              "keeps blood from carrying oxygen",
            ],
            [
              "Nitrogen oxides (NOₓ)",
              "engines and power plants",
              "lead to smog and acid rain",
            ],
            [
              "Sulfur dioxide (SO₂)",
              "coal and diesel fuel",
              "leads to acid rain and harms lungs",
            ],
            ["Particulates (PM)", "smoke, dust, and soot", "damage lungs and heart"],
            [
              "Lead",
              "once in gasoline and paint",
              "harms the brain, most of all in children",
            ],
            [
              "Ozone (O₃) near the ground",
              "forms from NOₓ and VOCs",
              "irritates lungs and hurts plants",
            ],
          ],
        ),
        "Burning coal also releases carbon dioxide and toxic metals such as mercury.",
      ],
      "Pollutant, source, harm: say all three.",
    ),
    section(
      "law",
      "A law that worked",
      [
        "The Clean Air Act lets the Environmental Protection Agency (EPA) set limits for common pollutants. Under this law, lead was taken out of gasoline for cars, and the amount of lead in the air fell dramatically. This is one of the best examples of a law that solved an environmental problem.",
      ],
      "Clean Air Act: lead out of fuel, lead out of the air.",
    ),
  ],
  terms: {
    "Primary pollutant": "A pollutant that is released directly from a source.",
    "Secondary pollutant": "A pollutant that forms in the air from other pollutants.",
    "Particulate matter":
      "Tiny bits of solid or liquid in the air, such as soot and dust.",
    "Clean Air Act": "The U.S. law that lets the EPA set limits for air pollutants.",
    "Nitrogen oxides (NOₓ)": "Gases that form when fuel burns at high temperature.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Make the answer complete",
      body: "A student writes, “Coal plants cause pollution that is bad for people.”",
      transferQuestion: "Rewrite the sentence so that it would earn a point.",
      feedback:
        "Coal plants release sulfur dioxide, which irritates the lungs and can make asthma worse. The new sentence names the pollutant, the source, and a specific effect.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7", "nasa-haze"],
});
