// Free-response practice in the AP Physics 1 format.
// Numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "A ball from the roof",
    headline:
      "Derive, calculate, and sketch the motion of a ball that is launched horizontally.",
    kind: "Mathematical routines",
    prompt:
      "A student throws a ball horizontally from the flat roof of a building of height H. The ball leaves with speed v₀ and lands on the level ground. Air resistance is negligible.",
    parts: [
      {
        id: "a1",
        ask: "Describe a sketch of the ball’s horizontal velocity as a function of time, from the throw to the landing.",
        points: [
          [
            "Horizontal line",
            "Earn the point for a horizontal line at v₀, above the time axis.",
          ],
        ],
        answer:
          "The graph is a horizontal line at v₀. Nothing pushes the ball sideways, so its horizontal velocity remains the same.",
        review: ["1.5", "separate", "Two motions at once"],
      },
      {
        id: "a2",
        ask: "Take down as positive. Describe a sketch of the ball’s vertical velocity as a function of time.",
        points: [
          ["Starts at zero", "Earn the point for a graph that starts at the origin."],
          [
            "Straight line",
            "Earn the point for a straight line with a constant positive slope.",
          ],
        ],
        answer:
          "The graph is a straight line that starts at the origin and rises with the slope g.",
        review: ["1.3", "slopes", "Slope and area"],
      },
      {
        id: "b1",
        ask: "Derive an expression for the horizontal distance D from the building to the landing point, in terms of H, v₀, and g. Begin with an equation from the equation sheet.",
        points: [
          [
            "Vertical equation",
            "Earn the point for an equation of constant acceleration for the vertical motion, such as y = y₀ + v₀t + ½at².",
          ],
          ["Time", "Earn the point for t = √(2H/g)."],
          ["Distance", "Earn the point for D = v₀√(2H/g)."],
        ],
        answer:
          "Vertical motion: H = 0 + ½gt², so t = √(2H/g). Horizontal motion: D = v₀t = v₀√(2H/g).",
        review: ["1.5", "solve", "Solve for the time first"],
      },
      {
        id: "c1",
        ask: "Calculate the speed of the ball just before it lands, for H = 20 m and v₀ = 15 m/s.",
        points: [
          [
            "Vertical velocity",
            "Earn the point for v_y = 20 m/s, for example from v_y² = 2gH.",
          ],
          [
            "Speed",
            "Earn the point for combining the components to obtain 25 m/s, with units.",
          ],
        ],
        answer:
          "v_y² = 2(10)(20) = 400, so v_y = 20 m/s. The speed is √(15² + 20²) = 25 m/s.",
        review: ["1.5", "separate", "Two motions at once"],
      },
      {
        id: "d1",
        ask: "The student throws a second ball from the same roof with speed 2v₀. Does it take more time, less time, or the same time to land? Justify your answer.",
        points: [
          ["Same time", "Earn the point for stating that the time is the same."],
          [
            "Reason",
            "Earn the point for stating that the time depends only on H and g, or that the vertical motions are identical.",
          ],
        ],
        answer:
          "The time is the same. t = √(2H/g) does not contain v₀. Both balls start with no vertical velocity, and both have the same downward acceleration.",
        review: ["1.5", "compare", "Compare without numbers"],
      },
    ],
    alternate:
      "In (c), you may use the time instead: t = √(2(20)/10) = 2 s, and v_y = 10(2) = 20 m/s.",
    errors: [
      "Using v₀ in the vertical equation. The ball leaves horizontally, so its first vertical velocity is zero.",
      "Adding 15 and 20 to obtain 35 m/s. The two components are perpendicular.",
      "Stating in (d) that the faster ball lands sooner. It lands farther away, at the same time.",
    ],
  }),
  frq(1, 2, {
    title: "Measuring g with a falling ball",
    headline: "Design an experiment, select a graph, and interpret its slope.",
    kind: "Experimental design and analysis",
    prompt:
      "Students want to find the acceleration due to gravity, g. They have a small steel ball, a meterstick, a stopwatch or a video camera, and a stand that can hold the ball at different heights.",
    blocks: [
      table(
        "Data for part (c)",
        ["Drop height h (m)", "Fall time t (s)", "t² (s²)"],
        [
          ["0.40", "0.28", "0.078"],
          ["0.80", "0.40", "0.160"],
          ["1.20", "0.50", "0.250"],
          ["1.60", "0.57", "0.325"],
          ["2.00", "0.63", "0.397"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Describe a procedure to collect data that can be used to find g. Explain what you measure, with what, and what you change.",
        points: [
          [
            "Measurements",
            "Earn the point for measuring the drop height with the meterstick and the fall time with the stopwatch or the video.",
          ],
          ["Change one quantity", "Earn the point for using several different heights."],
        ],
        answer:
          "Hold the ball at a height h above the floor, measured with the meterstick. Release it from rest and record the fall on video to find the time t. Repeat for five or more different heights.",
        review: ["1.3", "fall", "Free fall"],
      },
      {
        id: "a2",
        ask: "Describe one way to make the result less uncertain.",
        points: [
          [
            "Less uncertainty",
            "Earn the point for repeating each height several times and averaging, or using video instead of a hand-held stopwatch, or using greater heights.",
          ],
        ],
        answer:
          "Drop the ball several times from each height, and use the average of the times.",
        review: ["1.3", "fall", "Free fall"],
      },
      {
        id: "b1",
        ask: "The students want a straight-line graph whose slope they can use to find g. What should they put on each axis? How is the slope related to g?",
        points: [
          [
            "Axes",
            "Earn the point for h on the vertical axis and t² on the horizontal axis, or another pair that gives a straight line.",
          ],
          [
            "Slope",
            "Earn the point for slope = g/2, or the matching result for the axes chosen.",
          ],
        ],
        answer:
          "From rest, h = ½gt². A graph of h against t² is a straight line through the origin with the slope g/2.",
        review: ["1.3", "equations", "Three equations for constant acceleration"],
      },
      {
        id: "c1",
        ask: "Plot h against t² for the data in the table, and draw a line of best fit. Which two points on the line did you use for the slope, and what slope did you get?",
        points: [
          [
            "Plot and line",
            "Earn the point for a graph with labeled axes and units, a sensible scale, and a straight line that passes close to all five points.",
          ],
          [
            "Slope",
            "Earn the point for a slope of about 5.0 m/s², from two points on the line.",
          ],
        ],
        answer:
          "The points lie close to a straight line through the origin. With the points (0, 0) and (0.40, 2.0) on the line, the slope is 2.0 ÷ 0.40 = 5.0 m/s².",
        review: ["1.3", "slopes", "Slope and area"],
      },
      {
        id: "c2",
        ask: "Calculate g from your slope.",
        points: [
          [
            "Value of g",
            "Earn the point for twice the slope, about 10 m/s², with units.",
          ],
        ],
        answer: "g = 2 × slope = 2(5.0) = 10 m/s².",
        review: ["1.3", "equations", "Three equations for constant acceleration"],
      },
      {
        id: "d1",
        ask: "A student starts the stopwatch slightly late in every trial. Is the value of g from this data too large, too small, or unchanged? Justify your answer.",
        points: [
          ["Too large", "Earn the point for stating that g comes out too large."],
          [
            "Reason",
            "Earn the point for stating that the measured times are too short, so t² is too small and the slope of h against t² is too steep.",
          ],
        ],
        answer:
          "The value is too large. A late start makes every measured time too short. The values of t² are too small, so the graph of h against t² is steeper.",
        review: ["1.3", "slopes", "Slope and area"],
      },
    ],
    alternate: "You may graph t² against h. Then the slope is 2/g, and g = 2 ÷ slope.",
    errors: [
      "Plotting h against t and drawing a straight line. That graph is a curve.",
      "Using two data points for the slope when they do not lie on the line of best fit.",
      "Forgetting the factor of 2 between the slope and g.",
    ],
  }),
];
