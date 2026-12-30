import { bank as build, question, stimulus } from "../../../kit.js";

const pump = stimulus({
  type: "graph",
  caption: "Rate at which water enters a tank, in liters per minute",
  alt: "Three connected line segments: from (0, 0) up to (2, 4), level from (2, 4) to (5, 4), and down from (5, 4) to (7, 0).",
  window: { x: [-0.5, 8], y: [-1, 6] },
  ticks: { x: 1, y: 1 },
  axisLabels: { x: "t", y: "R(t)" },
  segments: [
    { from: [0, 0], to: [2, 4] },
    { from: [2, 4], to: [5, 4] },
    { from: [5, 4], to: [7, 0] },
  ],
  points: [{ at: [2, 4] }, { at: [5, 4] }, { at: [7, 0] }],
});
const drain = stimulus({
  type: "graph",
  caption: "Rate at which the amount in a tank changes, in gallons per hour",
  alt: "A straight line that falls from (0, 6), crosses the t-axis at t = 3, and ends at (6, −6).",
  window: { x: [-0.5, 7], y: [-7, 7] },
  ticks: { x: 1, y: 2 },
  axisLabels: { x: "t", y: "r(t)" },
  segments: [{ from: [0, 6], to: [6, -6] }],
  points: [{ at: [0, 6] }, { at: [3, 0] }, { at: [6, -6] }],
});

export const bank = build("6.1", [
  question(
    "area-as-change",
    1,
    "easy",
    "Water flows into a tank at a rate of r(t) gallons per minute, where t is in minutes. What does the area under the graph of r from t = 0 to t = 10 represent?",
    [
      [
        "The rate at which water flows in at t = 10",
        "That is r(10), a height on the graph.",
      ],
      ["The number of gallons added from t = 0 to t = 10", null],
      [
        "The number of gallons in the tank at t = 10",
        "The tank may have held water at t = 0, and the area does not count it.",
      ],
      [
        "The average rate of flow over the 10 minutes",
        "You would divide the area by 10 to obtain the average rate.",
      ],
    ],
    "C",
    "Gallons per minute times minutes is gallons, so the area is the amount that entered during the interval.",
    "The area is a change. The final amount also includes what was there at the start.",
  ),
  question(
    "sign-and-units",
    2,
    "easy",
    "P(t) is the power used by a house, in kilowatts, and t is in hours. What are the units of the area under the graph of P?",
    [
      ["kilowatts per hour", "The units are multiplied. This choice divides them."],
      ["kilowatts", "This is the unit of the height alone."],
      ["hours", "This is the unit of the width alone."],
      ["kilowatt-hours", null],
    ],
    "A",
    "Area is height times width, so its units are kilowatts times hours.",
    "Slope divides units, and area multiplies them.",
  ),
  question(
    "area-as-change",
    1,
    "easy",
    "The rate of snowfall rises steadily from 0 to 4 inches per hour over 3 hours. How much snow falls in the 3 hours?",
    [
      ["6 inches", null],
      ["12 inches", "This is 4 × 3, as if the rate were 4 the entire time."],
      ["4/3 inches", "This is the slope of the rate graph."],
      ["7 inches", "This adds the rate and the time."],
    ],
    "B",
    "The region under the rate graph is a triangle with base 3 and height 4, and its area is 6.",
    "A rate that starts at 0 and rises makes a triangle, which is half of the rectangle.",
  ),
  question(
    "area-as-change",
    1,
    "medium",
    "The graph shows R. How many liters of water enter the tank from t = 0 to t = 7?",
    [
      ["28", "This is 7 × 4, the area of a full rectangle."],
      ["24", "Each slanted piece is a triangle, so its area is half of 2 × 4."],
      ["20", null],
      ["12", "This counts only the level part, from t = 2 to t = 5."],
    ],
    "A",
    "The two triangles have area 4 each, and the rectangle has area 12, for a total of 20.",
    "Split the region into shapes before you multiply.",
    pump,
  ),
  question(
    "sign-and-units",
    1,
    "medium",
    "The graph shows r. By how much does the amount in the tank change from t = 0 to t = 5?",
    [
      [
        "It increases by 13 gallons.",
        "This adds the 4 gallons that left, and they should be subtracted.",
      ],
      ["It increases by 5 gallons.", null],
      [
        "It decreases by 4 gallons.",
        "This is only the part below the axis, from t = 3 to t = 5.",
      ],
      [
        "It increases by 9 gallons.",
        "This is only the part above the axis, from t = 0 to t = 3.",
      ],
    ],
    "A",
    "The triangle above the axis has area 9. The triangle below it has base 2 and height 4, so its area is 4. The net change is 9 − 4 = 5.",
    "Area below the axis is a loss, so it is subtracted.",
    drain,
  ),
  question(
    "sign-and-units",
    3,
    "medium",
    "The graph of a rate of change lies below the horizontal axis on the interval from t = 2 to t = 6. What must be true?",
    [
      [
        "The rate is decreasing from t = 2 to t = 6.",
        "A graph can rise and still be below the axis.",
      ],
      [
        "The amount is negative at t = 6.",
        "The amount could start at a large positive number and still be positive.",
      ],
      [
        "The amount does not change at all.",
        "Only a rate of 0 leaves the amount unchanged.",
      ],
      ["The amount is less at t = 6 than at t = 2.", null],
    ],
    "B",
    "A negative rate means that the amount decreases for the entire interval.",
    "A negative rate indicates the direction of change and nothing about the size of the amount.",
  ),
  question(
    "sign-and-units",
    1,
    "medium",
    "A tank holds 30 liters at t = 0. The graph of the rate of change of the volume encloses an area of 18 above the axis and then an area of 7 below it. How many liters are in the tank at the end?",
    [
      ["41", null],
      ["11", "This is the net change. The tank did not start empty."],
      ["55", "This adds the 7 liters that were lost."],
      ["19", "This subtracts the net change of 11 when it should be added."],
    ],
    "B",
    "The net change is 18 − 7 = 11, and 30 + 11 = 41.",
    "Add the net change to the starting amount.",
  ),
  question(
    "sign-and-units",
    2,
    "hard",
    "The density of a thin rod is d(x) grams per centimeter at a distance of x centimeters from its left end. What does the area under the graph of d from x = 5 to x = 20 represent?",
    [
      [
        "The density of the rod 15 centimeters from its left end",
        "That is the height d(15), in grams per centimeter.",
      ],
      [
        "The length of the rod between 5 and 20 centimeters",
        "That length is 15 centimeters, which is the width of the region.",
      ],
      ["The mass of the part of the rod between those two points", null],
      [
        "The change in the density of the rod between those points",
        "That is d(20) − d(5), a difference of two heights.",
      ],
    ],
    "D",
    "Grams per centimeter times centimeters is grams, so the area is a mass. The input does not have to be time.",
    "Check the units: a density has “per centimeter,” and an area does not.",
  ),
]);
