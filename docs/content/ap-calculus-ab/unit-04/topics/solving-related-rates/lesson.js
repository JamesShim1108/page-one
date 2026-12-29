import { lesson as build, order, section } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "A five-step method for ladders, cones, shadows, and other related rates problems.",
  minutes: 13,
  learningGoals: ["CHA-3.E Interpret related rates in applied contexts."],
  bigIdea:
    "The method is always the same. Most of the work is finding one equation that is true at every moment.",
  context:
    "You know how to differentiate with respect to time. Now you have to find the equation yourself from a description or a picture.",
  sections: [
    section(
      "the-method",
      "The ladder, step by step.",
      [
        "A 10-foot ladder leans against a wall. Its foot slides away from the wall at 2 feet per second. How fast is the top sliding down when the foot is 6 feet from the wall?",
        {
          type: "graph",
          caption: "Slide the foot of a 10-foot ladder away from the wall",
          alt: "A ladder drawn as a segment from the wall, the vertical axis, to the ground, the horizontal axis. At the start its foot is at 6 and its top is at 8.",
          window: { x: [-1, 12], y: [-1, 11] },
          ticks: { x: 2, y: 2 },
          axisLabels: { x: "x", y: "y" },
          height: 402,
          sliders: [
            {
              name: "a",
              label: "Distance of the foot from the wall",
              min: 1,
              max: 9.8,
              step: 0.2,
              value: 6,
            },
          ],
          segments: [
            {
              from: ["a", 0],
              to: [0, "sqrt(100 - a^2)"],
              label: "10 ft",
              labelAt: 1,
              labelPosition: "ne",
            },
          ],
          points: [
            { at: ["a", 0] },
            {
              at: [0, "sqrt(100 - a^2)"],
              label: "dy/dt = {-2a/sqrt(100 - a^2)}",
              position: "ne",
            },
          ],
        },
        order(
          "Solve the ladder problem",
          "Put the steps in order.",
          [
            "Name the quantities: x is the distance of the foot from the wall, and y is the height of the top",
            "Write an equation that is always true: x² + y² = 100",
            "Differentiate with respect to t: 2x · dx/dt + 2y · dy/dt = 0",
            "Find y at the moment in question: when x = 6, y = 8",
            "Substitute: 2(6)(2) + 2(8) · dy/dt = 0, so dy/dt = −3/2",
            "Answer in words: the top is sliding down at 3/2 feet per second",
          ],
          "The numbers 6 and 8 are true for one moment only, so they go in after differentiating.",
        ),
        "Move the slider toward 10. The foot always moves at 2 feet per second, but the top falls faster and faster as the ladder gets low.",
        [
          "Do not substitute too early",
          "If you put x = 6 into the equation first, it says that 36 + y² = 100. Then y looks like a constant and its derivative is 0.",
        ],
      ],
      "Name, relate, differentiate, substitute, and then answer with units.",
    ),
    section(
      "finding-the-equation",
      "Where the equation comes from.",
      [
        {
          type: "table",
          caption: "Common situations",
          columns: ["Situation", "Equation"],
          rows: [
            ["Ladders, and cars on perpendicular roads", "Pythagorean theorem"],
            ["Shadows and cones", "Similar triangles"],
            ["Balloons, tanks, and spills", "A volume or area formula"],
            ["An angle of sight", "A trigonometric function, often tan θ"],
          ],
        },
        "In a cone, the water’s radius and height both change, but they keep the same ratio. If the tank is 10 feet tall with a top radius of 5 feet, then r/h = 5/10, so r = h/2.",
        "Put this into V = (1/3)πr²h before differentiating. You get V = (π/12)h³, with one variable. Then dV/dt = (π/4)h² · dh/dt.",
        [
          "Why this substitution is allowed",
          "r = h/2 is true at every moment and not only at one. That is the test for anything you put in before differentiating.",
        ],
      ],
      "Relationships that always hold can go in early. Values for one moment go in last.",
    ),
  ],
  terms: {
    "Always-true equation":
      "An equation that links the quantities at every moment, such as x² + y² = 100 for a 10-foot ladder.",
    "Similar triangles":
      "Triangles with equal angles, so that their matching sides are in the same ratio.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Make sure the answer fits the story",
      body: "Give the direction and units that the question asks for. If dy/dt = −3/2 and the question asks how fast the top is falling, the answer is 3/2 feet per second.",
      transferQuestion:
        "A circular oil spill grows so that its radius increases at 3 meters per minute. How fast is its area growing when the radius is 10 meters?",
      feedback: "dA/dt = 2πr · dr/dt = 2π(10)(3) = 60π square meters per minute.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4", "albert-related"],
});
