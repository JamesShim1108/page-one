import { bank as build, question, stimulus, table } from "../../../kit.js";

const waterTable = stimulus(
  table(
    "Depth of water in a tank (data made up for practice)",
    ["t (hours)", "0", "3", "8"],
    [["D(t) (feet)", "4", "10", "5"]],
  ),
);

export const bank = build("5.1", [
  question(
    "check-conditions",
    3,
    "easy",
    "Which conditions justify applying the Mean Value Theorem to f on [a, b]?",
    [
      [
        "f is continuous on [a, b] and f(a) = f(b).",
        "Equal endpoint values are not needed, and differentiability is missing.",
      ],
      [
        "f is differentiable at a and at b.",
        "The theorem needs a derivative between the endpoints rather than at them.",
      ],
      ["f is continuous on [a, b] and differentiable on (a, b).", null],
      [
        "f is continuous on (a, b), and f(a) and f(b) both exist.",
        "f could jump at an endpoint, and it might not be differentiable inside.",
      ],
    ],
    "A",
    "The theorem needs continuity on the closed interval and differentiability on the open interval.",
    "f(a) = f(b) belongs to Rolle’s Theorem, a special case.",
  ),
  question(
    "the-theorem",
    1,
    "easy",
    "For f(x) = x² on [1, 5], what value of c does the Mean Value Theorem guarantee?",
    [
      ["6", "This is the average rate of change. Solve 2c = 6."],
      ["3", null],
      ["12", "This is f′(6), and 6 is not in the interval."],
      ["2.5", "This is half of 5. The theorem uses both endpoints."],
    ],
    "A",
    "The average rate of change is (25 − 1)/(5 − 1) = 6. Since f′(c) = 2c = 6, c = 3.",
    "The average rate of change is a value of f′, and c is an input.",
  ),
  question(
    "the-theorem",
    2,
    "easy",
    "The function f is differentiable, f(2) = 3, and f(6) = 11. Which value must f′ take somewhere on (2, 6)?",
    [
      ["2", null],
      ["8", "This is the change in f. Divide it by the change in x."],
      ["7", "This is the average of 3 and 11, a value that f must take."],
      ["1/2", "This divides the change in x by the change in f."],
    ],
    "B",
    "The average rate of change is (11 − 3)/(6 − 2) = 2, so f′(c) = 2 for some c in (2, 6).",
    "A change of 8 happens over an interval of length 4.",
  ),
  question(
    "check-conditions",
    3,
    "medium",
    "Why does the Mean Value Theorem not apply to f(x) = |x − 2| on [0, 4]?",
    [
      [
        "f(0) and f(4) are equal.",
        "Equal values are allowed. They make the average rate of change 0.",
      ],
      [
        "f is not continuous at x = 2.",
        "The graph has a corner at 2, but it has no break.",
      ],
      [
        "f is not differentiable at the endpoints.",
        "The theorem does not need derivatives at the endpoints.",
      ],
      ["f is not differentiable at x = 2.", null],
    ],
    "B",
    "The graph has a corner at x = 2, which is inside the interval, so f′(2) does not exist.",
    "A corner breaks differentiability rather than continuity.",
  ),
  question(
    "the-theorem",
    1,
    "medium",
    "For f(x) = x³ − x on [0, 2], which value of c satisfies the conclusion of the Mean Value Theorem?",
    [
      ["3", "This is the average rate of change."],
      ["1", "f′(1) = 2, but the average rate of change is 3."],
      ["2/√3", null],
      ["−2/√3", "This solves the equation but is not in (0, 2)."],
    ],
    "D",
    "The average rate of change is (6 − 0)/2 = 3. Solving 3c² − 1 = 3 gives c² = 4/3, and only c = 2/√3 is in (0, 2).",
    "Keep only the solutions inside the open interval.",
  ),
  question(
    "the-theorem",
    3,
    "medium",
    "The depth D(t) of water in a tank is a differentiable function. Based on the table, which of the following statements must be true?",
    [
      ["D′(t) = −1 for some t between 3 and 8.", null],
      [
        "D′(t) = 0 at t = 3.",
        "The table does not show that the greatest depth is at t = 3.",
      ],
      [
        "D′(t) = −5 for some t between 3 and 8.",
        "The change is −5, but it takes 5 hours.",
      ],
      [
        "D′(t) is negative for all t between 3 and 8.",
        "The depth could rise for part of that time and still end lower.",
      ],
    ],
    "C",
    "(D(8) − D(3))/(8 − 3) = (5 − 10)/5 = −1. D is differentiable and so continuous, and the Mean Value Theorem gives a time with D′(t) = −1.",
    "The theorem gives a rate, so divide the change by the time.",
    waterTable,
  ),
  question(
    "the-theorem",
    3,
    "medium",
    "A truck enters a toll road at 1:00 and leaves it 130 miles later at 3:00. Its position is a differentiable function of time. What does the Mean Value Theorem show?",
    [
      [
        "The truck traveled at 65 miles per hour for the entire trip.",
        "Only the average is known to be 65.",
      ],
      ["The truck’s speed was exactly 65 miles per hour at some moment.", null],
      [
        "The truck’s speed was never greater than 65 miles per hour.",
        "An average of 65 allows faster and slower moments.",
      ],
      [
        "The truck was going exactly 65 miles per hour at 2:00.",
        "The theorem does not say when the moment occurs.",
      ],
    ],
    "D",
    "The average velocity is 130/2 = 65 miles per hour, so the velocity equals 65 at some moment between 1:00 and 3:00.",
    "The theorem promises that such a moment exists, but not when it is.",
  ),
  question(
    "the-theorem",
    3,
    "hard",
    "The function f is differentiable for all x, f(0) = 2, and f′(x) ≤ 5 for all x. What is the greatest possible value of f(3)?",
    [
      ["15", "This is the greatest possible change. Add it to f(0)."],
      ["7", "This adds 5 once, but x increases by 3."],
      ["5", "This is a bound on f′ rather than on f."],
      ["17", null],
    ],
    "A",
    "By the Mean Value Theorem, (f(3) − 2)/3 = f′(c) ≤ 5. Therefore, f(3) ≤ 2 + 15 = 17, and f(x) = 5x + 2 reaches it.",
    "Start from f(0) = 2, and then add the greatest change, 3 · 5.",
  ),
]);
