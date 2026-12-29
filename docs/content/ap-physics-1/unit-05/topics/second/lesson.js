import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.6", {
  summary:
    "Net torque over rotational inertia gives angular acceleration. It is F = ma with new letters.",
  minutes: 9,
  learningGoals: [
    "5.6.A Describe the conditions under which a system’s angular velocity changes.",
  ],
  bigIdea: "α = τ_net/I.",
  context: "You can add torques, and you know rotational inertia. Put them together.",
  sections: [
    section(
      "law",
      "The rotational second law",
      [
        "The angular acceleration of a rigid system is the net torque divided by its rotational inertia: α = τ_net/I. Twice the torque gives twice the angular acceleration. Twice the inertia gives half of it.",
        "A disk of mass 4 kg and radius 0.5 m has I = ½(4)(0.25) = 0.5 kg·m². Pull a string that is wrapped around its rim with 6 N. The torque is 0.5(6) = 3 N·m, and α = 3/0.5 = 6 rad/s².",
        table(
          "One law, two forms",
          ["Along a line", "Rotation"],
          [
            ["Net force F_net", "Net torque τ_net"],
            ["Mass m", "Rotational inertia I"],
            ["Acceleration a", "Angular acceleration α"],
            ["a = F_net/m", "α = τ_net/I"],
          ],
        ),
        sort(
          "Which change makes α larger?",
          "A string pulls on the rim of a disk.",
          ["α grows", "α falls"],
          [
            ["Pull twice as hard.", 0, "Twice the torque."],
            ["Glue heavy putty to the rim.", 1, "The rotational inertia grows."],
            [
              "Move the string to a smaller drum on the same disk.",
              1,
              "The lever arm is shorter, so the torque is smaller.",
            ],
            [
              "Drill holes near the rim.",
              0,
              "Less mass far from the axis means less inertia.",
            ],
          ],
        ),
      ],
      "α = τ_net/I.",
    ),
    section(
      "pulley",
      "A pulley with mass",
      [
        "In Unit 2 pulleys had no mass, and the tension was the same on both sides. A real pulley needs a net torque to start turning, so the tensions on its two sides are different.",
        "A bucket of mass m hangs from a string that is wrapped around a disk of mass M and radius R. For the bucket: mg − F_T = ma. For the disk: F_T R = ½MR²α. The string does not slip, so a = Rα. The disk equation becomes F_T = ½Ma. Put it into the first one: a = mg/(m + ½M).",
        graph(
          "How a heavy pulley slows the bucket",
          "A curve of the bucket’s acceleration against the mass of the disk, for a 2 kg bucket. It starts at 10 meters per second squared when the disk has no mass and falls as the disk gets heavier: about 5 at 4 kg.",
          [0, 13],
          [0, 12],
          {
            height: 270,
            ticks: { x: 2, y: 2 },
            axisLabels: { x: "M (kg)", y: "a (m/s²)" },
            functions: [{ expr: "20/(2 + x/2)", domain: [0, 13] }],
            points: [{ at: [0, 10] }, { at: [4, 5] }, { at: [12, 2.5] }],
            interactive: false,
          },
        ),
        [
          "The tension is not mg",
          "If F_T were equal to mg, the bucket would not speed up. While it falls faster and faster, the tension is less than mg.",
        ],
        order(
          "Solve a problem with a real pulley",
          "Put the steps in order.",
          [
            "Draw the forces on the hanging object and on the pulley",
            "Write ΣF = ma for the hanging object",
            "Write Στ = Iα for the pulley",
            "Link the two with a = Rα",
            "Solve for the acceleration, and then for the tension",
          ],
          "Two objects give two equations. The condition of no slipping gives the third.",
        ),
      ],
      "Different tensions turn a real pulley.",
    ),
  ],
  terms: {
    "Newton’s second law for rotation":
      "The angular acceleration of a rigid system equals the net torque on it divided by its rotational inertia.",
  },
  connections: [
    {
      type: "Classic puzzle",
      title: "The falling rod",
      body: "A rod is held level by a hinge at one end and is let go. A coin lies on the free end.",
      transferQuestion:
        "Which one falls faster at the first moment, the end of the rod or the coin?",
      feedback:
        "The end of the rod. τ = Mg(L/2) and I = ⅓ML² give α = 3g/(2L), so the end has the acceleration 1.5g. The coin has only g and is left behind.",
    },
  ],
  sourceIds: ["ced", "albert5", "fiveable", "princeton"],
});
