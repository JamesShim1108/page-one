// Free-response practice in the AP Physics 1 format.
// Numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(8, 1, {
    title: "A toy boat in the tub",
    headline:
      "Explain why a boat floats lower in the water, and then calculate how much.",
    kind: "Qualitative and quantitative translation",
    prompt:
      "A toy boat has flat, vertical sides. Its bottom is a rectangle with the area A. The boat has the mass M and floats at rest in water with the density ρ. The depth of its bottom below the surface is d.",
    parts: [
      {
        id: "a1",
        ask: "A small stone is placed in the boat, and the boat still floats. What happens to the buoyant force on the boat? Explain in words, with reference to the forces on the boat.",
        points: [
          ["Grows", "Earn the point for stating that the buoyant force grows."],
          [
            "Balance",
            "Earn the point for stating that the boat is again at rest, so the buoyant force has to balance a larger weight.",
          ],
        ],
        answer:
          "The buoyant force grows. The boat with the stone is heavier. It is at rest again, so the buoyant force has to be as large as the new, larger weight.",
        review: ["8.3", "float", "Float, sink, or hang"],
      },
      {
        id: "a2",
        ask: "What happens to the depth d? Explain without an equation.",
        points: [
          [
            "Deeper, with a reason",
            "Earn the point for stating that d grows, because the boat has to push aside more water to obtain a larger buoyant force.",
          ],
        ],
        answer:
          "d grows. The buoyant force is the weight of the water that is pushed aside, so the boat has to push aside more water. It sinks until it does.",
        review: ["8.3", "source", "Where the force comes from"],
      },
      {
        id: "b1",
        ask: "Derive an expression for d in terms of M, ρ, and A for the empty boat. Begin with a fundamental principle.",
        points: [
          ["Balance", "Earn the point for writing ΣF = 0, or F_B = Mg."],
          ["Buoyant force", "Earn the point for F_B = ρ(Ad)g."],
          ["Answer", "Earn the point for d = M/(ρA)."],
        ],
        answer:
          "The boat is at rest, so F_B = Mg. The water that is pushed aside has the volume Ad, so ρ(Ad)g = Mg, and d = M/(ρA).",
        review: ["8.3", "float", "Float, sink, or hang"],
      },
      {
        id: "c1",
        ask: "Is your expression consistent with your answer to (a) (ii)? Explain.",
        points: [
          [
            "Consistent",
            "Earn the point for pointing out that d is proportional to the mass, so more mass means a greater depth.",
          ],
        ],
        answer:
          "Yes. d is proportional to the total mass. When the stone is added, the mass grows, and d grows.",
        review: ["8.3", "float", "Float, sink, or hang"],
      },
      {
        id: "d1",
        ask: "The boat with the stone is moved to a tub of salt water, which is denser. Does it float higher, lower, or at the same level? Use your expression.",
        points: [
          [
            "Higher, with a reason",
            "Earn the point for stating that it floats higher because ρ is in the bottom of the fraction, so d is smaller.",
          ],
        ],
        answer:
          "It floats higher. ρ is in the denominator of d = M/(ρA), so a larger density gives a smaller depth.",
        review: ["8.3", "float", "Float, sink, or hang"],
      },
    ],
    alternate:
      "In (b), you may use pressure: the water pushes up on the bottom with the gauge pressure ρgd on the area A, and this balances Mg.",
    errors: [
      "Using the density of the boat in the buoyant force.",
      "Stating that the buoyant force falls in salt water because less of the boat is under the surface. It still equals the weight.",
      "Using the full height of the boat in place of d.",
    ],
  }),
  frq(8, 2, {
    title: "A fountain from a tank",
    headline: "Combine pressure, flow, and the motion of a projectile.",
    kind: "Mathematical routines",
    prompt:
      "A large open tank stands on level ground. The water in it is H deep. A small hole in the side of the tank is at a height y above the ground, and the water leaves it horizontally. Air resistance can be ignored.",
    parts: [
      {
        id: "a1",
        ask: "Derive an expression for the speed v of the water as it leaves the hole in terms of H, y, and g. Begin with Bernoulli’s equation or with the conservation of energy.",
        points: [
          [
            "Principle",
            "Earn the point for writing Bernoulli’s equation, or the conservation of energy, for the surface and the hole.",
          ],
          [
            "Simplify",
            "Earn the point for stating that the pressure is the same at both points and that the water at the surface hardly moves.",
          ],
          ["Answer", "Earn the point for v = √(2g(H − y))."],
        ],
        answer:
          "P₀ + ρgH + 0 = P₀ + ρgy + ½ρv². The pressure at both points is that of the air, and the speed at the surface is close to zero. Therefore, v = √(2g(H − y)).",
        review: ["8.4", "torricelli", "Water from a hole"],
      },
      {
        id: "b1",
        ask: "Derive an expression for the distance x from the tank at which the water lands.",
        points: [
          ["Time", "Earn the point for t = √(2y/g) for the fall."],
          ["Distance", "Earn the point for x = vt = 2√(y(H − y))."],
        ],
        answer:
          "The fall takes t = √(2y/g). Therefore, x = vt = √(2g(H − y)) · √(2y/g) = 2√(y(H − y)).",
        review: ["1.5", "solve", "Solve for the time first"],
      },
      {
        id: "c1",
        ask: "Calculate v and x for H = 1.0 m and y = 0.20 m.",
        points: [
          ["Speed", "Earn the point for 4.0 m/s."],
          ["Distance", "Earn the point for 0.80 m."],
        ],
        answer: "v = √(2(10)(0.80)) = 4.0 m/s. x = 2√(0.20 · 0.80) = 2(0.40) = 0.80 m.",
        review: ["8.4", "torricelli", "Water from a hole"],
      },
      {
        id: "d1",
        ask: "The hole is a circle. A second hole at the same height has twice the radius. How does the speed of its water compare with that of the first? How does the volume that leaves each second compare?",
        points: [
          ["Speed", "Earn the point for stating that the speed is the same."],
          [
            "Volume",
            "Earn the point for stating that the volume each second is 4 times as large, because the area is 4 times as large.",
          ],
        ],
        answer:
          "The speed is the same, because it depends only on the depth of the hole. The area is πr², so it is 4 times as large, and 4 times as much water leaves each second.",
        review: ["8.4", "continuity", "What goes in comes out"],
      },
      {
        id: "e1",
        ask: "The water in the tank slowly drains through the hole. Describe what happens to the distance x, and say why.",
        points: [
          [
            "Falls, with a reason",
            "Earn the point for stating that x becomes smaller, because the depth of the hole below the surface shrinks and the water leaves more slowly.",
          ],
        ],
        answer:
          "x becomes smaller. As the surface sinks, the depth H − y shrinks, so the water leaves more slowly. The time to fall remains the same.",
        review: ["8.4", "torricelli", "Water from a hole"],
      },
    ],
    alternate:
      "In (a), you may use Torricelli’s theorem directly if you say that it comes from the conservation of energy, with the depth H − y.",
    errors: [
      "Using H or y as the depth in place of H − y.",
      "Giving the water a vertical velocity as it leaves the hole.",
      "Stating in (d) that a larger hole makes the water faster.",
    ],
  }),
];
