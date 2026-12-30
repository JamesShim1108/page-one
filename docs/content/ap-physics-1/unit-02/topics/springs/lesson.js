import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("2.8", {
  summary: "How Hooke’s law describes the force exerted by an ideal spring.",
  minutes: 5,
  learningGoals: ["2.8.A Describe the force that an ideal spring exerts on an object."],
  bigIdea:
    "A spring’s force is proportional to how far it is stretched or squeezed, and it always points back.",
  context:
    "Gravity near Earth is constant. A spring force is your first force that changes with position.",
  sections: [
    section(
      "hooke",
      "Hooke’s law",
      [
        "An ideal spring has almost no mass, and its force has the size F_s = k|Δx|. Here Δx is the change from the relaxed length. The spring constant k says how stiff the spring is, in N/m.",
        graph(
          "Force and stretch of a spring",
          "A straight line through the origin of spring force against stretch. A slider sets the spring constant from 50 to 400 newtons per meter. A larger constant gives a steeper line.",
          [0, 0.32],
          [0, 65],
          {
            height: 290,
            ticks: { x: 0.05, y: 10 },
            axisLabels: { x: "stretch (m)", y: "F_s (N)" },
            functions: [{ expr: "k*x", domain: [0, 0.32] }],
            points: [{ at: [0.1, "k*0.1"] }],
            sliders: [
              {
                name: "k",
                min: 50,
                max: 400,
                step: 50,
                value: 200,
                label: "Spring constant k (N/m)",
              },
            ],
          },
        ),
        "Hang a 2 kg mass from a spring with k = 200 N/m. At rest the spring force balances the weight: 200Δx = 20, so the spring stretches 0.10 m.",
        [
          "Use the stretch, not the length",
          "A spring that is 12 cm long when relaxed and 15 cm long now has Δx = 3 cm. Put 0.03 m in the equation, not 0.15 m.",
        ],
      ],
      "F_s = k|Δx|, measured from the relaxed length.",
    ),
    section(
      "direction",
      "Always back toward the middle",
      [
        "The spring force points toward the relaxed position, called the equilibrium position when no other force acts along the spring. Stretch the spring to the right, and it pulls left. Squeeze it to the left, and it pushes right.",
        sort(
          "Which way does the spring push or pull?",
          "A block sits on a smooth table, attached to a spring on its left. Its relaxed position is x = 0.",
          ["To the left", "To the right", "No force"],
          [
            [
              "The block is at x = +5 cm.",
              0,
              "The spring is stretched, so it pulls back to the left.",
            ],
            [
              "The block is at x = −3 cm.",
              1,
              "The spring is squeezed, so it pushes to the right.",
            ],
            [
              "The block passes x = 0 at 2 m/s.",
              2,
              "The spring is relaxed there, so the force is zero although the block moves.",
            ],
            [
              "The block is at x = +2 cm and moves right.",
              0,
              "The force depends on the position, not on the direction of motion.",
            ],
          ],
        ),
        "Because the force changes with position, the acceleration changes as well. The three equations from Topic 1.3 do not work for a mass on a spring. Energy will solve that in Unit 3, and Unit 7 is about the motion.",
      ],
      "The force always points back to equilibrium.",
    ),
  ],
  terms: {
    "Hooke’s law":
      "The force of an ideal spring is proportional to its stretch or compression: F_s = k|Δx|.",
    "Spring constant": "A measure of a spring’s stiffness, in newtons per meter.",
  },
  connections: [
    {
      type: "In the lab",
      title: "Measure a spring constant",
      body: "You have a spring, a set of known masses, and a ruler.",
      transferQuestion: "Which graph gives you k as its slope?",
      feedback:
        "Plot the weight mg on the vertical axis and the stretch on the horizontal axis. At rest, mg = kΔx, so the slope is k.",
    },
  ],
  sourceIds: ["ced", "albert2", "princeton"],
});
