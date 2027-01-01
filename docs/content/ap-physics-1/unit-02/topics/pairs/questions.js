import { bank as build, question } from "../../../kit.js";

export const bank = build("2.3", [
  question(
    "twins",
    3,
    "easy",
    "A truck and a small car crash head-on. During the crash, how do the forces that they exert on each other compare?",
    [
      [
        "The truck exerts a larger force, because it has more mass.",
        "The forces are a pair, so they are equal. The car accelerates more.",
      ],
      ["The two forces have the same size.", null],
      ["The faster one exerts a larger force.", "Speed does not break the third law."],
      [
        "The car exerts a larger force, because it is damaged more.",
        "The damage shows the effect of the force, not its size.",
      ],
    ],
    "A",
    "The two forces are partners in one interaction. Equal forces on unequal masses give unequal accelerations.",
    "Are these the two ends of one interaction?",
  ),
  question(
    "find",
    3,
    "easy",
    "A cup rests on a table. Which force is the third-law partner of the gravitational force on the cup?",
    [
      [
        "The normal force of the table on the cup",
        "This also acts on the cup. Partners act on different objects.",
      ],
      [
        "The push of the cup on the table",
        "This is the partner of the table’s push on the cup.",
      ],
      [
        "The gravitational force of Earth on the table",
        "The cup is not part of this interaction.",
      ],
      ["The gravitational force of the cup on Earth", null],
    ],
    "B",
    "Swap the names in “the force of Earth on the cup.”",
    "Name both objects, and then interchange them.",
  ),
  question(
    "strings",
    3,
    "medium",
    "A light string runs over an ideal pulley between two blocks that are moving. What is true of the tension?",
    [
      ["It is the same everywhere in the string.", null],
      [
        "It equals the weight of the lighter block.",
        "Then the lighter block would not accelerate.",
      ],
      [
        "It is zero while the blocks move.",
        "The string is still pulling on both blocks.",
      ],
      [
        "It is larger on the side of the heavier block.",
        "For an ideal string and pulley, it is the same on both sides.",
      ],
    ],
    "C",
    "A massless string and an ideal pulley pass the same tension along the entire string.",
    "What does “ideal” say about the masses of the string and the pulley?",
  ),
  question(
    "twins",
    2,
    "medium",
    "An 80 kg skater pushes a 40 kg skater. While they push, the lighter one accelerates at 3 m/s². What is the size of the heavier skater’s acceleration?",
    [
      ["3 m/s²", "The forces are equal, but the masses are not."],
      ["6 m/s²", "The heavier skater accelerates less, not more."],
      ["1.5 m/s²", null],
      [
        "0 m/s²",
        "The lighter skater pushes back, so the heavier one accelerates as well.",
      ],
    ],
    "A",
    "The force is 40 × 3 = 120 N on each skater. For the heavier one, 120 ÷ 80 = 1.5 m/s².",
    "Find the force on the lighter skater first.",
  ),
  question(
    "find",
    3,
    "medium",
    "A person stands in an elevator that speeds up as it moves up. Which of the following statements is correct?",
    [
      [
        "The floor pushes the person harder than the person pushes the floor.",
        "These two are partners, so they are always equal.",
      ],
      [
        "The person pushes the floor harder than the floor pushes the person.",
        "These two are partners, so they are always equal.",
      ],
      [
        "The floor’s push on the person equals the person’s weight.",
        "The person accelerates up, so the push is larger than the weight.",
      ],
      ["The floor’s push on the person is larger than the person’s weight.", null],
    ],
    "A",
    "The net force on the person is up. The floor’s push and the weight are not partners, so they can be different.",
    "Separate the forces on the person from the partners.",
  ),
  question(
    "strings",
    3,
    "medium",
    "A heavy chain hangs at rest from a ceiling. Where is the tension in the chain greatest?",
    [
      [
        "At the bottom, because the weight collects there",
        "The bottom link has no chain below it to hold up.",
      ],
      ["At the top, because it holds the entire chain", null],
      [
        "Nowhere, because it is the same all along the chain",
        "That is true only for a string with almost no mass.",
      ],
      ["In the middle, at the center of mass", "The middle holds only the lower half."],
    ],
    "D",
    "Each link holds up everything below it. The top link holds up the most.",
    "How much chain does each link hold up?",
  ),
  question(
    "find",
    3,
    "hard",
    "A rocket in empty space, far from any planet, fires its engine and speeds up. What pushes the rocket forward?",
    [
      [
        "The empty space behind the rocket, which pushes back",
        "There is nothing there to push.",
      ],
      [
        "The engine, which pushes the rocket from the inside",
        "The engine is part of the rocket, and an object cannot push itself.",
      ],
      ["The exhaust gas, which pushes back on the rocket", null],
      [
        "Nothing, because a rocket needs no force in space",
        "Its velocity changes, so there must be a net force.",
      ],
    ],
    "B",
    "The rocket pushes the gas backward, and the gas pushes the rocket forward. The two forces are partners.",
    "What does the rocket push on?",
  ),
  question(
    "twins",
    2,
    "hard",
    "A 2 kg book falls toward Earth, whose mass is 6 × 10²⁴ kg. What is the magnitude of the gravitational force of the book on Earth?",
    [
      ["20 N, because the two forces are partners", null],
      [
        "6 × 10²⁵ N, because Earth has a huge mass",
        "This multiplies Earth’s mass by g. The two forces are equal.",
      ],
      [
        "2 N, because the book has a mass of 2 kg",
        "The mass is not the force. Multiply by g.",
      ],
      [
        "0 N, because the book is too small to pull on Earth",
        "The book pulls on Earth as hard as Earth pulls on the book.",
      ],
    ],
    "C",
    "Earth pulls the book with mg = 20 N, so the book pulls Earth with 20 N. Earth’s acceleration is much too small to notice.",
    "What is the force of Earth on the book?",
  ),
]);
