import { graph, lesson as build, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "How price affects the quantity supplied, and how other factors shift the supply curve.",
  minutes: 8,
  learningGoals: [
    "MKT-2.C Define the law of supply, and explain how price and quantity supplied are related.",
    "MKT-2.D Explain what shifts a supply curve.",
  ],
  bigIdea:
    "Price moves sellers along the supply curve. Costs, technology, and the number of sellers shift it.",
  context: "You have half of the graph. Here is the other half.",
  sections: [
    section(
      "law",
      "The law of supply",
      [
        graph(
          "Supply of movie tickets in one town",
          "A line that slopes up from left to right. At $6 theaters offer 40 tickets a day, and at $12 they offer 100.",
          [0, 140],
          [0, 18],
          {
            ticks: { x: 20, y: 2 },
            axisLabels: { x: "Tickets each day", y: "Price ($)" },
            functions: [
              {
                expr: "2 + 0.1x",
                domain: [5, 135],
                label: "S",
                labelAt: 130,
                labelPosition: "nw",
              },
            ],
            points: [
              { at: [40, 6], label: "$6, 40", position: "se" },
              { at: [100, 12], label: "$12, 100", position: "se" },
            ],
          },
        ),
        "The law of supply says that when the price of a good goes up, the quantity supplied goes up, if nothing else changes. At $12, it pays to open another screen or to add a late show. At $6, it does not.",
      ],
      "Price up, quantity supplied up.",
    ),
    section(
      "shift",
      "What shifts supply",
      [
        "Anything that makes the good cheaper to produce shifts supply to the right. Anything that makes it more expensive to produce shifts supply to the left.",
        table(
          "The determinants of supply",
          ["Determinant", "Supply shifts right when…"],
          [
            ["Input prices", "wages, rent, or materials cost less"],
            ["Technology", "a new method lowers the cost"],
            ["Taxes and subsidies", "a tax is cut, or a subsidy is added"],
            ["Expectations", "sellers expect a lower price soon, so they sell now"],
            ["Number of sellers", "more firms enter the market"],
          ],
        ),
        sort(
          "What happens to the supply of bread?",
          "Think about bakers and not about customers.",
          ["Shifts right", "Shifts left", "No shift"],
          [
            [
              "The price of flour falls.",
              0,
              "An input is cheaper, so bakers offer more at every price.",
            ],
            ["Bakers’ wages rise.", 1, "Each loaf costs more to make."],
            [
              "The price of bread rises.",
              2,
              "This is a move along the curve: more is supplied, but the curve stays.",
            ],
            [
              "The government pays bakers 20 cents a loaf.",
              0,
              "A subsidy lowers their cost.",
            ],
            ["Three bakeries in town close.", 1, "There are fewer sellers."],
            [
              "Bread becomes a fashion, and people want more of it.",
              2,
              "This shifts demand. Supply does not move.",
            ],
          ],
        ),
      ],
      "Cheaper to make: right. More expensive to make: left.",
    ),
    section(
      "left",
      "Left is up, and right is down",
      [
        sketch(
          "A decrease in supply",
          "An upward-sloping supply curve labeled S₁ and a second one, dashed and labeled S₂, to the left of it and above it.",
          ["Quantity", "Price"],
          [
            ["S₁", "up", 0],
            ["S₂", "up", 3, { color: 3, dashed: true }],
          ],
        ),
        "When supply decreases, the curve moves to the left, which makes it look higher on the page. Many students see it go “up” and call it an increase. Read it sideways: at the same price, is the quantity larger or smaller? Here it is smaller.",
      ],
      "Compare quantities at one price.",
    ),
  ],
  terms: {
    "Law of supply":
      "When the price of a good rises, the quantity supplied rises, other things being equal.",
    "Quantity supplied":
      "The amount that sellers offer at one price: a single point on the curve.",
    "Determinant of supply":
      "Something other than the good’s own price that shifts its supply curve.",
    Input: "Anything that is used to make a good, such as labor, flour, or electricity.",
    Subsidy: "A payment from the government to producers or buyers.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "One input that is in everything",
      body: "Oil is used to make and move almost every good.",
      transferQuestion:
        "If the price of oil doubles, what happens to the supply curves of most goods? What might happen to prices in general?",
      feedback:
        "Most supply curves shift to the left, because an input costs more. Many prices rise at once. In Unit 3, you will show this with a single shift of short-run aggregate supply.",
    },
  ],
  sourceIds: ["princeton", "fiveable", "albert"],
});
