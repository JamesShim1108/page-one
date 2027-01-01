import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.11", {
  summary:
    "How to integrate by parts, the reverse of the product rule. This topic is on the BC Exam only.",
  minutes: 14,
  learningGoals: [
    "FUN-6.E.a Determine indefinite integrals that require integration by parts.",
    "FUN-6.E.b Evaluate definite integrals that require integration by parts.",
  ],
  bigIdea:
    "Integration by parts trades one integral for another. You win if the new one is easier.",
  context:
    "Substitution undoes the chain rule. It does not help with a product such as x eˣ, where neither factor is the derivative of the other’s inside. For products, undo the product rule.",
  sections: [
    section(
      "formula",
      "The formula is the product rule, rearranged.",
      [
        "The product rule says that the derivative of uv is u v′ + v u′. Integrate both sides and move one term over: ∫ u dv = uv − ∫ v du.",
        "To use it, split the integrand into two pieces. Call one piece u, and take its derivative to get du. Call the rest dv, and integrate it to get v.",
        order(
          "Find ∫ x eˣ dx",
          "Put the steps in order.",
          [
            "Choose u = x and dv = eˣ dx.",
            "Find du = dx and v = eˣ.",
            "Put them in the formula: x eˣ − ∫ eˣ dx.",
            "Do the new integral: x eˣ − eˣ + C.",
            "Check: the derivative is eˣ + x eˣ − eˣ = x eˣ.",
          ],
          "du and v come from u and dv, so the choice is always first.",
        ),
        [
          "What if you choose the other way?",
          "With u = eˣ and dv = x dx, the new integral is ∫ (x²/2)eˣ dx. It is worse than the one you started with. That is a sign to switch.",
        ],
      ],
      "∫ u dv = uv − ∫ v du.",
    ),
    section(
      "choosing",
      "Let u be the piece that gets simpler.",
      [
        "The derivative of x is 1, and the derivative of ln x is 1/x. Both are simpler than what you started with, so they make a good u. eˣ, sin x, and cos x do not get simpler, but they are easy to integrate, so they make a good dv.",
        table(
          "Choose u from the top of this list",
          ["Kind of function", "Example"],
          [
            ["Logarithm", "ln x"],
            ["Inverse trigonometric", "arctan x"],
            ["Algebraic", "x, x²"],
            ["Trigonometric", "sin x, cos x"],
            ["Exponential", "eˣ"],
          ],
        ),
        "The first letters spell LIATE. For ∫ x² ln x dx, ln x is above x² in the list, so u = ln x and dv = x² dx.",
        "Sometimes there is only one factor. For ∫ ln x dx, let u = ln x and dv = dx. Then v = x, and the integral is x ln x − ∫ x · (1/x) dx = x ln x − x + C.",
        graph(
          "The area under y = ln x from 1 to e is exactly 1",
          "The curve y = ln x rises from (1, 0) to (e, 1). The region under the curve from x = 1 to x = e is shaded in one color. The region to the left of the curve, inside the rectangle that is e wide and 1 high, is shaded in another.",
          [-0.3, 3.4],
          [-0.3, 1.4],
          {
            height: 250,
            ticks: { x: [{ at: 1 }, { at: 2 }, { at: 2.7183, label: "e" }], y: 0.5 },
            regions: [
              { expr: "ln(x)", from: 1, to: 2.7183 },
              { expr: "1", from: 0, to: 1, color: 2 },
              { expr: "1", base: "ln(x)", from: 1, to: 2.7183, color: 2 },
            ],
            functions: [
              {
                expr: "ln(x)",
                domain: [0.7, 3.2],
                label: "y = ln x",
                labelAt: 3,
                labelPosition: "nw",
              },
            ],
            points: [
              { mark: false, at: [2.1, 0.25], label: "∫ u dv", position: "n" },
              { mark: false, at: [0.8, 0.5], label: "∫ v du", position: "n" },
            ],
            interactive: false,
          },
        ),
        "This picture is the formula. The whole rectangle has area uv = 1 · e. Take away the part on the left, ∫[0, 1] eʸ dy = e − 1, and the area under the curve is e − (e − 1) = 1.",
        sort(
          "What should u be?",
          "Pick the better choice of u for each integral.",
          ["u is the power of x", "u is the other function"],
          [
            ["∫ x cos x dx", 0, "The derivative of x is 1."],
            ["∫ x³ ln x dx", 1, "ln x is hard to integrate and easy to differentiate."],
            ["∫ x² eˣ dx", 0, "Each step lowers the power of x."],
            ["∫ x arctan x dx", 1, "The derivative of arctan x is 1/(1 + x²)."],
          ],
        ),
      ],
      "Logs and inverse trig functions make the best u, and then powers of x.",
    ),
    section(
      "more",
      "Limits, repeats, and loops.",
      [
        "For a definite integral, the uv part has limits too: ∫[a, b] u dv = u(b)v(b) − u(a)v(a) − ∫[a, b] v du.",
        "This also works when you have only a table. If f(0) = 2, f(3) = 5, and ∫[0, 3] f(x) dx = 8, then ∫[0, 3] x f′(x) dx = 3 · 5 − 0 · 2 − 8 = 7. Here u = x and dv = f′(x) dx.",
        "A power such as x² takes two rounds. For ∫ x² eˣ dx, the first round gives x² eˣ − ∫ 2x eˣ dx, and the second round finishes it: x² eˣ − 2x eˣ + 2eˣ + C.",
        "For ∫ eˣ cos x dx, two rounds bring back the integral you started with. Call it I. You get I = eˣ sin x + eˣ cos x − I. Solve for I: I = (1/2)eˣ(sin x + cos x) + C.",
      ],
      "Use parts again if the new integral is simpler but not finished.",
    ),
  ],
  terms: {
    "Integration by parts": "The rule ∫ u dv = uv − ∫ v du. It undoes the product rule.",
    LIATE:
      "An order for choosing u: logarithmic, inverse trigonometric, algebraic, trigonometric, exponential.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Watch the second minus sign",
      body: "In a second round, the whole result is subtracted. Put it in brackets before you remove the minus sign: x² eˣ − [2x eˣ − 2eˣ]. Many lost points come from the last term.",
      transferQuestion: "What is ∫ x cos x dx?",
      feedback:
        "With u = x and dv = cos x dx, it is x sin x − ∫ sin x dx = x sin x + cos x + C.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6bc"],
});
