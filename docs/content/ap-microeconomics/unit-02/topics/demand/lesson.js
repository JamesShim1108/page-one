import { lesson as build, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary: "The law of demand, and the determinants that shift the demand curve.",
  minutes: 9,
  learningGoals: [
    "MKT-3.A Define demand, and explain why quantity demanded falls when a price rises.",
    "MKT-3.B Explain what shifts a demand curve.",
  ],
  bigIdea:
    "A change in the good’s own price moves buyers along the curve. Any other change moves the curve.",
  context:
    "In Unit 1, one hungry student stopped buying pizza at the third slice. Add up everyone like her, and you have a market.",
  sections: [
    section(
      "why",
      "Why the line slopes down",
      [
        "Law of demand: when the price of a good rises, and nothing else changes, people buy less of it. There are three reasons.",
        table(
          "When the price of beef rises",
          ["Reason", "What a shopper thinks"],
          [
            ["Substitution effect", "“Chicken is a better deal now.”"],
            [
              "Income effect",
              "“My paycheck does not go as far, so I buy less of everything that I like.”",
            ],
            [
              "Diminishing marginal utility",
              "“The first steak was worth it at this price. The third is not.”",
            ],
          ],
        ),
      ],
      "Substitution, income, and falling utility.",
    ),
    section(
      "add",
      "From one person to a market",
      [
        "Three students share a building. Add their quantities at each price, and you get the market demand. You add across, never up: the prices stay the same.",
        table(
          "Coffees per week",
          ["Price", "Ivy", "Jon", "Kim", "Market"],
          [
            ["$5", "1", "0", "0", "1"],
            ["$4", "2", "1", "0", "3"],
            ["$3", "3", "3", "1", "7"],
            ["$2", "4", "5", "4", "13"],
          ],
        ),
        "So the market curve can shift even if nobody’s taste changes. If a fourth student moves in, there is one more column to add.",
      ],
      "Add the quantities at each price.",
    ),
    section(
      "shift",
      "What shifts demand",
      [
        sketch(
          "A shift to the right",
          "Two parallel lines that slope down. D₂ is to the right of D₁. A flat dashed line shows that at the same price, the quantity rises from Q₁ to Q₂.",
          ["Quantity", "Price"],
          [
            ["D₁", "down", 8],
            ["D₂", "down", 11, 2],
            ["P", "flat", 4, { dashed: true, color: 4 }],
          ],
          [
            ["D₁", "P", "", "Q₁"],
            ["D₂", "P", "", "Q₂"],
          ],
        ),
        "Five things move the whole curve: tastes, the prices of related goods, income, the number of buyers, and what people expect.",
        sort(
          "Slide or shift?",
          "Follow the demand for train tickets.",
          ["Moves along the curve", "Demand shifts right", "Demand shifts left"],
          [
            ["The railway cuts its fares.", 0, "This is the good’s own price."],
            [
              "Gasoline doubles in price.",
              1,
              "Driving is a substitute, and it has become more expensive.",
            ],
            [
              "A new airline offers cheap flights on the same routes.",
              2,
              "A substitute has become cheaper.",
            ],
            [
              "Hotels near the stations raise their prices.",
              2,
              "Trips and hotels go together. The complement costs more.",
            ],
            ["The city gains 50,000 people.", 1, "There are more buyers."],
          ],
        ),
        [
          "Normal and inferior",
          "For most goods, demand rises with income. These are normal goods. Demand for an inferior good, such as a long bus ride, falls when people get richer. The word says nothing about quality.",
        ],
      ],
      "Anything except its own price.",
    ),
  ],
  terms: {
    "Law of demand":
      "When the price of a good rises and nothing else changes, the quantity demanded falls.",
    "Substitution effect":
      "People switch to other goods when a price rises, because the others are now a better deal.",
    "Income effect": "A higher price makes people’s income buy less, so they buy less.",
    "Market demand": "The sum of the quantities that all buyers want at each price.",
    "Normal good": "A good that people buy more of when their income rises.",
    "Inferior good": "A good that people buy less of when their income rises.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two phrases to keep apart",
      body: "“Demand” is the whole curve. “Quantity demanded” is one point on it.",
      transferQuestion:
        "Correct this sentence: “The price of movie tickets fell, so demand for tickets rose.”",
      feedback:
        "The price of movie tickets fell, so the quantity demanded rose. Demand itself, the curve, did not change.",
    },
  ],
  sourceIds: ["khan", "fiveable-2", "albert-2"],
});
