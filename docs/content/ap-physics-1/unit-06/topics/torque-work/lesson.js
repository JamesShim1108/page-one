import { graph, lesson as build, order, section } from "../../../kit.js";

export const lesson = build("6.2", {
  summary: "A force does work over a distance. A torque does work over an angle.",
  minutes: 5,
  learningGoals: [
    "6.2.A Describe the work done on a rigid system by a torque or a set of torques.",
  ],
  bigIdea: "W = τΔθ. The net work changes the rotational kinetic energy.",
  context: "A spinning wheel has energy. A torque put it there.",
  sections: [
    section(
      "work",
      "Work over an angle",
      [
        "When a constant torque turns a system through an angle, its work is W = τΔθ, with the angle in radians. The work is positive if the torque points the way the system turns, and negative if it points against the turning.",
        "You turn a crank with 5 N·m through 4 full turns: Δθ = 4(2π) = 25 rad, so W = 5(25) = 126 J.",
        "The net work equals the change in rotational kinetic energy. If this crank starts a flywheel with I = 1 kg·m² from rest, and friction can be ignored, then ½ω² = 126, and ω = 16 rad/s.",
        [
          "Radians, not turns",
          "With 4 in place of 25, the answer would be about six times too small.",
        ],
        "If nothing turns, no work is done. You can hang on a stuck bolt with a huge torque, and as long as it does not move, W = 0.",
      ],
      "W = τΔθ, in radians.",
    ),
    section(
      "graph",
      "When the torque changes",
      [
        "If the torque is not constant, the work is the area under a graph of torque against angle.",
        graph(
          "Starting a flywheel",
          "A graph of torque against angle. The torque is 8 N·m from 0 to 10 rad and then falls in a straight line to 0 at 20 rad. The area is shaded.",
          [0, 24],
          [0, 10],
          {
            height: 270,
            ticks: { x: 5, y: 2 },
            axisLabels: { x: "θ (rad)", y: "τ (N·m)" },
            functions: [
              { expr: "8", domain: [0, 10] },
              { expr: "16 - 0.8*x", domain: [10, 20] },
            ],
            regions: [
              { expr: "8", base: "0", from: 0, to: 10 },
              { expr: "16 - 0.8*x", base: "0", from: 10, to: 20 },
            ],
            interactive: false,
          },
        ),
        "The rectangle is 80 J, and the triangle is ½(10)(8) = 40 J. The flywheel gains 120 J.",
        order(
          "Find a final angular velocity with energy",
          "Put the steps in order.",
          [
            "Find the angle in radians",
            "Find the work of each torque, with its sign",
            "Add them to get the net work",
            "Set the net work equal to ½Iω² − ½Iω₀²",
            "Solve for ω",
          ],
          "This is the work–energy theorem of Unit 3 with new letters. No time is needed.",
        ),
      ],
      "Work is the area under torque–angle.",
    ),
  ],
  terms: {
    "Work done by a torque":
      "The torque multiplied by the angle, in radians, through which the system turns.",
  },
  connections: [
    {
      type: "Same idea, new place",
      title: "Translate the formulas",
      body: "You know W = FΔx, P = Fv, and K = ½mv².",
      transferQuestion: "What are the three formulas for rotation?",
      feedback:
        "W = τΔθ, P = τω, and K = ½Iω². Force becomes torque, distance becomes angle, and mass becomes rotational inertia.",
    },
  ],
  sourceIds: ["ced", "albert6", "fiveable", "princeton"],
});
