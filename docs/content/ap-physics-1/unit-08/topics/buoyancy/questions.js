import { bank as build, question } from "../../../kit.js";

export const bank = build("8.3", [
  question(
    "source",
    2,
    "easy",
    "A block with a volume of 0.0030 m³ is held completely under water. What is the buoyant force on it?",
    [
      ["3.0 N", "This is the mass of the water, 3.0 kg. Find its weight."],
      ["30 N", null],
      [
        "It cannot be found without the mass of the block.",
        "The buoyant force depends on the fluid and the volume.",
      ],
      ["300 N", "Check the zeros: 1,000 × 0.0030 × 10."],
    ],
    "A",
    "F_B = ρ_fluid Vg = 1,000(0.0030)(10) = 30 N.",
    "What is the weight of the water that the block pushes aside?",
  ),
  question(
    "float",
    3,
    "easy",
    "A log with a weight of 500 N floats at rest in a lake. How large is the buoyant force on it?",
    [
      [
        "More than 500 N, because it floats",
        "Then the log would speed up out of the water.",
      ],
      [
        "Less than 500 N, because part of it is above the water",
        "Then the log would sink deeper.",
      ],
      [
        "It depends on the volume of the log.",
        "For a floating object at rest, the balance of forces is enough.",
      ],
      ["Exactly 500 N, because it is at rest", null],
    ],
    "B",
    "The net force on the log is zero, so the buoyant force balances its weight.",
    "What does “at rest” say about the forces?",
  ),
  question(
    "source",
    3,
    "easy",
    "Why does a fluid push up on an object that is under its surface?",
    [
      ["The pressure is greater at the bottom of the object than at its top.", null],
      ["Gravity pulls the object up in a fluid.", "Gravity always pulls down."],
      [
        "The fluid at the top of the object is denser.",
        "An ideal fluid has the same density everywhere.",
      ],
      [
        "The fluid is lighter than the object.",
        "A fluid pushes up on heavy objects as well.",
      ],
    ],
    "D",
    "The bottom is deeper, so the push up on it is greater than the push down on the top.",
    "How does pressure change with depth?",
  ),
  question(
    "float",
    2,
    "medium",
    "A plastic block has a density of 600 kg/m³. It floats in water. What part of its volume is above the surface?",
    [
      ["60%", "This is the part under the surface."],
      ["6%", "Compare 600 with 1,000, not with 10,000."],
      ["40%", null],
      [
        "None, because it floats just under the surface",
        "That would need the density of water.",
      ],
    ],
    "D",
    "The part under water is 600/1,000 = 60%, so 40% is above.",
    "Find the part under the surface first.",
  ),
  question(
    "apparent",
    2,
    "medium",
    "A stone weighs 50 N in air. A spring scale shows 30 N when the stone hangs completely under water. What is the volume of the stone?",
    [
      ["0.0030 m³", "This uses the reading in water as the buoyant force."],
      ["0.0050 m³", "This uses the weight in air."],
      ["0.020 m³", "Divide the buoyant force by ρg = 10,000 N/m³."],
      ["0.0020 m³", null],
    ],
    "A",
    "F_B = 50 − 30 = 20 N, and V = 20/(1,000 · 10) = 0.0020 m³.",
    "How much does the water help to hold the stone?",
  ),
  question(
    "source",
    3,
    "medium",
    "A lead ball and an aluminum ball have the same volume. Both lie on the bottom of a pool, completely under water. Which one has the larger buoyant force on it?",
    [
      [
        "The lead ball, because it is heavier",
        "The buoyant force does not depend on the weight of the ball.",
      ],
      ["Neither, because they push aside the same amount of water", null],
      [
        "Neither, because balls that sink have no buoyant force",
        "The water pushes up on them. It is just not enough to lift them.",
      ],
      [
        "The aluminum ball, because it is less dense",
        "Use the density of the fluid, not that of the ball.",
      ],
    ],
    "D",
    "F_B = ρ_fluid Vg. The fluid and the volume are the same.",
    "Which density belongs in the formula?",
  ),
  question(
    "float",
    3,
    "medium",
    "A ship sails from a river of fresh water into the salty sea. What happens?",
    [
      [
        "The ship sinks a little deeper, because sea water is denser.",
        "In a denser fluid, less volume is needed.",
      ],
      [
        "The buoyant force on the ship grows, and the ship rises.",
        "It does rise slightly, but it still floats, so the buoyant force still equals its weight.",
      ],
      ["The ship rises a little, and the buoyant force remains the same.", null],
      [
        "Nothing changes, because the weight of the ship is the same.",
        "The buoyant force is the same, but the volume under water is not.",
      ],
    ],
    "A",
    "F_B = mg in both cases. With a larger ρ_fluid, a smaller volume gives the same force.",
    "Which quantity has to remain the same for a floating ship?",
  ),
  question(
    "apparent",
    2,
    "hard",
    "A ball with a volume of 0.0010 m³ and a mass of 0.60 kg is held under water by a string that is tied to the bottom. What is the tension in the string?",
    [
      ["4 N", null],
      ["10 N", "This is the buoyant force. The weight helps the string."],
      ["16 N", "This adds the two forces. They point in opposite directions."],
      ["6 N", "This is the weight of the ball."],
    ],
    "D",
    "F_B = 1,000(0.0010)(10) = 10 N up. The weight, 6 N, and the tension point down: F_T = 10 − 6 = 4 N.",
    "Draw the three forces on the ball.",
  ),
]);
