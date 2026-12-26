import { lesson as build, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary:
    "Prices move fast, and wages move slowly. A whole curve comes from that difference.",
  minutes: 9,
  learningGoals: [
    "MOD-2.C Define the short-run aggregate supply curve, and explain its slope and what shifts it.",
    "MOD-2.D Explain the short-run trade-off between inflation and unemployment along the curve.",
  ],
  bigIdea:
    "SRAS slopes upward because wages and some other costs are sticky, and it shifts when the cost of production changes.",
  context: "AD is the buyers. Now for the firms.",
  sections: [
    section(
      "slope",
      "Sticky wages",
      [
        sketch(
          "Short-run aggregate supply",
          "An upward-sloping line labeled SRAS. The vertical axis is the price level, and the horizontal axis is real GDP.",
          ["Real GDP", "Price level"],
          [["SRAS", "up", 0.5]],
        ),
        "Think of a bakery that has agreed to pay its workers $20 an hour for a year. If the price level rises, its bread sells for more, and its wages stay where they are. Each loaf earns more, so the bakery makes more loaves. That is why the curve slopes upward.",
        "Wages are sticky because of contracts, minimum wage laws, and habit. In economics, the short run is the time during which wages and some other input prices have not yet adjusted.",
      ],
      "Prices rise first, and wages follow later.",
    ),
    section(
      "tradeoff",
      "A short-run trade-off",
      [
        "Move up along SRAS. The price level is higher, and so is output. To make more, firms hire more people, so unemployment falls. In the short run, an economy can have less unemployment if it accepts more inflation.",
        "This trade-off will come back in Unit 5 as a curve of its own.",
      ],
      "Up along SRAS: more inflation, less unemployment.",
    ),
    section(
      "shift",
      "What shifts SRAS",
      [
        "SRAS shifts when it becomes cheaper or more expensive to produce in general.",
        table(
          "Shifts of SRAS",
          ["Change", "Shifts right", "Shifts left"],
          [
            ["Input prices", "Oil gets cheaper", "Oil gets more expensive"],
            ["Wages", "Wages fall", "Wages rise"],
            [
              "Expected inflation",
              "Workers expect less inflation",
              "Workers expect more and ask for higher pay",
            ],
            ["Productivity", "Each worker makes more", "Each worker makes less"],
            [
              "Government",
              "Subsidies, or lower taxes on firms",
              "New costs or taxes on firms",
            ],
          ],
        ),
        sort(
          "What happens to SRAS?",
          "Is production in general cheaper or more expensive?",
          ["Shifts right", "Shifts left", "Slides along SRAS"],
          [
            [
              "A war cuts the world’s supply of oil.",
              1,
              "Oil is an input for almost everything.",
            ],
            [
              "Consumers become optimistic and spend more.",
              2,
              "AD shifts, and firms move up along SRAS.",
            ],
            [
              "Workers expect high inflation, and they win large raises.",
              1,
              "Labor costs more.",
            ],
            [
              "New software doubles what office workers can do.",
              0,
              "Productivity rises, so each unit costs less.",
            ],
            [
              "A good year for harvests makes food crops cheap.",
              0,
              "This is a positive supply shock.",
            ],
          ],
        ),
        [
          "Not from the buyers",
          "If the event is about spending, do not touch SRAS. Shift AD, and let the economy slide along SRAS.",
        ],
      ],
      "Production costs move the curve.",
    ),
  ],
  terms: {
    "Short-run aggregate supply (SRAS)":
      "The total output that firms offer at each price level while wages and some other input prices are fixed.",
    "Sticky wages":
      "Wages that take time to change, because of contracts, laws, and habit.",
    "Short run":
      "The period in which wages and some other input prices have not fully adjusted.",
    "Supply shock":
      "A sudden change in the cost of producing that shifts SRAS, such as a jump in the price of oil.",
    Productivity: "Output for each unit of input, such as each hour of work.",
  },
  connections: [
    {
      type: "Compare",
      title: "One market and all markets",
      body: "In Unit 1, the supply curve for bread sloped upward, because a higher price made bread worth more than other things a baker could make.",
      transferQuestion:
        "If all prices and all wages rose by 10% at the same moment, would the bakery make more bread?",
      feedback:
        "No. Each loaf would bring in 10% more and cost 10% more to make. Output rises only when prices move ahead of wages. This idea leads to the next topic.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
