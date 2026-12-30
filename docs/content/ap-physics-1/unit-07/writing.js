// Free-response practice in the AP Physics 1 format.
// Numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(7, 1, {
    title: "Graphs of a block on a spring",
    headline: "Translate among a description, three graphs, and an equation.",
    kind: "Translation between representations",
    prompt:
      "A block of mass m is attached to a horizontal spring with the spring constant k on a smooth table. At t = 0 the block is released from rest at x = +A. Its period is T.",
    parts: [
      {
        id: "a1",
        ask: "Describe a graph of the block’s position against time from t = 0 to t = T.",
        points: [
          [
            "Shape",
            "Earn the point for a cosine curve, smooth and not made of straight lines.",
          ],
          [
            "Values",
            "Earn the point for +A at t = 0 and t = T, zero at T/4 and 3T/4, and −A at T/2.",
          ],
        ],
        answer:
          "The graph is a cosine curve. It starts at +A, crosses zero at T/4, reaches −A at T/2, crosses zero again at 3T/4, and is back at +A at T.",
        review: ["7.3", "position", "The position curve"],
      },
      {
        id: "a2",
        ask: "Describe the graph of the block’s velocity against time for the same interval.",
        points: [
          ["Zeros", "Earn the point for zero at t = 0, T/2, and T."],
          [
            "Extremes",
            "Earn the point for its lowest value at T/4 and its highest at 3T/4.",
          ],
        ],
        answer:
          "The velocity starts at zero, reaches its lowest (most negative) value at T/4, is zero at T/2, reaches its highest value at 3T/4, and is zero again at T.",
        review: ["7.3", "three", "Position, velocity, and acceleration"],
      },
      {
        id: "b1",
        ask: "At what times is the force on the block largest, and in which direction does it point at each of them?",
        points: [
          ["Times", "Earn the point for t = 0, T/2, and T."],
          [
            "Directions",
            "Earn the point for in the negative direction at 0 and T, and in the positive direction at T/2.",
          ],
        ],
        answer:
          "The force is largest at the ends of the motion: at t = 0 and T it points in the negative direction, and at T/2 it points in the positive direction.",
        review: ["7.1", "restoring", "Always back toward the middle"],
      },
      {
        id: "c1",
        ask: "Derive an expression for the greatest speed of the block in terms of A, k, and m. Begin with a fundamental principle.",
        points: [
          [
            "Principle",
            "Earn the point for stating that the mechanical energy is conserved.",
          ],
          ["Equation", "Earn the point for ½kA² = ½mv²."],
          ["Answer", "Earn the point for v = A√(k/m)."],
        ],
        answer:
          "The mechanical energy is conserved. At the end it is ½kA², and in the middle it is ½mv². Therefore, v = A√(k/m).",
        review: ["7.4", "speed", "Find the greatest speed"],
      },
      {
        id: "d1",
        ask: "The experiment is repeated with the amplitude 2A. Describe two ways in which the new graph of position against time differs from the first one or is like it.",
        points: [
          ["Height", "Earn the point for stating that the peaks are twice as high."],
          ["Period", "Earn the point for stating that the peaks are just as far apart."],
        ],
        answer:
          "The peaks and the low points are twice as far from the time axis. The time between two peaks is the same, because the period does not depend on the amplitude.",
        review: ["7.2", "spring", "A mass on a spring"],
      },
      {
        id: "e1",
        ask: "In the repeated experiment, is the slope of the position graph at T/4 larger in size than before, smaller, or the same? Refer to your expression from (c).",
        points: [
          [
            "Twice as steep",
            "Earn the point for stating that the slope is larger, in fact twice as large, because the slope is the velocity and the greatest speed is proportional to A.",
          ],
        ],
        answer:
          "It is twice as large in size. The slope at T/4 is the greatest speed, A√(k/m), which is proportional to the amplitude.",
        review: ["7.4", "speed", "Find the greatest speed"],
      },
    ],
    alternate:
      "In (c), you may also use the force: the largest acceleration is kA/m, and for a cosine curve the greatest speed is A(2π/T).",
    errors: [
      "Drawing straight lines between the peaks.",
      "Stating that the force is zero at the ends because the block stops there.",
      "Stretching the graph sideways when the amplitude grows.",
    ],
  }),
  frq(7, 2, {
    title: "Finding g with a pendulum",
    headline: "Select variables that linearize a graph.",
    kind: "Experimental design and analysis",
    prompt:
      "Students want to measure the gravitational field strength g with a simple pendulum. They have string, a small metal bob, a meterstick, a protractor, and a stopwatch.",
    blocks: [
      table(
        "Data for part (c)",
        ["Length L (m)", "Period T (s)", "T² (s²)"],
        [
          ["0.20", "0.90", "0.81"],
          ["0.40", "1.26", "1.59"],
          ["0.60", "1.55", "2.40"],
          ["0.80", "1.79", "3.20"],
          ["1.00", "2.00", "4.00"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Describe a procedure to collect the data. Name what is changed, what is measured, and what is kept the same.",
        points: [
          [
            "Change and measure",
            "Earn the point for using several lengths and measuring the period for each.",
          ],
          ["Keep the same", "Earn the point for keeping the angle small in every trial."],
        ],
        answer:
          "Hang the bob from a string, and measure the length L from the pivot to the center of the bob. Pull it aside by a small angle, less than 15°, and let it go. Time the swings with the stopwatch. Repeat for at least five lengths.",
        review: ["7.2", "pendulum", "A simple pendulum"],
      },
      {
        id: "a2",
        ask: "Describe how to measure the period with little uncertainty.",
        points: [
          [
            "Many swings",
            "Earn the point for timing many full swings, such as 10 or 20, and dividing by the number.",
          ],
        ],
        answer:
          "Time 20 full swings, and divide by 20. The error in starting and stopping the stopwatch is then shared by 20 swings.",
        review: ["7.2", "definitions", "Period and frequency"],
      },
      {
        id: "b1",
        ask: "Which quantities should the students graph to obtain a straight line? How is the slope related to g?",
        points: [
          ["Axes", "Earn the point for T² against L, or an equal choice."],
          ["Slope", "Earn the point for slope = 4π²/g."],
        ],
        answer:
          "T² = (4π²/g)L. A graph of T² against L is a straight line with the slope 4π²/g.",
        review: ["7.2", "pendulum", "A simple pendulum"],
      },
      {
        id: "c1",
        ask: "Plot your quantities, draw a line of best fit, and find g from its slope.",
        points: [
          [
            "Graph",
            "Earn the point for labeled axes with units, an even scale, and correct points with a straight line.",
          ],
          ["Slope", "Earn the point for a slope of about 4.0 s²/m."],
          ["Value", "Earn the point for g = 4π²/slope, or about 9.9 m/s²."],
        ],
        answer:
          "The points lie close to a straight line through the origin with the slope 4.0 s²/m. Therefore, g = 4π²/4.0 = 9.9 m/s².",
        review: ["7.2", "pendulum", "A simple pendulum"],
      },
      {
        id: "d1",
        ask: "One group measured each length only to the top of the bob, not to its center. Does this change the slope of their graph? Explain.",
        points: [
          ["No change", "Earn the point for stating that the slope remains the same."],
          [
            "Reason",
            "Earn the point for stating that every length is too short by the same amount, so the line only shifts sideways.",
          ],
        ],
        answer:
          "The slope does not change. Every length is too short by the same amount, the radius of the bob, so the entire line shifts to the left and remains parallel to itself. It no longer passes through the origin.",
        review: ["7.2", "pendulum", "A simple pendulum"],
      },
    ],
    alternate: "You may graph T against √L. Then the slope is 2π/√g.",
    errors: [
      "Graphing T against L and forcing a straight line through a curve.",
      "Counting half a swing as a full cycle.",
      "Using large angles, for which T = 2π√(L/g) is not exact.",
    ],
  }),
];
