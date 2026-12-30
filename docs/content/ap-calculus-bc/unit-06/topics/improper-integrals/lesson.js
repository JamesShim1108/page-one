import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

const slider = { name: "b", label: "Right end", min: 2, max: 20, step: 1, value: 4 };

export const lesson = build("6.13", {
  summary:
    "How to evaluate improper integrals and determine whether they converge. This topic is on the BC Exam only.",
  minutes: 13,
  learningGoals: [
    "LIM-6.A Evaluate an improper integral or determine that the integral diverges.",
  ],
  bigIdea:
    "Infinity is not a number that you can plug in. Stop at b, find the area, and then let b go to infinity.",
  context:
    "The definite integral was defined on an interval from a to b, for a function that stays bounded. What if the interval goes on forever, or the graph shoots up to infinity? A limit handles both cases.",
  sections: [
    section(
      "infinite-interval",
      "Some endless regions have a finite area.",
      [
        "Here are two curves that look alike. Both get close to the axis as x grows. Move the sliders and compare the areas.",
        graph(
          "y = 1/x² from 1 to b",
          "The curve y = 1/x² falls quickly toward the x-axis. The region from x = 1 to x = b is shaded, and a label gives its area, 1 − 1/b.",
          [0, 21],
          [-0.12, 1.15],
          {
            height: 230,
            ticks: { x: 5, y: 0.5 },
            sliders: [slider],
            regions: [{ expr: "1/x^2", from: 1, to: "b" }],
            functions: [{ expr: "1/x^2", domain: [0.93, 21] }],
            points: [
              { mark: false, at: [6, 0.6], label: "area = {1 - 1/b}", position: "e" },
            ],
          },
        ),
        graph(
          "y = 1/x from 1 to b",
          "The curve y = 1/x falls more slowly toward the x-axis. The region from x = 1 to x = b is shaded, and a label gives its area, ln b.",
          [0, 21],
          [-0.12, 1.15],
          {
            height: 230,
            ticks: { x: 5, y: 0.5 },
            sliders: [slider],
            regions: [{ expr: "1/x", from: 1, to: "b", color: 2 }],
            functions: [{ expr: "1/x", domain: [0.87, 21], color: 2 }],
            points: [
              { mark: false, at: [6, 0.6], label: "area = {ln(b)}", position: "e" },
            ],
          },
        ),
        "The first area is 1 − 1/b. It gets closer to 1 and never passes it. The second area is ln b. It grows slowly, but it has no upper limit.",
        "So we write ∫[1, ∞] 1/x² dx = lim[b → ∞] (1 − 1/b) = 1 and say that the integral converges to 1. The integral ∫[1, ∞] 1/x dx diverges.",
        [
          "The p-rule",
          "∫[1, ∞] 1/xᵖ dx converges when p > 1 and diverges when p ≤ 1. You will use this again with infinite series in Unit 10.",
        ],
      ],
      "Converges: the limit is a finite number. Diverges: it is not.",
    ),
    section(
      "limit-form",
      "Write the limit every time.",
      [
        order(
          "Evaluate ∫[0, ∞] e^(−2x) dx",
          "Put the steps in order.",
          [
            "Replace ∞ with b and write a limit: lim[b → ∞] ∫[0, b] e^(−2x) dx.",
            "Find an antiderivative: −(1/2)e^(−2x).",
            "Use the limits 0 and b: −(1/2)e^(−2b) + 1/2.",
            "Take the limit as b → ∞: the first term goes to 0.",
            "State the answer: the integral converges to 1/2.",
          ],
          "Finish the ordinary integral from 0 to b before you take the limit.",
        ),
        "If both limits are infinite, split the integral at any point, such as 0, and use two limits. Both pieces have to converge.",
      ],
      "Limit first, then antiderivative, then values, and then the limit itself.",
    ),
    section(
      "unbounded",
      "The other kind hides inside the interval.",
      [
        "∫[0, 1] 1/√x dx looks ordinary, but 1/√x is not defined at 0, and the graph has a vertical asymptote there. Start at a small number a and let it go to 0 from the right: lim[a → 0⁺] ∫[a, 1] 1/√x dx = lim[a → 0⁺] (2 − 2√a) = 2. It converges.",
        "If the asymptote is in the middle, split the integral there. For ∫[−1, 1] 1/x² dx, the pieces are ∫[−1, 0] 1/x² dx and ∫[0, 1] 1/x² dx. Each one diverges, so the whole integral diverges.",
        [
          "What happens if you do not notice",
          "If you subtract −1/x at the two ends, you get −2. The function is never negative, so that answer is impossible.",
        ],
        table(
          "What makes an integral improper",
          ["Integral", "Problem", "Fix"],
          [
            ["∫[1, ∞] 1/x³ dx", "infinite limit", "limit as b → ∞"],
            ["∫[0, 4] 1/√x dx", "asymptote at an end", "limit as a → 0⁺"],
            ["∫[0, 3] 1/(x − 2) dx", "asymptote inside", "split at 2, with two limits"],
          ],
        ),
        sort(
          "Improper or not?",
          "Check the limits, and then check for asymptotes on the interval.",
          ["Improper", "Ordinary"],
          [
            ["∫[2, 5] 1/(x − 1) dx", 1, "The asymptote, x = 1, is outside the interval."],
            ["∫[0, 5] 1/(x − 1) dx", 0, "x = 1 is inside the interval."],
            ["∫[0, ∞] x e^(−x) dx", 0, "The upper limit is infinite."],
            ["∫[0, 1] ln x dx", 0, "ln x goes to −∞ as x → 0⁺."],
            ["∫[−1, 1] 1/(1 + x²) dx", 1, "1 + x² is never 0."],
          ],
        ),
      ],
      "Before you integrate a fraction or a logarithm, check that it is defined on the whole interval.",
    ),
  ],
  terms: {
    "Improper integral":
      "An integral with an infinite limit, or with a function that is unbounded on the interval.",
    Converges: "Has a finite limit. The integral then equals that number.",
    Diverges: "Does not have a finite limit.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The notation has a point of its own",
      body: "On free-response questions, writing ∞ in place of x can cost a point even if the final number is right. Write lim[b → ∞] on every line until you take the limit.",
      transferQuestion: "Does ∫[1, ∞] 1/√x dx converge?",
      feedback:
        "No. 1/√x is 1/xᵖ with p = 1/2, and p has to be greater than 1. The integral up to b is 2√b − 2, which grows without limit.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6bc"],
});
