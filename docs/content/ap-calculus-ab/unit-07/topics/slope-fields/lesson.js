import { lesson as build, order, section, slopeField, sort } from "../../../kit.js";

export const lesson = build("7.3", {
  summary:
    "At each point, draw a short line with the slope that the equation gives. Then step back and look.",
  minutes: 8,
  learningGoals: ["FUN-7.C Estimate solutions to differential equations."],
  bigIdea:
    "A slope field is a picture of a differential equation. You can draw it without solving anything.",
  context:
    "Many differential equations have no solution that anyone can write down. You can still see what the solutions do.",
  sections: [
    section(
      "draw",
      "One point at a time",
      [
        "Take dy/dx = x + y. At (1, 2), the slope is 1 + 2 = 3, so draw a short segment with slope 3 there. At (0, 0), the slope is 0, so draw a flat one. At (−1, 1), it is flat again. Do this at each point of a grid, and you have a slope field.",
        slopeField(
          "The slope field for dy/dx = x + y",
          "A slope field for x and y from −3 to 3. The segments are flat along the line y = −x. Above and to the right of it they rise, and they are steeper farther away. Below and to the left they fall.",
          (x, y) => x + y,
          [-3.5, 3.5],
          [-3.5, 3.5],
          { ticks: { x: 1, y: 1 } },
        ),
        "On the exam, you may be asked to draw one at six or nine points. Zero slopes must look flat, slopes of 1 must look like 45 degrees, and a slope of 2 must be steeper than a slope of 1. Nobody measures more than that.",
      ],
      "Point in, slope out, short line.",
    ),
    section(
      "read",
      "What repeats?",
      [
        "Look along the rows and down the columns. If all of the segments in each column are parallel, then moving up does not change the slope, so dy/dx depends only on x. If all of the segments in each row are parallel, dy/dx depends only on y.",
        slopeField(
          "Depends only on x: dy/dx = x",
          "A slope field in which every column has parallel segments. They are flat at x = 0, rise to the right of it, and fall to the left.",
          (x) => x,
          [-3.5, 3.5],
          [-2.5, 2.5],
          { ticks: { x: 1, y: 1 }, height: 240 },
        ),
        slopeField(
          "Depends only on y: dy/dx = y",
          "A slope field in which every row has parallel segments. They are flat at y = 0, rise above it, and fall below it.",
          (x, y) => y,
          [-3.5, 3.5],
          [-2.5, 2.5],
          { ticks: { x: 1, y: 1 }, height: 240 },
        ),
      ],
      "Same down the columns: only x. Same across the rows: only y.",
    ),
    section(
      "match",
      "Match a field to an equation",
      [
        "Do not test every point. Look for places where the slope is easy: where it is zero, where it is positive or negative, and one point such as (1, 1).",
        order(
          "Match a slope field",
          "Put the steps in order.",
          [
            "Find where the segments are flat.",
            "Cross out the equations that are not zero there.",
            "Check the sign in one region.",
            "If two are left, compare the slope at (1, 1).",
          ],
          "Two or three looks are usually enough.",
        ),
        sort(
          "Where is it flat?",
          "Where does each equation have horizontal segments?",
          ["On the x-axis (y = 0)", "On the y-axis (x = 0)", "On the line y = x"],
          [
            ["dy/dx = y²", 0, "It is zero when y = 0."],
            ["dy/dx = −x/y", 1, "It is zero when x = 0, for y ≠ 0."],
            ["dy/dx = x − y", 2, "It is zero when x = y."],
            ["dy/dx = 3x", 1, "It is zero when x = 0."],
          ],
        ),
      ],
      "Flat places first, then signs, and then one point.",
    ),
  ],
  terms: {
    "Slope field":
      "A grid of short segments, each with the slope that a differential equation gives at that point.",
    "First-order differential equation":
      "A differential equation whose highest derivative is the first, such as dy/dx = x + y.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Signs in the four quadrants",
      body: "You have to choose between dy/dx = xy and dy/dx = x + y, and the field in front of you is flat along both axes.",
      transferQuestion: "Which is it?",
      feedback:
        "dy/dx = xy. It is zero when x = 0 or y = 0. x + y is zero only on the line y = −x. You could also look at the second quadrant, where xy is always negative.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
