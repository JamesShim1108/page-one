import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.6", {
  summary:
    "Put every y on one side and every x on the other. Then do what Unit 6 taught you, twice.",
  minutes: 10,
  learningGoals: ["FUN-7.D Determine general solutions to differential equations."],
  bigIdea:
    "If you can write dy/dx as a function of x times a function of y, you can separate the variables and integrate each side.",
  context:
    "This is the one method for solving a differential equation that the exam expects of you. It is in the free-response section nearly every year.",
  sections: [
    section(
      "separate",
      "First, sort them out",
      [
        "Take dy/dx = x²y. Divide both sides by y, and multiply both by dx: (1/y) dy = x² dx. Every y is with dy, and every x is with dx.",
        "You may only multiply and divide. dy/dx = x + y cannot be separated, because no amount of multiplying will take the sum apart.",
        sort(
          "Can it be separated?",
          "Decide whether each equation is a function of x times a function of y.",
          ["Separable", "Not separable"],
          [
            ["dy/dx = x²y³", 0, "y⁻³ dy = x² dx."],
            ["dy/dx = x + y", 1, "A sum does not come apart into factors."],
            ["dy/dx = e^(x − y)", 0, "This is eˣ/eʸ, so eʸ dy = eˣ dx."],
            ["dy/dx = xy + x", 0, "Factor first: x(y + 1)."],
            ["dy/dx = xy + 1", 1, "There is no common factor."],
          ],
        ),
        [
          "This step is the gate",
          "On a free-response question, if the variables are not separated correctly, the rest of the part earns nothing. Write the separated line even if you can do it in your head.",
        ],
      ],
      "Factors can move. Terms cannot.",
    ),
    section(
      "integrate",
      "Then integrate each side",
      [
        order(
          "Solve dy/dx = 2x/(3y²)",
          "Put the steps in order.",
          [
            "Separate: 3y² dy = 2x dx.",
            "Integrate both sides: ∫ 3y² dy = ∫ 2x dx.",
            "Add one constant: y³ = x² + C.",
            "Solve for y, if you are asked to: y = ∛(x² + C).",
          ],
          "You need only one constant. Two of them, one on each side, would combine into one.",
        ),
        table(
          "Integrals that come up again and again",
          ["Left side", "Result"],
          [
            ["(1/y) dy", "ln|y|"],
            ["(1/y²) dy", "−1/y"],
            ["y dy", "y²/2"],
            ["(1/(y − 5)) dy", "ln|y − 5|"],
            ["(1/(1 + y²)) dy", "arctan y"],
            ["e^(−y) dy", "−e^(−y)"],
          ],
        ),
      ],
      "Two integrals, one constant.",
    ),
    section(
      "constant",
      "Where the constant goes",
      [
        "Take dy/dx = 4y. Separating and integrating gives ln|y| = 4x + C₁. Now raise e to both sides: |y| = e^(4x + C₁) = e^(C₁) · e^(4x). The number e^(C₁) is just another constant, so y = Ce^(4x).",
        "See what happened to the constant. It was added on the line with the logarithm, and it became a factor. If you forget it there and write + C at the end, you get y = e^(4x) + C, which is wrong: its derivative is 4e^(4x), and 4y is 4e^(4x) + 4C.",
        graph(
          "Solutions to dy/dx = y: y = Ceˣ",
          "Five exponential curves for C = −2, −1, 0, 1, and 2. Those with positive C are above the x-axis, and those with negative C are below it. C = 0 gives the axis itself.",
          [-3, 2.2],
          [-5, 5],
          {
            height: 260,
            ticks: { x: 1, y: 1 },
            interactive: false,
            functions: [
              { expr: "2*e^x", domain: [-3, 0.9] },
              { expr: "e^x", domain: [-3, 1.6], color: 2 },
              { expr: "0*x", color: 3 },
              { expr: "-1*e^x", domain: [-3, 1.6], color: 2 },
              { expr: "-2*e^x", domain: [-3, 0.9] },
            ],
          },
        ),
      ],
      "Add C on the line where you integrate.",
    ),
  ],
  terms: {
    "Separation of variables":
      "A method that puts each variable on its own side of a differential equation, so that each side can be integrated.",
    Separable: "Able to be written as a function of x times a function of y.",
  },
  connections: [
    {
      type: "Study skill",
      title: "Check it, every time",
      body: "You solve dy/dx = y² cos x and get y = −1/(sin x + C).",
      transferQuestion: "How can you check this in one line?",
      feedback:
        "Differentiate it: y = −(sin x + C)⁻¹, so dy/dx = (sin x + C)⁻² cos x. And y² = (sin x + C)⁻², so y² cos x is the same thing. A check is quicker than doing the problem twice.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
