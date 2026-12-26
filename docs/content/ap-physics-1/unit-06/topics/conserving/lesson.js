import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("6.4", {
  summary: "Pull your arms in on a spinning chair, and you speed up. Nobody pushed you.",
  minutes: 9,
  learningGoals: [
    "6.4.A Use the conservation of angular momentum to describe a system.",
    "6.4.B Explain how the choice of a system decides whether its angular momentum changes.",
  ],
  bigIdea:
    "If the net external torque on a system is zero, its angular momentum stays the same, even if its shape changes.",
  context:
    "No net force means constant momentum. No net torque means constant angular momentum.",
  sections: [
    section(
      "shape",
      "Change the shape",
      [
        "A skater spins with her arms out. She pulls them in. Her rotational inertia falls, and no outside torque acts on her, so Iω cannot change. ω has to grow: I₁ω₁ = I₂ω₂.",
        graph(
          "Arms in, spin up",
          "A curve of angular velocity against rotational inertia. The product of the two is 8 at every point: 2 rad/s at 4 kg·m², 4 rad/s at 2, and 8 rad/s at 1. A slider moves a point along the curve.",
          [0, 5],
          [0, 10],
          {
            height: 290,
            ticks: { x: 1, y: 2 },
            axisLabels: { x: "I (kg·m²)", y: "ω (rad/s)" },
            functions: [{ expr: "8/x", domain: [0.95, 4.8] }],
            regions: [{ expr: "8/q", base: "0", from: 0, to: "q" }],
            points: [{ at: ["q", "8/q"] }],
            sliders: [
              {
                name: "q",
                min: 1,
                max: 4,
                step: 0.25,
                value: 4,
                label: "Rotational inertia (kg·m²)",
              },
            ],
          },
        ),
        "The area of the shaded rectangle is L = Iω. It is 8 kg·m²/s for every position of the slider.",
        [
          "The kinetic energy is not the same",
          "K_rot = ½Iω² = L²/(2I). When I falls to half, K_rot doubles. The skater’s muscles do work as she pulls her arms in, and that is where the energy comes from.",
        ],
      ],
      "Smaller I, larger ω, same L.",
    ),
    section(
      "collide",
      "Rotational collisions",
      [
        "Drop a disk at rest onto a turning disk. Friction between them brings them to one angular velocity. The friction torques are internal, so I₁ω₁ = (I₁ + I₂)ω. Kinetic energy is lost, as in every collision in which things stick.",
        "A 25 kg child stands at rest at the edge of a merry-go-round that turns freely, with I = 100 kg·m² and ω = 3 rad/s, and steps on 2 m from the center. L = 300. Now I = 100 + 25(4) = 200 kg·m², so ω = 1.5 rad/s.",
        order(
          "Solve a problem with angular momentum",
          "Put the steps in order.",
          [
            "Choose the system and the axis",
            "Check that the net external torque about this axis is zero",
            "Write L before as a sum over all parts",
            "Write L after with the new rotational inertia",
            "Set the two equal, and solve for ω",
          ],
          "The axis matters. A force of the axle may act on the system, but it has no torque about the axle.",
        ),
      ],
      "Σ L before = Σ L after.",
    ),
    section(
      "system",
      "Which system?",
      [
        "Two parts of a system give each other equal and opposite angular impulses, so the total does not change. The angular momentum of a system changes only if an outside torque acts.",
        sort(
          "Is the angular momentum of the system constant?",
          "Look for a net external torque.",
          ["Constant", "Changes"],
          [
            [
              "A diver tucks in the air. System: the diver.",
              0,
              "Gravity acts at the center of mass and has no torque about it.",
            ],
            [
              "Two disks rub until they turn together. System: both disks.",
              0,
              "The friction torques are internal.",
            ],
            [
              "Two disks rub until they turn together. System: the lower disk.",
              1,
              "The upper disk exerts a torque from outside.",
            ],
            [
              "A wheel slows because of friction at its axle. System: the wheel.",
              1,
              "The axle exerts a torque from outside.",
            ],
            [
              "A person on a turning platform walks toward its center. System: the person and the platform.",
              0,
              "The forces between them are internal.",
            ],
          ],
        ),
      ],
      "Only an outside torque changes L.",
    ),
  ],
  terms: {
    "Conservation of angular momentum":
      "The total angular momentum of a system stays constant if the net external torque on it is zero.",
  },
  connections: [
    {
      type: "Real world",
      title: "A star shrinks",
      body: "At the end of its life, a large star’s core can collapse from thousands of kilometers to about 10 km.",
      transferQuestion: "Why do such collapsed stars spin many times each second?",
      feedback:
        "The rotational inertia depends on the square of the radius, so it falls by a huge factor. With the same angular momentum, ω grows by that factor.",
    },
  ],
  sourceIds: ["ced", "albert6", "fiveable", "princeton"],
});
