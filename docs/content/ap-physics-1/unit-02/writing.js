// Free-response practice in the AP Physics 1 format.
// Numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "Two blocks and a pulley",
    headline:
      "Draw the forces, derive the acceleration, and predict the effect of a change.",
    kind: "Translation between representations",
    prompt:
      "Block 1, with mass M, is on a level table. A light string runs from block 1 over an ideal pulley to block 2, with mass m, which hangs in the air. The coefficient of kinetic friction between block 1 and the table is μ_k. The blocks are released, and block 1 slides toward the pulley.",
    parts: [
      {
        id: "a1",
        ask: "Draw the free-body diagram of block 1 while it slides. List each force and its direction.",
        points: [
          [
            "Vertical forces",
            "Earn the point for gravity down and the normal force up, with arrows of the same length.",
          ],
          [
            "Horizontal forces",
            "Earn the point for tension toward the pulley and friction away from it, with a longer arrow for the tension.",
          ],
          ["Nothing extra", "Earn the point for no extra forces and no components."],
        ],
        answer:
          "Gravity points down, and the normal force points up with the same length. Tension points toward the pulley, and friction points away from it. The tension arrow is longer, because the block speeds up toward the pulley.",
        review: ["2.2", "draw", "Draw a free-body diagram"],
      },
      {
        id: "a2",
        ask: "Draw the free-body diagram of block 2 while it moves.",
        points: [
          [
            "Both forces",
            "Earn the point for gravity down and tension up, with a longer arrow for gravity.",
          ],
        ],
        answer:
          "Gravity points down and tension points up. Gravity is longer, because block 2 speeds up as it falls.",
        review: ["2.2", "draw", "Draw a free-body diagram"],
      },
      {
        id: "b1",
        ask: "Derive an expression for the acceleration a of the blocks in terms of M, m, μ_k, and g. Begin with Newton’s second law.",
        points: [
          [
            "Second law",
            "Earn the point for writing ΣF = ma for each block, or for the system.",
          ],
          ["Friction", "Earn the point for using μ_kMg for the friction."],
          ["Answer", "Earn the point for a = g(m − μ_kM)/(M + m), or an equal form."],
        ],
        answer:
          "Block 2: mg − F_T = ma. Block 1: F_T − μ_kMg = Ma. Add the two: mg − μ_kMg = (M + m)a, so a = g(m − μ_kM)/(M + m).",
        review: ["2.5", "connected", "Objects that move together"],
      },
      {
        id: "c1",
        ask: "Describe a graph of the speed of block 1 as a function of time, from its release until just before it reaches the pulley.",
        points: [
          [
            "Straight line",
            "Earn the point for a straight line that starts at the origin.",
          ],
          [
            "Slope",
            "Earn the point for stating that the slope is the acceleration a from part (b).",
          ],
        ],
        answer:
          "The graph is a straight line from the origin with a positive slope. The forces are constant, so the acceleration is constant, and the slope of the line equals a.",
        review: ["1.3", "slopes", "Slope and area"],
      },
      {
        id: "d1",
        ask: "The experiment is repeated on a table with less friction. Is the tension in the string larger than, smaller than, or the same as before? Answer without calculating.",
        points: [["Smaller", "Earn the point for stating that the tension is smaller."]],
        answer: "The tension is smaller.",
        review: ["2.5", "connected", "Objects that move together"],
      },
      {
        id: "d2",
        ask: "Use your expression from (b) and the forces on block 2 to justify your answer to (d) (i).",
        points: [
          [
            "Larger acceleration",
            "Earn the point for stating that a smaller μ_k makes a larger in the expression from (b).",
          ],
          [
            "Block 2",
            "Earn the point for stating that F_T = m(g − a), so a larger a means a smaller tension.",
          ],
        ],
        answer:
          "A smaller μ_k makes the top of the fraction larger, so a is larger. For block 2, F_T = mg − ma. A larger a makes F_T smaller.",
        review: ["2.5", "law", "Net force and acceleration"],
      },
    ],
    alternate:
      "In (b), you may treat both blocks as one system. The external forces along the motion are mg and μ_kMg, and the total mass is M + m.",
    errors: [
      "Writing F_T = mg. Then block 2 would not accelerate.",
      "Dividing by M or by m alone in (b). Both blocks speed up.",
      "Drawing an arrow for “ma” or for the motion.",
    ],
  }),
  frq(2, 2, {
    title: "Around the banked curve",
    headline: "Provide a qualitative explanation, and then support it with an equation.",
    kind: "Qualitative and quantitative translation",
    prompt:
      "A curve on a race track is part of a circle with radius r. The track is banked at an angle θ to the horizontal. At one speed, v₀, a car can go around the curve without any help from friction.",
    parts: [
      {
        id: "a1",
        ask: "Car 1 and car 2 have the same shape, but car 2 has twice the mass. Is the speed at which car 2 needs no friction larger than, smaller than, or equal to v₀?",
        points: [["Equal", "Earn the point for stating that the speed is the same."]],
        answer: "It is equal to v₀.",
        review: ["2.9", "loop", "Vertical circles"],
      },
      {
        id: "a2",
        ask: "Justify your answer to (a) (i) without an equation. Refer to the forces on the car.",
        points: [
          [
            "Forces grow",
            "Earn the point for stating that both the weight and the normal force on car 2 are twice as large.",
          ],
          [
            "Mass to turn grows",
            "Earn the point for stating that car 2 also needs twice the net force to turn in the same way, so the effects cancel.",
          ],
        ],
        answer:
          "Twice the mass doubles the weight, and the track has to push twice as hard. Therefore, the part of the normal force that points to the center is doubled. Car 2 has twice the mass to turn, so it needs exactly this doubled force at the same speed.",
        review: ["2.9", "supply", "What supplies the force?"],
      },
      {
        id: "b1",
        ask: "Derive an expression for v₀ in terms of r, θ, and g. Begin with Newton’s second law.",
        points: [
          ["Vertical", "Earn the point for F_N cos θ = mg."],
          ["Horizontal", "Earn the point for F_N sin θ = mv₀²/r."],
          ["Answer", "Earn the point for v₀ = √(gr tan θ)."],
        ],
        answer:
          "Up and down there is no acceleration: F_N cos θ = mg. Toward the center: F_N sin θ = mv₀²/r. Divide the second by the first: tan θ = v₀²/(gr), so v₀ = √(gr tan θ).",
        review: ["2.9", "loop", "Vertical circles"],
      },
      {
        id: "c1",
        ask: "Does your expression from (b) agree with your reasoning in (a)? Explain.",
        points: [
          [
            "Agreement",
            "Earn the point for pointing out that the mass does not appear in the expression, so a car of any mass has the same v₀.",
          ],
        ],
        answer:
          "Yes. The mass cancels in the derivation and does not appear in v₀ = √(gr tan θ).",
        review: ["2.9", "orbits", "Orbits"],
      },
      {
        id: "d1",
        ask: "A car takes the curve faster than v₀ and does not skid. In which direction along the bank does static friction act on it? Explain briefly.",
        points: [
          [
            "Down the bank with a reason",
            "Earn the point for stating that friction points down the bank, because the car tends to slide up, or because a larger force toward the center is needed.",
          ],
        ],
        answer:
          "Friction points down the bank. Above v₀ the normal force alone does not supply enough force toward the center, and the car tends to slide up the bank. Friction down the bank has a part that points to the center.",
        review: ["2.7", "static", "Static friction adjusts"],
      },
    ],
    alternate:
      "In (a), you may state that the acceleration of an object under gravity and a normal force depends on the angle and not on the mass, like the acceleration on a ramp.",
    errors: [
      "Adding a “centripetal force” to the gravity and the normal force.",
      "Setting F_N = mg cos θ. That holds for a block that slides down a ramp. A car on a banked curve accelerates horizontally, so F_N cos θ = mg.",
      "Answering (a) (ii) with only an equation. The question asks for words.",
    ],
  }),
];
