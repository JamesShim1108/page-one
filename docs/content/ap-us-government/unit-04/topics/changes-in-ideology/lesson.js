import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.3", {
  summary:
    "Do people change because they grow older, or because of when they were born? Both, and the exam wants you to tell them apart.",
  minutes: 6,
  learningGoals: [
    "4.3.A Explain how generational and life-cycle effects influence political socialization and ideology.",
  ],
  bigIdea:
    "A generational effect stays with a group for life. A life-cycle effect comes to each person at a certain stage.",
  context:
    "This is a common multiple-choice trap. Read the question for one clue: does it follow a group born at one time, or a stage that everyone passes through?",
  sections: [
    section(
      "two-effects",
      "Born then, or this old now?",
      [
        table(
          "Two kinds of change",
          ["Part", "Generational effect", "Life-cycle effect"],
          [
            [
              "Cause",
              "Something big that a group lived through when it was young",
              "A stage of life, such as school, work, children, or retirement",
            ],
            [
              "Who changes",
              "One age group, and it carries the effect with it",
              "Each person who reaches that stage",
            ],
            [
              "Example",
              "People who grew up in the Great Depression saved money and valued Social Security all their lives.",
              "People who retire care more about Medicare, whatever year they were born.",
            ],
          ],
        ),
        image(
          "two-effects",
          "Two panels. In the top panel, generational effect, one group of three people is touched by a lightning bolt labeled big event at age 20 and has a mark that stays with them at age 40 and at age 70. In the lower panel, life-cycle effect, three different groups, born in 1950, 1970, and 1990, each gain the same mark when they reach the stage labeled buys a home.",
          "Above, one group carries a mark for life. Below, each group gets the same mark when its turn comes.",
          [
            "People born in 1950, 1970, and 1990 all began to care about property taxes in their thirties. Which panel is this?",
            "The lower one. Three generations did the same thing at the same stage, so it is a life-cycle effect.",
          ],
        ),
        [
          "A question to ask yourself",
          "Will today’s 20-year-olds think this way when they are 60? If yes, it is generational. If they will think as today’s 60-year-olds do, it is life cycle.",
        ],
      ],
      "Generation: when you were born. Life cycle: where you are in life.",
    ),
    section(
      "sort-them",
      "Try it.",
      [
        sort(
          "Which effect is it?",
          "Look for the cause of the change.",
          ["Generational", "Life cycle"],
          [
            [
              "People who were teenagers during the attacks of September 11, 2001, still rank national security high.",
              0,
              "One group shared the event and kept its mark.",
            ],
            [
              "A man starts to vote in school board elections when his first child begins school.",
              1,
              "Becoming the parent of a student changed him.",
            ],
            [
              "People in every decade vote more often as they pass age 30.",
              1,
              "It happens to each group at the same age.",
            ],
            [
              "Adults who looked for their first jobs in the recession of 2008 still trust banks less than others do.",
              0,
              "A shared hard time marked one group.",
            ],
            [
              "A woman begins to follow news about Medicare in the year that she turns 64.",
              1,
              "Age brought the issue to her.",
            ],
          ],
        ),
        "Real polls often mix the two. If older people vote more than younger people, a single poll cannot say why. You need polls from many years, so that you can follow the same group as it ages.",
      ],
      "One poll shows a gap. Many years of polls show its cause.",
    ),
  ],
  terms: {
    "Political ideology":
      "A connected set of beliefs about what government should and should not do.",
    "Generational effect":
      "A lasting change in the views of people who were young at the same time and shared an experience.",
    "Life-cycle effect": "A change in views that comes with a stage of life.",
    Generation: "People who were born during the same span of years.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "What will happen next?",
      body: "In a poll this year, 70% of people aged 18 to 29 support a policy, and 40% of people over 65 do. A writer says, “In 40 years, most older people will support it.”",
      transferQuestion:
        "Which effect does the writer assume? What if the other one is at work?",
      feedback:
        "The writer assumes a generational effect: today’s young people will keep their view. If it is a life-cycle effect, they will change as they age, and older people in 40 years may think much as older people do now.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
