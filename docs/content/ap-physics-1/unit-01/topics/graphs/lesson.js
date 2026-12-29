import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "One motion can be a story, a row of dots, a graph, or an equation. Learn to go from any one to any other.",
  minutes: 12,
  learningGoals: [
    "1.3.A Describe an object’s position, velocity, and acceleration with diagrams, graphs, and equations.",
  ],
  bigIdea:
    "On motion graphs, the slope takes you one step down (position → velocity → acceleration), and the area takes you one step back up as a change.",
  context:
    "You know what velocity and acceleration mean. This topic shows them, and then predicts with them.",
  sections: [
    section(
      "dots",
      "Motion diagrams",
      [
        "Mark where an object is once every second. Evenly spaced dots mean a steady velocity. Dots that spread out mean that the object speeds up, and dots that crowd together mean that it slows down.",
        graph(
          "Three motions, one dot for each second",
          "Three rows of six dots. In row A the dots are evenly spaced. In row B the gaps grow from left to right. In row C the gaps shrink from left to right.",
          [-3, 27],
          [0, 4],
          {
            height: 200,
            axes: false,
            tickLabels: false,
            grid: false,
            points: [
              { at: [0, 3], label: "A", position: "w" },
              { at: [5, 3] },
              { at: [10, 3] },
              { at: [15, 3] },
              { at: [20, 3] },
              { at: [25, 3] },
              { at: [0, 2], label: "B", position: "w", color: 2 },
              { at: [1, 2], color: 2 },
              { at: [4, 2], color: 2 },
              { at: [9, 2], color: 2 },
              { at: [16, 2], color: 2 },
              { at: [25, 2], color: 2 },
              { at: [0, 1], label: "C", position: "w", color: 3 },
              { at: [9, 1], color: 3 },
              { at: [16, 1], color: 3 },
              { at: [21, 1], color: 3 },
              { at: [24, 1], color: 3 },
              { at: [25, 1], color: 3 },
            ],
            interactive: false,
          },
        ),
      ],
      "Look at the gaps, not at the dots.",
    ),
    section(
      "slopes",
      "Slope and area",
      [
        "The slope of a position–time graph is the velocity. The slope of a velocity–time graph is the acceleration. The area between a velocity–time graph and the time axis is the displacement, and area below the axis counts as negative.",
        table(
          "Reading motion graphs",
          ["Graph", "Slope", "Area"],
          [
            ["Position–time", "Velocity", "—"],
            ["Velocity–time", "Acceleration", "Displacement"],
            ["Acceleration–time", "—", "Change in velocity"],
          ],
        ),
        graph(
          "A velocity–time graph with a slider",
          "A straight line that starts at 8 meters per second when t is 0. A slider sets the acceleration from −4 to 4 meters per second squared. The area between the line and the time axis from 0 to 5 seconds is shaded.",
          [0, 5.6],
          [-12, 28],
          {
            height: 320,
            ticks: { x: 1, y: 4 },
            axisLabels: { x: "t (s)", y: "v (m/s)" },
            functions: [{ expr: "8 + a*x", domain: [0, 5] }],
            regions: [{ expr: "8 + a*x", base: "0", from: 0, to: 5 }],
            points: [{ at: [5, "8 + 5*a"] }],
            sliders: [
              {
                name: "a",
                min: -4,
                max: 4,
                step: 1,
                value: 2,
                label: "Acceleration (m/s²)",
              },
            ],
          },
        ),
        "Set the slider to −4. The line crosses the axis at t = 2 s. There the object stops and turns around, and after that its displacement is negative.",
        [
          "Read the axis label first",
          "A line that slopes down on a position–time graph means moving backward. The same line on a velocity–time graph means slowing down until it reaches zero. Most wrong answers on graph questions come from reading one as the other.",
        ],
      ],
      "Slope goes down a level. Area goes up a level.",
    ),
    section(
      "equations",
      "Three equations for constant acceleration",
      [
        "If the acceleration is constant, three equations connect everything. They are on the exam’s equation sheet.",
        table(
          "Which equation?",
          ["Equation", "Does not contain"],
          [
            ["v = v₀ + at", "Position"],
            ["x = x₀ + v₀t + ½at²", "Final velocity"],
            ["v² = v₀² + 2a(x − x₀)", "Time"],
          ],
        ),
        "Choose the equation that leaves out what you neither know nor want. A car goes from rest to 20 m/s over 50 m. What is its acceleration? Time is not mentioned, so use the third equation: 400 = 0 + 2a(50), and a = 4 m/s².",
        order(
          "Solve a constant-acceleration problem",
          "Put the steps in a sensible order.",
          [
            "Choose a positive direction",
            "List what you know, with signs and units",
            "Choose the equation that leaves out the quantity you do not need",
            "Solve with symbols, and then put in numbers",
            "Check the sign, the unit, and the size of the answer",
          ],
          "The signs in your list depend on the direction that you chose, so the direction comes first.",
        ),
        [
          "Only for constant acceleration",
          "If the slope of the velocity–time graph changes, these equations do not work for the whole trip. Use the area, or split the trip into parts.",
        ],
      ],
      "Pick the equation by what is missing.",
    ),
    section(
      "fall",
      "Free fall",
      [
        "Near Earth’s surface, an object that moves under gravity alone has an acceleration of about 9.8 m/s² downward. On the exam you may use 10 m/s². The mass does not matter, and it does not matter whether the object goes up or down.",
        "Drop a stone from rest, and take down as positive. After 3 s its speed is v = 10(3) = 30 m/s, and it has fallen ½(10)(3²) = 45 m.",
      ],
      "Free fall: 10 m/s² down, always.",
    ),
  ],
  terms: {
    "Motion diagram":
      "A picture that shows an object’s position at equal time intervals.",
    "Free fall": "Motion in which gravity is the only force that acts.",
    "Constant acceleration":
      "Acceleration that keeps the same size and direction, so the velocity–time graph is a straight line.",
  },
  connections: [
    {
      type: "Same idea, new place",
      title: "Area under other curves",
      body: "On a velocity–time graph, each thin strip has a height in m/s and a width in s.",
      transferQuestion: "Why is the area a displacement? Think of the units.",
      feedback:
        "Multiply m/s by s, and you get m. In Unit 3 the area under a force–displacement graph is work, for the same reason.",
    },
  ],
  sourceIds: ["ced", "albert", "princeton"],
});
