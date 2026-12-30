// Free-response practice in the AP Physics 1 format.
// Numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "Launched by a spring",
    headline: "Trace the energy from a spring to a ramp, with and without friction.",
    kind: "Mathematical routines",
    prompt:
      "A block of mass m is held against a spring with the spring constant k. The spring is squeezed by a distance x. When the block is released, it slides along a level floor and then up a ramp. The floor and the ramp are smooth.",
    parts: [
      {
        id: "a1",
        ask: "The system is the block, the spring, and Earth. Describe the energy bar chart of the system (i) just before the block is released and (ii) at its highest point on the ramp.",
        points: [
          ["Start", "Earn the point for only spring potential energy at the start."],
          [
            "End",
            "Earn the point for only gravitational potential energy at the end, with a bar of the same height.",
          ],
        ],
        answer:
          "Just before the release, all the energy is in the spring. At the highest point, all of it is gravitational potential energy. The two bars have the same height.",
        review: ["3.4", "charts", "Energy bar charts"],
      },
      {
        id: "b1",
        ask: "Derive an expression for the greatest height H that the block reaches, in terms of m, k, x, and g. Begin with a fundamental principle or an equation from the equation sheet.",
        points: [
          [
            "Principle",
            "Earn the point for stating that the mechanical energy of the system is conserved, or writing K₁ + U₁ = K₂ + U₂.",
          ],
          ["Energies", "Earn the point for setting ½kx² equal to mgH."],
          ["Answer", "Earn the point for H = kx²/(2mg)."],
        ],
        answer:
          "The mechanical energy is conserved: ½kx² = mgH. Therefore, H = kx²/(2mg).",
        review: ["3.4", "mechanical", "Mechanical energy"],
      },
      {
        id: "c1",
        ask: "Calculate the speed of the block on the level floor after it leaves the spring, for k = 500 N/m, x = 0.20 m, and m = 0.80 kg.",
        points: [
          ["Setup", "Earn the point for ½kx² = ½mv²."],
          ["Answer", "Earn the point for 5.0 m/s, with units."],
        ],
        answer: "½(500)(0.20²) = 10 J = ½(0.80)v². Therefore, v² = 25, and v = 5.0 m/s.",
        review: ["3.4", "mechanical", "Mechanical energy"],
      },
      {
        id: "d1",
        ask: "The spring is now squeezed by 2x. A student says: “The block will reach a height of 2H.” Is the student correct? Justify your answer.",
        points: [
          [
            "Claim",
            "Earn the point for stating that the student is wrong, or that the height is 4H.",
          ],
          [
            "Reason",
            "Earn the point for stating that the energy of the spring depends on the square of the compression.",
          ],
        ],
        answer:
          "The student is wrong. The energy of the spring is ½kx², so twice the compression gives four times the energy. The height is proportional to the energy, so the block reaches 4H.",
        review: ["3.3", "spring", "In a spring"],
      },
      {
        id: "e1",
        ask: "The ramp is replaced with a rough one of the same shape. Is the greatest height now larger than, smaller than, or equal to H? Explain in terms of energy.",
        points: [
          [
            "Smaller, with a reason",
            "Earn the point for stating that the height is smaller because friction turns part of the mechanical energy into thermal energy.",
          ],
        ],
        answer:
          "It is smaller than H. Friction turns some of the mechanical energy into thermal energy, so less is left as gravitational potential energy.",
        review: ["3.4", "friction", "When friction acts"],
      },
    ],
    alternate:
      "In (b), you may first find the speed after the spring, v = x√(k/m), and then use H = v²/(2g).",
    errors: [
      "Writing the energy of the spring as kx or kx².",
      "Including the kinetic energy at the highest point. The block stops there for an instant.",
      "Stating in (e) that energy is lost. It changes into thermal energy.",
    ],
  }),
  frq(3, 2, {
    title: "How rough is the board?",
    headline: "Use energy to design an experiment that measures friction.",
    kind: "Experimental design and analysis",
    prompt:
      "A block slides down a curved, smooth track from a height h and then moves onto a level, rough board. It slides a distance d along the board before it stops. Students want to find the coefficient of kinetic friction μ_k between the block and the board.",
    blocks: [
      table(
        "Data for part (c)",
        ["Starting height h (m)", "Sliding distance d (m)"],
        [
          ["0.10", "0.24"],
          ["0.20", "0.51"],
          ["0.30", "0.76"],
          ["0.40", "0.99"],
          ["0.50", "1.26"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Describe a procedure to collect data for this purpose. Name the quantities that you measure and the tools that you use.",
        points: [
          [
            "Measurements",
            "Earn the point for measuring the starting height and the sliding distance with a meterstick.",
          ],
          [
            "Several heights",
            "Earn the point for using several different starting heights.",
          ],
        ],
        answer:
          "Hold the block at rest at a height h above the board, and measure h with a meterstick. Let it go, and measure the distance d from the start of the board to the place where the block stops. Repeat with at least five heights.",
        review: ["3.4", "friction", "When friction acts"],
      },
      {
        id: "a2",
        ask: "Give one step that makes the result less uncertain, and say why it helps.",
        points: [
          [
            "Step with a reason",
            "Earn the point for a sensible step, such as repeating each height and averaging, with a reason, such as that random differences between trials partly cancel.",
          ],
        ],
        answer:
          "Repeat each height three times and use the average of d. Random differences between the trials partly cancel.",
        review: ["3.4", "friction", "When friction acts"],
      },
      {
        id: "b1",
        ask: "Use energy to show how d is related to h.",
        points: [
          ["Energy equation", "Earn the point for mgh = μ_k mgd, or an equal statement."],
          ["Relation", "Earn the point for d = h/μ_k."],
        ],
        answer:
          "All of the potential energy at the start is dissipated by friction: mgh = μ_k mgd. The mass and g cancel, so d = h/μ_k.",
        review: ["3.4", "friction", "When friction acts"],
      },
      {
        id: "c1",
        ask: "Plot d against h, and draw a line of best fit. Give the slope of your line.",
        points: [
          [
            "Graph",
            "Earn the point for axes with labels, units, and an even scale, and all five points in the right places.",
          ],
          [
            "Line",
            "Earn the point for a straight line that follows the trend of the points.",
          ],
          [
            "Slope",
            "Earn the point for a slope of about 2.5, found from two points on the line.",
          ],
        ],
        answer:
          "The points lie close to a straight line through the origin. From the points (0, 0) and (0.50, 1.25) on the line, the slope is 1.25 ÷ 0.50 = 2.5.",
        review: ["3.2", "theorem", "The work–energy theorem"],
      },
      {
        id: "c2",
        ask: "Use your slope to calculate μ_k.",
        points: [
          ["Coefficient", "Earn the point for the inverse of the slope, about 0.40."],
        ],
        answer: "The slope is 1/μ_k, so μ_k = 1 ÷ 2.5 = 0.40.",
        review: ["2.7", "kinetic", "Kinetic friction"],
      },
      {
        id: "d1",
        ask: "The students repeat the experiment with a heavier block of the same material. Will the slope of the graph change? Justify your answer.",
        points: [
          [
            "No change, with a reason",
            "Earn the point for stating that the slope remains the same because the mass cancels in mgh = μ_k mgd.",
          ],
        ],
        answer:
          "The slope will not change. The heavier block starts with more energy, and the friction on it is larger by the same factor. The mass cancels.",
        review: ["3.4", "friction", "When friction acts"],
      },
    ],
    alternate: "You may plot h against d. Then the slope is μ_k itself, about 0.40.",
    errors: [
      "Taking the slope itself as μ_k when d is on the vertical axis.",
      "Changing the mass and the height at the same time.",
      "Using two of the measured points for the slope when they are not on the line.",
    ],
  }),
];
