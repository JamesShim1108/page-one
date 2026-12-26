import {
  graph,
  lesson as build,
  order,
  section,
  sketch,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("4.6", {
  summary:
    "A central bank cannot build a road. It can change the price of borrowing for everyone at once.",
  minutes: 13,
  learningGoals: [
    "POL-1.D Define monetary policy and its tools, and explain and calculate its short-run effects.",
    "POL-1.E Explain why monetary policy has lags.",
  ],
  bigIdea:
    "A central bank changes interest rates, which change investment and consumption, which shift AD.",
  context:
    "This is the second tool for closing a gap. The government holds the first, and the central bank holds this one.",
  sections: [
    section(
      "chain",
      "The chain",
      [
        "Monetary policy is what a central bank does to reach goals such as stable prices and full employment. The central bank of the United States is the Federal Reserve, or the Fed.",
        order(
          "From the central bank to the shops",
          "There is a recessionary gap.",
          [
            "The central bank lowers interest rates.",
            "Borrowing becomes cheaper.",
            "Firms invest more, and households buy more homes and cars.",
            "AD shifts right.",
            "Real GDP and the price level rise, and unemployment falls.",
          ],
          "On the exam, write every link. “The Fed lowers rates, so GDP rises” skips the two that earn the points.",
        ),
        "To fight inflation, run the chain backward: raise rates, cut investment, and shift AD left.",
      ],
      "Rates → investment → AD → output.",
    ),
    section(
      "limited",
      "The classic tools: limited reserves",
      [
        "In a banking system with limited reserves, banks hold few reserves beyond what they need. The central bank changes the money supply, and the interest rate follows.",
        table(
          "Three tools",
          ["Tool", "To lower rates", "To raise rates"],
          [
            ["Open market operations", "Buy bonds", "Sell bonds"],
            ["Required reserve ratio", "Lower it", "Raise it"],
            [
              "Discount rate (what banks pay to borrow from the central bank)",
              "Lower it",
              "Raise it",
            ],
          ],
        ),
        sketch(
          "With limited reserves, more money means a lower rate",
          "Money demand slopes down. Money supply shifts right from MS₁ to MS₂, and the nominal interest rate falls from i₁ to i₂.",
          ["Quantity of money", "Nominal interest rate"],
          [
            ["MD", "down", 9.5],
            ["MS₁", "vertical", 3.6],
            ["MS₂", "vertical", 5.8, { color: 2, dashed: true }],
          ],
          [
            ["MD", "MS₁", "", "Q₁", "i₁"],
            ["MD", "MS₂", "", "Q₂", "i₂"],
          ],
        ),
        "When the central bank buys a bond from a bank, it pays with new reserves. The bank lends them, and the money supply can grow by the size of the purchase times the money multiplier.",
      ],
      "Buy bonds: bigger money supply, lower rates.",
    ),
    section(
      "ample",
      "What the Fed does now: ample reserves",
      [
        "Since 2008, U.S. banks have held far more reserves than they need. If a bank already has plenty, a few billion more change nothing. So the Fed uses a different tool: administered rates, which it simply sets. The main one is interest on reserves, which it pays to banks on the money that they keep at the Fed.",
        graph(
          "With ample reserves, the administered rate sets the policy rate",
          "The demand for reserves slopes down and then becomes flat at the interest rate on reserves. The supply of reserves is a vertical line that crosses the flat part.",
          [0, 10],
          [0, 10],
          {
            ticks: { x: [{ at: 7, label: "Q₁" }], y: [{ at: 3.5, label: "i₁" }] },
            grid: false,
            axisLabels: { x: "Quantity of reserves", y: "Policy rate" },
            functions: [
              {
                expr: "9.5 - 1.5x",
                domain: [0.5, 4],
                label: "Demand",
                labelAt: 1.4,
                labelPosition: "ne",
              },
              {
                expr: "3.5 + 0x",
                domain: [4, 9.4],
                label: "Interest on reserves",
                labelAt: 5.3,
                labelPosition: "s",
              },
            ],
            segments: [
              {
                from: [7, 9],
                to: [7, 0],
                color: 2,
                label: "Supply",
                labelAt: 7,
                labelPosition: "e",
              },
              { from: [0, 3.5], to: [4, 3.5], dashed: true, color: 4 },
            ],
            points: [{ at: [7, 3.5] }],
            interactive: false,
          },
        ),
        "Why does it work? If the Fed pays a bank 4%, the bank will not lend to anyone for less. Raise this rate, and other rates follow. In the United States, the Fed announces a target range for the federal funds rate, which is what banks charge each other for loans overnight, and it uses interest on reserves to keep the rate there.",
        sort(
          "Which system is this?",
          "Look at how the central bank changes the interest rate.",
          ["Limited reserves", "Ample reserves"],
          [
            ["Banks hold only a little more than they must.", 0, "Reserves are scarce."],
            [
              "The central bank raises interest on reserves, and other rates follow.",
              1,
              "It sets a rate and leaves the quantity alone.",
            ],
            [
              "Buying bonds moves the interest rate, because reserves are scarce.",
              0,
              "The supply line crosses the sloping part of demand.",
            ],
            [
              "Buying a few more bonds has no effect on the policy rate.",
              1,
              "The supply line crosses the flat part.",
            ],
            [
              "This describes the United States today.",
              1,
              "It has had ample reserves since the financial crisis of 2008.",
            ],
          ],
        ),
      ],
      "Ample reserves: set the rate, not the quantity.",
    ),
    section(
      "lags",
      "Fast to decide, slow to work",
      [
        "A central bank can act within days, with no vote in Congress. But it takes time to see a problem, and more time for firms to plan new projects. The full effect on output can take a year or longer. Monetary policy has lags too, mostly at the end.",
      ],
      "Quick decision, slow effect.",
    ),
  ],
  terms: {
    "Monetary policy":
      "What a central bank does to money and interest rates in order to influence the economy.",
    "Central bank":
      "The institution that manages a country’s money, such as the Federal Reserve.",
    "Open market operations":
      "The buying and selling of government bonds by a central bank.",
    "Discount rate":
      "The interest rate that banks pay when they borrow from the central bank.",
    "Interest on reserves":
      "The interest that a central bank pays to banks on the reserves that they keep with it.",
    "Limited reserves":
      "A system in which banks hold few extra reserves, so changing the money supply changes interest rates.",
    "Ample reserves":
      "A system in which banks hold so many reserves that the central bank steers interest rates by setting administered rates.",
    "Federal funds rate":
      "The interest rate that U.S. banks charge each other for loans overnight.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read for the word",
      body: "Exam questions say which system the country has: “Assume a banking system with ample reserves.”",
      transferQuestion:
        "In a country with ample reserves, there is an inflationary gap. Name a policy action, and follow the chain to the price level.",
      feedback:
        "The central bank raises interest on reserves. Interest rates rise, so investment and consumption fall. AD shifts left, and real GDP and the price level fall. Selling bonds would be the answer for limited reserves.",
    },
  ],
  sourceIds: ["princeton", "fiveable-4", "albert-4"],
});
