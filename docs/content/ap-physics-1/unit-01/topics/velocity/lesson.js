import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "How far, how fast, and how quickly “how fast” changes: three quantities, and one pattern that links them.",
  minutes: 8,
  learningGoals: [
    "1.2.A Describe a change in an object’s position.",
    "1.2.B Describe average velocity and average acceleration, and say when an object accelerates.",
  ],
  bigIdea:
    "Velocity is the rate of change of position. Acceleration is the rate of change of velocity. They are different things, and one can be zero when the other is not.",
  context: "Signs give directions. Now put time into the picture.",
  sections: [
    section(
      "displacement",
      "Displacement is not distance",
      [
        "Displacement is the change in position: Δx = x − x₀. It depends only on where you start and where you stop. Distance is the length of the path that you took.",
        "Swim one length of a 25 m pool and come back. You swam a distance of 50 m, and your displacement is zero.",
        "In this course a car, a ball, or a person is usually treated as one point, called an object. Its size, shape, and moving parts are ignored, which is fine as long as they do not matter to the question.",
      ],
      "Displacement: end minus start.",
    ),
    section(
      "average",
      "Average velocity",
      [
        "Average velocity is displacement divided by time: v = Δx/Δt. Average speed is distance divided by time. The swimmer who takes 40 s has an average speed of 50/40 = 1.25 m/s and an average velocity of zero.",
        table(
          "One swim, two answers",
          ["Quantity", "Uses", "Out and back in 40 s"],
          [
            ["Average speed", "Distance ÷ time", "50 m ÷ 40 s = 1.25 m/s"],
            ["Average velocity", "Displacement ÷ time", "0 m ÷ 40 s = 0"],
          ],
        ),
        "If you make the time interval smaller and smaller, the average velocity becomes the instantaneous velocity: the velocity at one moment.",
      ],
      "Velocity uses displacement. Speed uses distance.",
    ),
    section(
      "acceleration",
      "Acceleration",
      [
        "Average acceleration is the change in velocity divided by time: a = Δv/Δt. Its unit is m/s², which means “meters per second, every second.” A car with an acceleration of 3 m/s² gains 3 m/s of velocity in each second.",
        "An object accelerates when the size of its velocity changes, and also when only the direction changes. A car that rounds a curve at a steady 15 m/s is accelerating.",
        [
          "Slowing down is not the same as negative",
          "An object slows down when its velocity and acceleration point in opposite directions. A car that moves left (v = −20 m/s) and brakes has a positive acceleration.",
        ],
        sort(
          "Speeding up or slowing down?",
          "Compare the signs of velocity and acceleration.",
          ["Speeding up", "Slowing down"],
          [
            [
              "v = +6 m/s, a = +2 m/s²",
              0,
              "Same sign: the acceleration adds to the motion.",
            ],
            [
              "v = +6 m/s, a = −2 m/s²",
              1,
              "Opposite signs: the acceleration works against the motion.",
            ],
            [
              "v = −6 m/s, a = −2 m/s²",
              0,
              "Same sign. The velocity goes to −8, which is faster.",
            ],
            [
              "v = −6 m/s, a = +2 m/s²",
              1,
              "Opposite signs. The velocity goes to −4, which is slower.",
            ],
          ],
        ),
      ],
      "Same signs, faster. Opposite signs, slower.",
    ),
    section(
      "zero",
      "Zero velocity, but still accelerating",
      [
        "Throw a ball straight up. At the very top its velocity is zero for an instant. Its acceleration there is not zero. It is 10 m/s² downward, the same as on the way up and on the way down.",
        "Here is a way to check. If the acceleration were zero at the top, then the velocity would stay at zero, and the ball would hang in the air.",
      ],
      "At the top of a throw, v = 0 and a = 10 m/s² down.",
    ),
  ],
  terms: {
    Displacement:
      "The change in an object’s position, from its starting point to its final point.",
    "Average velocity": "Displacement divided by the time that it takes.",
    "Instantaneous velocity":
      "The velocity at one moment, which the average velocity approaches as the time interval shrinks.",
    Acceleration: "The rate at which velocity changes, in size or in direction.",
  },
  connections: [
    {
      type: "Try it",
      title: "A stop sign",
      body: "A car brakes to a stop, waits, and then drives off in the same direction.",
      transferQuestion:
        "Take the direction of motion as positive. What is the sign of the acceleration in each stage?",
      feedback:
        "Negative while it brakes, zero while it waits, and positive while it speeds up. The velocity is never negative.",
    },
  ],
  sourceIds: ["ced", "albert", "princeton"],
});
