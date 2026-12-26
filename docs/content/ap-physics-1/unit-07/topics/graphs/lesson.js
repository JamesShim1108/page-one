import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.3", {
  summary:
    "Three graphs of one motion: where the first is at its peak, the second is at zero, and the third is at its lowest.",
  minutes: 10,
  learningGoals: [
    "7.3.A Describe the displacement, velocity, and acceleration of an object in SHM.",
  ],
  bigIdea:
    "x is a sine or cosine curve. v is its slope. a always has the opposite sign of x.",
  context: "You know how long a cycle takes. Now look at what happens inside it.",
  sections: [
    section(
      "position",
      "The position curve",
      [
        "In SHM, the position follows a cosine or a sine: x = A cos(2πft) or x = A sin(2πft). A is the amplitude, the largest displacement from equilibrium.",
        "Use the cosine if the object is let go from its farthest point at t = 0. Use the sine if it passes through equilibrium in the positive direction at t = 0.",
        graph(
          "Position in SHM",
          "A cosine curve of position against time. One slider sets the amplitude from 1 to 5 cm, and another sets the period from 1 to 4 s.",
          [0, 8.4],
          [-6, 6],
          {
            height: 300,
            ticks: { x: 1, y: 2 },
            axisLabels: { x: "t (s)", y: "x (cm)" },
            functions: [{ expr: "a*cos(2*pi*x/p)", domain: [0, 8.4] }],
            sliders: [
              { name: "a", min: 1, max: 5, step: 0.5, value: 4, label: "Amplitude (cm)" },
              { name: "p", min: 1, max: 4, step: 0.5, value: 2, label: "Period (s)" },
            ],
          },
        ),
        "Change the amplitude, and the peaks grow taller, but they stay at the same times. Change the period, and the curve stretches sideways.",
        [
          "Put your calculator in radians",
          "The 2πft in the equation is an angle in radians. In degree mode, every answer will be wrong.",
        ],
      ],
      "x = A cos(2πft) from the farthest point.",
    ),
    section(
      "three",
      "Position, velocity, and acceleration",
      [
        "The velocity is the slope of the position graph. At the ends the graph is flat, so v = 0. In the middle the graph is steepest, so the speed is greatest. The acceleration is a = −(k/m)x: largest at the ends, zero in the middle, and always toward the middle.",
        graph(
          "One cycle, three curves",
          "Three curves for one period of 4 s, each scaled to the same height. Position x is a cosine: it starts at its highest value. Velocity v starts at zero, goes down to its lowest value at 1 s, and is zero at 2 s. Acceleration a is the mirror image of x: it starts at its lowest value.",
          [0, 4.6],
          [-1.35, 1.35],
          {
            height: 300,
            ticks: { x: 1, y: 1 },
            tickLabels: false,
            axisLabels: { x: "t", y: "scaled" },
            functions: [
              {
                expr: "cos(pi*x/2)",
                domain: [0, 4],
                label: "x",
                labelAt: 0.2,
                labelPosition: "ne",
              },
              {
                expr: "-sin(pi*x/2)",
                domain: [0, 4],
                color: 2,
                label: "v",
                labelAt: 3.2,
                labelPosition: "nw",
              },
              {
                expr: "-cos(pi*x/2)",
                domain: [0, 4],
                color: 3,
                dashed: true,
                label: "a",
                labelAt: 2,
                labelPosition: "n",
              },
            ],
            interactive: false,
          },
        ),
        table(
          "Three places in the motion",
          ["Position", "Speed", "Size of force and acceleration"],
          [
            ["Farthest right, x = +A", "Zero", "Largest, to the left"],
            ["Middle, x = 0", "Largest", "Zero"],
            ["Farthest left, x = −A", "Zero", "Largest, to the right"],
          ],
        ),
        [
          "Stopped does not mean no force",
          "At the ends the object stops for an instant, and the force on it is as large as it ever gets. It is the same idea as the ball at the top of a throw.",
        ],
      ],
      "Ends: v = 0, a largest. Middle: v largest, a = 0.",
    ),
    section(
      "read",
      "Read a graph",
      [
        "To find the period, measure from one peak to the next. To find the amplitude, measure from the middle to a peak, not from the lowest point to the highest.",
        sort(
          "Where is it?",
          "A block starts at x = +A at t = 0 and has the period T.",
          ["At x = +A", "At x = 0", "At x = −A"],
          [
            ["At t = T/2", 2, "Half a cycle takes it to the other end."],
            ["At t = T/4", 1, "A quarter of a cycle takes it to the middle."],
            ["At t = T", 0, "It is back at the start."],
            [
              "At t = 3T/4",
              1,
              "It passes the middle again, now in the positive direction.",
            ],
            ["At t = 5T/2", 2, "Two full cycles and one half."],
          ],
        ),
        "In one full cycle, the object travels a distance of 4A. Its displacement is zero.",
      ],
      "One cycle covers a distance of 4A.",
    ),
  ],
  terms: { Amplitude: "The largest displacement from the equilibrium position." },
  connections: [
    {
      type: "Same idea, new place",
      title: "A circle seen from the side",
      body: "A point moves around a circle at a constant speed. A light shines from the side, and its shadow falls on a wall.",
      transferQuestion: "What kind of motion does the shadow have?",
      feedback:
        "Simple harmonic motion. The x-value of the point is A cos(2πft). That is why the period of a spring contains 2π.",
    },
  ],
  sourceIds: ["ced", "albert7", "fiveable", "princeton"],
});
