import { graph, lesson as build, order, section } from "../../../kit.js";

export const lesson = build("2.5", {
  summary: "Add the forces, divide by the mass, and you know how the motion changes.",
  minutes: 11,
  learningGoals: [
    "2.5.A Describe the conditions under which a system’s velocity changes, and find its acceleration.",
  ],
  bigIdea: "a = F_net/m. The acceleration always points the way the net force points.",
  context:
    "Zero net force means a constant velocity. Any other net force means an acceleration, and this topic says how much.",
  sections: [
    section(
      "law",
      "Net force and acceleration",
      [
        "The acceleration of a system’s center of mass is the net force divided by the mass: a = F_net/m. Twice the net force gives twice the acceleration. Twice the mass gives half of it.",
        graph(
          "Three carts, one force scale",
          "A graph of acceleration against net force. Two fixed dashed lines show carts of 1 kg and 4 kg. A solid line shows a cart whose mass is set by a slider from 1 to 4 kg. A larger mass gives a flatter line.",
          [0, 12],
          [0, 12],
          {
            height: 300,
            ticks: { x: 2, y: 2 },
            axisLabels: { x: "F_net (N)", y: "a (m/s²)" },
            functions: [
              {
                expr: "x",
                domain: [0, 12],
                dashed: true,
                color: 4,
                label: "1 kg",
                labelAt: 9,
                labelPosition: "nw",
              },
              {
                expr: "x/4",
                domain: [0, 12],
                dashed: true,
                color: 4,
                label: "4 kg",
                labelAt: 9,
                labelPosition: "se",
              },
              { expr: "x/m", domain: [0, 12] },
            ],
            sliders: [
              { name: "m", min: 1, max: 4, step: 0.5, value: 2, label: "Mass (kg)" },
            ],
          },
        ),
        "The acceleration points the way the net force points. The velocity may point some other way. A ball that rises slows down because the net force on it is down.",
        [
          "Net force, not just any force",
          "Pull a 5 kg box with 30 N against 10 N of friction. The acceleration is (30 − 10)/5 = 4 m/s², not 30/5. The mass times the acceleration goes on one side of the equation, and the real forces go on the other. “ma” is not a force, so never draw it.",
        ],
      ],
      "a = F_net/m.",
    ),
    section(
      "steps",
      "One object at a time",
      [
        "Draw the diagram, choose axes, and write ΣF = ma for each axis. If the object does not accelerate along an axis, that sum is zero.",
        "A 10 kg box is pulled across a smooth floor by a 50 N rope at 37° above the horizontal (sin 37° = 0.60, cos 37° = 0.80). Along the floor: 50(0.80) = 10a, so a = 4.0 m/s². Up and down: F_N + 50(0.60) − 100 = 0, so F_N = 70 N. The rope lifts a little, so the floor pushes less.",
        [
          "The normal force is not always mg",
          "It equals mg only on a level surface with no other vertical force and no vertical acceleration. Everywhere else, find it from the vertical equation.",
        ],
      ],
      "One equation for each axis.",
    ),
    section(
      "connected",
      "Objects that move together",
      [
        "Two blocks joined by an ideal string have accelerations of the same size. First treat both as one system: the string is internal, so it drops out. Then go back to one block to find the tension.",
        "A 3 kg block on a smooth table is tied by a string over an ideal pulley to a 2 kg block that hangs. For the system, the only force along the motion is the weight of the hanging block: a = 20/(3 + 2) = 4 m/s². For the 3 kg block alone, F_T = 3(4) = 12 N.",
        "Compare 12 N with the 20 N weight of the hanging block. The tension has to be less, or the hanging block would not speed up as it falls.",
        order(
          "Find the tension between two blocks",
          "Put the steps in order.",
          [
            "Treat both blocks as one system",
            "Find the external forces along the line of motion",
            "Divide by the total mass to get the acceleration",
            "Choose one block, and draw its free-body diagram",
            "Write ΣF = ma for this block, and solve for the tension",
          ],
          "The tension is internal to the pair, so you can see it only after you look at one block alone.",
        ),
      ],
      "The system gives a. One block gives F_T.",
    ),
  ],
  terms: {
    "Newton’s second law":
      "The acceleration of a system equals the net force on it divided by its mass, in the direction of the net force.",
    Newton:
      "The unit of force: the net force that gives a mass of 1 kg an acceleration of 1 m/s².",
  },
  connections: [
    {
      type: "Combine two topics",
      title: "How hard were the brakes?",
      body: "A 1,200 kg car slows from 20 m/s to rest over 40 m.",
      transferQuestion: "What is the size of the net force on the car?",
      feedback:
        "Kinematics gives the acceleration: 0 = 400 + 2a(40), so a = −5 m/s². Then F = 1,200 × 5 = 6,000 N, opposite to the motion.",
    },
  ],
  sourceIds: ["ced", "albert2", "princeton"],
});
