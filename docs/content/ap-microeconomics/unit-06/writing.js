// Free-response practice in the AP Microeconomics format: one long question and one short one.
// Firms and numbers are made up.
import { frq, market, table } from "../kit.js";

export const writingQuizzes = [
  frq(6, 1, {
    title: "Dust from the quarry",
    headline:
      "Measure an external cost, correct the externality, and evaluate an ineffective policy.",
    kind: "Long question",
    prompt:
      "Gravel is sold in a perfectly competitive market. Quarries create dust that harms people who live nearby, and they do not pay for it. The marginal external cost is the same for each ton. (The numbers are hypothetical.)",
    blocks: [
      market(
        "The market for gravel",
        "MSB falls from $26. MPC rises from $2, and MSC rises from $10. MPC meets MSB at 12 tons and $14. MSC meets MSB at 8 tons and $18.",
        {
          demand: [26, 1],
          supply: [2, 1],
          names: { D: "MSB", S: "MPC" },
          window: [18, 30],
          ticks: [2, 2],
          more: {
            functions: [
              {
                expr: "10 + x",
                domain: [0, 16.5],
                label: "MSC",
                labelAt: 16.5,
                labelPosition: "e",
                color: 3,
              },
            ],
          },
        },
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Identify the market price and quantity.",
        points: [["Market outcome", "Earn the point for $14 and 12 tons."]],
        answer: "$14 and 12 tons, where MPC meets MSB.",
        review: ["6.2", "negative", "A cost for someone else"],
      },
      {
        id: "a2",
        ask: "Identify the socially optimal quantity. Explain.",
        points: [
          [
            "Optimal quantity",
            "Earn the point for 8 tons, because MSB equals MSC there.",
          ],
        ],
        answer:
          "8 tons, because marginal social benefit equals marginal social cost there.",
        review: ["6.1", "optimum", "The best quantity for everyone"],
      },
      {
        id: "b1",
        ask: "What is the marginal external cost of a ton of gravel?",
        points: [
          [
            "External cost",
            "Earn the point for $8, the vertical distance between MSC and MPC.",
          ],
        ],
        answer: "$8. MSC is $8 above MPC at every quantity.",
        review: ["6.2", "negative", "A cost for someone else"],
      },
      {
        id: "b2",
        ask: "Calculate the deadweight loss of the market outcome. Show your work.",
        points: [
          [
            "Deadweight loss",
            "Earn the point for $16, with the work shown: ½ × (12 − 8) × 8.",
          ],
        ],
        answer: "At 12 tons, MSC is $22, and MSB is $14. ½ × (12 − 8) × (22 − 14) = $16.",
        review: ["6.1", "size", "How large is the loss?"],
      },
      {
        id: "c1",
        ask: "Which per-unit tax would lead the market to the socially optimal quantity? What price would buyers pay with this tax?",
        points: [
          ["Tax", "Earn the point for $8 per ton."],
          ["Price", "Earn the point for $18 per ton."],
        ],
        answer:
          "A tax of $8 per ton raises MPC to MSC. The market sells 8 tons, and buyers pay $18.",
        review: ["6.2", "fix", "Closing the wedge"],
      },
      {
        id: "c2",
        ask: "Calculate the revenue from this tax.",
        points: [["Revenue", "Earn the point for $64: 8 × 8."]],
        answer: "$8 × 8 tons = $64.",
        review: ["2.8", "tax", "A tax is a wedge"],
      },
      {
        id: "d1",
        ask: "A council member suggests a yearly lump-sum tax on each quarry in place of the per-unit tax. Would this lead to the optimal quantity in the short run? Explain.",
        points: [
          [
            "Lump-sum tax",
            "Earn the point for no, because it does not change marginal cost, so quarries still produce 12 tons.",
          ],
        ],
        answer:
          "No. A lump-sum tax is a fixed cost. MPC remains the same, so the quarries still produce 12 tons.",
        review: ["6.4", "lump", "Per unit or lump sum?"],
      },
      {
        id: "e1",
        ask: "Suppose instead that one company owned all of the quarries and acted as a monopoly without any tax. Would its output be larger or smaller than 12 tons? Explain.",
        points: [
          [
            "Monopoly output",
            "Earn the point for smaller, because marginal revenue is below the price, so it holds back output.",
          ],
        ],
        answer: "Smaller. A monopoly produces where MR = MC, and MR lies below demand.",
        review: ["4.2", "numbers", "Follow one monopolist"],
      },
      {
        id: "e2",
        ask: "Could the monopoly’s output be closer to the social optimum than the output of the competitive market? Explain.",
        points: [
          [
            "Second look",
            "Earn the point for yes, because the competitive market makes too much, and a monopoly makes less.",
          ],
        ],
        answer:
          "Yes. The competitive market makes 4 tons too many. A monopoly cuts output to raise its price, and that also cuts the dust. Here, MR = 26 − 2Q = 2 + Q gives Q = 8.",
        review: ["6.1", "failures", "Where it goes wrong"],
      },
    ],
    alternate:
      "In (c) (i), a student who says that the tax equals the marginal external cost and reads $18 from the graph earns both points.",
    errors: [
      "Shifting the supply curve in (a) to show the pollution. The quarries’ own costs have not changed.",
      "Using the market quantity, 12, for the tax revenue.",
      "Stating that a monopoly is always worse. With a negative externality, it can be closer to the optimum.",
    ],
  }),
  frq(6, 2, {
    title: "Mosquitoes in Marlow",
    headline: "Classify a good, explain the free-rider problem, and compare two taxes.",
    kind: "Short question",
    prompt:
      "The town of Marlow has 500 households. Spraying the marshes would protect the entire town from mosquitoes. It would cost $20,000 a year and is worth $60 a year to each household. (The town and the numbers are made up for practice.)",
    blocks: [
      table(
        "Two households in Marlow",
        ["Household", "Yearly income", "Yearly value of the spraying"],
        [
          ["Abara", "$30,000", "$60"],
          ["Lindqvist", "$120,000", "$60"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Is the protection from mosquitoes rival? Is it excludable? Explain both.",
        points: [
          [
            "Both traits",
            "Earn the point for neither, because one household’s protection takes nothing from another’s and no one in town can be excluded.",
          ],
        ],
        answer:
          "It is not rival, because protecting one household leaves just as much for the others. It is not excludable, because the spraying protects the entire town.",
        review: ["6.3", "traits", "Two questions about any good"],
      },
      {
        id: "b1",
        ask: "Is the spraying worth its cost for the town? Show your work.",
        points: [
          [
            "Comparison",
            "Earn the point for yes, with the work shown: 500 × 60 = $30,000, which is more than $20,000.",
          ],
        ],
        answer: "Yes. 500 × $60 = $30,000, and the cost is $20,000.",
        review: ["6.1", "size", "How large is the loss?"],
      },
      {
        id: "b2",
        ask: "A private company asks each household to pay $40. Explain why it will probably not collect enough.",
        points: [
          [
            "Free riders",
            "Earn the point for stating that households can enjoy the protection without paying.",
          ],
        ],
        answer:
          "Every household is protected whether it pays or not, so many will not pay. They are free riders.",
        review: ["6.3", "rider", "The free rider"],
      },
      {
        id: "c1",
        ask: "The town pays for the spraying with a tax of $40 on each household. Is this tax progressive, proportional, or regressive? Explain with the two households.",
        points: [
          [
            "Type of tax",
            "Earn the point for regressive, because $40 is a larger share of the Abaras’ income than of the Lindqvists’.",
          ],
        ],
        answer: "Regressive. $40 is about 0.13% of $30,000 and about 0.03% of $120,000.",
        review: ["6.5", "taxes", "Taxes and the shares"],
      },
      {
        id: "d1",
        ask: "The town changes to a progressive income tax and gives cash payments to its poorest households. What happens to Marlow’s Gini coefficient after taxes and payments?",
        points: [
          [
            "Gini coefficient",
            "Earn the point for it falls, because incomes become more equal.",
          ],
        ],
        answer: "It falls. Incomes after taxes and payments are closer together.",
        review: ["6.5", "measure", "Drawing the shares"],
      },
    ],
    alternate:
      "In (b) (i), you can also compare per household: the cost is 20,000 ÷ 500 = $40, and the value is $60.",
    errors: [
      "Calling the good public because the town pays for it. Use the two traits.",
      "Comparing the total cost with the value for one household.",
      "Calling the tax proportional because everyone pays the same number of dollars.",
    ],
  }),
];
