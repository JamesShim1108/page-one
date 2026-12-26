import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "Push a door near the hinge, and nothing much happens. Push at the handle, and it swings.",
  minutes: 8,
  learningGoals: [
    "5.3.A Identify the torques on a rigid system.",
    "5.3.B Describe the torques on a rigid system.",
  ],
  bigIdea:
    "A torque depends on how hard you push, how far from the axis, and at what angle.",
  context: "Forces change motion along a line. Torques change rotation.",
  sections: [
    section(
      "define",
      "Force, distance, and angle",
      [
        "Torque is the turning effect of a force: τ = rF sin θ. Here r is the distance from the axis to the point where the force acts, and θ is the angle between the force and the line from the axis to that point. The unit is N·m.",
        "Only the part of the force at a right angle to this line turns the object. Push straight toward the hinge of a door, and you get no torque at all.",
        graph(
          "Push on a wrench",
          "A wrench 0.3 m long lies along a line from a bolt on the left to its end on the right. An arrow for a force of 50 N starts at the end. A slider changes the angle of the force from 10 to 90 degrees.",
          [-0.06, 0.62],
          [-0.1, 0.3],
          {
            height: 290,
            axes: false,
            tickLabels: false,
            grid: false,
            segments: [
              {
                from: [0, 0],
                to: [0.3, 0],
                color: 4,
                label: "r = 0.3 m",
                labelAt: 0.13,
                labelPosition: "s",
              },
              {
                from: [0.3, 0],
                to: ["0.3 + 0.22*cos(d*pi/180)", "0.22*sin(d*pi/180)"],
                arrow: true,
              },
              { from: [0.3, 0], to: [0.58, 0], dashed: true, color: 4 },
            ],
            points: [
              { at: [0, 0], label: "axis", position: "n" },
              { at: [0.3, 0] },
              {
                mark: false,
                at: ["0.3 + 0.22*cos(d*pi/180)", "0.22*sin(d*pi/180)"],
                label: "50 N",
                position: "ne",
              },
            ],
            sliders: [
              {
                name: "d",
                min: 10,
                max: 90,
                step: 10,
                value: 90,
                label: "Angle of the force (°)",
              },
            ],
          },
        ),
        "At 90°, τ = 0.3(50) = 15 N·m. At 30°, only half of the force counts, and τ = 7.5 N·m.",
      ],
      "τ = rF sin θ.",
    ),
    section(
      "lever",
      "The lever arm",
      [
        "There is a second way to see it. Extend the force into a long line. The shortest distance from the axis to this line is the lever arm. Torque is the force times the lever arm. A force whose line passes through the axis has a lever arm of zero.",
        "Both ways give the same number, because the lever arm is r sin θ. Use the one that is easier to see in the picture.",
        [
          "Measure from the axis",
          "Measure r from the axis of rotation, not from the end of the beam or from the center of mass. If you choose another axis, every torque changes.",
        ],
        sort(
          "Which way does it turn?",
          "A seesaw pivots at its center. Decide what each force tends to do.",
          ["Counterclockwise", "Clockwise", "No torque"],
          [
            [
              "A child sits on the left end.",
              0,
              "A downward force on the left turns the seesaw counterclockwise.",
            ],
            [
              "A child sits on the right end.",
              1,
              "A downward force on the right turns it clockwise.",
            ],
            [
              "The pivot pushes up at the center.",
              2,
              "The force acts at the axis, so r = 0.",
            ],
            [
              "You push up on the right end.",
              0,
              "An upward force on the right has the same turning direction as a downward one on the left.",
            ],
            [
              "The weight of a uniform board acts at the center.",
              2,
              "The weight acts at the axis.",
            ],
          ],
        ),
      ],
      "Torque = force × lever arm.",
    ),
    section(
      "diagram",
      "Force diagrams",
      [
        "For rotation, a dot is not enough, because it matters where a force acts. Draw the object itself, mark the axis, and start each arrow at the point where the force acts. This is called a force diagram.",
        "Gravity acts at the center of mass. For a uniform beam, that is the middle. Do not leave it out. The weight of the beam is the torque that is forgotten most often.",
      ],
      "Show where each force acts.",
    ),
  ],
  terms: {
    Torque: "The turning effect of a force about an axis: τ = rF sin θ, in N·m.",
    "Lever arm":
      "The shortest distance from the axis to the line along which a force acts.",
    "Force diagram":
      "A drawing of an extended object that shows each force at the point where it acts.",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "A stuck bolt",
      body: "You cannot loosen a bolt with a 20 cm wrench, although you push as hard as you can.",
      transferQuestion: "What helps, without pushing harder?",
      feedback:
        "A longer wrench, and a push at a right angle to it. With 40 cm in place of 20 cm, the same force gives twice the torque.",
    },
  ],
  sourceIds: ["ced", "albert5", "fiveable", "princeton"],
});
