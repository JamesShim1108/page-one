// Free-response practice in the AP Macroeconomics format: one long question and one short one.
// Countries and numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(6, 1, {
    title: "The central bank of Astra",
    headline: "Trace one decision through the money, currency, and goods markets.",
    kind: "Long question",
    prompt:
      "The country of Astra has ample reserves, a floating currency called the astral, and an inflationary gap. Its main trading partner is Borea, whose currency is the bor. The central bank of Astra acts to lower inflation, and the central bank of Borea does nothing. (The countries are made up for practice.)",
    parts: [
      {
        id: "a1",
        ask: "Name an action that the central bank of Astra should take, given its banking system.",
        points: [
          [
            "Action",
            "Earn the point for raise interest on reserves, or raise its administered rates.",
          ],
        ],
        answer: "It should raise the interest rate that it pays on reserves.",
        review: ["6.6", "bank", "The central bank’s hand"],
      },
      {
        id: "b1",
        ask: "In which direction will financial capital flow between Astra and Borea? Explain.",
        points: [
          [
            "Direction with a reason",
            "Earn the point for from Borea to Astra, because real interest rates are now higher in Astra.",
          ],
        ],
        answer:
          "Capital flows from Borea to Astra. Assets in Astra now pay a higher real return.",
        review: ["6.6", "flow", "Water runs downhill, and capital runs up"],
      },
      {
        id: "b2",
        ask: "Describe a correctly labeled graph of the foreign exchange market for astrals that shows the effect of this flow.",
        points: [
          [
            "Labels",
            "Earn the point for bors per astral on the vertical axis, the quantity of astrals on the horizontal axis, a downward-sloping demand, and an upward-sloping supply.",
          ],
          ["Shift", "Earn the point for demand for astrals shifts right."],
          [
            "Result",
            "Earn the point for the exchange rate rises, so the astral appreciates.",
          ],
        ],
        answer:
          "The vertical axis is bors per astral, and the horizontal axis is the quantity of astrals. Demand slopes down, and supply slopes up. Demand shifts right, because investors in Borea need astrals. The exchange rate rises from e₁ to e₂, so the astral appreciates.",
        review: ["6.4", "rates", "Interest rates come first"],
      },
      {
        id: "c1",
        ask: "What happens to Astra’s net exports? Explain.",
        points: [
          [
            "Net exports with a reason",
            "Earn the point for they fall, because Astra’s goods cost more in Borea and Borea’s goods cost less in Astra.",
          ],
        ],
        answer:
          "They fall. Astra’s goods are now more expensive for buyers in Borea, and imports are cheaper in Astra.",
        review: ["6.5", "chain", "From the currency to AD"],
      },
      {
        id: "c2",
        ask: "Explain how the change in net exports affects Astra’s aggregate demand and price level.",
        points: [
          [
            "AD and price level",
            "Earn the point for AD shifts left, and the price level falls.",
          ],
        ],
        answer:
          "Net exports are part of AD, so AD shifts left, and the price level falls.",
        review: ["6.5", "chain", "From the currency to AD"],
      },
      {
        id: "d1",
        ask: "Name one other part of Astra’s aggregate demand that the central bank’s action lowers, and explain why.",
        points: [
          [
            "Second channel",
            "Earn the point for investment, or consumption that people borrow for, because borrowing costs more.",
          ],
        ],
        answer:
          "Investment falls, because higher interest rates make borrowing more expensive for firms.",
        review: ["6.5", "policy", "What it does to policy"],
      },
      {
        id: "e1",
        ask: "At the start, Astra’s current account had a deficit of 30 billion astrals. What was the balance of its capital and financial account?",
        points: [["Balance", "Earn the point for a surplus of 30 billion astrals."]],
        answer:
          "It had a surplus of 30 billion astrals, because the two accounts total zero.",
        review: ["6.1", "zero", "Why the sum is zero"],
      },
      {
        id: "e2",
        ask: "Will the change in net exports make the current account deficit larger or smaller?",
        points: [["Direction", "Earn the point for larger."]],
        answer: "Larger. Net exports fall, and they are part of the current account.",
        review: ["6.1", "signs", "Credits and debits"],
      },
    ],
    alternate:
      "In (b) (ii), you may also show the supply of astrals shifting left, because people in Astra now buy fewer assets in Borea.",
    errors: [
      "Naming open market sales in (a). In a system with ample reserves, the tool is an administered rate.",
      "Labeling the vertical axis “exchange rate” or “price.” Name both currencies.",
      "Writing that a stronger currency helps exports.",
      "Forgetting in (d) that the first effect of higher rates is on investment.",
    ],
  }),
  frq(6, 2, {
    title: "A shipment of olives",
    headline:
      "Calculate exchange rates and the balance of payments for one small country.",
    kind: "Short question",
    prompt:
      "The currency of Hestia is the drake. Last year, $1 = 5 drakes. This year, $1 = 4 drakes. (The country and the numbers are made up for practice.)",
    blocks: [
      table(
        "Hestia’s transactions this year (billions of drakes)",
        ["Item", "Amount"],
        [
          ["Exports", "90"],
          ["Imports", "120"],
          ["Net income from abroad", "−4"],
          ["Net unilateral transfers", "10"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Did the drake appreciate or depreciate against the dollar? Explain.",
        points: [
          [
            "Direction with a reason",
            "Earn the point for it appreciated, because fewer drakes are needed to buy a dollar.",
          ],
        ],
        answer:
          "It appreciated. A dollar cost 5 drakes last year and only 4 this year, so each drake is worth more.",
        review: ["6.2", "change", "Up for one, down for the other"],
      },
      {
        id: "b1",
        ask: "A crate of olives costs 60 drakes in both years. Calculate its price in dollars in each year.",
        points: [["Both prices", "Earn the point for $12 last year and $15 this year."]],
        answer: "Last year: 60 ÷ 5 = $12. This year: 60 ÷ 4 = $15.",
        review: ["6.2", "price", "The price of money"],
      },
      {
        id: "c1",
        ask: "Use your answer in (b) to explain what happens to Hestia’s exports to the United States.",
        points: [
          [
            "Exports with a reason",
            "Earn the point for they fall, because Hestia’s goods cost more dollars.",
          ],
        ],
        answer:
          "They fall. American buyers now have to pay $15 for olives that cost $12 last year.",
        review: ["6.5", "chain", "From the currency to AD"],
      },
      {
        id: "d1",
        ask: "Calculate Hestia’s current account balance this year. Show your work.",
        points: [
          [
            "Current account",
            "Earn the point for −24 billion drakes, with the work shown: 90 − 120 − 4 + 10.",
          ],
        ],
        answer: "90 − 120 = −30. −30 − 4 + 10 = −24 billion drakes.",
        review: ["6.1", "signs", "Credits and debits"],
      },
      {
        id: "e1",
        ask: "Suppose that incomes in the United States now rise quickly. What happens to the value of the drake? Explain.",
        points: [
          [
            "Value with a reason",
            "Earn the point for it appreciates, because Americans buy more of Hestia’s goods and demand more drakes.",
          ],
        ],
        answer:
          "It appreciates. Americans buy more imports, some of them from Hestia, so the demand for drakes shifts right.",
        review: ["6.4", "reasons", "What moves a currency"],
      },
    ],
    alternate: "In (a), you may write that one drake went from $0.20 to $0.25.",
    errors: [
      "Reading the smaller number in (a) as a fall in the drake. The rate given is the price of a dollar.",
      "Multiplying by the rate in (b).",
      "Leaving income and transfers out of the current account in (d).",
      "Confusing incomes in (e) with interest rates. The result happens to be the same, but the reason is different.",
    ],
  }),
];
