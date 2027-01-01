import { bank as build, question, stimulus, table } from "../../../kit.js";

const work = stimulus(
  table(
    "Women and paid work (made up for practice)",
    ["Country", "Women who work for pay", "Women’s pay as a share of men’s"],
    [
      ["G", "29%", "62%"],
      ["H", "71%", "84%"],
    ],
  ),
);

export const bank = build("7.4", [
  question(
    "change",
    2,
    "easy",
    "How does the paid work of women usually change as a country industrializes?",
    [
      ["Fewer women work for wages than ever before", "The number usually rises."],
      ["More women work for wages in factories and offices", null],
      [
        "Women take over all of the jobs in heavy industry",
        "Men hold most of these jobs.",
      ],
      [
        "Women are no longer needed for any work on farms or at home",
        "Much of this work continues.",
      ],
    ],
    "A",
    "In Bangladesh, most of the workers in the clothing factories have been women.",
    "Where are the new jobs, and who takes them?",
  ),
  question(
    "gaps",
    3,
    "easy",
    "What is a wage gap?",
    [
      ["The time between two paydays", "This is a pay period."],
      ["The difference in price between two shops", "This concerns goods."],
      ["The money that a worker is able to save each month", "This is savings."],
      ["The difference between what men and women earn", null],
    ],
    "C",
    "It exists in countries at every level of development, though its size varies.",
    "Whose wages are being compared?",
  ),
  question(
    "loans",
    1,
    "easy",
    "What is a microloan?",
    [
      ["A very small loan to someone who is poor", null],
      ["A gift from one government to another", "This is foreign aid."],
      ["A loan that never has to be paid back", "It must be repaid."],
      ["A loan that is made only to very large banks", "“Micro” means very small."],
    ],
    "B",
    "It may pay for a sewing machine, a cow, or goods to sell.",
    "Consider the first part of the word.",
  ),
  question(
    "gaps",
    3,
    "medium",
    "What does the table show?",
    [
      ["Women have full equality in both countries", "They earn less in both."],
      ["Men do not work for wages in Country G", "The table does not say this."],
      ["More women work in Country H, but a gap remains", null],
      [
        "Women in Country G earn more than the men there",
        "They earn 62 percent as much.",
      ],
    ],
    "A",
    "71 percent of the women in Country H work for pay, but they earn only 84 percent of what men do.",
    "Consider both columns before you decide.",
    work,
  ),
  question(
    "change",
    2,
    "medium",
    "Which change is usually associated with increased education for girls?",
    [
      ["Women marry at a younger age", "They usually marry later."],
      ["More babies die in their first year", "Infant mortality usually falls."],
      ["Women have less say at home", "They usually have more."],
      ["Women have fewer children", null],
    ],
    "C",
    "Women who remain in school often marry later, earn more, and choose smaller families.",
    "Recall what you learned about birth rates in Unit 2.",
  ),
  question(
    "loans",
    2,
    "medium",
    "Why have some experts criticized microloans?",
    [
      [
        "They are given only to men in cities",
        "Many are given to women in the countryside.",
      ],
      ["High interest can lead to debt", null],
      ["No one has ever paid one back", "Most are paid back."],
      ["They are too large for a small business", "They are very small."],
    ],
    "D",
    "Many women have gained from them. Studies find that the average effect on income is small.",
    "What happens when the business that the loan paid for does badly?",
  ),
  question(
    "gaps",
    5,
    "hard",
    "A country has the same share of women and men in paid work. What additional information is needed to determine whether it has gender parity?",
    [
      ["The number of people who live in its capital", "This is not related to parity."],
      ["The average age of its men", "This would not show parity."],
      ["Whether women have the same pay and types of jobs", null],
      [
        "Whether its economy is larger than those of its neighbors",
        "Size does not show parity.",
      ],
    ],
    "A",
    "Women may have jobs with lower pay and less chance to lead. Equal numbers are not the same as equal chances.",
    "Is having a job the same as having an equal job?",
  ),
  question(
    "change",
    2,
    "hard",
    "A new factory hires 3,000 young women from villages. Which of the following statements describes the most likely results?",
    [
      ["They gain income, but may face low pay and poor conditions", null],
      ["They gain full equality within a year", "Change is much slower than this."],
      ["All of them lose contact with their families", "Many send money home."],
      [
        "Their lives do not change, since they still work",
        "Paid work in a town is a large change.",
      ],
    ],
    "C",
    "Many geographers see such jobs as a step forward with serious problems.",
    "Identify the answer that has both a gain and a problem.",
  ),
]);
