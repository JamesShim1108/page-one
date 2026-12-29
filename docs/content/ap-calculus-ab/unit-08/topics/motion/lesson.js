import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.2", {
  summary:
    "Walk ten steps forward and ten steps back. Your displacement is zero, and your feet know better.",
  minutes: 10,
  learningGoals: [
    "CHA-4.C Determine values for positions and rates of change using definite integrals in problems involving rectilinear motion.",
  ],
  bigIdea: "Integrate velocity to get displacement. Integrate speed to get distance.",
  context:
    "In Unit 4, you went from position to velocity to acceleration by taking derivatives. Now you can go back.",
  sections: [
    section(
      "displacement",
      "Displacement",
      [
        "The integral of velocity from a to b is the change in position. Motion to the right counts as positive, and motion to the left as negative, so they can cancel.",
        table(
          "Going down and going up",
          ["From", "To", "How"],
          [
            ["position x(t)", "velocity v(t)", "differentiate"],
            ["velocity v(t)", "acceleration a(t)", "differentiate"],
            ["acceleration a(t)", "change in velocity", "integrate"],
            ["velocity v(t)", "change in position", "integrate"],
            ["speed |v(t)|", "total distance", "integrate"],
          ],
        ),
      ],
      "∫ v dt is the change in position.",
    ),
    section(
      "distance",
      "Distance",
      [
        "For distance, nothing may cancel. Integrate |v(t)|, the speed.",
        graph(
          "v(t) = 2t − 6 for 0 ≤ t ≤ 5",
          "A line that rises from (0, −6) to (5, 4) and crosses the t-axis at t = 3. The triangle below the axis, from 0 to 3, is shaded in one color, and the triangle above the axis, from 3 to 5, in another.",
          [-0.4, 5.6],
          [-7, 5],
          {
            height: 270,
            ticks: { x: 1, y: 2 },
            axisLabels: { x: "t", y: "v" },
            interactive: false,
            regions: [
              { expr: "2x - 6", from: 0, to: 3, color: 3 },
              { expr: "2x - 6", from: 3, to: 5 },
            ],
            functions: [{ expr: "2x - 6", domain: [0, 5] }],
            points: [{ at: [3, 0], label: "turns around", position: "se" }],
          },
        ),
        "The lower triangle has an area of 9 and the upper one of 4. The displacement is −9 + 4 = −5. The distance is 9 + 4 = 13.",
        order(
          "Find the total distance by hand",
          "Put the steps in order.",
          [
            "Solve v(t) = 0.",
            "Split the interval at those times.",
            "Integrate v on each piece.",
            "Make every result positive, and add them.",
          ],
          "On the calculator part of the exam, you can integrate |v(t)| directly.",
        ),
      ],
      "Split where v = 0, and add the sizes.",
    ),
    section(
      "position",
      "Where is it?",
      [
        "Position is the starting position plus the change: x(b) = x(a) + ∫[a, b] v(t) dt. Velocity works in the same way: v(b) = v(a) + ∫[a, b] a(t) dt.",
        "To find the time when a particle is farthest to the right, look for where v changes from positive to negative. Then compare those positions with the two ends of the interval, as in the Candidates Test.",
        [
          "The starting value",
          "Leaving it out is the most common mistake in this topic. Look for “x(0) =” in the question before you begin.",
        ],
      ],
      "Start plus change.",
    ),
    section(
      "speed",
      "Speeding up",
      [
        "A particle speeds up when its velocity and its acceleration have the same sign, and slows down when they have opposite signs. A negative acceleration alone does not mean that it is slowing down.",
        sort(
          "Speeding up or slowing down?",
          "Compare the signs.",
          ["Speeding up", "Slowing down"],
          [
            ["v = 4, a = 2", 0, "Both are positive."],
            ["v = −3, a = −1", 0, "Both are negative."],
            ["v = −3, a = 2", 1, "The signs are opposite."],
            ["v = 5, a = −1", 1, "The signs are opposite."],
          ],
        ),
      ],
      "Same sign: faster. Opposite signs: slower.",
    ),
  ],
  terms: {
    Displacement: "The change in position: final position minus starting position.",
    "Total distance": "The length of the whole path, found by integrating the speed.",
    Speed: "The absolute value of the velocity.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "What to write for a justification",
      body: "A question asks whether the particle is moving away from the origin at t = 4, where x(4) = −2 and v(4) = −3.",
      transferQuestion: "What is the answer, with a reason?",
      feedback:
        "It is moving away. x(4) < 0 means that it is to the left of the origin, and v(4) < 0 means that it is moving left. As with speed, compare two signs: here, position and velocity.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
