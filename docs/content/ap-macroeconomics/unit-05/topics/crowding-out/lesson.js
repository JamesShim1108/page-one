import { lesson as build, order, section, sketch, sort } from "../../../kit.js";

export const lesson = build("5.5", {
  summary: "How government borrowing affects interest rates and private investment.",
  minutes: 8,
  learningGoals: [
    "POL-3.C Define crowding out, and explain how fiscal policy may cause it.",
  ],
  bigIdea:
    "Government borrowing raises the real interest rate, private investment falls, and the economy may grow more slowly.",
  context:
    "A deficit has to be financed. Follow the money into the loanable funds market.",
  sections: [
    section(
      "chain",
      "The chain",
      [
        sketch(
          "A deficit in the loanable funds market",
          "Supply, S, slopes up. Demand shifts right from D₁ to D₂. The real interest rate rises from r₁ to r₂, and the quantity of funds rises from Q₁ to Q₂.",
          ["Quantity of loanable funds", "Real interest rate"],
          [
            ["S", "up", 0.5],
            ["D₁", "down", 7.5],
            ["D₂", "down", 10.5, { color: 2, dashed: true }],
          ],
          [
            ["S", "D₁", "", "Q₁", "r₁"],
            ["S", "D₂", "", "Q₂", "r₂"],
          ],
        ),
        order(
          "How a deficit crowds out investment",
          "Put the steps in order.",
          [
            "The government spends more than it collects.",
            "It borrows, so the demand for loanable funds shifts right.",
            "The real interest rate rises.",
            "Private firms and households borrow less.",
            "Private investment falls.",
          ],
          "The government got its money. Some firms did not get theirs.",
        ),
        "The quantity of funds rises, but the government takes all of the increase and more. At the higher rate, private borrowers get less than before.",
      ],
      "Deficit → real rate up → investment down.",
    ),
    section(
      "short",
      "In the short run",
      [
        "Fiscal policy raised AD through G. Crowding out lowers I, so AD shifts by less than the multiplier promised. The policy still works, but not at full strength.",
        "How strong is crowding out? In a deep recession, firms do not want to borrow much anyway, so there is little to crowd out. At full employment, there is a lot.",
      ],
      "It weakens fiscal policy.",
    ),
    section(
      "long",
      "In the long run",
      [
        "Investment is new machines, buildings, and tools. If there is less of it year after year, the country has less capital than it would have had. LRAS shifts right more slowly.",
        sort(
          "Does it make crowding out stronger or weaker?",
          "Think about who else wants to borrow.",
          ["Stronger", "Weaker"],
          [
            [
              "The economy is already at full employment.",
              0,
              "Many firms want to borrow and have to compete with the government.",
            ],
            [
              "Private firms want few loans in a deep recession.",
              1,
              "The government is using funds that no one else wanted.",
            ],
            [
              "The central bank lowers interest rates at the same time.",
              1,
              "This holds the rate down.",
            ],
            [
              "Foreign savers send more funds into the country.",
              1,
              "More supply keeps the rate from rising as much.",
            ],
          ],
        ),
      ],
      "Less capital, slower growth.",
    ),
  ],
  terms: {
    "Crowding out":
      "A fall in private spending that depends on interest rates, such as investment, because government borrowing has raised the real interest rate.",
    "Capital accumulation":
      "The growth of a country’s stock of machines, buildings, and tools.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Do not stop halfway",
      body: "Many answers end with “the interest rate rises.” The point is what happens next.",
      transferQuestion:
        "Finish the chain: the government runs a large deficit for ten years, so the real interest rate is higher…",
      feedback:
        "…so firms invest less, the capital stock grows more slowly, productivity rises more slowly, and long-run economic growth is slower.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
