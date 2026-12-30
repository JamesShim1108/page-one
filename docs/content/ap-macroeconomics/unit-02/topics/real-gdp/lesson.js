import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.6", {
  summary:
    "How to distinguish nominal GDP from real GDP, and how to calculate the GDP deflator.",
  minutes: 10,
  learningGoals: [
    "MEA-1.I Define nominal GDP and real GDP.",
    "MEA-1.J Calculate real GDP and the GDP deflator.",
  ],
  bigIdea:
    "Nominal GDP uses today’s prices, real GDP uses the prices of one year, and only real GDP shows whether the country made more.",
  context:
    "You have measured output and prices separately. Put them together, and you can pull growth and inflation apart.",
  sections: [
    section(
      "two",
      "Same pizzas, new prices",
      [
        table(
          "A country that makes only pizza",
          ["Year", "Pizzas", "Price", "Nominal GDP", "Real GDP (year 1 prices)"],
          [
            ["1", "100", "$10", "$1,000", "$1,000"],
            ["2", "100", "$12", "$1,200", "$1,000"],
            ["3", "110", "$12", "$1,320", "$1,100"],
          ],
        ),
        "In year 2, nominal GDP grew by 20%, and no one ate more pizza. Only prices changed. In year 3, output really grew by 10%, and real GDP shows it.",
        "To find real GDP, multiply each year’s quantities by the prices of one base year.",
      ],
      "Hold prices still, and watch output.",
    ),
    section(
      "deflator",
      "The GDP deflator",
      [
        "GDP deflator = nominal GDP ÷ real GDP × 100. It is a price index, like the CPI, but it covers everything in GDP and not only what consumers buy.",
        order(
          "Find real GDP from the deflator",
          "Nominal GDP is $660 billion, and the deflator is 110.",
          [
            "Write the formula: real GDP = nominal GDP ÷ deflator × 100.",
            "Divide: 660 ÷ 110 = 6.",
            "Multiply by 100: $600 billion.",
            "Check: prices are above the base year, so real GDP should be less than nominal GDP.",
          ],
          "If prices are higher than in the base year, real GDP is smaller than nominal GDP.",
        ),
        "In the year 3 of the pizza country, the deflator is 1,320 ÷ 1,100 × 100 = 120. Prices are 20% above year 1, which is right: $12 against $10.",
      ],
      "Nominal ÷ real × 100.",
    ),
    section(
      "growth",
      "Growth, quickly",
      [
        "For small changes, the growth rate of real GDP is about equal to the growth rate of nominal GDP minus inflation.",
        sort(
          "Did output rise, fall, or stay the same?",
          "Nominal GDP growth comes first, and then inflation, measured with the deflator.",
          ["Output rose", "Output fell", "About the same"],
          [
            ["6% and 2%", 0, "Real growth is about 4%."],
            ["3% and 5%", 1, "Real growth is about −2%."],
            ["4% and 4%", 2, "All of the growth was in prices."],
            [
              "1% and −1%",
              0,
              "Prices fell, and spending rose, so output rose by about 2%.",
            ],
          ],
        ),
        "Before the base year, prices were usually lower, so real GDP is larger than nominal GDP there. In the base year, they are equal.",
      ],
      "Real growth ≈ nominal growth − inflation.",
    ),
  ],
  terms: {
    "Nominal GDP": "GDP measured in the prices of the year in which the goods were made.",
    "Real GDP":
      "GDP measured in the prices of a base year, so that only output can change it.",
    "GDP deflator":
      "A price index for everything in GDP: nominal GDP divided by real GDP, times 100.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Which index?",
      body: "The CPI and the deflator usually move together, but they do not cover the same goods.",
      transferQuestion:
        "The price of imported cars goes up. Which index feels it more, the CPI or the GDP deflator?",
      feedback:
        "The CPI. Consumers buy imported cars, so they are in the basket. They were not made in the country, so they are not in GDP or in its deflator.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
