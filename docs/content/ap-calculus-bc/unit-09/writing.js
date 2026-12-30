// Free-response practice in the AP Calculus BC format (9 points each).
import { frq, graph } from "../kit.js";

export const writingQuizzes = [
  frq(9, 1, {
    title: "A particle in the plane",
    headline:
      "Analyze a particle’s slope, concavity, direction, position, and distance traveled.",
    kind: "Parametric motion, no calculator",
    prompt:
      "For 0 ≤ t ≤ 3, a particle moves in the xy-plane so that x′(t) = t² − 4 and y′(t) = 4t. At t = 0, the particle is at the point (1, −2).",
    parts: [
      {
        id: "a",
        ask: "Find the slope of the line tangent to the path at t = 1. Is the particle moving to the left or to the right at that time? Give a reason.",
        points: [
          ["Slope", "Earn the point for 4/(−3) = −4/3."],
          ["Direction with a reason", "Earn the point for left, because x′(1) = −3 < 0."],
        ],
        answer:
          "dy/dx = y′(1)/x′(1) = 4/(−3) = −4/3. The particle is moving to the left, because x′(1) = −3 is negative.",
        review: ["9.1", "slope", "Slope is a ratio of two rates"],
      },
      {
        id: "b",
        ask: "Find d²y/dx² at t = 1.",
        points: [
          [
            "Derivative of the slope",
            "Earn the point for d/dt[4t/(t² − 4)] = (−4t² − 16)/(t² − 4)², or for −20/9 at t = 1.",
          ],
          ["Answer", "Earn the point for dividing by x′(1) = −3 to obtain 20/27."],
        ],
        answer:
          "dy/dx = 4t/(t² − 4). By the quotient rule, its derivative with respect to t is (4(t² − 4) − 4t(2t))/(t² − 4)² = (−4t² − 16)/(t² − 4)². At t = 1, this is −20/9. Divide by x′(1) = −3 to obtain 20/27.",
        review: ["9.2", "formula", "Divide by dx/dt again"],
      },
      {
        id: "c",
        ask: "At what time is the line tangent to the path vertical? Give a reason.",
        points: [
          [
            "Time with a reason",
            "Earn the point for t = 2, because x′(2) = 0 and y′(2) = 8 is not 0.",
          ],
        ],
        answer: "t = 2. There x′(2) = 0, and y′(2) = 8 ≠ 0.",
        review: ["9.1", "special", "Flat, vertical, or stuck"],
      },
      {
        id: "d",
        ask: "Find the position of the particle at t = 3.",
        points: [
          ["x-coordinate", "Earn the point for 1 + ∫[0, 3] (t² − 4) dt = −2."],
          ["y-coordinate", "Earn the point for −2 + ∫[0, 3] 4t dt = 16."],
        ],
        answer:
          "x(3) = 1 + ∫[0, 3] (t² − 4) dt = 1 + (9 − 12) = −2. y(3) = −2 + ∫[0, 3] 4t dt = −2 + 18 = 16. The particle is at (−2, 16).",
        review: ["9.5", "start", "Use the starting point"],
      },
      {
        id: "e",
        ask: "Find the total distance that the particle travels from t = 0 to t = 3.",
        points: [
          ["Integral of speed", "Earn the point for ∫[0, 3] √((t² − 4)² + (4t)²) dt."],
          ["Answer", "Earn the point for 21."],
        ],
        answer:
          "Distance = ∫[0, 3] √((t² − 4)² + 16t²) dt. Under the root is t⁴ + 8t² + 16 = (t² + 4)², so this is ∫[0, 3] (t² + 4) dt = 9 + 12 = 21.",
        review: ["9.6", "far", "Displacement or distance?"],
      },
    ],
    alternate:
      "In (d), you can first find x(t) = t³/3 − 4t + 1 and y(t) = 2t² − 2, and then put in t = 3.",
    errors: [
      "Stopping at −20/9 in part (b). You have to divide by dx/dt once more.",
      "Stating only “x′ = 0” in part (c). Show that y′ is not 0.",
      "Omitting the starting point in part (d).",
      "Finding the length of the displacement, √(9 + 324), in part (e).",
    ],
  }),
  frq(9, 2, {
    title: "A heart and a circle",
    headline: "Find where two polar curves intersect, an area between them, and a slope.",
    kind: "Polar curves, no calculator",
    prompt:
      "The graphs of r = 2 + 2sin θ and r = 3 are shown for 0 ≤ θ ≤ 2π. Let R be the shaded region that is inside r = 2 + 2sin θ and outside r = 3.",
    blocks: [
      graph(
        "The region R",
        "A heart-shaped curve with its point at the origin and its top at (0, 4), and a circle of radius 3 centered at the origin. The region above the circle and inside the heart-shaped curve is shaded and labeled R.",
        [-4, 4],
        [-3.4, 4.6],
        {
          height: 432,
          grid: "polar",
          ticks: { x: 1, y: 1 },
          polar: [
            { expr: "2 + 2sin(θ)", domain: [0, "2pi"] },
            { expr: "3", domain: [0, "2pi"], color: 2 },
          ],
          polarRegions: [{ expr: "2 + 2sin(θ)", base: "3", from: "pi/6", to: "5pi/6" }],
          points: [{ mark: false, at: [0, 3.3], label: "R", position: "e" }],
        },
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Find the values of θ, for 0 ≤ θ ≤ π, at which the two curves meet.",
        points: [
          ["Equation", "Earn the point for 2 + 2sin θ = 3, or sin θ = 1/2."],
          ["Both angles", "Earn the point for π/6 and 5π/6."],
        ],
        answer: "2 + 2sin θ = 3 gives sin θ = 1/2, so θ = π/6 and θ = 5π/6.",
        review: ["9.9", "outside", "Inside one and outside the other"],
      },
      {
        id: "b",
        ask: "Find the area of R.",
        points: [
          ["Integrand", "Earn the point for (2 + 2sin θ)² − 9."],
          [
            "Limits and constant",
            "Earn the point for limits of π/6 and 5π/6 and a factor of 1/2.",
          ],
          ["Antiderivative", "Earn the point for −8cos θ − 3θ − sin 2θ."],
          ["Answer", "Earn the point for (9√3)/2 − π."],
        ],
        answer:
          "Area = (1/2) ∫[π/6, 5π/6] ((2 + 2sin θ)² − 9) dθ = (1/2) ∫[π/6, 5π/6] (8sin θ + 4sin² θ − 5) dθ. Since 4sin² θ = 2 − 2cos 2θ, the integrand is 8sin θ − 3 − 2cos 2θ, and an antiderivative is −8cos θ − 3θ − sin 2θ. From π/6 to 5π/6, it changes by 8√3 − 2π + √3. Half of this is (9√3)/2 − π, about 4.65.",
        review: ["9.9", "outside", "Inside one and outside the other"],
      },
      {
        id: "c",
        ask: "Find the slope of the line tangent to r = 2 + 2sin θ at θ = 0.",
        points: [
          [
            "Derivatives",
            "Earn the point for dx/dθ = 2 and dy/dθ = 2 at θ = 0, or for correct expressions for both.",
          ],
          ["Answer", "Earn the point for 1."],
        ],
        answer:
          "x = (2 + 2sin θ)cos θ, so dx/dθ = 2cos² θ − (2 + 2sin θ)sin θ, which is 2 at θ = 0. y = (2 + 2sin θ)sin θ, so dy/dθ = 2cos θ sin θ + (2 + 2sin θ)cos θ, which is also 2. The slope is 2/2 = 1.",
        review: ["9.7", "slope", "The slope of a polar curve"],
      },
      {
        id: "d",
        ask: "At θ = 2π/3, is the point on the curve r = 2 + 2sin θ getting closer to the pole or farther from it as θ increases? Give a reason.",
        points: [
          [
            "Conclusion with a reason",
            "Earn the point for closer, because r > 0 and dr/dθ = 2cos(2π/3) = −1 < 0.",
          ],
        ],
        answer:
          "dr/dθ = 2cos θ, which is −1 at θ = 2π/3. There r = 2 + √3 is positive, and r is decreasing, so the point is approaching the pole.",
        review: ["9.7", "rates", "What dr/dθ does tell you"],
      },
    ],
    alternate:
      "In (b), the region is symmetric about the y-axis, so the area is also ∫[π/6, π/2] ((2 + 2sin θ)² − 9) dθ.",
    errors: [
      "Writing (2 + 2sin θ − 3)² in part (b). Square each radius first.",
      "Omitting the factor of 1/2.",
      "Using dr/dθ = 2 as the slope in part (c).",
      "Writing “dr/dθ < 0” in part (d) without stating that r is positive.",
    ],
  }),
];
