import { forces, lesson as build, order, section } from "../../../kit.js";

export const lesson = build("2.4", {
  summary: "How Newton’s first law describes motion when the net force is zero.",
  minutes: 6,
  learningGoals: [
    "2.4.A Describe the conditions under which a system’s velocity stays constant.",
  ],
  bigIdea:
    "If the net force on a system is zero, its velocity does not change. At rest is just one case.",
  context:
    "You can draw the forces. Now add them up, beginning with the case where the sum is zero.",
  sections: [
    section(
      "first",
      "Newton’s first law",
      [
        "The net force on a system is the vector sum of all the forces on it. If the net force is zero, the velocity stays constant. An object at rest stays at rest, and a moving object keeps moving in a straight line at the same speed.",
        "It does not feel that way. Slide a book, and it stops. But the book does not stop because it ran out of push. It stops because friction pushed it backward. On smooth ice it goes much farther.",
        [
          "Motion does not need a force",
          "A box that slides at a steady 3 m/s has a net force of zero, just like a box at rest. If you push it with 40 N at a steady speed, then friction is exactly 40 N.",
        ],
      ],
      "Zero net force means constant velocity.",
    ),
    section(
      "equilibrium",
      "Use the balance",
      [
        "A system with zero net force is in translational equilibrium. The forces balance along every axis: ΣF_x = 0 and ΣF_y = 0. That gives you two equations.",
        "A 6 kg sign hangs at rest from two cords. Each cord makes a 30° angle with the horizontal. The vertical parts of the tensions hold up the sign: 2F_T sin 30° = 60 N, so F_T = 60 N.",
        forces(
          "The sign on two cords",
          "A dot with three arrows. Two tension arrows point up and out at 30 degrees above the horizontal, one to the left and one to the right. Gravity points down. All three arrows have the same length.",
          [
            ["F_T", 30, 3],
            ["F_T", 150, 3],
            ["F_g", 270, 3],
          ],
        ),
        "Surprised that each cord pulls with the full weight? The sideways parts fight each other. The flatter the cords, the larger the tension.",
        order(
          "Solve an equilibrium problem",
          "Put the steps in order.",
          [
            "Choose the system and draw its free-body diagram",
            "Choose two perpendicular axes",
            "Break each slanted force into components",
            "Write ΣF = 0 for each axis",
            "Solve, and check the units",
          ],
          "The equations come from the diagram. An arrow that is missing in the diagram is missing in the equations as well.",
        ),
      ],
      "Write ΣF = 0 for each axis.",
    ),
    section(
      "one",
      "Balanced one way, not the other",
      [
        "Forces can balance along one axis and not along another. A projectile has no horizontal force, so v_x stays constant. It has a vertical force, so v_y changes. That is the reason behind Topic 1.5.",
        "The first law also tells you which reference frames to trust. In a car that brakes hard, a loose ball rolls forward although nothing pushes it. The first law seems to fail there, because a braking car is not an inertial frame.",
      ],
      "Check each axis on its own.",
    ),
  ],
  terms: {
    "Net force": "The vector sum of all the forces on a system.",
    "Newton’s first law":
      "If the net force on a system is zero, its velocity stays constant.",
    "Translational equilibrium": "The state in which the net force on a system is zero.",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "Your body in a turning car",
      body: "A car turns left, and you feel pressed against the right-hand door.",
      transferQuestion: "Is there a force that pushes you to the right?",
      feedback:
        "No. Your body tends to keep going straight. The car turns, and the door pushes you to the left so that you turn with it.",
    },
  ],
  sourceIds: ["ced", "albert2", "princeton"],
});
