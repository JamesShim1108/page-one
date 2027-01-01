import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "The major themes of developmental psychology, and the use of cross-sectional and longitudinal research.",
  minutes: 8,
  learningGoals: [
    "3.1.A Explain how enduring themes inform developmental psychology.",
    "3.1.B Describe the ways cross-sectional and longitudinal research designs inform understanding of behavior and mental processes.",
  ],
  bigIdea:
    "Age brings change, but it is not the only thing that differs between a 10-year-old and a 70-year-old. A good design tells age apart from everything else.",
  context:
    "Unit 3 follows people from before birth to old age, and then asks how they learn. This topic gives you the questions and the methods for the first half.",
  sections: [
    section(
      "three-themes",
      "Three questions that keep coming back.",
      [
        "Developmental psychology studies how people change, and how they stay the same, over the lifespan. Researchers may follow development by age, or they may follow one theme across many ages.",
        table(
          "Three enduring themes",
          ["Theme", "The question it asks"],
          [
            [
              "Stability and change",
              "Which traits last through life, and which ones change?",
            ],
            ["Nature and nurture", "How do heredity and environment work together?"],
            [
              "Continuous and discontinuous",
              "Is development gradual, or does it come in separate stages?",
            ],
          ],
        ),
        "Think of a ramp and a staircase. A child’s vocabulary grows like a ramp, a few words at a time. A stage theory describes a staircase: a child at one step thinks in a different way from a child on the next.",
        sort(
          "Which theme?",
          "Match each research question with the theme it is about.",
          ["Stability and change", "Nature and nurture", "Continuous and discontinuous"],
          [
            [
              "Are shy toddlers still shy at age 30?",
              0,
              "It asks whether a trait lasts.",
            ],
            [
              "Do adopted children resemble their biological parents or their adoptive parents?",
              1,
              "It separates heredity from environment.",
            ],
            [
              "Do children learn to reason little by little, or in sudden jumps?",
              2,
              "It asks about the shape of development.",
            ],
            [
              "Does a person’s sense of humor stay the same with age?",
              0,
              "It asks whether a trait lasts.",
            ],
          ],
        ),
      ],
      "Stability and change asks if. Nature and nurture asks why. Continuous and discontinuous asks how.",
    ),
    section(
      "two-designs",
      "Compare ages at once, or follow the same people.",
      [
        "A cross-sectional study compares people of different ages at one time. A longitudinal study follows the same people and tests them again and again as they get older.",
        table(
          "Two research designs",
          ["Feature", "Cross-sectional", "Longitudinal"],
          [
            [
              "Who is tested",
              "Different people of different ages",
              "The same people at each age",
            ],
            ["Time needed", "Short", "Years or decades"],
            [
              "Main strength",
              "Quick and less costly",
              "Shows how individuals really change",
            ],
            [
              "Main weakness",
              "Differences may come from the cohort",
              "People drop out, and it is slow",
            ],
          ],
        ),
        "A cohort is a group of people born around the same time. Suppose that 70-year-olds score lower than 20-year-olds on a computer task. Age may be the reason. But the older group also grew up without computers. This is a cohort effect.",
        [
          "Neither design is an experiment",
          "Researchers cannot assign people to an age. So both designs show how age is related to behavior, and they do not prove that age is the cause.",
        ],
      ],
      "Cross-sectional: different people, one time. Longitudinal: same people, many times.",
    ),
  ],
  terms: {
    "Developmental psychology":
      "The study of how people change and stay the same over the lifespan.",
    "Stability and change":
      "The question of which traits last through life and which ones change.",
    "Continuous development": "Gradual change, a little at a time.",
    "Discontinuous development": "Change that comes in distinct stages.",
    "Cross-sectional study":
      "A study that compares people of different ages at one time.",
    "Longitudinal study":
      "A study that tests the same people repeatedly over a long period.",
    "Cohort effect":
      "A difference between age groups that comes from when they were born and not from their age.",
  },
  connections: [
    {
      type: "Research skill",
      title: "Look for the cohort",
      body: "When a study compares age groups at one time, ask what else the older group lived through. Schooling, technology, and health care may all differ.",
      transferQuestion:
        "A study in one year finds that 80-year-olds went to school for fewer years than 30-year-olds. Did they lose schooling as they aged?",
      feedback:
        "No. Fewer people went to school for long when the 80-year-olds were young. This is a cohort effect.",
    },
  ],
  sourceIds: ["fiveable-unit-3", "albert-unit-3"],
});
