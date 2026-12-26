import { image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.7", {
  summary:
    "A loaf of bread is a pile of slices. If you know the area of every slice, you know the volume of the loaf.",
  minutes: 9,
  learningGoals: [
    "CHA-5.B Calculate volumes of solids with known cross sections using definite integrals.",
  ],
  bigIdea: "Volume = ∫ (area of a cross section) dx.",
  context: "You added up strips to get an area. Now add up slices to get a volume.",
  sections: [
    section(
      "slice",
      "Add up the slices",
      [
        image(
          "solid-squares",
          "A region under the curve y = the square root of x lies flat, like a floor. Five upright squares stand on it, at right angles to the x-axis. Each one is as wide as the region is at that place, and they grow larger from left to right. The last one is at x = 4.",
          "The base is the region under y = √x, and every slice is a square. Original drawing by Page One.",
          [
            "How long is the side of the square that stands at x = 4?",
            "√4 = 2. Its area is 4. At any x, the side is √x, and the area is x.",
          ],
        ),
        "The volume is ∫[a, b] A(x) dx, where A(x) is the area of the slice at x. The integral itself is easy. The work is in finding A(x).",
        order(
          "Find a volume by slicing",
          "Put the steps in order.",
          [
            "Sketch the base, and draw one strip across it.",
            "Find the length s of the strip, in terms of x.",
            "Write the area of the slice, in terms of s.",
            "Put in s, and integrate.",
          ],
          "For squares, A = s². Everything else is the same for the next lesson.",
        ),
      ],
      "Area of a slice first. Then the integral.",
    ),
    section(
      "squares",
      "Squares",
      [
        "With y = √x, s = √x, so A(x) = x. From 0 to 4, the volume is ∫[0, 4] x dx = 8.",
        "If the base lies between two curves, s is the top minus the bottom. For y = 2x and y = x², s = 2x − x², and the volume is ∫[0, 2] (2x − x²)² dx.",
        [
          "Square the whole side",
          "(2x − x²)² is not (2x)² − (x²)². The second one belongs to washers, in 8.11.",
        ],
      ],
      "s = top − bottom, and A = s².",
    ),
    section(
      "rectangles",
      "Rectangles",
      [
        "For a rectangle, read how tall it is. If its height is 3, then A = 3s. If its height is half of its side in the base, then A = s · (s/2) = s²/2. If its height is given by a function h(x), then A = s · h(x).",
        sort(
          "What is A?",
          "The side in the base is s. Match each slice with its area.",
          ["s²", "3s", "s²/2", "2s²"],
          [
            ["A square", 0, "Side times side."],
            ["A rectangle with a height of 3", 1, "Only one side depends on s."],
            ["A rectangle whose height is half of s", 2, "s times s/2."],
            ["A rectangle whose height is twice s", 3, "s times 2s."],
          ],
        ),
        "If the slices are perpendicular to the y-axis, the strip lies flat. Write s in terms of y, and integrate with dy.",
      ],
      "Base times height, with both in terms of x.",
    ),
  ],
  terms: {
    "Cross section": "The flat shape that you see when you slice through a solid.",
    "Base of a solid":
      "The region that the solid stands on, from which each cross section rises.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Where the points are",
      body: "A question asks you to find a volume with square slices, on the calculator section.",
      transferQuestion: "What must you write, if the calculator does the integral?",
      feedback:
        "The integral itself, with its limits and dx: “Volume = ∫[0, 2] (2x − x²)² dx = 1.067.” The integrand usually earns one or two points, and the answer one. A number with no setup earns very little.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
