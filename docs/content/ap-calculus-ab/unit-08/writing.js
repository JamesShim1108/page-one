// Free-response practice in the AP Calculus format. Keys are checked in tests/calculus.test.mjs.
import { frq, graph } from "../kit.js";

export const writingQuizzes = [
  frq(8, 1, {
    title: "One region, three questions",
    headline: "Find an area, a volume with square slices, and the setup for a washer.",
    kind: "Area and volume, no calculator",
    prompt: "Let R be the region enclosed by the graphs of y = √x and y = x/2, as shown.",
    blocks: [
      graph(
        "The region R",
        "The curve y = the square root of x and the line y = x over 2 meet at (0, 0) and (4, 2). The region between them, with the curve on top, is shaded and labeled R.",
        [-0.6, 5.2],
        [-0.6, 2.8],
        {
          height: 260,
          ticks: { x: 1, y: 1 },
          regions: [{ expr: "sqrt(x)", base: "x/2", from: 0, to: 4 }],
          functions: [
            { expr: "sqrt(x)", domain: [0, 5] },
            { expr: "x/2", domain: [-0.4, 4.8], color: 2 },
          ],
          points: [
            { at: [0, 0] },
            { at: [4, 2], label: "(4, 2)", position: "se" },
            { mark: false, at: [1.7, 1.07], label: "R", position: "e" },
          ],
        },
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Find the area of R.",
        points: [
          ["Integrand and limits", "Earn the point for ∫[0, 4] (√x − x/2) dx."],
          ["Antiderivative", "Earn the point for (2/3)x^(3/2) − x²/4."],
          ["Answer", "Earn the point for 4/3."],
        ],
        answer:
          "Area = ∫[0, 4] (√x − x/2) dx. An antiderivative is (2/3)x^(3/2) − x²/4. At x = 4, this is 16/3 − 4 = 4/3, and at x = 0 it is 0. The area is 4/3.",
        review: ["8.4", "top-bottom", "Top minus bottom"],
      },
      {
        id: "b",
        ask: "Region R is the base of a solid. For this solid, each cross section perpendicular to the x-axis is a square. Find the volume of the solid.",
        points: [
          ["Integrand", "Earn the point for (√x − x/2)²."],
          ["Antiderivative", "Earn the point for x²/2 − (2/5)x^(5/2) + x³/12."],
          ["Answer", "Earn the point for 8/15."],
        ],
        answer:
          "Volume = ∫[0, 4] (√x − x/2)² dx = ∫[0, 4] (x − x^(3/2) + x²/4) dx. An antiderivative is x²/2 − (2/5)x^(5/2) + x³/12. At x = 4, this is 8 − 64/5 + 16/3 = 8/15.",
        review: ["8.7", "squares", "Squares"],
      },
      {
        id: "c",
        ask: "Write, but do not evaluate, an integral expression for the volume of the solid generated when R is revolved about the line y = 2.",
        points: [
          [
            "Limits and constant",
            "Earn the point for limits of 0 and 4 and a factor of π, with an integrand of the form R² − r².",
          ],
          ["Outer radius", "Earn the point for 2 − x/2."],
          ["Inner radius", "Earn the point for 2 − √x."],
        ],
        answer:
          "Volume = π ∫[0, 4] ((2 − x/2)² − (2 − √x)²) dx. The line y = 2 is above R, so the lower curve, y = x/2, is farther from it.",
        review: ["8.12", "above", "An axis above the region"],
      },
    ],
    alternate:
      "In (a), you can integrate with respect to y: ∫[0, 2] (2y − y²) dy = 4 − 8/3 = 4/3.",
    errors: [
      "Writing (√x)² − (x/2)² in part (b). The side of the square is the difference, and then you square it.",
      "Dropping the middle term, −x^(3/2), when you expand.",
      "Giving the upper curve the outer radius in part (c). The axis is above the region.",
      "Evaluating part (c). The prompt says not to, and doing so earns no credit.",
    ],
  }),
  frq(8, 2, {
    title: "Back and forth",
    headline: "Analyze the motion of a particle that reverses direction twice.",
    kind: "Particle motion, no calculator",
    prompt:
      "For 0 ≤ t ≤ 4, a particle moves along the x-axis with velocity v(t) = t² − 4t + 3. At t = 0, the particle is at x = 2.",
    parts: [
      {
        id: "a",
        ask: "For which values of t is the particle moving to the left? Justify your answer.",
        points: [
          [
            "Zeros of v",
            "Earn the point for finding that v(t) = (t − 1)(t − 3) = 0 at t = 1 and t = 3.",
          ],
          [
            "Interval with a reason",
            "Earn the point for 1 < t < 3, because v(t) < 0 there.",
          ],
        ],
        answer:
          "v(t) = (t − 1)(t − 3), which is 0 at t = 1 and t = 3. The particle moves to the left for 1 < t < 3, because v(t) < 0 on that interval.",
        review: ["8.2", "position", "Where is it?"],
      },
      {
        id: "b",
        ask: "Find the total distance that the particle travels from t = 0 to t = 4.",
        points: [
          [
            "Setup",
            "Earn the point for ∫[0, 4] |v(t)| dt, or for three integrals split at t = 1 and t = 3.",
          ],
          ["Antiderivative", "Earn the point for t³/3 − 2t² + 3t."],
          ["Answer", "Earn the point for 4."],
        ],
        answer:
          "An antiderivative of v is F(t) = t³/3 − 2t² + 3t. F(0) = 0, F(1) = 4/3, F(3) = 0, and F(4) = 4/3. The particle moves 4/3 to the right, 4/3 to the left, and 4/3 to the right. The total distance is 4.",
        review: ["8.2", "distance", "Distance"],
      },
      {
        id: "c",
        ask: "Find the position of the particle at t = 4.",
        points: [["Position", "Earn the point for 2 + 4/3 = 10/3."]],
        answer: "x(4) = 2 + ∫[0, 4] v(t) dt = 2 + 4/3 = 10/3.",
        review: ["8.2", "position", "Where is it?"],
      },
      {
        id: "d",
        ask: "Find the average velocity of the particle on the interval 0 ≤ t ≤ 4. Must there be a time when the velocity equals this value? Justify your answer.",
        points: [
          ["Average velocity", "Earn the point for (1/4)(4/3) = 1/3."],
          [
            "Reason",
            "Earn the point for stating yes, because v is continuous on [0, 4], so it takes on its average value (or because x is differentiable, so the Mean Value Theorem applies).",
          ],
        ],
        answer:
          "The average velocity is (1/4) ∫[0, 4] v(t) dt = (1/4)(4/3) = 1/3. There must be such a time. v is continuous on [0, 4], so it takes on its average value at least once in the interval.",
        review: ["8.1", "theorem", "It is reached somewhere"],
      },
      {
        id: "e",
        ask: "At t = 2.5, is the speed of the particle increasing or decreasing? Give a reason.",
        points: [
          [
            "Conclusion with a reason",
            "Earn the point for decreasing, because v(2.5) = −0.75 and a(2.5) = 1 have opposite signs.",
          ],
        ],
        answer:
          "a(t) = 2t − 4. v(2.5) = −0.75 < 0 and a(2.5) = 1 > 0. The signs are opposite, so the speed is decreasing.",
        review: ["8.2", "speed", "Speeding up"],
      },
    ],
    alternate:
      "In (d), the average velocity is also (x(4) − x(0))/4 = (10/3 − 2)/4 = 1/3.",
    errors: [
      "Giving 4/3 for the total distance. This is the displacement.",
      "Omitting the starting position in part (c).",
      "Writing “by the Mean Value Theorem” without stating that v is continuous or that x is differentiable.",
      "Stating that the speed increases because the acceleration is positive.",
    ],
  }),
];
