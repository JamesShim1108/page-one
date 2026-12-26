import { image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.11", {
  summary:
    "When there is a gap between the region and the axis, every slice has a hole in it.",
  minutes: 8,
  learningGoals: [
    "CHA-5.C Calculate volumes of solids of revolution using definite integrals.",
  ],
  bigIdea: "Volume = π ∫ (R² − r²) dx: the big circle minus the hole.",
  context: "A washer is a disc with a smaller disc taken out of its middle.",
  sections: [
    section(
      "ring",
      "A ring",
      [
        image(
          "washer-radii",
          "Two pictures. On the left, a ring with outer radius R and inner radius r, labeled area = pi R squared − pi r squared. On the right, the region between the line y = x and the curve y = x squared. The distance from the x-axis to the line is marked R = x, and to the curve, r = x squared.",
          "A washer, and where its two radii come from. Original drawing by Page One.",
          [
            "Why are there two radii here?",
            "The region does not touch the x-axis. The line is farther away and makes the outer edge. The curve is closer and makes the edge of the hole.",
          ],
        ),
        "The area of the ring is πR² − πr². So the volume is π ∫[a, b] (R² − r²) dx.",
        [
          "Square each one, and then subtract",
          "R² − r² is not (R − r)². With R = 5 and r = 3, the first is 16 and the second is 4.",
        ],
      ],
      "Big circle minus hole.",
    ),
    section(
      "order",
      "Which is which?",
      [
        "The outer radius goes to the curve that is farther from the axis. For y = x and y = x² on [0, 1], spun around the x-axis, R = x and r = x². The volume is π ∫[0, 1] (x² − x⁴) dx = π(1/3 − 1/5) = 2π/15.",
        order(
          "Find a volume with washers",
          "Put the steps in order.",
          [
            "Sketch the region and the axis.",
            "Draw the outer radius, from the axis to the farther curve.",
            "Draw the inner radius, from the axis to the nearer curve.",
            "Square each one, and subtract.",
            "Integrate, and multiply by π.",
          ],
          "Both radii start at the axis. The thickness of the region is not a radius.",
        ),
        sort(
          "Disc or washer?",
          "The region is spun around the x-axis. What do the slices look like?",
          ["Discs", "Washers"],
          [
            ["The region under y = eˣ, down to the x-axis", 0, "It touches the axis."],
            ["The region between y = 3 and y = 1", 1, "There is a gap of 1."],
            [
              "The region between y = √x and y = x",
              1,
              "The lower curve is above the axis.",
            ],
            ["The region between y = 4 − x² and the x-axis", 0, "It touches the axis."],
          ],
        ),
      ],
      "Farther curve: R. Nearer curve: r.",
    ),
    section(
      "y-axis",
      "Around the y-axis",
      [
        "Write both curves as x in terms of y. For y = x² and y = 2x, these are x = √y and x = y/2. Which one is farther from the y-axis? At y = 1, they are 1 and 1/2, so the parabola is.",
        "The volume is π ∫[0, 4] (y − y²/4) dy = π(8 − 16/3) = 8π/3. The same region spun around the x-axis gives 64π/15. A different axis makes a different solid.",
      ],
      "Solve for x, and test one value of y.",
    ),
  ],
  terms: {
    "Washer method":
      "Finding the volume of a solid of revolution whose slices are rings.",
    "Outer radius": "The distance from the axis to the farther curve.",
    "Inner radius": "The distance from the axis to the nearer curve.",
  },
  connections: [
    {
      type: "Study skill",
      title: "Check it with something simple",
      body: "The region between y = 5 and y = 3 from x = 0 to x = 12 is spun around the x-axis.",
      transferQuestion:
        "What solid is it, and does the washer formula agree with geometry?",
      feedback:
        "It is a pipe: a cylinder of radius 5 with a hole of radius 3. Geometry gives π(25)(12) − π(9)(12) = 192π. The integral gives π ∫[0, 12] (25 − 9) dx = 192π. If you use (5 − 3)², you get 48π, which is clearly too small.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
