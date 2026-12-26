import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.3", {
  summary:
    "Income tells you what a country earns. It does not tell you whether its children can read or whether they live to be five.",
  minutes: 8,
  learningGoals: ["SPS-7.C Describe social and economic measures of development."],
  bigIdea:
    "Every measure shows one side of development and hides another, so ask what each one leaves out.",
  context:
    "Tables and maps of these measures appear often in free-response questions. Know which way each one runs.",
  sections: [
    section(
      "money",
      "Measures of money",
      [
        table(
          "Three that look alike",
          ["Measure", "What it counts"],
          [
            ["GDP", "all goods and services made inside a country in a year"],
            [
              "GNP",
              "all that is made by a country’s people and companies, at home or abroad",
            ],
            [
              "GNI per capita",
              "the income of a country’s people and companies, divided by its population",
            ],
          ],
        ),
        "“Per capita” means for each person. Without it, India looks richer than Norway. With it, you can compare how people live.",
        "Averages hide a good deal. If ten people earn $1,000 each and one earns $1 million, the average is about $92,000. For this reason, look at the distribution of income too.",
      ],
      "Divide by the people, and then ask who gets it.",
    ),
    section(
      "hdi",
      "Beyond money: HDI and GII",
      [
        "The Human Development Index joins three things: income, education, and life expectancy. It runs from 0 to 1, and higher is better.",
        "The Gender Inequality Index looks at reproductive health, empowerment, and work. It includes deaths in childbirth, teenage births, seats in parliament, schooling, and jobs. It also runs from 0 to 1, but lower is better, because it measures inequality.",
        [
          "Check the direction",
          "A country with an HDI of 0.95 and a GII of 0.02 does well on both. Students who treat a high GII as good news lose the point.",
        ],
        sort(
          "Good news or bad news?",
          "What does each change suggest about development?",
          ["Development is improving", "Development is getting worse"],
          [
            [
              "Infant mortality falls from 60 to 12.",
              0,
              "Health care and nutrition are better.",
            ],
            [
              "The GII rises from 0.2 to 0.5.",
              1,
              "Inequality between men and women has grown.",
            ],
            [
              "The literacy rate of women goes from 40 to 85 percent.",
              0,
              "Education has spread.",
            ],
            [
              "The HDI falls from 0.7 to 0.6.",
              1,
              "Income, health, or schooling has declined.",
            ],
            [
              "The total fertility rate falls from 6 to 2.5.",
              0,
              "This usually comes with better health and schooling.",
            ],
          ],
        ),
      ],
      "HDI: high is good. GII: low is good.",
    ),
    section(
      "limits",
      "What the numbers miss",
      [
        "In many countries, much of the work is informal. People sell food on the street, clean houses, or farm for themselves, and none of it is taxed or recorded. GDP is therefore lower on paper than in life. It also leaves out unpaid work at home, most of which women do.",
        "National figures hide regions. Northern and southern Italy have one GDP but live quite differently. And growth can be harmful. An oil spill adds to GDP, because people are paid to clean it up.",
      ],
      "Informal work, inequality, and regions are hidden.",
    ),
  ],
  terms: {
    "Gross domestic product":
      "The value of all goods and services made in a country in a year.",
    "Gross national income per capita":
      "The total income of a country’s people and companies, divided by its population.",
    "Human Development Index":
      "A measure from 0 to 1 that combines income, education, and life expectancy.",
    "Gender Inequality Index":
      "A measure from 0 to 1 of the gap between women and men in health, empowerment, and work. A lower value means less inequality.",
    "Informal economy": "Work that is not taxed or recorded by the government.",
    "Infant mortality rate":
      "The number of babies who die before age one for every 1,000 births.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two measures that disagree",
      body: "A country with a great deal of oil has one of the highest incomes in the world. It is only 40th on the Human Development Index.",
      transferQuestion: "How is this possible?",
      feedback:
        "The HDI includes education and life expectancy as well as income. Oil may bring in money that has not been spent on schools and health care, or that goes to a small part of the population. A high income makes development possible but does not guarantee it.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
