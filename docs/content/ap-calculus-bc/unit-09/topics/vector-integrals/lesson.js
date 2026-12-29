import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.5", {
  summary:
    "Know the velocity and one position, and you can find every other position. You need one constant for each direction.",
  minutes: 6,
  learningGoals: [
    "FUN-8.A Determine a particular solution given a rate vector and initial conditions.",
  ],
  bigIdea: "Integrate each part, and use the starting point to find both constants.",
  context:
    "If you can differentiate one part at a time, you can go backward in the same way.",
  sections: [
    section(
      "parts",
      "One part at a time, backward",
      [
        "∫ ⟨2t, 6t²⟩ dt = ⟨t² + C₁, 2t³ + C₂⟩. The two constants are usually different, because the side-to-side start and the up-and-down start have nothing to do with each other.",
        "A definite integral gives a vector of numbers. ∫[0, 1] ⟨4t³, 2⟩ dt = ⟨1, 2⟩. If ⟨4t³, 2⟩ is a velocity, then ⟨1, 2⟩ is the change in position.",
      ],
      "Two parts, two constants.",
    ),
    section(
      "start",
      "Use the starting point",
      [
        order(
          "Given r′(t) = ⟨3t², 4t⟩ and r(1) = ⟨5, 0⟩, find r(t)",
          "Put the steps in order.",
          [
            "Integrate each part: ⟨t³ + C₁, 2t² + C₂⟩.",
            "Put in t = 1: ⟨1 + C₁, 2 + C₂⟩.",
            "Set this equal to ⟨5, 0⟩.",
            "Solve: C₁ = 4 and C₂ = −2.",
            "Write r(t) = ⟨t³ + 4, 2t² − 2⟩.",
          ],
          "The start was given at t = 1, and so the constants are not 5 and 0.",
        ),
        "There is a shortcut when you need only one position. New position = old position + the integral of the rate: r(b) = r(a) + ∫[a, b] r′(t) dt. Do this for x and for y.",
        sort(
          "Find x(2)",
          "Each time, x(0) = 3.",
          ["7", "11", "3"],
          [
            ["x′(t) = 2t", 0, "3 + 4 = 7."],
            ["x′(t) = 3t²", 1, "3 + 8 = 11."],
            ["x′(t) = 2t − 2", 2, "3 + 4 − 4 = 3."],
            ["x′(t) = 4", 1, "3 + 8 = 11."],
          ],
        ),
      ],
      "Old position plus change.",
    ),
    section(
      "twice",
      "From acceleration to position",
      [
        graph(
          "A ball thrown with v(0) = ⟨6, 20⟩ and a(t) = ⟨0, −10⟩",
          "A path that starts at the origin, rises to a height of 20 at x = 12, and comes back down to the x-axis at x = 24. An arrow near the start points up and to the right.",
          [-2, 28],
          [-3, 25],
          {
            height: 300,
            ticks: { x: 4, y: 5 },
            interactive: false,
            parametric: [
              { x: "6t", y: "20t - 5t^2", domain: [0, 4], arrows: [0.7, 3.3] },
            ],
            points: [{ at: [0, 0] }, { at: [12, 20], label: "t = 2", position: "n" }],
          },
        ),
        "Integrate twice. a(t) = ⟨0, −10⟩ gives v(t) = ⟨6, 20 − 10t⟩, because v(0) = ⟨6, 20⟩. Then r(t) = ⟨6t, 20t − 5t²⟩, because r(0) = ⟨0, 0⟩.",
        "Sideways, nothing pushes the ball, so x grows at a steady rate. The two directions do not affect each other.",
      ],
      "Each integral needs its own start.",
    ),
  ],
  terms: {
    "Initial condition":
      "A known value, such as r(0) = ⟨1, 3⟩, that lets you find the constants.",
    "Rate vector":
      "A vector such as ⟨x′(t), y′(t)⟩ that says how fast each part changes.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "When you cannot find an antiderivative",
      body: "On a calculator question, x′(t) may be something like √(1 + t³). Do not look for a formula.",
      transferQuestion: "x(2) = 4 and x′(t) = √(1 + t³). Write an expression for x(5).",
      feedback:
        "x(5) = 4 + ∫[2, 5] √(1 + t³) dt. Write this first, and then let the calculator find the number. The setup earns points.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
