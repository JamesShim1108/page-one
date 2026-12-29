import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("3.5", {
  summary:
    "Two people climb the same stairs. They do the same work. The one who runs has more power.",
  minutes: 5,
  learningGoals: [
    "3.5.A Describe the transfer of energy into, out of, or within a system in terms of power.",
  ],
  bigIdea: "Power is how fast energy is transferred, not how much.",
  context: "Work and energy say nothing about time. Power brings the clock back.",
  sections: [
    section(
      "rate",
      "Energy per second",
      [
        "Average power is the energy transferred divided by the time: P = ΔE/Δt, or P = W/Δt. The unit is the watt (W), and 1 W = 1 J/s.",
        "A 60 kg student climbs 4 m of stairs. The work against gravity is 60(10)(4) = 2,400 J. In 8 s that is 300 W. In 3 s it is 800 W.",
        sort(
          "Same work or same power?",
          "Two cranes each lift a crate at a steady speed.",
          [
            "Same work, different power",
            "Different work, same power",
            "Same work, same power",
          ],
          [
            [
              "Both lift 500 kg by 10 m. One takes 20 s, and the other takes 40 s.",
              0,
              "mgh is the same, but the times are different.",
            ],
            ["Both lift 500 kg by 10 m in 20 s.", 2, "Work and time are both the same."],
            [
              "One lifts 500 kg by 10 m in 20 s. The other lifts 500 kg by 20 m in 40 s.",
              1,
              "Twice the work in twice the time gives the same rate.",
            ],
            [
              "Both lift 200 kg by 15 m. One is an old crane that needs three times as long.",
              0,
              "The gain in height is the same, and the old crane is slower.",
            ],
          ],
        ),
        [
          "A kilowatt-hour is energy",
          "It is a power multiplied by a time: 1,000 W × 3,600 s = 3.6 million J. Your electric bill charges you for energy, not for power.",
        ],
      ],
      "P = W/Δt.",
    ),
    section(
      "velocity",
      "Power at one moment",
      [
        "For a force along the motion, P = Fv. If the force makes an angle θ with the velocity, P = Fv cos θ.",
        "A car needs 600 N to push through the air at a steady 30 m/s. The power is 600(30) = 18,000 W.",
        graph(
          "One engine, 24 kW",
          "A curve of force against speed. The force falls as the speed rises: 2,400 N at 10 m/s, 1,200 N at 20 m/s, and 600 N at 40 m/s.",
          [0, 45],
          [0, 2800],
          {
            height: 280,
            ticks: { x: 10, y: 400 },
            axisLabels: { x: "v (m/s)", y: "force (N)" },
            functions: [{ expr: "24000/x", domain: [9.7, 45] }],
            points: [{ at: [10, 2400] }, { at: [20, 1200] }, { at: [40, 600] }],
            interactive: false,
          },
        ),
        "An engine at full power can push hard at a low speed, or gently at a high speed. That is why a truck climbs a steep hill slowly in a low gear.",
      ],
      "P = Fv cos θ.",
    ),
  ],
  terms: {
    Power: "The rate at which energy is transferred or changed from one form to another.",
    Watt: "The unit of power, equal to one joule each second.",
  },
  connections: [
    {
      type: "Combine two topics",
      title: "A graph of energy",
      body: "You have a graph of the energy delivered by a motor against time.",
      transferQuestion:
        "What does the slope of this graph mean? And the area under a graph of power against time?",
      feedback:
        "The slope is the power. The area under a power–time graph is the energy that was transferred. The pattern is the same as for position and velocity.",
    },
  ],
  sourceIds: ["ced", "albert3", "princeton"],
});
