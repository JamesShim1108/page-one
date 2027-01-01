// Free-response practice in the AP Microeconomics format: one long question and one short one.
// Firms and numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "The only bridge in town",
    headline:
      "Graph a monopoly, calculate its deadweight loss, and analyze price discrimination.",
    kind: "Long question",
    prompt:
      "Tollmaster owns the only bridge over a river. Its demand curve slopes down, its marginal cost curve slopes up, and it is earning a positive economic profit. It charges every driver the same toll. (The company is made up for practice.)",
    parts: [
      {
        id: "a1",
        ask: "Draw a correctly labeled graph for Tollmaster. Show its profit-maximizing quantity, Qm, and its price, Pm, and shade its economic profit. Describe your graph here.",
        points: [
          [
            "Demand and MR",
            "Earn the point for a downward-sloping demand curve with a marginal revenue curve below it.",
          ],
          ["Quantity", "Earn the point for Qm where MR = MC."],
          ["Price", "Earn the point for Pm on the demand curve, directly above Qm."],
          [
            "Profit",
            "Earn the point for ATC below Pm at Qm, with the rectangle between them shaded, and MC through the lowest point of ATC.",
          ],
        ],
        answer:
          "D slopes down, and MR lies below it from the same starting point. MC rises and crosses MR at Qm. Pm is on D above Qm. ATC is U-shaped, MC crosses it at its lowest point, and ATC at Qm is below Pm. The rectangle from ATC to Pm and from 0 to Qm is the profit.",
        review: ["4.2", "graph", "Draw it for points"],
      },
      {
        id: "a2",
        ask: "Label the allocatively efficient quantity Qe on your graph, and describe the area of deadweight loss.",
        points: [
          [
            "Efficient quantity",
            "Earn the point for Qe where demand crosses MC, to the right of Qm.",
          ],
          [
            "Deadweight loss",
            "Earn the point for the area between demand and MC from Qm to Qe.",
          ],
        ],
        answer:
          "Qe is where D crosses MC, to the right of Qm. The deadweight loss is the area below D and above MC between Qm and Qe.",
        review: ["4.2", "loss", "What the town loses"],
      },
      {
        id: "b1",
        ask: "At Qm, is demand elastic, inelastic, or unit elastic? Explain.",
        points: [
          [
            "Elasticity",
            "Earn the point for elastic, because marginal revenue is positive at Qm.",
          ],
        ],
        answer:
          "Elastic. MC is positive, so MR is positive at Qm, and MR is positive only where demand is elastic.",
        review: ["4.2", "elastic", "It never sells where demand is inelastic"],
      },
      {
        id: "c1",
        ask: "The town raises Tollmaster’s yearly property tax. What happens to Qm and Pm in the short run? Explain.",
        points: [
          [
            "Fixed cost",
            "Earn the point for neither changes, because the tax is a fixed cost and does not affect MR or MC.",
          ],
        ],
        answer:
          "Neither changes. The property tax is a fixed cost, so MR and MC remain the same. Only the profit falls.",
        review: ["4.2", "graph", "Draw it for points"],
      },
      {
        id: "d1",
        ask: "Tollmaster learns to charge each driver the most that he or she would pay. What happens to the number of crossings? Explain.",
        points: [
          [
            "Output",
            "Earn the point for it rises to Qe, because each additional crossing no longer lowers the toll of the others, so Tollmaster sells until price equals MC.",
          ],
        ],
        answer:
          "It rises to Qe. A lower toll for one driver no longer lowers the toll for the others, so marginal revenue equals the price. Tollmaster sells until the price equals MC.",
        review: ["4.3", "perfect", "Perfect price discrimination"],
      },
      {
        id: "d2",
        ask: "What happens to consumer surplus after this change?",
        points: [["Consumer surplus", "Earn the point for it falls to zero."]],
        answer:
          "It falls to zero, because every driver pays the full value of the crossing.",
        review: ["4.3", "perfect", "Perfect price discrimination"],
      },
    ],
    alternate:
      "In (b), you can state that a firm at an inelastic point could raise its revenue and cut its cost by selling less, so it would not stay there.",
    errors: [
      "Reading Pm at the crossing of MR and MC.",
      "Placing Qe at the lowest point of ATC.",
      "Raising the price in (c) “to pay the tax.”",
      "Stating that perfect price discrimination creates deadweight loss.",
    ],
  }),
  frq(4, 2, {
    title: "Two coffee chains",
    headline:
      "Interpret a payoff matrix, find the equilibrium, and determine an incentive that changes it.",
    kind: "Short question",
    prompt:
      "Beanery and Cupful are the only coffee chains in a town. Each decides separately whether to open on Sundays. The table shows their weekly profits, with Beanery’s first. (The chains and the numbers are made up for practice.)",
    blocks: [
      table(
        "Weekly profits: Beanery, Cupful",
        ["Beanery’s choice", "Cupful: Open", "Cupful: Closed"],
        [
          ["Open", "$900, $700", "$1,500, $600"],
          ["Closed", "$650, $1,200", "$1,100, $1,000"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "If Cupful is closed on Sundays, what is Beanery’s best choice? Explain with numbers.",
        points: [
          ["Best answer", "Earn the point for open, because $1,500 is more than $1,100."],
        ],
        answer: "Open. It earns $1,500, and it would earn $1,100 if it closed.",
        review: ["4.5", "read", "How to read a payoff table"],
      },
      {
        id: "b1",
        ask: "Does Cupful have a dominant strategy? Explain with numbers.",
        points: [
          [
            "Dominant strategy",
            "Earn the point for yes, to open, because $700 is more than $600 and $1,200 is more than $1,000.",
          ],
        ],
        answer:
          "Yes, to open. If Beanery opens, 700 beats 600. If Beanery closes, 1,200 beats 1,000.",
        review: ["4.5", "read", "How to read a payoff table"],
      },
      {
        id: "c1",
        ask: "What is the Nash equilibrium, and what does each chain earn in it?",
        points: [
          [
            "Nash equilibrium",
            "Earn the point for both open, with $900 for Beanery and $700 for Cupful.",
          ],
        ],
        answer: "Both open. Beanery earns $900, and Cupful earns $700.",
        review: ["4.5", "nash", "Where it ends"],
      },
      {
        id: "c2",
        ask: "Would both chains earn more if they could agree on Sundays and keep the agreement? Explain with numbers.",
        points: [
          [
            "Cooperation",
            "Earn the point for yes, because if both close, they earn $1,100 and $1,000, which is more than $900 and $700.",
          ],
        ],
        answer:
          "Yes. If both close, Beanery earns $1,100 and Cupful earns $1,000. Both amounts are larger than in the equilibrium.",
        review: ["4.5", "nash", "Where it ends"],
      },
      {
        id: "d1",
        ask: "A church offers Beanery a weekly payment if it closes on Sundays. How large must the payment be to make closing Beanery’s dominant strategy? Show your work.",
        points: [
          [
            "Incentive",
            "Earn the point for more than $400, with the work shown: 900 − 650 = 250 and 1,500 − 1,100 = 400.",
          ],
        ],
        answer:
          "If Cupful opens, Beanery gives up 900 − 650 = $250. If Cupful closes, it gives up 1,500 − 1,100 = $400. The payment must be more than $400.",
        review: ["4.5", "change", "Change the game"],
      },
    ],
    alternate:
      "In (d), an answer of $401 is acceptable as the smallest whole-dollar payment.",
    errors: [
      "Comparing Beanery’s $900 with Cupful’s $700 to find a dominant strategy.",
      "Calling the cell with the largest total the Nash equilibrium.",
      "Using the smaller of the two losses, $250, in (d).",
    ],
  }),
];
