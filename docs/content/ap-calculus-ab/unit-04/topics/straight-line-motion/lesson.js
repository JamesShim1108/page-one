import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.2", {
  summary: "How position, velocity, and acceleration describe a particle on a line.",
  minutes: 12,
  learningGoals: ["CHA-3.B Calculate rates of change in applied contexts."],
  bigIdea:
    "Velocity is the derivative of position, and acceleration is the derivative of velocity. The signs of the two together tell you whether the particle is speeding up.",
  context:
    "Motion along a line is the most common setting on the AP Exam. It uses one function and its first two derivatives.",
  sections: [
    section(
      "three-functions",
      "Position, velocity, and acceleration.",
      [
        table(
          "One particle, three functions",
          ["Function", "Meaning", "What its sign tells you"],
          [
            ["x(t)", "Position", "Which side of the origin the particle is on"],
            [
              "v(t) = x′(t)",
              "Velocity",
              "Which way it is moving: positive is right, negative is left",
            ],
            [
              "a(t) = v′(t) = x″(t)",
              "Acceleration",
              "Whether the velocity is increasing or decreasing",
            ],
            ["|v(t)|", "Speed", "Never negative, because speed has no direction"],
          ],
        ),
        {
          type: "graph",
          caption: "Drag the time to move a particle with x(t) = t³ − 6t² + 9t",
          alt: "A particle on a horizontal line, with an arrow above it that shows its velocity. It moves right from 0 to 4, turns at t = 1, moves left to 0, turns at t = 3, and moves right again.",
          window: { x: [-1, 7], y: [-1, 1.4] },
          ticks: { x: 1, y: [] },
          axisLabels: { x: "position", y: " " },
          grid: false,
          height: 200,
          sliders: [
            { name: "t", label: "Time t", min: 0, max: 4, step: 0.1, value: 0.4 },
          ],
          points: [
            { at: ["t^3 - 6t^2 + 9t", 0], label: "v = {3t^2 - 12t + 9}", position: "s" },
          ],
          segments: [
            {
              from: ["t^3 - 6t^2 + 9t", 0.6],
              to: ["t^3 - 6t^2 + 9t + (3t^2 - 12t + 9)/5", 0.6],
            },
            {
              from: ["t^3 - 6t^2 + 9t + (3t^2 - 12t + 9)/5", 0.6],
              to: [
                "t^3 - 6t^2 + 9t + (3t^2 - 12t + 9)/5 - 0.2(3t^2 - 12t + 9)/(abs(3t^2 - 12t + 9) + 0.01)",
                "0.6 + 0.15abs(3t^2 - 12t + 9)/(abs(3t^2 - 12t + 9) + 0.01)",
              ],
            },
            {
              from: ["t^3 - 6t^2 + 9t + (3t^2 - 12t + 9)/5", 0.6],
              to: [
                "t^3 - 6t^2 + 9t + (3t^2 - 12t + 9)/5 - 0.2(3t^2 - 12t + 9)/(abs(3t^2 - 12t + 9) + 0.01)",
                "0.6 - 0.15abs(3t^2 - 12t + 9)/(abs(3t^2 - 12t + 9) + 0.01)",
              ],
            },
          ],
        },
        "Watch the arrow. It shrinks to nothing at t = 1 and t = 3, and then it points the other way. Those are the moments when the particle turns around.",
        [
          "Stopping is not the same as turning",
          "A particle is at rest when v(t) = 0. It changes direction only if v changes sign there. For v(t) = (t − 2)², the particle stops at t = 2 and then goes on the same way.",
        ],
      ],
      "At rest: v = 0. Changes direction: v changes sign.",
    ),
    section(
      "speeding-up",
      "Compare the signs of v and a.",
      [
        "Speed is the size of the velocity. If v and a have the same sign, acceleration pushes the way that the particle is already going, and it speeds up. If the signs are opposite, it slows down.",
        sort(
          "Speeding up or slowing down?",
          "Compare the signs of velocity and acceleration.",
          ["Speeding up", "Slowing down"],
          [
            ["v = 4 and a = 2", 0, "Both are positive."],
            [
              "v = 4 and a = −2",
              1,
              "The signs are opposite. The velocity falls from 4 toward 0.",
            ],
            [
              "v = −4 and a = −2",
              0,
              "Both are negative. The velocity goes from −4 to −5 and beyond, so the speed grows.",
            ],
            [
              "v = −4 and a = 2",
              1,
              "The signs are opposite. The velocity rises from −4 toward 0.",
            ],
          ],
        ),
        "For x(t) = t³ − 6t² + 9t, v(t) = 3(t − 1)(t − 3) and a(t) = 6(t − 2). At t = 1.5, v = −2.25 and a = −3. Both are negative, so the particle is moving left and speeding up.",
        [
          "Negative acceleration does not mean slowing down",
          "It means that the velocity is decreasing. If the velocity is already negative, a decreasing velocity is a growing speed.",
        ],
      ],
      "Same signs: speeding up. Opposite signs: slowing down. Always use both.",
    ),
  ],
  terms: {
    Velocity: "The derivative of position. Its sign gives the direction of motion.",
    Acceleration: "The derivative of velocity and the second derivative of position.",
    Speed: "The absolute value of velocity.",
    "At rest": "Having a velocity of 0 at an instant.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Give the reason with both signs",
      body: "When a question asks whether speed is increasing, find v and a at that time. Then write a sentence that names both signs. A conclusion based on acceleration alone does not earn the point.",
      transferQuestion:
        "A particle has v(3) = −2 and a(3) = −6. Is its speed increasing at t = 3? Give a reason.",
      feedback:
        "Yes. v(3) and a(3) are both negative, so they have the same sign and the speed is increasing.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
