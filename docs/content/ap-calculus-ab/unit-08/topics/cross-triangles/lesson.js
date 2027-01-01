import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.8", {
  summary:
    "How to find the volume of a solid with triangular or semicircular cross sections.",
  minutes: 7,
  learningGoals: [
    "CHA-5.B Calculate volumes of solids with known cross sections using definite integrals.",
  ],
  bigIdea:
    "Every one of these areas is a constant times s². Find the constant, and the rest is the last lesson.",
  context: "Nothing about the integral is new. Only A changes.",
  sections: [
    section(
      "triangles",
      "Triangles",
      [
        table(
          "Areas when s lies in the base",
          ["Slice", "Area", "Constant"],
          [
            ["Square", "s²", "1"],
            ["Isosceles right triangle, with a leg in the base", "s²/2", "0.5"],
            ["Equilateral triangle", "(√3/4)s²", "about 0.43"],
            ["Semicircle, with its diameter in the base", "πs²/8", "about 0.39"],
            ["Isosceles right triangle, with its hypotenuse in the base", "s²/4", "0.25"],
          ],
        ),
        "The equilateral triangle comes from (1/2) · base · height. The height is (√3/2)s, so the area is (1/2)(s)(√3/2)s = (√3/4)s².",
      ],
      "√3/4 for equilateral, and 1/2 for a right triangle on its leg.",
    ),
    section(
      "semicircles",
      "Semicircles",
      [
        "This is where most of the mistakes are. The strip in the base is the diameter and not the radius. So r = s/2, and the area is (1/2)π(s/2)² = πs²/8.",
        order(
          "Find A(x) for a semicircle",
          "Put the steps in order.",
          [
            "Find the diameter: s = top − bottom.",
            "Halve it to get the radius.",
            "Square the radius, and multiply by π.",
            "Take half, because it is half of a circle.",
          ],
          "2 · 2 · 2 = 8. That is where the 8 comes from.",
        ),
        "For the base under y = √x from 0 to 4, A(x) = πx/8, and the volume is (π/8)(8) = π.",
      ],
      "Diameter, not radius: πs²/8.",
    ),
    section(
      "base",
      "Reading the base",
      [
        "If the base is a circle of radius 2 centered at the origin, then at x the strip goes from the bottom of the circle to the top: s = 2√(4 − x²). Then s² = 4(4 − x²). Do not lose the 4.",
        "Watch which axis the slices are perpendicular to. For the region between y = x² and y = 1 with slices perpendicular to the y-axis, the strip at height y goes from −√y to √y, so s = 2√y.",
        sort(
          "How long is the strip?",
          "Find s for each base.",
          ["2√(9 − x²)", "√y", "4 − x²"],
          [
            [
              "A circle of radius 3, slices perpendicular to the x-axis",
              0,
              "From the bottom to the top of the circle.",
            ],
            [
              "Between y = 4 − x² and the x-axis, slices perpendicular to the x-axis",
              2,
              "From the axis up to the curve.",
            ],
            [
              "Between y = x² and the y-axis (x ≥ 0), slices perpendicular to the y-axis",
              1,
              "From x = 0 to x = √y.",
            ],
            [
              "Between y = 4 and y = x², slices perpendicular to the x-axis",
              2,
              "Top minus bottom.",
            ],
          ],
        ),
      ],
      "Draw the strip before you write s.",
    ),
  ],
  terms: {
    Diameter:
      "The distance across a circle through its center, which is twice the radius.",
    "Equilateral triangle": "A triangle with three equal sides. Its area is (√3/4)s².",
  },
  connections: [
    {
      type: "Study skill",
      title: "Do it once, use it five times",
      body: "You find that ∫ s² dx = 12 for some base.",
      transferQuestion:
        "What are the volumes with squares, with semicircles, and with equilateral triangles?",
      feedback:
        "12, 12π/8 = 1.5π, and 12(√3/4) = 3√3. Since every area is a constant times s², the volumes are the same constants times 12.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
