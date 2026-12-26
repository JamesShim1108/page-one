import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "You decide what counts as “the thing.” A good choice can turn a page of algebra into one line.",
  minutes: 7,
  learningGoals: [
    "2.1.A Describe the properties and interactions of a system.",
    "2.1.B Find the center of mass of a system.",
  ],
  bigIdea:
    "Draw a boundary around what you study. Everything inside moves, on average, like one object at the center of mass.",
  context:
    "Unit 1 described motion. Unit 2 explains it with forces, and the first step is to choose what the forces act on.",
  sections: [
    section(
      "boundary",
      "Draw a boundary",
      [
        "A system is the object or group of objects that you choose to study. Everything else is the environment. Two skaters who hold hands can be two systems, or one.",
        "The choice decides which forces are internal and which are external. If the system is one skater, the other skater’s pull comes from outside. If the system is both skaters, that pull is internal.",
        sort(
          "Internal or external?",
          "The system is a truck together with the trailer that it pulls.",
          ["Internal", "External"],
          [
            [
              "The pull of the truck’s hitch on the trailer",
              0,
              "The truck and the trailer are both inside the system.",
            ],
            [
              "The push of the road on the truck’s tires",
              1,
              "The road is outside the system.",
            ],
            ["The pull of Earth on the trailer", 1, "Earth is outside the system."],
            [
              "The pull of the trailer back on the truck",
              0,
              "Both objects are inside the system.",
            ],
            [
              "Air resistance on the front of the truck",
              1,
              "The air is outside the system.",
            ],
          ],
        ),
        "If the parts do not matter to the question, treat the whole system as a single object. A rolling suitcase full of clothes is one object when you ask how fast it speeds up.",
      ],
      "Internal or external depends on your boundary.",
    ),
    section(
      "center",
      "Find the center of mass",
      [
        "The center of mass is the average position of the mass, where heavier parts count for more. If the shape is symmetric and its mass is spread evenly, the center of mass lies on each line of symmetry. The center of mass of a ring is in the middle, where there is no ring at all.",
        "For separate objects, multiply each position by its mass, add, and divide by the total mass: x_cm = (m₁x₁ + m₂x₂ + …)/(m₁ + m₂ + …).",
        graph(
          "Two masses on a light rod",
          "A line from 0 to 10 m. A mass of 1 kg sits at 0, and a second mass sits at 10. A slider sets the second mass from 1 to 9 kg, and a marker shows the center of mass between them.",
          [-1.5, 14],
          [-1.6, 2],
          {
            height: 190,
            axes: false,
            tickLabels: false,
            grid: false,
            segments: [{ from: [0, 0], to: [10, 0] }],
            points: [
              { at: [0, 0], label: "1 kg at 0", position: "n" },
              { at: [10, 0], label: "{m} kg at 10 m", position: "ne" },
              { at: ["10*m/(1+m)", 0], color: 2, label: "center of mass", position: "s" },
            ],
            sliders: [
              { name: "m", min: 1, max: 9, step: 1, value: 4, label: "Second mass (kg)" },
            ],
          },
        ),
        "With 1 kg at 0 and 4 kg at 10 m, x_cm = (1 · 0 + 4 · 10)/5 = 8 m. The center of mass is closer to the larger mass.",
        [
          "Two dimensions, same rule",
          "On a flat surface, find the average of the x-values and the average of the y-values one at a time. The exam uses five or fewer objects.",
        ],
      ],
      "The center of mass sits closer to the heavier part.",
    ),
    section(
      "moves",
      "The center of mass follows the rules",
      [
        "Throw a hammer, and it tumbles. Its center of mass still follows a smooth arc, like any thrown ball. The parts of a system can do different things while the system as a whole moves in a simple way.",
        "Internal forces cannot change the motion of the center of mass. If two skaters at rest push each other apart, they glide in opposite directions, and their center of mass stays where it was.",
      ],
      "Only external forces move the center of mass.",
    ),
  ],
  terms: {
    System: "The object or group of objects that you choose to study.",
    "Center of mass":
      "The average position of a system’s mass. For many problems, the whole system can be treated as one object at this point.",
    "External force": "A force on a system from something outside it.",
  },
  connections: [
    {
      type: "Try it",
      title: "Walking in a canoe",
      body: "A person stands at one end of a canoe that floats at rest on still water. Ignore the drag of the water. She walks to the other end.",
      transferQuestion: "What does the canoe do?",
      feedback:
        "It slides the opposite way. The force between her and the canoe is internal, so the center of mass of the two stays in place.",
    },
  ],
  sourceIds: ["ced", "albert2", "princeton"],
});
