// Free-response practice in the AP Microeconomics format: one long question and one short one.
// Firms and numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "A price taker with a profit",
    headline:
      "Graph the market and one firm side by side, and then show the long-run adjustment.",
    kind: "Long question",
    prompt:
      "Umbrellas are sold in a perfectly competitive, constant-cost industry. A typical firm is maximizing its profit and is earning a positive economic profit in the short run. (The industry is made up for practice.)",
    parts: [
      {
        id: "a1",
        ask: "Draw correctly labeled side-by-side graphs of the market and of a typical firm. Show the market price, Pm, the firm’s output, qf, and its average total cost, and shade the area of its economic profit. Describe your graphs here.",
        points: [
          [
            "Market graph",
            "Earn the point for a downward-sloping demand and an upward-sloping supply that cross at Pm and Qm.",
          ],
          [
            "Firm’s demand",
            "Earn the point for a flat line at Pm on the firm’s graph, labeled as demand or marginal revenue.",
          ],
          [
            "Firm’s output",
            "Earn the point for qf where MR = MC, on the rising part of MC.",
          ],
          [
            "Profit",
            "Earn the point for ATC below Pm at qf, with the rectangle between Pm and ATC shaded, and MC through the lowest point of ATC.",
          ],
        ],
        answer:
          "Market: D slopes down and S slopes up, and they cross at Pm and Qm. Firm: a flat line at Pm is labeled D = MR = P. MC crosses it at qf. ATC is U-shaped, MC cuts it at its lowest point, and ATC at qf is below Pm. The rectangle from ATC up to Pm and from 0 to qf is the profit.",
        review: ["3.7", "side", "Two graphs, one price"],
      },
      {
        id: "b1",
        ask: "At qf, is the firm producing the allocatively efficient quantity? Explain.",
        points: [
          [
            "Allocative efficiency",
            "Earn the point for yes, because price equals marginal cost at qf.",
          ],
        ],
        answer:
          "Yes. The firm produces where P = MR = MC, so price equals marginal cost.",
        review: ["3.7", "efficient", "Two types of efficient"],
      },
      {
        id: "c1",
        ask: "What happens to the number of firms in the industry in the long run? Explain.",
        points: [
          [
            "Entry",
            "Earn the point for it rises, because positive economic profit attracts new firms.",
          ],
        ],
        answer:
          "It rises. Firms earn more here than in their next best choice, so others enter.",
        review: ["3.7", "long", "The long run pulls to zero"],
      },
      {
        id: "c2",
        ask: "What happens to the market price and to the firm’s economic profit in the long run?",
        points: [
          [
            "Long-run result",
            "Earn the point for stating that the price falls to the lowest ATC and that economic profit falls to zero.",
          ],
        ],
        answer:
          "Market supply shifts right, so the price falls until it equals the lowest ATC. Economic profit is then zero.",
        review: ["3.7", "long", "The long run pulls to zero"],
      },
      {
        id: "d1",
        ask: "Suppose instead that the firm’s yearly license fee increases while it is still earning a profit. What happens to its short-run output? Explain.",
        points: [
          [
            "Fixed cost",
            "Earn the point for it does not change, because the fee is a fixed cost and does not affect marginal cost or marginal revenue.",
          ],
        ],
        answer: "It remains at qf. The fee is a fixed cost, so MC and MR do not change.",
        review: ["3.5", "fixed", "What a fixed cost cannot do"],
      },
      {
        id: "e1",
        ask: "After the industry reaches long-run equilibrium, the demand for umbrellas falls permanently. In the short run, firms keep producing. What must be true of the market price, average total cost, and average variable cost?",
        points: [
          [
            "Loss with production",
            "Earn the point for stating that the price is below average total cost and at least as high as average variable cost.",
          ],
        ],
        answer:
          "The price falls below ATC, so firms have losses. They keep producing, so the price must be at least equal to AVC.",
        review: ["3.6", "graph", "On the graph"],
      },
      {
        id: "e2",
        ask: "How does the final long-run price compare with the long-run price before demand fell? Explain.",
        points: [
          [
            "Constant cost",
            "Earn the point for it is the same, because input prices do not change as firms leave, so the lowest ATC is the same.",
          ],
        ],
        answer:
          "It is the same. Firms exit until the price is back at the lowest ATC, and in a constant-cost industry this has not changed.",
        review: ["3.7", "long", "The long run pulls to zero"],
      },
    ],
    alternate:
      "In (b), you can also state that the marginal benefit of the last unit, shown by the price, equals its marginal cost.",
    errors: [
      "Drawing a downward-sloping demand curve for the firm.",
      "Reading the profit at the lowest point of ATC in place of at qf.",
      "Shifting MC in (d) because of a fixed cost.",
      "Forgetting the labels on one of the two graphs.",
    ],
  }),
  frq(3, 2, {
    title: "One day at the lamp workshop",
    headline: "Complete a cost table, and determine output at two different prices.",
    kind: "Short question",
    prompt:
      "The table shows the daily costs of a lamp workshop that sells in a perfectly competitive market. (The numbers are hypothetical.)",
    blocks: [
      table(
        "Daily costs of a lamp workshop",
        ["Lamps", "Total cost"],
        [
          ["0", "$60"],
          ["1", "$90"],
          ["2", "$110"],
          ["3", "$135"],
          ["4", "$175"],
          ["5", "$235"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Calculate the average variable cost of 3 lamps. Show your work.",
        points: [
          [
            "Average variable cost",
            "Earn the point for $25, with the work shown: (135 − 60) ÷ 3.",
          ],
        ],
        answer:
          "The fixed cost is $60, so the variable cost is 135 − 60 = $75. 75 ÷ 3 = $25.",
        review: ["3.2", "kinds", "Build the table"],
      },
      {
        id: "b1",
        ask: "The market price is $45. How many lamps should the workshop make? Explain with marginal analysis.",
        points: [
          [
            "Best output",
            "Earn the point for 4 lamps, because the marginal cost of the fourth lamp, $40, is less than $45, and the marginal cost of the fifth, $60, is more.",
          ],
        ],
        answer:
          "4 lamps. The fourth costs 175 − 135 = $40, less than the price of $45. The fifth costs 235 − 175 = $60, which is more.",
        review: ["3.5", "rule", "MR = MC"],
      },
      {
        id: "b2",
        ask: "Calculate the workshop’s profit at that output. Show your work.",
        points: [["Profit", "Earn the point for $5, with the work shown: 4 × 45 − 175."]],
        answer: "4 × 45 − 175 = 180 − 175 = $5.",
        review: ["3.5", "rule", "MR = MC"],
      },
      {
        id: "c1",
        ask: "The price falls to $24. Should the workshop produce in the short run? Explain with numbers.",
        points: [
          [
            "Shutdown",
            "Earn the point for no, because the price is below the lowest average variable cost, $25.",
          ],
        ],
        answer:
          "No. AVC is $30 at 1 lamp, $25 at 2 and at 3, and higher after that. A price of $24 is below the lowest AVC, so the workshop should shut down and lose only its fixed cost of $60.",
        review: ["3.6", "tonight", "Open tonight?"],
      },
      {
        id: "d1",
        ask: "All costs in the table are explicit. The owner could earn $30 a day elsewhere. At the price of $45, is her economic profit positive, negative, or zero? Explain.",
        points: [
          [
            "Economic profit",
            "Earn the point for negative, because the accounting profit of $5 is less than the implicit cost of $30.",
          ],
        ],
        answer: "Negative. 5 − 30 = −$25. She would be better off with the other work.",
        review: ["3.4", "two", "Two ways to subtract"],
      },
    ],
    alternate:
      "In (c), you can compare totals: at $24, the best output brings in less than its variable cost, so the loss is more than $60.",
    errors: [
      "Dividing the total cost, and not the variable cost, by 3 in (a).",
      "Choosing the output with the lowest average total cost.",
      "Shutting down in (c) because of the fixed cost. Compare the price with AVC only.",
      "Leaving the owner’s time out of economic profit.",
    ],
  }),
];
