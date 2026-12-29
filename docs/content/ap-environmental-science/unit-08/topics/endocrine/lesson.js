import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("8.3", {
  summary:
    "Some chemicals do not poison an animal. They send its body the wrong message.",
  minutes: 4,
  learningGoals: [
    "STB-3.C Describe endocrine disruptors.",
    "STB-3.D Describe the effects of endocrine disruptors on ecosystems.",
  ],
  bigIdea:
    "An endocrine disruptor imitates or blocks a hormone, so growth and reproduction go wrong.",
  context: "This is a short topic. Learn the definition, two sources, and two effects.",
  sections: [
    section(
      "signal",
      "The wrong message",
      [
        "Hormones are chemical messages that tell a body how to grow and when to breed. The glands that make them form the endocrine system. An endocrine disruptor can fit into the same place as a hormone, or keep the real one out.",
        table(
          "Sources",
          ["Chemical", "Where it comes from"],
          [
            ["Atrazine", "a herbicide used on corn"],
            ["DDT", "an insecticide, now banned in many countries"],
            ["BPA", "some hard plastics and the lining of cans"],
            ["Hormones in medicines", "sewage, because most plants cannot remove them"],
          ],
        ),
      ],
      "It imitates a hormone or blocks one.",
    ),
    section(
      "effects",
      "What goes wrong",
      [
        "Male fish below some sewage plants have begun to make eggs. Elsewhere, scientists have found too many females and too few males. With fewer pairs that can breed, the population shrinks. Other effects are birth defects and problems of development.",
        sort(
          "Endocrine disruptor or not?",
          "What does each case show?",
          ["Endocrine disruption", "Another problem"],
          [
            [
              "Male frogs near corn fields grow eggs.",
              0,
              "A herbicide may be acting like a hormone.",
            ],
            ["Fish suffocate after an algal bloom.", 1, "This is a lack of oxygen."],
            [
              "Alligators in a polluted lake cannot reproduce normally.",
              0,
              "Their hormones have been disturbed.",
            ],
            [
              "A turtle chokes on a plastic bag.",
              1,
              "This is a blockage and not a chemical message.",
            ],
          ],
        ),
        [
          "Name the system",
          "An answer such as “it harms fish” is too vague. Say that the chemical interferes with hormones, and then name the effect, such as fewer males.",
        ],
      ],
      "Birth defects, odd development, unbalanced sexes.",
    ),
  ],
  terms: {
    "Endocrine system": "The glands that make hormones.",
    Hormone:
      "A chemical message that controls growth, reproduction, and other processes.",
    "Endocrine disruptor": "A chemical that interferes with the hormones of an animal.",
    Atrazine: "A herbicide that can act as an endocrine disruptor.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Propose a solution",
      body: "Fish below a sewage plant show signs of endocrine disruption from medicines in the water.",
      transferQuestion: "Describe one thing that people in the town could do to help.",
      feedback:
        "They could take unused medicines to a pharmacy and not flush them, so less would reach the river. The town could also add a treatment step, such as ozone or carbon filters, that removes them.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
