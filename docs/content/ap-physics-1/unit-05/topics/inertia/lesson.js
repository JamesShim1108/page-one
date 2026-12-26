import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "A skater with her arms out is harder to spin than the same skater with her arms in. The mass is the same. Its place is not.",
  minutes: 7,
  learningGoals: [
    "5.4.A Describe the rotational inertia of a rigid system about an axis.",
    "5.4.B Describe the rotational inertia about an axis that does not pass through the center of mass.",
  ],
  bigIdea:
    "Rotational inertia depends on how much mass there is and, even more, on how far it is from the axis.",
  context:
    "Mass says how hard it is to change motion along a line. For rotation you need something else.",
  sections: [
    section(
      "mass",
      "Far away counts more",
      [
        "Rotational inertia, I, says how hard it is to change an object’s spin. For a small object of mass m at a distance r from the axis, I = mr². The distance is squared, so twice as far means four times the inertia. For several objects, add: I = Σmr².",
        "Two 1 kg balls sit at the ends of a light rod that is 2 m long. About the center, I = 1(1²) + 1(1²) = 2 kg·m². About one end, I = 1(0) + 1(2²) = 4 kg·m². The same object has a different inertia for a different axis.",
        graph(
          "Slide the two masses outward",
          "A graph of rotational inertia against the distance of two 1 kg masses from the axis. The curve is a parabola that starts at zero. A slider moves the masses from 0.2 m to 2 m.",
          [0, 2.3],
          [0, 9],
          {
            height: 280,
            ticks: { x: 0.5, y: 1 },
            axisLabels: { x: "r (m)", y: "I (kg·m²)" },
            functions: [{ expr: "2x^2", domain: [0, 2.1] }],
            points: [{ at: ["r", "2*r^2"] }],
            sliders: [
              {
                name: "r",
                min: 0.2,
                max: 2,
                step: 0.1,
                value: 1,
                label: "Distance from the axis (m)",
              },
            ],
          },
        ),
      ],
      "I = Σmr².",
    ),
    section(
      "shapes",
      "Shapes with the same mass",
      [
        "For solid objects the exam gives you the formula. You need to know the reason behind it: more mass near the edge means more inertia.",
        table(
          "Mass M, radius R, about the center",
          ["Shape", "I", "Where the mass is"],
          [
            ["Hoop", "MR²", "All at the edge"],
            ["Hollow ball", "⅔MR²", "At the surface"],
            ["Solid disk or cylinder", "½MR²", "Spread out"],
            ["Solid ball", "⅖MR²", "Mostly close to the axis"],
          ],
        ),
        sort(
          "Which one is harder to spin?",
          "Both objects have the same mass. Choose the one with the larger rotational inertia.",
          ["The first", "The second", "Equal"],
          [
            [
              "A hoop or a disk of the same radius, about the center",
              0,
              "All of the hoop’s mass is at the edge.",
            ],
            [
              "A pencil, about its long axis or about its middle like a propeller",
              1,
              "In the second case most of the mass is far from the axis.",
            ],
            [
              "A door, about its hinges or about a vertical line through its middle",
              0,
              "The mass is farther from the hinges on average.",
            ],
            [
              "A small solid ball or a large solid ball, about the center",
              1,
              "The radius is larger, so the mass is farther out.",
            ],
            [
              "A red wheel or a blue wheel of the same design",
              2,
              "Color does not matter.",
            ],
          ],
        ),
      ],
      "Mass at the edge is harder to spin.",
    ),
    section(
      "axis",
      "Move the axis",
      [
        "Among parallel axes, the one through the center of mass has the smallest rotational inertia. If you move the axis by a distance d, the parallel axis theorem gives the new value: I′ = I_cm + Md².",
        "A uniform rod of mass M and length L has I_cm = (1/12)ML² about its middle. About one end, d = L/2, so I′ = (1/12)ML² + ¼ML² = ⅓ML².",
      ],
      "I′ = I_cm + Md².",
    ),
  ],
  terms: {
    "Rotational inertia":
      "A measure of how much a system resists a change in its rotation. It depends on the mass and on its distance from the axis.",
    "Parallel axis theorem":
      "The rotational inertia about any axis equals that about a parallel axis through the center of mass plus Md².",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "The tightrope walker’s pole",
      body: "A tightrope walker carries a long pole that bends down at the ends.",
      transferQuestion: "Why does the pole help?",
      feedback:
        "Its mass is far from the axis, the rope, so it adds a lot of rotational inertia. The walker tips more slowly and has time to correct.",
    },
  ],
  sourceIds: ["ced", "albert5", "fiveable", "princeton"],
});
