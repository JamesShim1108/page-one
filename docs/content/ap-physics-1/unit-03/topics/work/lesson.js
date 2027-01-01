import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary:
    "How work transfers energy, and how to calculate it from a force and a displacement.",
  minutes: 11,
  learningGoals: [
    "3.2.A Describe the work done on an object or system by a force or a set of forces.",
  ],
  bigIdea: "The net work on an object equals the change in its kinetic energy.",
  context: "Kinetic energy has to come from somewhere. Work is how it gets in and out.",
  sections: [
    section(
      "define",
      "Force along the motion",
      [
        "Work is the energy that a force transfers as something moves. For a constant force, W = Fd cos θ, where θ is the angle between the force and the displacement. Only the part of the force along the motion counts.",
        "You pull a suitcase 10 m with a force of 40 N at 60° above the horizontal. The work is 40(10)(cos 60°) = 200 J.",
        table(
          "The sign of work",
          ["Angle between force and motion", "Work", "Example"],
          [
            ["Less than 90°", "Positive: energy goes in", "You push a cart forward"],
            ["Exactly 90°", "Zero", "The floor pushes up on the cart"],
            ["More than 90°", "Negative: energy comes out", "Friction on a sliding box"],
          ],
        ),
        sort(
          "Positive, zero, or negative?",
          "Find the sign of the work done by the force in each case.",
          ["Positive", "Zero", "Negative"],
          [
            [
              "Gravity on a ball that falls",
              0,
              "Force and displacement both point down.",
            ],
            [
              "Gravity on a ball that rises",
              2,
              "The force is down, and the displacement is up.",
            ],
            [
              "The string on a ball that moves in a circle",
              1,
              "The tension always points at a right angle to the motion.",
            ],
            [
              "Friction from the road on a skidding tire",
              2,
              "Friction points against the sliding.",
            ],
            [
              "The normal force on a book that slides across a level table",
              1,
              "The force is up, and the motion is sideways.",
            ],
          ],
        ),
        [
          "Holding is not work",
          "Hold a heavy box still, and your arms get tired. You do no work on the box, because it does not move. Its energy does not change.",
        ],
      ],
      "W = Fd cos θ.",
    ),
    section(
      "theorem",
      "The work–energy theorem",
      [
        "Add the work of all the forces on an object. The sum is the change in its kinetic energy: W_net = ΔK. This is Newton’s second law, written with distance in place of time.",
        "A 2 kg cart moves at 3 m/s. A net force of 8 N pushes it forward for 2 m. K₀ = 9 J, and the work is 16 J, so K = 25 J and v = 5 m/s. No acceleration was needed, and no time.",
        order(
          "Use the work–energy theorem",
          "Put the steps in order.",
          [
            "Choose the object, and draw the forces on it",
            "Find the work of each force, with its sign",
            "Add them to get the net work",
            "Set the net work equal to ½mv² − ½mv₀²",
            "Solve for the unknown speed, force, or distance",
          ],
          "The signs matter most. Decide on the sign of each work before you add.",
        ),
      ],
      "W_net = ΔK.",
    ),
    section(
      "area",
      "When the force changes",
      [
        "If the force is not constant, use a graph. The work is the area under a graph of force along the motion against displacement. Area below the axis is negative work.",
        graph(
          "Stretching a spring",
          "A straight line of force against stretch from the origin to 40 N at 0.4 m. The triangle under the line is shaded.",
          [0, 0.5],
          [0, 50],
          {
            height: 280,
            ticks: { x: 0.1, y: 10 },
            axisLabels: { x: "stretch (m)", y: "force (N)" },
            functions: [{ expr: "100x", domain: [0, 0.4] }],
            regions: [{ expr: "100x", base: "0", from: 0, to: 0.4 }],
            points: [{ at: [0.4, 40] }],
            interactive: false,
          },
        ),
        "The triangle has an area of ½(0.4)(40) = 8 J. That is the work that it takes to stretch this spring by 0.4 m.",
      ],
      "Work is the area under force–displacement.",
    ),
    section(
      "paths",
      "Does the path matter?",
      [
        "Carry a book up a straight ladder or up a long winding stair. Gravity does the same work, because only the change in height counts. A force like this is conservative. Spring forces are conservative too. On a round trip back to the start, their total work is zero.",
        "Friction is different. A longer path means more work by friction, and a round trip does not undo it. Friction and air resistance are nonconservative. The energy that friction takes from the motion is usually F_f times the length of the path, and it ends up as thermal energy and sound.",
      ],
      "Gravity: only the ends matter. Friction: every meter matters.",
    ),
  ],
  terms: {
    Work: "Energy that a force transfers into or out of a system as something moves.",
    "Work–energy theorem":
      "The net work on an object equals the change in its kinetic energy.",
    "Conservative force":
      "A force whose work depends only on the start and end points, such as gravity.",
    "Nonconservative force": "A force whose work depends on the path, such as friction.",
  },
  connections: [
    {
      type: "Same idea, new place",
      title: "Why a gentle ramp helps",
      body: "You slide a crate up a smooth ramp instead of lifting it straight up to the same height.",
      transferQuestion: "Do you do less work?",
      feedback:
        "No. The work against gravity is the same, mgh. The ramp lets you use a smaller force over a longer distance.",
    },
  ],
  sourceIds: ["ced", "albert3", "princeton"],
});
