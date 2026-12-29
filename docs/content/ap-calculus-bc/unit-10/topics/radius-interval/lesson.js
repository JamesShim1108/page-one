import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("10.13", {
  summary:
    "Put an x into a series, and it converges for some values and not for others. Find out which.",
  minutes: 9,
  learningGoals: [
    "LIM-8.D Determine the radius of convergence and interval of convergence for a power series.",
  ],
  bigIdea: "Use the ratio test to find the radius, and then test each endpoint by hand.",
  context:
    "A Taylor polynomial has a last term. A power series does not. So the first question is where it makes sense at all.",
  sections: [
    section(
      "shape",
      "Always centered",
      [
        "A power series has the form Σ aₙ(x − c)ⁿ. It always converges at its center, x = c. There are three possibilities: only at the center, everywhere, or inside some distance R on both sides.",
        "The distance R is the radius of convergence. If R = 3 and the center is 2, the series converges for −1 < x < 5, and it diverges outside. At −1 and at 5, anything can happen.",
        sort(
          "Find the center",
          "Write each one as (x − c).",
          ["2", "−4", "0"],
          [
            ["Σ (x − 2)ⁿ/n", 0, "x − 2 is 0 at 2."],
            ["Σ (x + 4)ⁿ/n!", 1, "x + 4 = x − (−4)."],
            ["Σ xⁿ/5ⁿ", 2, "x = x − 0."],
            ["Σ n(x − 2)ⁿ", 0, "The n in front does not move the center."],
          ],
        ),
      ],
      "A center, and a distance on each side.",
    ),
    section(
      "ratio",
      "The ratio test finds R",
      [
        order(
          "Find the interval of convergence of Σ (x − 2)ⁿ/(n · 3ⁿ)",
          "Put the steps in order.",
          [
            "Write the ratio |aₙ₊₁/aₙ| and simplify: (|x − 2|/3) · n/(n + 1).",
            "Take the limit: |x − 2|/3.",
            "Set it below 1: |x − 2| < 3, so −1 < x < 5.",
            "Test x = 5: Σ 1/n diverges.",
            "Test x = −1: Σ (−1)ⁿ/n converges.",
            "Write the interval: −1 ≤ x < 5.",
          ],
          "At the endpoints, L = 1, so the ratio test cannot decide.",
        ),
        "If the limit is 0 for every x, as in Σ xⁿ/n!, the series converges everywhere. If it is infinite, as in Σ n!xⁿ, the series converges only at its center.",
      ],
      "Limit below 1, and solve for x.",
    ),
    section(
      "ends",
      "The ends need their own tests",
      [
        graph(
          "Converges from −1, which is included, to 5, which is not",
          "A number line from −3 to 7. A thick segment runs from a filled circle at −1 to an open circle at 5. The center, 2, is marked.",
          [-3, 7],
          [-1, 1],
          {
            height: 160,
            ticks: { x: 1, y: 5 },
            grid: false,
            axisLabels: { x: "", y: "" },
            interactive: false,
            segments: [{ from: [-1, 0], to: [5, 0], color: 3 }],
            points: [
              { at: [-1, 0], label: "Σ (−1)ⁿ/n", position: "n" },
              { at: [5, 0], open: true, label: "Σ 1/n", position: "n" },
              { mark: false, at: [2, 0], label: "center 2", position: "s" },
            ],
          },
        ),
        "Put each endpoint in for x. You get a series of numbers, often a p-series or an alternating series. Test each one, and include the endpoint only if it converges.",
        [
          "Differentiate or integrate, and R stays",
          "If a series has radius 3, its derivative and its integral also have radius 3. The endpoints may change, so test them again.",
        ],
      ],
      "Put each end in, and test it.",
    ),
  ],
  terms: {
    "Power series": "A series of the form Σ aₙ(x − c)ⁿ.",
    "Radius of convergence":
      "The distance R from the center within which a power series converges.",
    "Interval of convergence":
      "All the values of x for which a power series converges, with the endpoints checked.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "What one point tells you",
      body: "A power series centered at 2 converges at x = 6.",
      transferQuestion: "Must it converge at x = −1? At x = −2?",
      feedback:
        "It converges at a distance of 4, so R is at least 4. The point −1 is only 3 away, so yes. The point −2 is exactly 4 away, on the other side. It could be an endpoint, so you cannot be sure.",
    },
  ],
  sourceIds: ["fiveable-10", "albert-10"],
});
