// Free-response practice in the AP Calculus format. Keys are checked in tests/frq.test.mjs.
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "A particle on the x-axis",
    headline: "Use velocity and acceleration to describe motion, and find a limit.",
    kind: "Straight-line motion",
    prompt:
      "A particle moves along the x-axis. For 0 ≤ t ≤ 6, its position is x(t) = t³ − 9t² + 24t + 1, and its velocity is v(t).",
    parts: [
      {
        id: "a",
        ask: "Find all times t in the interval 0 ≤ t ≤ 6 at which the particle is at rest.",
        points: [
          ["Velocity", "Earn the point for v(t) = 3t² − 18t + 24, set equal to 0."],
          ["Answer", "Earn the point for t = 2 and t = 4."],
        ],
        answer:
          "v(t) = x′(t) = 3t² − 18t + 24 = 3(t − 2)(t − 4). The particle is at rest when v(t) = 0, at t = 2 and t = 4.",
        review: ["4.2", "three-functions", "Position, velocity, and acceleration"],
      },
      {
        id: "b",
        ask: "During which time intervals is the particle moving to the left? Give a reason for your answer.",
        points: [
          ["Interval", "Earn the point for 2 < t < 4."],
          ["Reason", "Earn the point for stating that v(t) < 0 on this interval."],
        ],
        answer:
          "The particle moves to the left for 2 < t < 4, because v(t) = 3(t − 2)(t − 4) is negative there.",
        review: ["4.2", "three-functions", "Direction of motion"],
      },
      {
        id: "c",
        ask: "Is the speed of the particle increasing or decreasing at t = 3.5? Give a reason for your answer.",
        points: [
          [
            "Signs of v and a",
            "Earn the point for finding that v(3.5) = −2.25 is negative and a(3.5) = 3 is positive.",
          ],
          [
            "Conclusion with reason",
            "Earn the point for “decreasing, because velocity and acceleration have opposite signs.”",
          ],
        ],
        answer:
          "v(3.5) = 3(1.5)(−0.5) = −2.25, and a(t) = 6t − 18, so a(3.5) = 3. The velocity and the acceleration have opposite signs, so the speed is decreasing.",
        review: ["4.2", "speeding-up", "Speeding up and slowing down"],
      },
      {
        id: "d",
        ask: "Find the limit of v(t)/(t² − 4) as t approaches 2. Show the work that leads to your answer.",
        points: [
          [
            "Indeterminate form",
            "Earn the point for showing that the limit of v(t) is 0 and that the limit of t² − 4 is 0, as two separate statements.",
          ],
          [
            "Derivatives",
            "Earn the point for (6t − 18)/(2t), or for cancelling a factor of t − 2 correctly.",
          ],
          ["Answer", "Earn the point for −3/2, with supporting work."],
        ],
        answer:
          "As t approaches 2, v(t) approaches 0 and t² − 4 approaches 0. By L’Hospital’s Rule, the limit equals the limit of (6t − 18)/(2t), which is −6/4 = −3/2.",
        review: ["4.7", "the-rule", "L’Hospital’s Rule"],
      },
    ],
    alternate:
      "In (d), factoring works as well: 3(t − 2)(t − 4)/((t − 2)(t + 2)) = 3(t − 4)/(t + 2), which approaches −6/4 = −3/2.",
    errors: [
      "Setting x(t) = 0 in part (a). At rest means that the velocity is 0.",
      "Using only the sign of the acceleration in part (c).",
      "Writing that the limit in part (d) “equals 0/0.”",
      "Using the quotient rule in part (d) in place of L’Hospital’s Rule.",
    ],
  }),
  frq(4, 2, {
    title: "A growing pile of sand",
    headline: "Relate the rates of volume, height, and area, and make an estimate.",
    kind: "Related rates",
    prompt:
      "Sand falls onto level ground at a constant rate of 12 cubic feet per minute and forms a pile in the shape of a cone. The height h of the pile is always equal to the radius r of its base. (The volume of a cone is V = (1/3)πr²h.)",
    parts: [
      {
        id: "a",
        ask: "Write the volume of the pile in terms of h only.",
        points: [["Volume", "Earn the point for V = (π/3)h³, using r = h."]],
        answer: "Since r = h, V = (1/3)π(h²)(h) = (π/3)h³.",
        review: ["4.5", "finding-the-equation", "Finding the equation"],
      },
      {
        id: "b",
        ask: "At what rate is the height of the pile increasing when the pile is 2 feet high? Give units.",
        points: [
          ["Differentiates with respect to t", "Earn the point for dV/dt = πh² · dh/dt."],
          ["Substitutes", "Earn the point for 12 = π(2)² · dh/dt."],
          ["Answer with units", "Earn the point for 3/π feet per minute."],
        ],
        answer:
          "dV/dt = πh² · dh/dt. When h = 2, 12 = 4π · dh/dt, so dh/dt = 3/π feet per minute.",
        review: ["4.5", "the-method", "Solving related rates"],
      },
      {
        id: "c",
        ask: "At what rate is the area of the base of the pile increasing when the pile is 2 feet high?",
        points: [
          [
            "Derivative of the area",
            "Earn the point for dA/dt = 2πr · dr/dt, or 2πh · dh/dt.",
          ],
          [
            "Answer",
            "Earn the point for 12 square feet per minute, or an answer consistent with part (b).",
          ],
        ],
        answer:
          "The area of the base is A = πr² = πh², so dA/dt = 2πh · dh/dt = 2π(2)(3/π) = 12 square feet per minute.",
        review: ["4.4", "with-respect-to-t", "Differentiating with respect to t"],
      },
      {
        id: "d",
        ask: "Use a tangent line to approximate the height of the pile 0.1 minute after it is 2 feet high. Is the approximation an overestimate or an underestimate? Give a reason for your answer.",
        points: [
          [
            "Approximation",
            "Earn the point for 2 + (3/π)(0.1), which is about 2.095 feet.",
          ],
          [
            "Behavior of dh/dt",
            "Earn the point for stating that dh/dt = 12/(πh²) decreases as h increases, so the second derivative of h is negative.",
          ],
          ["Conclusion", "Earn the point for “overestimate,” supported by the reason."],
        ],
        answer:
          "The height is about 2 + (3/π)(0.1) ≈ 2.095 feet. Since dh/dt = 12/(πh²) and h is increasing, dh/dt is decreasing. Therefore, the graph of h bends down, its tangent line lies above it, and the approximation is an overestimate.",
        review: ["4.6", "high-or-low", "Overestimate or underestimate"],
      },
    ],
    alternate:
      "In (c), you can also write A in terms of r and use dr/dt = dh/dt, because r = h at every moment.",
    errors: [
      "Treating r as a constant in part (b), which omits part of the derivative.",
      "Substituting h = 2 before differentiating.",
      "Leaving the units out of part (b).",
      "Saying “overestimate because h is increasing” in part (d). What matters is that the rate is decreasing.",
    ],
  }),
];
