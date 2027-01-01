// Free-response practice in the AP Microeconomics format: one long question and one short one.
// Firms and numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "Two islands and a boat",
    headline:
      "Interpret a table, determine who should specialize in each good, and identify terms of trade.",
    kind: "Long question",
    prompt:
      "The islands of Osk and Pell each have 100 workers, and they make only fish and rope. The table shows what each island can make in a week if all of its workers make one good. Opportunity costs are constant on both islands. (The islands and the numbers are made up for practice.)",
    blocks: [
      table(
        "Largest weekly output",
        ["Island", "Fish (boxes)", "Rope (coils)"],
        [
          ["Osk", "600", "300"],
          ["Pell", "400", "400"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Draw a correctly labeled graph of Osk’s production possibilities curve, with fish on the horizontal axis. Plot the numerical end points. Describe your graph here.",
        points: [
          [
            "Curve with end points",
            "Earn the point for a straight line that slopes down from 300 coils on the vertical axis to 600 boxes on the horizontal axis, with both axes labeled.",
          ],
        ],
        answer:
          "Rope is on the vertical axis, and fish is on the horizontal axis. The PPC is a straight line from 300 coils of rope to 600 boxes of fish.",
        review: ["1.3", "line", "One baker, one constant cost"],
      },
      {
        id: "a2",
        ask: "Osk makes 200 boxes of fish and 150 coils of rope this week. Is this point inside, on, or outside the curve? Explain with numbers.",
        points: [
          [
            "Position with numbers",
            "Earn the point for inside, because with 200 boxes of fish Osk could make 200 coils of rope.",
          ],
        ],
        answer:
          "Inside. The 200 boxes use a third of the workers. The other two thirds could make 200 coils, and Osk makes only 150.",
        review: ["1.3", "use", "Efficient, wasted, out of reach"],
      },
      {
        id: "b1",
        ask: "Which island has the absolute advantage in rope? Explain.",
        points: [
          [
            "Absolute advantage",
            "Earn the point for Pell, because it can make 400 coils with the same number of workers, and Osk can make 300.",
          ],
        ],
        answer: "Pell. With 100 workers, it makes 400 coils, and Osk makes 300.",
        review: ["1.4", "roommates", "Two roommates"],
      },
      {
        id: "b2",
        ask: "Calculate the opportunity cost of one box of fish on each island. Show your work.",
        points: [
          ["Osk’s cost", "Earn the point for ½ coil, with the work shown: 300 ÷ 600."],
          ["Pell’s cost", "Earn the point for 1 coil, with the work shown: 400 ÷ 400."],
        ],
        answer: "Osk: 300 ÷ 600 = ½ coil of rope. Pell: 400 ÷ 400 = 1 coil of rope.",
        review: ["1.4", "roommates", "Two roommates"],
      },
      {
        id: "b3",
        ask: "Which island has the comparative advantage in fish? Explain with your numbers.",
        points: [
          [
            "Comparative advantage",
            "Earn the point for Osk, because ½ coil is less than 1 coil.",
          ],
        ],
        answer: "Osk. A box of fish costs it ½ coil of rope, and it costs Pell 1 coil.",
        review: ["1.4", "roommates", "Two roommates"],
      },
      {
        id: "c1",
        ask: "The islands agree to trade 1 box of fish for ¾ of a coil of rope. Is this good for both? Explain.",
        points: [
          [
            "Terms of trade",
            "Earn the point for yes, because ¾ lies between the opportunity costs of ½ and 1.",
          ],
        ],
        answer:
          "Yes. Osk gets ¾ of a coil for a box that costs it ½. Pell pays ¾ of a coil for a box that would cost it 1.",
        review: ["1.4", "price", "A price that both accept"],
      },
      {
        id: "c2",
        ask: "Osk makes only fish and Pell makes only rope. They trade 200 boxes of fish for 150 coils of rope. Can Osk’s own PPC reach what Osk consumes now? Explain with numbers.",
        points: [
          [
            "Consumption after trade",
            "Earn the point for stating that Osk consumes 400 boxes of fish and 150 coils of rope.",
          ],
          [
            "Comparison with the PPC",
            "Earn the point for no, because with 400 boxes of fish Osk alone could make only 100 coils.",
          ],
        ],
        answer:
          "Osk keeps 600 − 200 = 400 boxes and receives 150 coils. Alone, it could make only 100 coils along with 400 boxes, so the point is outside its PPC.",
        review: ["1.4", "price", "A price that both accept"],
      },
      {
        id: "d1",
        ask: "Pell finds a faster way to twist rope. It changes nothing about fishing. What happens to Pell’s opportunity cost of a box of fish? Explain.",
        points: [
          [
            "Direction with a reason",
            "Earn the point for it rises, because the workers who catch a box of fish could now make more rope.",
          ],
        ],
        answer:
          "It rises. The same workers could now make more rope, so more rope is given up for each box of fish.",
        review: ["1.3", "line", "One baker, one constant cost"],
      },
    ],
    alternate:
      "In (a) (ii), you can also start from the rope: with 150 coils, Osk could make 300 boxes of fish and not only 200.",
    errors: [
      "Comparing 600 with 400 to find the comparative advantage in fish. That is the absolute advantage.",
      "Writing the cost of a coil of rope when the question asks about a box of fish.",
      "Drawing a bowed-out curve, although the question says that the cost is constant.",
      "Stating that trade moves Osk’s PPC. Trade moves what Osk consumes, not what it can make.",
    ],
  }),
  frq(1, 2, {
    title: "A budget for lunch",
    headline: "Allocate $24 to maximize total utility.",
    kind: "Short question",
    prompt:
      "Priya has $24 for wraps, which cost $6, and salads, which cost $3. The table shows her marginal utility for each. (The numbers are hypothetical.)",
    blocks: [
      table(
        "Priya’s marginal utility",
        ["Unit", "Wraps", "Salads"],
        [
          ["1st", "60", "27"],
          ["2nd", "48", "24"],
          ["3rd", "30", "15"],
          ["4th", "18", "9"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "What is Priya’s total utility from 3 wraps? Show your work.",
        points: [
          ["Total utility", "Earn the point for 138, with the work shown: 60 + 48 + 30."],
        ],
        answer: "60 + 48 + 30 = 138 utils.",
        review: ["1.6", "total", "Total and marginal"],
      },
      {
        id: "b1",
        ask: "Calculate the marginal utility per dollar of the second wrap and of the second salad.",
        points: [
          [
            "Both ratios",
            "Earn the point for 8 utils per dollar for each: 48 ÷ 6 and 24 ÷ 3.",
          ],
        ],
        answer: "Wrap: 48 ÷ 6 = 8 utils per dollar. Salad: 24 ÷ 3 = 8 utils per dollar.",
        review: ["1.6", "budget", "The most from a budget"],
      },
      {
        id: "b2",
        ask: "How many wraps and salads should Priya buy with $24? Explain with marginal analysis.",
        points: [
          [
            "Best combination",
            "Earn the point for 3 wraps and 2 salads, because the last wrap and the last salad that she can afford give the most utility per dollar and the entire budget is spent.",
          ],
        ],
        answer:
          "3 wraps and 2 salads. The best buys per dollar are 10, 9, 8, and 8, which cost $18. With the last $6, a third wrap gives 30 utils, and two more salads give 15 + 9 = 24. Therefore, she buys the wrap: 3 × $6 + 2 × $3 = $24.",
        review: ["1.6", "budget", "The most from a budget"],
      },
      {
        id: "c1",
        ask: "The price of a wrap rises. Does Priya’s marginal utility per dollar from wraps rise, fall, or remain the same? Explain.",
        points: [
          [
            "Change in the ratio",
            "Earn the point for it falls, because the same utility is divided by a higher price.",
          ],
        ],
        answer:
          "It falls. The utility of a wrap is the same, and it is divided by a higher price.",
        review: ["1.6", "budget", "The most from a budget"],
      },
      {
        id: "d1",
        ask: "Priya paid $30 last month for a lunch box. Should this change what she buys today? Explain.",
        points: [
          [
            "Sunk cost",
            "Earn the point for no, because the $30 is a sunk cost and does not depend on today’s choice.",
          ],
        ],
        answer: "No. The $30 is gone whatever she buys today, so it is a sunk cost.",
        review: ["1.6", "sunk", "Money that is gone"],
      },
    ],
    alternate:
      "In (b) (ii), you can also compare totals: 3 wraps and 2 salads give 138 + 51 = 189 utils, and 2 wraps and 4 salads give 108 + 75 = 183.",
    errors: [
      "Comparing 48 with 24 without dividing by the prices.",
      "Choosing a combination that costs more than $24.",
      "Stopping at $18 because the ratios are equal there. The rule also says to spend the entire budget.",
    ],
  }),
];
