import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.4", {
  summary:
    "When a country industrializes, women enter the factories. The question is what they are paid when they get there.",
  minutes: 6,
  learningGoals: [
    "SPS-7.D Explain how and to what extent changes in economic development have contributed to gender parity.",
  ],
  bigIdea:
    "Development opens doors for women, but it does not by itself make the rooms equal.",
  context:
    "Look for the words “to what extent” in the learning objective. They ask for a yes and a no.",
  sections: [
    section(
      "change",
      "What changes",
      [
        "In farming societies, most women work hard without pay. As a country industrializes, many take jobs in factories, and later in offices, schools, and hospitals. They earn their own money, marry later, and have fewer children. Their daughters stay in school longer.",
        "The clothing industry of Bangladesh is a common example. For decades, most of its workers have been women, many from villages. The wages gave them more say at home. The conditions could be terrible. In 2013, a building that held clothing factories, Rana Plaza, collapsed and killed more than 1,100 people.",
      ],
      "Paid work, later marriage, fewer children.",
    ),
    section(
      "gaps",
      "What does not",
      [
        "More women at work does not mean equal work. Three gaps remain in nearly every country.",
        table(
          "Three gaps",
          ["Gap", "What it looks like"],
          [
            ["Wages", "women earn less than men on average, often even in similar jobs"],
            [
              "Opportunity",
              "fewer women are managers, engineers, or members of parliament",
            ],
            ["Unpaid work", "women do most of the cooking, cleaning, and care at home"],
          ],
        ),
        sort(
          "Parity or gap?",
          "Does each fact show progress toward parity or a gap that remains?",
          ["Progress toward parity", "A gap that remains"],
          [
            [
              "As many girls as boys now finish high school.",
              0,
              "Education is equal by this measure.",
            ],
            [
              "Women hold 9 percent of the seats in parliament.",
              1,
              "Few women make the laws.",
            ],
            [
              "Women work two more hours a day than men at home without pay.",
              1,
              "Unpaid work is shared unequally.",
            ],
            [
              "A new law lets women open bank accounts in their own names.",
              0,
              "A legal barrier is gone.",
            ],
            [
              "Most factory workers are women, and most managers are men.",
              1,
              "The jobs are different, and so is the pay.",
            ],
          ],
        ),
      ],
      "Pay, positions, and unpaid work.",
    ),
    section(
      "loans",
      "Small loans",
      [
        "A microloan is a very small loan to a person whom a bank would turn away. The Grameen Bank in Bangladesh made the idea famous, and most of its borrowers have been women. The money might buy a sewing machine or a goat.",
        "The course description says that microloans have helped women to create small businesses that improved standards of living. Studies that compare villages with and without the loans have found smaller effects, and some borrowers fall into debt. On the exam, give the benefit first, and add the limit if you are asked for one.",
      ],
      "A start for some, and not a cure for poverty.",
    ),
  ],
  terms: {
    "Gender parity":
      "Equality between women and men, for example in pay, schooling, or jobs.",
    "Wage gap": "The difference between the average pay of men and of women.",
    "Labor-market participation":
      "The share of people who have paid work or are looking for it.",
    Microloan:
      "A very small loan to a person with little money, often to start a business.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "To what extent",
      body: "A question asks you to explain the extent to which economic development has contributed to gender parity.",
      transferQuestion: "What two parts does a good answer need?",
      feedback:
        "One sentence on what has improved and why, and one on what has not. “Industrialization has given many women in Bangladesh paid work and more say in their families. However, they are usually paid less than men and seldom become managers, so parity is not complete.”",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
