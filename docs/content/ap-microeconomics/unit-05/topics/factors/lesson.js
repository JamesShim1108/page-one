import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "How the demand for factors of production depends on the demand for the goods they produce.",
  minutes: 9,
  learningGoals: [
    "PRD-4.A Define key terms for factor markets, explain how factors, firms, and factor prices are related, and calculate marginal revenue product and marginal resource cost.",
  ],
  bigIdea:
    "A firm wants workers because of what they make, so a worker is worth marginal product times marginal revenue.",
  context:
    "For four units, firms sold and people bought. In factor markets, they trade places.",
  sections: [
    section(
      "flip",
      "The market turned around",
      [
        "In a market for bread, families demand and bakeries supply. In the market for bakers, bakeries demand and people supply. The price is called a wage. For capital, the price is called interest, and for land, it is called rent.",
        "Nobody hires a baker just to have one around. The demand for bakers comes from the demand for bread. Economists call this derived demand. When people stop buying bread, bakers lose their jobs.",
        sort(
          "Who is on which side?",
          "Think about a market for a factor and not for a product.",
          ["Demand side", "Supply side"],
          [
            ["A hospital that looks for nurses", 0, "Firms demand labor."],
            ["A nurse who looks for a job", 1, "People supply labor."],
            ["A farmer who rents out a field", 1, "The owner of the land supplies it."],
            [
              "A builder who needs a crane for a month",
              0,
              "The builder wants to use capital.",
            ],
          ],
        ),
      ],
      "Firms demand, and people supply.",
    ),
    section(
      "mrp",
      "What is one more worker worth?",
      [
        "Paloma sells every empanada for $5. In Topic 3.1, you saw how many each additional cook adds.",
        table(
          "From output to dollars",
          ["Cook", "Marginal product", "× Price", "Marginal revenue product"],
          [
            ["1st", "10", "$5", "$50"],
            ["2nd", "14", "$5", "$70"],
            ["3rd", "12", "$5", "$60"],
            ["4th", "8", "$5", "$40"],
            ["5th", "4", "$5", "$20"],
          ],
        ),
        "Marginal revenue product, MRP, is the additional revenue from one more unit of a factor: MRP = MP × MR. In a competitive product market, MR is the price, so MRP = MP × P. The MRP curve falls because marginal product falls.",
        [
          "Careful with market power",
          "If the firm has market power in its own product, MR is below the price. Use MR and not P, or find the change in total revenue directly.",
        ],
      ],
      "MRP = MP × MR.",
    ),
    section(
      "mrc",
      "And what does the worker cost?",
      [
        "Marginal resource cost, MRC, is the additional cost of one more unit of the factor. It is also called marginal factor cost. If a firm can hire as many cooks as it wants at $38 a day, each one adds $38, so MRC is the wage.",
        "When wages rise, firms want fewer workers. When wages rise, more people want to work. So labor demand slopes down, and labor supply slopes up, just as in any other market.",
      ],
      "For a small employer, MRC is the wage.",
    ),
  ],
  terms: {
    "Factor market": "A market in which firms buy the use of land, labor, or capital.",
    "Derived demand":
      "Demand for a factor that comes from the demand for the product that it helps to make.",
    "Marginal revenue product (MRP)":
      "The change in total revenue from one more unit of a factor: marginal product × marginal revenue.",
    "Marginal resource cost (MRC)":
      "The change in total cost from one more unit of a factor. It is also called marginal factor cost.",
  },
  connections: [
    {
      type: "Test yourself",
      title: "A seller with market power",
      body: "Six workers make 40 candles, which sell for $10 each. Seven workers make 45, but the price must then fall to $9.",
      transferQuestion: "What is the marginal revenue product of the seventh worker?",
      feedback:
        "Total revenue goes from 40 × 10 = $400 to 45 × 9 = $405, so MRP is $5. Multiplying 5 candles by $9 would give $45, and that is far too much.",
    },
  ],
  sourceIds: ["khan", "fiveable-5", "albert-5"],
});
