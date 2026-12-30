import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "How the quantity theory of money explains the relationship between money growth and inflation.",
  minutes: 9,
  learningGoals: [
    "POL-3.A Explain why lasting inflation comes from money growth, define the quantity theory of money, and use it to calculate.",
  ],
  bigIdea: "In the long run, printing money changes prices and not output.",
  context:
    "The Phillips curve showed that inflation does not buy jobs forever. So where does lasting inflation come from?",
  sections: [
    section(
      "equation",
      "The equation of exchange",
      [
        "M × V = P × Y. M is the money supply. V is velocity, the number of times that a dollar is spent in a year. P is the price level, and Y is real GDP. Both sides are total spending, so P × Y is nominal GDP.",
        order(
          "Find velocity",
          "The money supply is $500 billion. The price level is 1.2, and real GDP is $2,000 billion.",
          [
            "Find nominal GDP: 1.2 × 2,000 = $2,400 billion.",
            "Write M × V = nominal GDP.",
            "Divide: 2,400 ÷ 500.",
            "V = 4.8.",
          ],
          "On average, each dollar was spent 4.8 times in the year.",
        ),
      ],
      "M × V = P × Y = nominal GDP.",
    ),
    section(
      "theory",
      "From an equation to a theory",
      [
        "The equation is always true. The quantity theory adds two claims: velocity is steady, and in the long run real GDP depends on resources and not on money. Then if M doubles, P has to double.",
        "In growth rates, inflation is about equal to money growth minus the growth of real GDP. If money grows by 8% a year and output by 3%, prices rise by about 5% a year.",
        sort(
          "What will inflation be in the long run?",
          "Velocity is steady. Money growth comes first, and then real GDP growth.",
          ["Inflation", "Steady prices", "Deflation"],
          [
            ["10% and 2%", 0, "About 8%."],
            ["3% and 3%", 1, "Money grows just as fast as output."],
            [
              "1% and 4%",
              2,
              "Money grows more slowly than output, so prices fall by about 3%.",
            ],
            [
              "50% and 1%",
              0,
              "About 49%. Governments that print money to pay their bills get this.",
            ],
          ],
        ),
      ],
      "Inflation ≈ money growth − output growth.",
    ),
    section(
      "neutral",
      "Money is neutral, in time",
      [
        "In the short run, more money lowers interest rates and raises output. In the long run, an economy at full employment ends where it began, with the same output, the same unemployment, and higher prices. Economists call this the neutrality of money.",
        "A single jump in the price of oil can raise prices once. For inflation to go on year after year, the money supply has to keep growing too fast.",
        [
          "Both can be true",
          "“More money raises output” and “more money raises only prices” are both right. The first is about the short run, and the second is about the long run. Read the question for these words.",
        ],
      ],
      "Short run: output. Long run: prices.",
    ),
  ],
  terms: {
    "Quantity theory of money":
      "The idea that, with steady velocity, growth of the money supply determines the rate of inflation in the long run.",
    Velocity:
      "The number of times that a unit of money is spent in a year: nominal GDP divided by the money supply.",
    "Equation of exchange": "M × V = P × Y.",
    "Neutrality of money":
      "The idea that in the long run, the money supply changes prices but not real output or employment.",
    Hyperinflation: "Extremely fast inflation, caused by very fast money growth.",
  },
  connections: [
    {
      type: "In history",
      title: "Germany, 1923",
      body: "After the First World War, the German government paid many of its bills with newly printed money. By November 1923, a loaf of bread cost billions of marks.",
      transferQuestion:
        "Which letter in M × V = P × Y rose first? Why would V rise too, and what would that do?",
      feedback:
        "M rose first. As prices climbed, people spent their pay within hours, before it lost its value, so V rose as well. Higher M and higher V together pushed P up even faster than money was printed.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
