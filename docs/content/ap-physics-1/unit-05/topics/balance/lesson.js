import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.5", {
  summary:
    "For a ladder, a bridge, or a mobile to stay still, the torques have to cancel, not only the forces.",
  minutes: 8,
  learningGoals: [
    "5.5.A Describe the conditions under which a system’s angular velocity stays constant.",
  ],
  bigIdea:
    "If the net torque is zero, the angular velocity does not change. For full balance you need zero net force and zero net torque.",
  context: "This is Newton’s first law again, for rotation.",
  sections: [
    section(
      "condition",
      "Zero net torque",
      [
        "If the torques on a system add up to zero, its angular velocity stays constant. It may be at rest, or it may spin at a steady rate. This is rotational equilibrium: Στ = 0.",
        "Balanced forces do not guarantee balanced torques. Turn a steering wheel with both hands, one up and one down. The net force is zero, and the wheel turns.",
        sort(
          "What is balanced?",
          "Look at the net force and the net torque about the center of mass.",
          ["Both are zero", "Only the net force is zero", "Only the net torque is zero"],
          [
            ["A picture hangs at rest from two hooks.", 0, "It neither moves nor turns."],
            [
              "Two equal and opposite forces twist the lid of a jar, and the lid speeds up.",
              1,
              "The forces cancel, but both turn the lid the same way.",
            ],
            [
              "A box falls without spinning.",
              2,
              "Gravity acts at the center of mass, so it gives no torque about that point.",
            ],
            [
              "A ceiling fan turns at a steady rate.",
              0,
              "Its center is at rest, and its angular velocity is constant.",
            ],
          ],
        ),
      ],
      "Στ = 0: the spin does not change.",
    ),
    section(
      "solve",
      "Choose a clever axis",
      [
        "If a system is at rest, the net torque is zero about every axis. So choose the axis that makes the work easy. Put it where an unknown force acts, and that force drops out.",
        "A uniform 4 m plank with a weight of 200 N rests on supports at both ends. A 600 N person stands 1 m from the left end. How hard does the right support push? Take the left end as the axis. Clockwise: 600(1) + 200(2) = 1,000 N·m. Counterclockwise: 4F. So F = 250 N. The left support holds the rest: 800 − 250 = 550 N.",
        "If a force acts at a slant, only its part across the beam counts. A level 2 m beam that weighs 80 N is hinged at the wall, and a cable at its far end makes a 30° angle with the beam. About the hinge: F_T(2) sin 30° = 80(1), so F_T = 80 N.",
        order(
          "Solve a balance problem",
          "Put the steps in order.",
          [
            "Draw the object with every force at the point where it acts, its own weight included",
            "Choose an axis where an unknown force acts",
            "Find the torque of each other force about this axis, with its direction",
            "Set the clockwise torques equal to the counterclockwise ones",
            "Use ΣF = 0 to find the last unknown force",
          ],
          "The drawing comes first. A force that is missing there, such as the weight of the plank, will be missing in the equation.",
        ),
        [
          "Check your answer",
          "The support that is closer to the person should carry more. 550 N on the left and 250 N on the right fit the picture.",
        ],
      ],
      "Put the axis where an unknown force acts.",
    ),
  ],
  terms: {
    "Rotational equilibrium":
      "The state in which the net torque on a system is zero, so its angular velocity is constant.",
  },
  connections: [
    {
      type: "Try it",
      title: "Find the middle",
      body: "Hold a broom across two fingers, and slide the fingers slowly together.",
      transferQuestion: "Where do they meet, and why is that point special?",
      feedback:
        "Under the center of mass. The torques of the two sides balance there, so you can hold the broom on one finger. It is closer to the brush, which is heavier.",
    },
  ],
  sourceIds: ["ced", "albert5", "fiveable", "princeton"],
});
