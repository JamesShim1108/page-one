import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("7.1", {
  summary:
    "A swing, a guitar string, and a car on its springs all repeat for the same reason: something always pulls them back to the middle.",
  minutes: 6,
  learningGoals: ["7.1.A Describe simple harmonic motion."],
  bigIdea:
    "Simple harmonic motion happens when the restoring force is proportional to the displacement and points the other way.",
  context:
    "You met the spring force in Unit 2 and spring energy in Unit 3. Now watch what a spring does over time.",
  sections: [
    section(
      "restoring",
      "Always back toward the middle",
      [
        "A motion that repeats in equal times is periodic. Simple harmonic motion, or SHM, is a special kind of periodic motion. It needs two things.",
        "First, there is an equilibrium position, where the net force is zero. Second, whenever the object is away from it, a restoring force pushes it back, and this force is proportional to the displacement: F = −kx. The minus sign says “back.”",
        "So ma = −kx, and a = −(k/m)x. Far from the middle, the acceleration is large. In the middle, it is zero.",
        graph(
          "Restoring force of a spring",
          "A straight line through the origin that slopes down from left to right: force against displacement. At x = −0.2 m the force is +20 N, and at x = 0.2 m it is −20 N.",
          [-0.27, 0.27],
          [-27, 27],
          {
            height: 290,
            ticks: { x: 0.1, y: 10 },
            axisLabels: { x: "x (m)", y: "F (N)" },
            functions: [{ expr: "-100x", domain: [-0.25, 0.25] }],
            points: [
              { at: [-0.2, 20], label: "pushes right", position: "ne" },
              { at: [0.2, -20], label: "pulls left", position: "sw" },
              { at: [0, 0] },
            ],
            interactive: false,
          },
        ),
      ],
      "F = −kx: proportional, and pointing back.",
    ),
    section(
      "which",
      "What counts as SHM?",
      [
        "A mass on an ideal spring moves in SHM. A pendulum does too, as long as its swings are small. Gravity gives it a restoring torque that is close to proportional to the angle, up to about 15°.",
        "A bouncing ball is periodic, or nearly so, but it is not in SHM. In the air, the force on it is constant and does not depend on its position.",
        sort(
          "SHM or not?",
          "Ignore friction and air resistance.",
          ["SHM", "Not SHM"],
          [
            [
              "A block on a spring slides back and forth on a smooth table.",
              0,
              "The spring force is −kx.",
            ],
            [
              "A ball bounces up and down on a hard floor.",
              1,
              "The force is constant in the air.",
            ],
            [
              "A pendulum swings through 5° on each side.",
              0,
              "The angle is small, so the restoring torque is proportional to it.",
            ],
            [
              "A car drives around a circular track again and again.",
              1,
              "It is periodic, but there is no equilibrium position.",
            ],
            [
              "A mass bobs up and down on a vertical spring.",
              0,
              "Gravity only moves the equilibrium position. The net force is still proportional to the displacement from it.",
            ],
          ],
        ),
        [
          "A vertical spring",
          "Hang a mass on a spring, and it settles at a new equilibrium, where kΔx = mg. Measure the displacement from this point, and gravity drops out of the problem.",
        ],
      ],
      "Look for a force proportional to displacement.",
    ),
  ],
  terms: {
    "Simple harmonic motion":
      "Back-and-forth motion in which the restoring force is proportional to the displacement from equilibrium.",
    "Restoring force": "A force that points back toward the equilibrium position.",
    "Equilibrium position": "The position at which the net force on an object is zero.",
  },
  connections: [
    {
      type: "Try it",
      title: "Zero velocity or zero force?",
      body: "A block on a spring moves back and forth.",
      transferQuestion:
        "Where is its velocity zero, and where is the net force on it zero?",
      feedback:
        "The velocity is zero at the two ends, where it turns around. The net force is zero in the middle, where it moves fastest.",
    },
  ],
  sourceIds: ["ced", "albert7", "fiveable", "princeton"],
});
