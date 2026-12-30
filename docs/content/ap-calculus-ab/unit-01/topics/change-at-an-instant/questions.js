import { bank as build, question, stimulus, table } from "../../../kit.js";

const drive = stimulus(
  table(
    "Distance d(t), in miles, that a car has traveled after t hours",
    ["t", "1.9", "2.0", "2.01", "2.1"],
    [["d(t)", "94.3", "100", "100.6", "106.1"]],
  ),
);

export const bank = build("1.1", [
  question(
    "average-rate",
    1,
    "easy",
    "What is the average rate of change of f(x) = x² + 1 over the interval [2, 5]?",
    [
      ["3", "This is the length of the interval, 5 − 2."],
      ["7", null],
      ["31/3", "This adds f(2) and f(5) instead of subtracting them."],
      ["21", "This is f(5) − f(2) without dividing by the length of the interval."],
    ],
    "D",
    "f(5) − f(2) = 26 − 5 = 21, and 21/(5 − 2) = 7.",
    "The change in f is only the numerator. A rate also divides by the change in x.",
  ),
  question(
    "average-rate",
    2,
    "easy",
    "On the graph of f, what does (f(b) − f(a))/(b − a) represent?",
    [
      [
        "The height of the graph halfway between a and b",
        "The expression is a ratio of changes, not a height.",
      ],
      [
        "The slope of the tangent line at x = a",
        "A tangent line involves a single point, and this expression uses two.",
      ],
      [
        "The area under the graph from a to b",
        "Area comes from accumulating values rather than from dividing two changes.",
      ],
      ["The slope of the secant line through x = a and x = b", null],
    ],
    "B",
    "Rise over run between two points on the graph is the slope of the secant line through them.",
    "Two points give a secant line. One point, approached by a limit, gives a tangent line.",
  ),
  question(
    "shrinking-intervals",
    1,
    "medium",
    "For s(t) = t², the average rate of change from t = 3 to t = 3 + h, where h ≠ 0, simplifies to 6 + h. What is the instantaneous rate of change at t = 3?",
    [
      ["6", null],
      [
        "6 + h",
        "This is the average rate over an interval of length h, not the rate at an instant.",
      ],
      ["9", "This is the position s(3), not a rate."],
      [
        "Undefined, because h cannot equal 0",
        "The average rate is undefined at h = 0, but the values it approaches are not.",
      ],
    ],
    "D",
    "As h gets close to 0, 6 + h gets close to 6. That is the instantaneous rate.",
    "h never equals 0. The question is what 6 + h approaches as h shrinks.",
  ),
  question(
    "shrinking-intervals",
    2,
    "medium",
    "Based on the table, which is the best estimate of the car’s speed, in miles per hour, at t = 2?",
    [
      [
        "50",
        "This is the average speed from t = 0 to t = 2 if the car started at 0 miles.",
      ],
      [
        "57",
        "This uses the interval from 1.9 to 2, which is longer than the shortest one available.",
      ],
      ["60", null],
      ["100", "This is the distance at t = 2, not a speed."],
    ],
    "B",
    "The shortest interval starting at t = 2 is from 2 to 2.01: (100.6 − 100)/0.01 = 60 miles per hour.",
    "Shorter intervals usually estimate the rate at an instant better than longer ones.",
    drive,
  ),
  question(
    "average-rate",
    3,
    "medium",
    "A student tries to find the instantaneous rate of change of f at x = 4 by computing (f(4) − f(4))/(4 − 4). Why does this fail?",
    [
      [
        "The function f might not be a polynomial",
        "The problem occurs for every function, polynomial or not.",
      ],
      [
        "The numerator should be f(4) + f(4)",
        "Rates of change use differences rather than sums.",
      ],
      [
        "The student should have used x = 0 as the second input",
        "Any single second point gives an average rate, not the rate at an instant.",
      ],
      ["The change in x is 0, and division by 0 is undefined", null],
    ],
    "C",
    "An average rate of change is undefined when the change in the independent variable is zero.",
    "The remedy is not one better second point. It is a limit as the second point approaches the first.",
  ),
  question(
    "shrinking-intervals",
    1,
    "hard",
    "Let f(x) = 3x² − x. For h ≠ 0, what is the average rate of change of f from x = 1 to x = 1 + h?",
    [
      ["5h + 3h²", "This is the change in f before dividing by h."],
      ["5 + 3h", null],
      ["6 + 3h", "This drops the −x term, which contributes −1."],
      [
        "5",
        "This is the value that the average rate approaches, not the average rate itself.",
      ],
    ],
    "D",
    "f(1 + h) = 3(1 + 2h + h²) − 1 − h = 2 + 5h + 3h², and f(1) = 2. The change is 5h + 3h², and dividing by h gives 5 + 3h.",
    "An average rate over an interval of length h still depends on h.",
  ),
  question(
    "shrinking-intervals",
    4,
    "medium",
    "The temperature of an oven, in degrees Fahrenheit, t minutes after it is turned on is T(t). Which of the following statements describes an instantaneous rate of change?",
    [
      [
        "The oven warmed by 120 degrees in the first 4 minutes.",
        "This is a total change over an interval.",
      ],
      [
        "The oven warmed by an average of 30 degrees per minute from t = 0 to t = 4.",
        "The word “average” and the interval show an average rate.",
      ],
      ["At t = 4, the oven was warming at 22 degrees per minute.", null],
      [
        "At t = 4, the oven was at 190 degrees.",
        "This is a temperature at an instant rather than a rate.",
      ],
    ],
    "B",
    "An instantaneous rate belongs to a single time and has units of degrees per minute.",
    "Identify one time together with rate units.",
  ),
  question(
    "shrinking-intervals",
    3,
    "hard",
    "For a function g, the average rates of change from x = 2 to x = 2 + h are 4.1, 4.01, and 4.001 for h = 0.1, 0.01, and 0.001. For h = −0.1, −0.01, and −0.001, they are 3.9, 3.99, and 3.999. Which of the following conclusions is best supported?",
    [
      ["The instantaneous rate of change of g at x = 2 is about 4.", null],
      [
        "The value of g(2) is about 4.",
        "The numbers given are rates of change rather than values of g.",
      ],
      [
        "The instantaneous rate of change cannot be estimated, because the two sides differ.",
        "The two sides approach the same number, 4.",
      ],
      [
        "The average rate of change of g is 4 on every interval.",
        "The listed average rates are all different from 4.",
      ],
    ],
    "C",
    "From both sides, the average rates approach 4 as the interval shrinks, so 4 is a reasonable estimate of the rate at x = 2.",
    "The rates do not have to be equal at each step. They have to approach the same number.",
  ),
]);
