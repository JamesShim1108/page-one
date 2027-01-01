import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary: "How to calculate and interpret income elasticity and cross-price elasticity.",
  minutes: 7,
  learningGoals: [
    "MKT-3.E Define and calculate income elasticity and cross-price elasticity, and use them to name the relationship between goods.",
  ],
  bigIdea:
    "For income and cross-price elasticity, keep the sign. It tells you what kind of good you have.",
  context: "You have dropped a minus sign for two topics. Now you must stop.",
  sections: [
    section(
      "income",
      "When income changes",
      [
        "Income elasticity of demand = percentage change in quantity demanded ÷ percentage change in income.",
        table(
          "Read the sign",
          ["Income elasticity", "Kind of good", "Example"],
          [
            [
              "Positive",
              "Normal",
              "Fresh fish: incomes rise 10%, and sales rise 6%, so it is +0.6",
            ],
            [
              "Positive and greater than 1",
              "Normal, and often called a luxury",
              "Ski trips: +2.3",
            ],
            [
              "Negative",
              "Inferior",
              "Instant noodles: incomes rise 10%, and sales fall 4%, so it is −0.4",
            ],
          ],
        ),
      ],
      "Positive: normal. Negative: inferior.",
    ),
    section(
      "cross",
      "When another price changes",
      [
        "Cross-price elasticity of demand = percentage change in the quantity of good A ÷ percentage change in the price of good B.",
        table(
          "Read the sign again",
          ["Cross-price elasticity", "The goods are", "Why"],
          [
            ["Positive", "Substitutes", "B gets expensive, so people buy A"],
            [
              "Negative",
              "Complements",
              "B gets expensive, so people buy less B and less of what goes with it",
            ],
            ["Zero", "Unrelated", "Nothing happens"],
          ],
        ),
        sort(
          "Name the relationship",
          "The price of the first good rises. Look at the second.",
          ["Substitutes", "Complements", "Unrelated"],
          [
            ["Butter rises 10%. Margarine sales rise 7%.", 0, "+7 ÷ +10 = +0.7."],
            ["Printers rise 20%. Ink sales fall 10%.", 1, "−10 ÷ +20 = −0.5."],
            ["Lemons rise 15%. Sales of bicycle tires do not change.", 2, "0 ÷ 15 = 0."],
            [
              "Streaming service A rises 5%. Sign-ups for service B rise 9%.",
              0,
              "+9 ÷ +5 = +1.8, so they are close substitutes.",
            ],
          ],
        ),
      ],
      "Positive: substitutes. Negative: complements.",
    ),
    section(
      "use",
      "Why anyone cares",
      [
        "A store that knows that ink and printers are strong complements may sell the printer at a loss. A court that must decide whether two companies compete can ask how much one gains when the other raises its price. The larger the positive number, the closer the rivals.",
      ],
      "A larger size means a stronger link.",
    ),
  ],
  terms: {
    "Income elasticity of demand":
      "The percentage change in quantity demanded divided by the percentage change in income.",
    "Cross-price elasticity of demand":
      "The percentage change in the quantity of one good divided by the percentage change in the price of another.",
    Substitutes:
      "Goods that can replace each other, with a positive cross-price elasticity.",
    Complements: "Goods that are used together, with a negative cross-price elasticity.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Check what is on top",
      body: "The good whose quantity changes goes on top. The good whose price changes goes below.",
      transferQuestion:
        "The price of peanut butter falls by 10%, and jelly sales rise by 5%. Find the cross-price elasticity, and name the relationship.",
      feedback: "+5 ÷ −10 = −0.5. The sign is negative, so the goods are complements.",
    },
  ],
  sourceIds: ["khan", "fiveable-2", "albert-2"],
});
