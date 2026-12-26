import { forces, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary:
    "One dot, a few arrows, and nothing else. A correct free-body diagram is most of the solution.",
  minutes: 8,
  learningGoals: [
    "2.2.A Describe a force as an interaction between two objects.",
    "2.2.B Draw and read a free-body diagram.",
  ],
  bigIdea:
    "Every force on an object comes from some other object. If you cannot name that other object, the force does not exist.",
  context:
    "You have chosen a system. Now list everything outside that pushes or pulls on it.",
  sections: [
    section(
      "forces",
      "A force has two ends",
      [
        "A force is a push or a pull of one object on another. It is a vector, and its unit is the newton (N). An object cannot push itself.",
        table(
          "The usual forces",
          ["Force", "Symbol", "Direction"],
          [
            ["Gravity", "F_g", "Toward the center of Earth"],
            ["Normal force", "F_N", "Away from the surface, at a right angle to it"],
            ["Friction", "F_f", "Along the surface"],
            ["Tension", "F_T", "Along the string, away from the object"],
            ["Spring force", "F_s", "Toward the spring’s relaxed position"],
          ],
        ),
        "Gravity acts at a distance. The other forces in the table are contact forces. They come from the electric forces between atoms at the place where two objects touch.",
        [
          "The naming test",
          "For each arrow, finish this sentence: “the force of ___ on the object.” A ball in the air has the force of Earth on the ball. There is no “force of the throw,” because the hand is no longer touching it.",
        ],
      ],
      "Name the object that does the pushing.",
    ),
    section(
      "draw",
      "Draw a free-body diagram",
      [
        "Draw a dot for the object. For each force on the object, draw one straight arrow that starts at the dot and points the way the force points. Label each arrow. Longer arrows stand for larger forces.",
        forces(
          "A box pulled to the right by a rope, on a rough floor",
          "A dot with four arrows. The normal force points up and gravity points down with the same length. Tension points right and is longer than friction, which points left.",
          [
            ["F_N", 90, 2.6],
            ["F_g", 270, 2.6],
            ["F_T", 0, 3.4],
            ["F_f", 180, 1.8],
          ],
        ),
        "The vertical arrows have the same length, so the box does not leave the floor or sink into it. The tension arrow is longer than the friction arrow, so the box speeds up to the right.",
        sort(
          "Which forces act on it?",
          "Decide whether the force belongs on the diagram of a book that slides across a table and slows down.",
          ["Draw it", "Leave it out"],
          [
            ["Gravity from Earth", 0, "Earth pulls on the book."],
            ["The normal force from the table", 0, "The table pushes up on the book."],
            ["Friction from the table", 0, "The table’s surface drags on the book."],
            [
              "The force of motion",
              1,
              "No object exerts it. The book keeps moving without any forward force.",
            ],
            ["The book’s push on the table", 1, "It acts on the table, not on the book."],
          ],
        ),
        [
          "Rules that earn points",
          "Draw forces only, never their components. Start each arrow at the dot. If two forces point the same way, draw them side by side. On the exam, extra arrows cost points.",
        ],
      ],
      "Dot, arrows, labels. No components.",
    ),
    section(
      "ramp",
      "Tilt the axes on a ramp",
      [
        "On a ramp, gravity still points straight down. The normal force points away from the ramp, at a right angle to it. Friction lies along the ramp.",
        forces(
          "A box at rest on a 30° ramp",
          "A dot on a dashed line that rises to the right at 30 degrees. Gravity points straight down. The normal force points up and to the left, at a right angle to the ramp. Friction points up the ramp.",
          [
            ["F_g", 270, 3.2],
            ["F_N", 120, 2.77, "w"],
            ["F_f", 30, 1.6, "se"],
          ],
          { surface: 30 },
        ),
        "Choose one axis along the ramp and the other at a right angle to it. Then only gravity needs components. The part along the ramp is mg sin θ, and the part into the ramp is mg cos θ.",
        [
          "Sine or cosine?",
          "Imagine a flat ramp, with θ = 0. Nothing pulls the box along it, and sin 0 = 0. So the sine goes with the part along the ramp.",
        ],
      ],
      "Along the ramp: mg sin θ. Into the ramp: mg cos θ.",
    ),
  ],
  terms: {
    Force:
      "A push or a pull of one object on another. It is a vector, measured in newtons.",
    "Free-body diagram":
      "A drawing of one object as a dot, with an arrow for each force that acts on it.",
    "Normal force":
      "The push of a surface on an object, at a right angle to the surface.",
  },
  connections: [
    {
      type: "Try it",
      title: "A lamp on two cords",
      body: "A lamp hangs at rest from two cords that make equal angles with the ceiling.",
      transferQuestion:
        "How many arrows does its free-body diagram have, and where do they point?",
      feedback:
        "Three: gravity straight down, and one tension along each cord, up and to the left and up and to the right.",
    },
  ],
  sourceIds: ["ced", "albert2", "princeton"],
});
