import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.3", {
  summary: "How much spin does it have, and how long do you have to twist to change it?",
  minutes: 8,
  learningGoals: [
    "6.3.A Describe the angular momentum of an object or system.",
    "6.3.B Describe the angular impulse that a torque delivers.",
    "6.3.C Relate angular impulse to the change in angular momentum.",
  ],
  bigIdea: "L = Iω. A torque that acts for a time changes it: τΔt = ΔL.",
  context:
    "Momentum helped with crashes along a line. Angular momentum does the same for spins.",
  sections: [
    section(
      "spin",
      "Angular momentum",
      [
        "A rigid system that spins has the angular momentum L = Iω. The unit is kg·m²/s. Give it a sign: positive for one direction of turning, negative for the other.",
        "A single small object can have angular momentum about a point too, even if it moves in a straight line: L = rmv sin θ. Here r sin θ is the shortest distance from the point to the line of motion.",
        "A 30 kg child runs at 4 m/s along a line that passes 2 m from the center of a merry-go-round. About that center, L = 2(30)(4) = 240 kg·m²/s. If she runs straight at the center, L = 0.",
        graph(
          "A straight path has angular momentum",
          "A point O at the origin. An object moves to the right along a horizontal line 2 m above O. A dashed line from O to the object gets longer as a slider moves the object, but its vertical distance from O stays 2 m.",
          [-5.5, 6.5],
          [-1, 4],
          {
            height: 250,
            axes: false,
            tickLabels: false,
            grid: false,
            segments: [
              { from: [-5.2, 2], to: [6.2, 2], dashed: true, color: 4 },
              { from: [0, 0], to: ["p", 2], color: 4, dashed: true },
              { from: ["p", 2], to: ["p + 1.8", 2], arrow: true },
              { from: [0, 0], to: [0, 2], color: 3, label: "2 m", labelPosition: "w" },
            ],
            points: [
              { at: [0, 0], label: "O", position: "s" },
              { at: ["p", 2] },
              { mark: false, at: ["p + 1.8", 2], label: "v", position: "n" },
            ],
            sliders: [
              {
                name: "p",
                min: -5,
                max: 4,
                step: 0.5,
                value: 2,
                label: "Position along the line (m)",
              },
            ],
          },
        ),
        "Move the object along its line. The distance to O changes, but the shortest distance to the line is always 2 m. So L stays the same, as it should with no torque.",
      ],
      "L = Iω, or L = rmv sin θ.",
    ),
    section(
      "impulse",
      "Angular impulse",
      [
        "Angular impulse is torque multiplied by time. It equals the change in angular momentum: τΔt = ΔL = L − L₀.",
        "A torque of 6 N·m acts for 5 s on a wheel with I = 3 kg·m² that starts from rest. ΔL = 30 kg·m²/s, so ω = 30/3 = 10 rad/s.",
        table(
          "Momentum and angular momentum",
          ["Along a line", "Rotation"],
          [
            ["p = mv", "L = Iω"],
            ["Impulse FΔt", "Angular impulse τΔt"],
            ["FΔt = Δp", "τΔt = ΔL"],
            ["Slope of p–t is F_net", "Slope of L–t is τ_net"],
            ["Area under F–t is Δp", "Area under τ–t is ΔL"],
          ],
        ),
        sort(
          "Which gives which?",
          "Match the graph with what it tells you.",
          ["Net torque", "Change in angular momentum", "Work done by the torque"],
          [
            [
              "The slope of a graph of L against t",
              0,
              "Torque is the rate of change of angular momentum.",
            ],
            [
              "The area under a graph of torque against time",
              1,
              "Torque times time is angular impulse.",
            ],
            [
              "The area under a graph of torque against angle",
              2,
              "Torque times angle is work.",
            ],
            [
              "Torque multiplied by the time that it acts",
              1,
              "This is the angular impulse.",
            ],
          ],
        ),
        [
          "Time or angle?",
          "Multiply torque by time to get a change in L. Multiply torque by angle to get a change in K. The pattern is the same as for force.",
        ],
      ],
      "τΔt = ΔL.",
    ),
  ],
  terms: {
    "Angular momentum":
      "A measure of rotation: Iω for a rigid system, or rmv sin θ for a small object about a point.",
    "Angular impulse":
      "Torque multiplied by the time that it acts. It equals the change in angular momentum.",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "Closing a door with a ball",
      body: "You throw a ball at an open door and want it to swing shut.",
      transferQuestion: "Where should the ball hit, near the hinges or far from them?",
      feedback:
        "Far from them, and at a right angle to the door. The ball then has a larger angular momentum about the hinges, because r is larger.",
    },
  ],
  sourceIds: ["ced", "albert6", "fiveable", "princeton"],
});
