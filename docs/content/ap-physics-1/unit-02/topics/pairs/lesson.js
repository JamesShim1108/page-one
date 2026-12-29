import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "You cannot touch without being touched. Every force has a twin, and the twin acts on something else.",
  minutes: 7,
  learningGoals: [
    "2.3.A Describe the interaction of two objects with paired forces, and describe tension in strings.",
  ],
  bigIdea:
    "When A pushes B, B pushes A just as hard in the opposite direction. The two forces act on different objects, so they never cancel.",
  context:
    "A free-body diagram shows the forces on one object. This topic looks at both ends of a force.",
  sections: [
    section(
      "twins",
      "Forces come in pairs",
      [
        "If object A exerts a force on object B, then B exerts a force of the same size on A, in the opposite direction. This is Newton’s third law. It holds always: at rest, in motion, and in a crash.",
        "A mosquito hits a windshield. The windshield pushes the mosquito exactly as hard as the mosquito pushes the windshield. The results are very different because the masses are.",
        [
          "Same force, different result",
          "“Which one feels the larger force?” The answer is always neither. “Which one accelerates more?” The answer is the one with less mass.",
        ],
      ],
      "Equal in size, opposite in direction, always.",
    ),
    section(
      "find",
      "Find the partner",
      [
        "To find the partner of a force, swap the two names. The partner of “the force of Earth on the book” is “the force of the book on Earth.”",
        table(
          "A book on a table",
          ["Force", "Its partner"],
          [
            ["Earth pulls the book down", "The book pulls Earth up"],
            ["The table pushes the book up", "The book pushes the table down"],
            ["Your hand pushes the book right", "The book pushes your hand left"],
          ],
        ),
        "Gravity on the book and the normal force on the book are equal here, but they are not partners. They act on the same object, and they are different kinds of force. In an elevator that speeds up, they are not even equal.",
        sort(
          "Partners or not?",
          "Is each pair of forces a third-law pair?",
          ["Partners", "Not partners"],
          [
            [
              "Your foot pushes the ground back, and the ground pushes your foot forward.",
              0,
              "Swap the names, and you get the other force.",
            ],
            [
              "Gravity pulls a lamp down, and its cord pulls it up.",
              1,
              "Both forces act on the lamp.",
            ],
            [
              "Earth pulls the Moon, and the Moon pulls Earth.",
              0,
              "Two objects, one interaction.",
            ],
            [
              "The table pushes a cup up, and the cup pushes the table down.",
              0,
              "Swap the names, and you get the other force.",
            ],
            [
              "You push a box right, and friction pulls it left.",
              1,
              "Both forces act on the box, and they come from different objects.",
            ],
          ],
        ),
      ],
      "Swap the names to find the partner.",
    ),
    section(
      "strings",
      "Strings and pulleys",
      [
        "Tension is the pull that a string passes along. An ideal string has almost no mass and does not stretch, so its tension is the same at every point. An ideal pulley has almost no mass and no friction, so it changes only the direction of the string.",
        "A real rope has mass. In a heavy rope that hangs from a ceiling, the tension is greatest at the top, because the top has to hold all the rope below it.",
        "Forces between the parts of a system come in pairs that cancel within the system. That is why internal forces never change the motion of the center of mass.",
      ],
      "Ideal string: one tension everywhere.",
    ),
  ],
  terms: {
    "Newton’s third law":
      "If A exerts a force on B, then B exerts a force of the same size on A, in the opposite direction.",
    Tension:
      "The pull that a stretched string, rope, or cable exerts on what it is tied to.",
    "Ideal string":
      "A string with almost no mass that does not stretch, so its tension is the same everywhere.",
  },
  connections: [
    {
      type: "Classic puzzle",
      title: "The horse and the cart",
      body: "A clever horse says: “If I pull the cart, it pulls me back just as hard. So we can never move.”",
      transferQuestion: "What is wrong with the argument?",
      feedback:
        "The two forces act on different objects. The cart moves if the horse’s pull on it is larger than the friction on it. The horse moves because the ground pushes its hooves forward harder than the cart pulls it back.",
    },
  ],
  sourceIds: ["ced", "albert2", "princeton"],
});
