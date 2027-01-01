import { bank as build, graph, question, stimulus, table } from "../../../kit.js";

export const bank = build("2.3", [
  question(
    "from-a-table",
    1,
    "easy",
    "The table gives selected values of a differentiable function f. Which is the best estimate of f′(2.5) from the table?",
    [
      ["5", null],
      ["11/3", "This uses x = 2 and x = 5. A closer input on the right is x = 3."],
      ["14/5", "This averages over the entire table."],
      ["13/2", "This averages the two outputs f(2) and f(3)."],
    ],
    "B",
    "The closest inputs around 2.5 are 2 and 3: (9 − 4)/(3 − 2) = 5.",
    "Pick the nearest input on each side. A wider interval says less about x = 2.5.",
    stimulus(
      table(
        "Selected values of f (practice data)",
        ["x", "0", "2", "3", "5"],
        [["f(x)", "1", "4", "9", "15"]],
      ),
    ),
  ),
  question(
    "from-a-table",
    2,
    "easy",
    "W(t) is the amount of water in a tank, in liters, after t minutes. Which is the best interpretation of W′(5) = 3?",
    [
      [
        "After 5 minutes, the tank contains 3 liters of water.",
        "This describes W(5) = 3, an amount.",
      ],
      [
        "During the first 5 minutes, 3 liters are added in all.",
        "This describes W(5) − W(0) = 3, a change over an interval.",
      ],
      [
        "Every 5 minutes, the amount of water increases by 3 liters.",
        "The 5 is a time rather than a length of time.",
      ],
      [
        "At t = 5 minutes, the amount of water is increasing at 3 liters per minute.",
        null,
      ],
    ],
    "C",
    "A derivative is a rate at one time, with output units per input unit.",
    "The number inside W′( ) is when, and the number after the equals sign is how fast.",
  ),
  question(
    "from-a-graph",
    2,
    "medium",
    "The graph of f is shown. Which is the best estimate of f′(4)?",
    [
      ["4", "This is f(4), the height of the graph."],
      ["2", null],
      ["1", "This is the slope of the line from the origin to (4, 4), a secant line."],
      ["1/2", "This reverses rise and run."],
    ],
    "C",
    "A tangent line sketched at (4, 4) rises about 2 units for each unit to the right. It passes near (3, 2) and (5, 6).",
    "Use a line that touches the graph at (4, 4) and matches its direction there.",
    stimulus(
      graph(
        "Graph of f",
        "A curve that starts at (0, 0), passes through (2, 1) and (4, 4), and rises more steeply to the right.",
        [-1, 6],
        [-1, 8],
        {
          ticks: { x: 1, y: 1 },
          functions: [
            {
              expr: "x^2/4",
              domain: [0, 5.6],
              label: "f",
              labelAt: 5.2,
              labelPosition: "nw",
            },
          ],
          points: [{ at: [4, 4], label: "(4, 4)", position: "se" }],
          interactive: false,
        },
      ),
    ),
  ),
  question(
    "from-a-table",
    1,
    "medium",
    "Values of f are f(1.9) = 3.7, f(2) = 4.0, and f(2.1) = 4.5. Using f(1.9) and f(2.1), which is the estimate of f′(2)?",
    [
      ["0.8", "This is the change in output. Divide it by the change in input, 0.2."],
      ["8", "The distance from 1.9 to 2.1 is 0.2 rather than 0.1."],
      ["4", null],
      ["0.25", "This divides the change in x by the change in f."],
    ],
    "B",
    "(4.5 − 3.7)/(2.1 − 1.9) = 0.8/0.2 = 4.",
    "The interval reaches 0.1 on each side, so its full width is 0.2.",
  ),
  question(
    "from-a-graph",
    2,
    "medium",
    "The graph of f is shown. Which lists f′(1), f′(3), and f′(4.5) from least to greatest?",
    [
      ["f′(4.5), f′(3), f′(1)", null],
      [
        "f′(1), f′(4.5), f′(3)",
        "This orders the heights of the graph rather than its slopes.",
      ],
      [
        "f′(3), f′(4.5), f′(1)",
        "This orders by steepness and ignores the sign. A falling graph has a negative slope.",
      ],
      [
        "f′(1), f′(3), f′(4.5)",
        "The graph rises at x = 1, so f′(1) is positive and is the greatest.",
      ],
    ],
    "C",
    "The graph falls at 4.5 (negative), is level at 3 (zero), and rises at 1 (positive).",
    "Steep and falling means very negative, which is less than 0.",
    stimulus(
      graph(
        "Graph of f",
        "An arch that rises from (0, 0) to a peak at (3, 3) and falls to (6, 0), with points marked at x = 1, x = 3, and x = 4.5.",
        [-1, 7],
        [-1, 4],
        {
          ticks: { x: 1, y: 1 },
          functions: [
            {
              expr: "x*(6 - x)/3",
              domain: [0, 6],
              label: "f",
              labelAt: 5.4,
              labelPosition: "ne",
            },
          ],
          points: [{ at: [1, 1.66667] }, { at: [3, 3] }, { at: [4.5, 2.25] }],
          interactive: false,
        },
      ),
    ),
  ),
  question(
    "from-a-graph",
    1,
    "medium",
    "A calculator gives f(3) = 8 and f(3.001) ≈ 8.005547. Which is the best estimate of f′(3)?",
    [
      ["8.006", "This is the output at 3.001, rounded."],
      ["0.0055", "This is the change in output. It still has to be divided by 0.001."],
      ["2.668", "This is f(3)/3, the slope from the origin to the point."],
      ["5.547", null],
    ],
    "B",
    "(8.005547 − 8)/0.001 ≈ 5.547.",
    "A very small change in output over a very small change in input can be a large rate.",
  ),
  question(
    "from-a-table",
    3,
    "hard",
    "f′ is increasing for all x, and f(2) = 3, f(4) = 7, and f(6) = 15. Which could be the value of f′(4)?",
    [
      ["1.5", "The average rate from 2 to 4 is 2, and f′(4) must be greater than that."],
      ["3", null],
      [
        "2",
        "The rates from 2 to 4 average 2 while increasing, so the rate at the end is greater than 2.",
      ],
      [
        "4.5",
        "The average rate from 4 to 6 is 4, and the rate at the start must be less than that.",
      ],
    ],
    "C",
    "The average rate is (7 − 3)/2 = 2 before x = 4 and (15 − 7)/2 = 4 after it. Because f′ is increasing, f′(4) is between 2 and 4.",
    "2 is the average before x = 4. An increasing rate ends above its average.",
  ),
  question(
    "from-a-table",
    2,
    "medium",
    "C(x) is the cost, in dollars, of producing x kilograms of a chemical. What are the units of C′(x)?",
    [
      ["Dollars", "These are the units of C(x)."],
      ["Kilograms per dollar", "Output units go on top. The output is the cost."],
      ["Dollars per kilogram", null],
      ["Dollars per day", "The input is a mass rather than a time."],
    ],
    "B",
    "The units of a derivative are the output units per input unit.",
    "Read dC/dx as dollars over kilograms.",
  ),
]);
