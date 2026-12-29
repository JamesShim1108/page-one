// Original Page One lesson for CED Topic 8.9.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.9", {
  summary:
    "In 1965 alone, Congress created Medicare, passed the Voting Rights Act, and rewrote the immigration laws. It was the high tide of American liberalism.",
  minutes: 9,
  goals: [
    "Explain the aims and the main laws of the Great Society.",
    "Explain the causes and effects of the Immigration Act of 1965.",
    "Weigh what the program did and did not do.",
  ],
  bigIdea:
    "Lyndon Johnson believed that a rich nation could end poverty and discrimination by law. Much of what he built is still here, and so is the argument about it.",
  context:
    "Compare the Great Society with the New Deal whenever you can. Graders see the comparison often, so be exact about one likeness and one difference.",
  sections: [
    section(
      "the-program",
      "The program",
      ["PCE", "SOC"],
      [
        sort(
          "What was the target?",
          "Match each law with its main goal.",
          ["Health", "Education", "Poverty", "Discrimination"],
          [
            [
              "Medicare pays hospital bills for people over sixty-five.",
              0,
              "Half of older Americans had had no health insurance.",
            ],
            [
              "Head Start prepares poor children for school.",
              1,
              "It also gave them meals and medical care.",
            ],
            [
              "Food stamps help families to buy groceries.",
              2,
              "The program is now called SNAP.",
            ],
            [
              "The Civil Rights Act opens restaurants and jobs to all.",
              3,
              "It was passed in 1964, in the first year of Johnson’s presidency.",
            ],
            [
              "Medicaid covers people with low incomes.",
              0,
              "The states and Washington share the cost.",
            ],
          ],
        ),
        "Johnson had taught poor Mexican American children in Texas as a young man, and he had started in politics under the New Deal. In 1964, he won a huge victory over Barry Goldwater, and it gave him the votes in Congress to act fast.",
      ],
      "Laws on health, schools, poverty, and rights came in a rush.",
    ),
    section(
      "immigration-1965",
      "A new immigration law",
      ["MIG", "PCE"],
      [
        "Since the 1920s, quotas had favored people from northern and western Europe. To leaders of the 1960s, who were trying to end segregation at home and win friends in Asia and Africa, this had become hard to defend. The act of 1965 ended the national quotas. Most places went to relatives of citizens and residents, and some went to people with needed skills. For the first time, there was also a limit on immigration from the Western Hemisphere.",
        "Johnson said that the bill was “not a revolutionary bill.” He was wrong. Supporters had expected more people from Italy and Greece. Instead, most of the newcomers came from Mexico, the Philippines, Korea, India, and other nations of Latin America and Asia.",
      ],
      "The law ended the quotas of 1924 and changed who came.",
    ),
    section(
      "limits",
      "Did it work?",
      ["PCE", "WXT"],
      [
        table(
          "Two columns of evidence",
          ["What it did", "What it did not do"],
          [
            [
              "Poverty fell from about 19 percent in 1964 to about 12 percent in 1969",
              "Millions remained poor, above all in cities and on reservations",
            ],
            [
              "Older Americans gained health care",
              "It did not cover working people under sixty-five",
            ],
            [
              "Hospitals in the South were integrated in order to receive Medicare money",
              "Housing and schools in the North stayed divided",
            ],
          ],
        ),
        "The war in Vietnam took money and trust. Conservatives said that the programs cost too much and made people depend on the government. Some people on the left said that they did too little. Both kinds of critics grew stronger after 1966.",
      ],
      "The results were real and incomplete, and the war drained support.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "One hundred years of a question",
      body: "In 1887, President Cleveland said that the government should not support the people. In 1935, Congress passed the Social Security Act. In 1965, it added Medicare.",
      transferQuestion: "What changed between 1887 and 1965, and what stayed the same?",
      feedback:
        "The change is large: the government came to accept a duty to protect people from old age, sickness, and hunger. The argument is the continuity. In 1887, in 1935, and in 1965, critics warned that help from Washington would weaken character and freedom.",
      links: [
        { topicId: "apush-7-10", sectionId: "three-rs", label: "Review the New Deal" },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8", "johnson-1964"],
});
