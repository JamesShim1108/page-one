import { bank as build, question, stimulus, graph } from "../../../kit.js";

const SHM = stimulus(
  graph(
    "Position of a block on a spring",
    "A cosine curve of position against time. It starts at 6 cm, crosses zero at 0.5 s, reaches −6 cm at 1 s, crosses zero at 1.5 s, and is back at 6 cm at 2 s. It continues to 4 s.",
    [0, 4.3],
    [-8, 8],
    {
      height: 290,
      ticks: { x: 0.5, y: 2 },
      axisLabels: { x: "t (s)", y: "x (cm)" },
      functions: [{ expr: "6*cos(pi*x)", domain: [0, 4] }],
      interactive: false,
    },
  ),
);

export const bank = build("7.3", [
  question(
    "read",
    2,
    "easy",
    "What are the amplitude and the period of the motion?",
    [
      ["12 cm and 2 s", "The amplitude is measured from the middle to a peak."],
      ["6 cm and 2 s", null],
      ["12 cm and 1 s", "Both are measured in the wrong way."],
      ["6 cm and 1 s", "Half a cycle takes 1 s. Measure from peak to peak."],
    ],
    "A",
    "The peaks are at 6 cm, and they are 2 s apart.",
    "Measure from the middle to a peak, and from one peak to the next.",
    SHM,
  ),
  question(
    "three",
    3,
    "medium",
    "At which time is the block moving fastest in the positive direction?",
    [
      [
        "At 0.5 s",
        "The block is in the middle, but the graph slopes down, so the velocity is negative.",
      ],
      ["At 1.0 s", "The graph is flat there, so the velocity is zero."],
      ["At 2.0 s", "The block is at an end, so it stops for an instant."],
      ["At 1.5 s", null],
    ],
    "B",
    "The velocity is the slope. At 1.5 s the graph crosses zero with its steepest upward slope.",
    "Look for the steepest upward slope.",
    SHM,
  ),
  question(
    "three",
    3,
    "medium",
    "At t = 1.0 s, what are the velocity and the acceleration of the block?",
    [
      [
        "The velocity is zero, and the acceleration points in the positive direction.",
        null,
      ],
      [
        "The velocity is zero, and the acceleration points in the negative direction.",
        "The block is at −6 cm, so the force points in the positive direction.",
      ],
      [
        "The velocity is greatest, and the acceleration is zero.",
        "This describes the middle, not an end.",
      ],
      ["Both are zero.", "The velocity is zero, but the force is as large as it can be."],
    ],
    "C",
    "The block is at its lowest value of x. It stops there, and the restoring force points toward the middle.",
    "Where is the block, and which way is the middle?",
    SHM,
  ),
  question(
    "position",
    2,
    "medium",
    "A block is let go from rest at x = +5 cm at t = 0. Its frequency is 2 Hz. Which equation gives its position in cm, with t in seconds?",
    [
      [
        "x = 5 sin(4πt)",
        "The sine starts at zero. This block starts at its farthest point.",
      ],
      ["x = 5 cos(2t)", "This leaves out the 2π."],
      ["x = 5 cos(4πt)", null],
      ["x = 10 cos(4πt)", "The amplitude is 5 cm, not the full width."],
    ],
    "A",
    "x = A cos(2πft), with A = 5 and 2πf = 4π.",
    "Does the motion start at the middle or at an end?",
  ),
  question(
    "read",
    2,
    "easy",
    "An object in SHM has an amplitude of 3 cm. What distance does it travel in one full cycle?",
    [
      ["6 cm", "This is the distance from one end to the other."],
      ["0 cm", "This is its displacement, not the distance."],
      ["3 cm", "This takes only a quarter of a cycle."],
      ["12 cm", null],
    ],
    "B",
    "It moves 3 cm four times: to the middle, to the other end, to the middle, and back.",
    "Follow the object, and add up each part.",
  ),
  question(
    "three",
    3,
    "easy",
    "Where does an object in SHM have its greatest speed?",
    [
      ["At the ends of its motion", "There it stops for an instant."],
      ["At the equilibrium position", null],
      ["Everywhere, because its speed is constant", "The speed changes all the time."],
      [
        "Halfway between the middle and an end",
        "It still speeds up on the way to the middle.",
      ],
    ],
    "A",
    "The object speeds up all the way to the middle and slows down after it.",
    "Where does the force stop speeding it up?",
  ),
  question(
    "position",
    3,
    "medium",
    "The amplitude of a block on a spring is doubled. What does the graph of position against time look like now?",
    [
      [
        "The peaks are twice as high and twice as far apart.",
        "The period does not depend on the amplitude.",
      ],
      [
        "The peaks have the same height and are twice as far apart.",
        "The peaks show the amplitude, so they are higher.",
      ],
      ["The peaks are twice as high, and just as far apart.", null],
      [
        "The peaks are twice as high and half as far apart.",
        "The distance between the peaks is the period, which stays the same.",
      ],
    ],
    "A",
    "The amplitude changes the height. The period is still 2π√(m/k).",
    "Which feature of the graph shows the period?",
  ),
  question(
    "three",
    2,
    "hard",
    "A block in SHM has x = A cos(2πft) with A = 0.10 m and f = 0.50 Hz. At which time does it first reach x = −0.050 m?",
    [
      ["0.67 s", null],
      ["0.50 s", "There x is zero."],
      ["1.0 s", "There x is −0.10 m."],
      ["0.33 s", "There x is +0.050 m."],
    ],
    "D",
    "cos(πt) = −0.50 first at πt = 2π/3, so t = 0.67 s.",
    "Which angle has a cosine of −0.50?",
  ),
]);
