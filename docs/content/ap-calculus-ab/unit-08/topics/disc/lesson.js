import { image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.9", {
  summary:
    "Spin a region around a line, and it sweeps out a solid. Every slice of the solid is a circle.",
  minutes: 8,
  learningGoals: [
    "CHA-5.C Calculate volumes of solids of revolution using definite integrals.",
  ],
  bigIdea:
    "Volume = π ∫ (radius)² dx. The radius is the distance from the axis to the curve.",
  context: "This is slicing again. The slices are circles, so their area is πr².",
  sections: [
    section(
      "radius",
      "Circles, all the way along",
      [
        image(
          "solid-disc",
          "The curve y = the square root of x and its mirror image below the x-axis make a shape like a bell lying on its side. One thin disc stands inside it, with its radius r marked from the axis up to the curve.",
          "The region under y = √x, spun around the x-axis. Original drawing by Page One.",
          [
            "What is the area of the slice at x?",
            "Its radius is √x, so its area is π(√x)² = πx.",
          ],
        ),
        "Each slice is a thin disc. Its radius is the height of the curve, so its area is π(f(x))², and the volume is π ∫[a, b] (f(x))² dx.",
      ],
      "Square the radius, and then integrate.",
    ),
    section(
      "compute",
      "A check that you can do",
      [
        "Spin the region under y = x from 0 to 3 around the x-axis. You get a cone with radius 3 and height 3. The integral gives π ∫[0, 3] x² dx = 9π. The formula from geometry gives (1/3)π(3²)(3) = 9π. They agree.",
        order(
          "Find a volume with discs",
          "Put the steps in order.",
          [
            "Sketch the region and the axis.",
            "Draw a radius from the axis to the curve.",
            "Write the radius in terms of x.",
            "Square it, multiply by π, and integrate.",
          ],
          "Square first. The integral of a square is not the square of an integral.",
        ),
        [
          "The two things that go missing",
          "Look back at your setup. Is there a π? Is the radius squared?",
        ],
      ],
      "π, radius squared, limits, dx.",
    ),
    section(
      "y-axis",
      "Around the y-axis",
      [
        "If the axis is vertical, the discs are stacked up along y. The radius is a distance to the left or right, so write it in terms of y. For the region between y = x², the y-axis, and y = 4, the radius is x = √y, and the volume is π ∫[0, 4] y dy = 8π.",
        sort(
          "dx or dy?",
          "Which variable do you use for discs?",
          ["dx", "dy"],
          [
            ["Spin around the x-axis", 0, "The discs are lined up along x."],
            ["Spin around the y-axis", 1, "The discs are stacked along y."],
            [
              "Spin around the line y = 3",
              0,
              "The line is horizontal, as the x-axis is.",
            ],
            ["Spin around the line x = −2", 1, "The line is vertical, as the y-axis is."],
          ],
        ),
      ],
      "Horizontal axis: dx. Vertical axis: dy.",
    ),
  ],
  terms: {
    "Solid of revolution": "A solid made by spinning a region around a line.",
    "Disc method":
      "Finding the volume of a solid of revolution by adding up circular slices.",
    "Axis of revolution": "The line that a region is spun around.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "What is this the volume of?",
      body: "A multiple-choice question gives π ∫[0, 5] (25 − x²) dx and asks what solid it could be.",
      transferQuestion: "How do you work it out?",
      feedback:
        "Take the square root of what is inside, without π: the radius is √(25 − x²). This is the top right quarter of a circle of radius 5. Spun around the x-axis from 0 to 5, it makes half of a ball. Its volume is 250π/3, which is half of (4/3)π(5³).",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
