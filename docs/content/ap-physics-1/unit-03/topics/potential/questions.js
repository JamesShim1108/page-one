import { bank as build, question } from "../../../kit.js";

export const bank = build("3.3", [
  question(
    "height",
    2,
    "easy",
    "A 2 kg bag is lifted 1.5 m. By how much does the potential energy of the bag–Earth system increase?",
    [
      ["3 J", "This omits g."],
      ["30 J", null],
      ["13 J", "This divides the weight by the height."],
      ["20 J", "This is the weight of the bag in newtons."],
    ],
    "A",
    "ΔU_g = mgΔh = 2(10)(1.5) = 30 J.",
    "Multiply the weight by the change in height.",
  ),
  question(
    "spring",
    2,
    "easy",
    "A spring with k = 400 N/m is squeezed by 0.10 m. How much energy does it store?",
    [
      ["40 J", "This is the force, kx = 40 N."],
      ["4 J", "This omits the ½."],
      ["20 J", "This omits the square on x."],
      ["2 J", null],
    ],
    "B",
    "U_s = ½(400)(0.10²) = 2 J.",
    "Square the 0.10 first.",
  ),
  question(
    "store",
    3,
    "medium",
    "Why is it more exact to say “the potential energy of the ball–Earth system” than “the potential energy of the ball”?",
    [
      ["The energy comes from their interaction, which takes two objects.", null],
      [
        "The ball has potential energy only while it touches Earth.",
        "A ball in the air has more of it.",
      ],
      [
        "The potential energy is stored inside Earth.",
        "It belongs to the arrangement, not to one of the two.",
      ],
      [
        "Earth has almost all of the kinetic energy.",
        "The ball has nearly all of it, and the question concerns potential energy.",
      ],
    ],
    "D",
    "Potential energy depends on the positions of objects that exert forces on each other. One object alone has none.",
    "What would the ball’s potential energy be if Earth were not there?",
  ),
  question(
    "store",
    3,
    "easy",
    "Which force has an associated potential energy?",
    [
      [
        "Friction between a box and a floor",
        "Its work depends on the path, and the energy cannot be recovered.",
      ],
      ["Air resistance on a falling leaf", "It is nonconservative."],
      ["The force of an ideal spring on a block", null],
      [
        "The push of your hand on a door",
        "Your push does not depend only on the door’s position.",
      ],
    ],
    "D",
    "Only conservative forces have a potential energy. An ideal spring returns all the energy that it stores.",
    "Which of the following forces returns the energy that is put in?",
  ),
  question(
    "spring",
    2,
    "medium",
    "A toy launcher’s spring stores 3 J when it is squeezed by 2 cm. How much does it store when it is squeezed by 6 cm?",
    [
      ["9 J", "The energy depends on the square of the compression."],
      ["18 J", "This doubles 9 J. Square the factor of 3."],
      ["1 J", "A larger compression stores more, not less."],
      ["27 J", null],
    ],
    "A",
    "6 cm is 3 times 2 cm, and 3² = 9. Therefore, the energy is 9 × 3 = 27 J.",
    "By what factor does x² grow?",
  ),
  question(
    "height",
    3,
    "medium",
    "Student 1 takes the floor as the zero of height, and student 2 takes the tabletop. A ball falls from the table to the floor. On which quantity do the two students agree?",
    [
      [
        "The potential energy when the ball is on the table",
        "Student 2 calls it zero, and student 1 does not.",
      ],
      ["The change in potential energy during the fall", null],
      [
        "Nothing, because the zero is different",
        "The change does not depend on the zero.",
      ],
      [
        "The potential energy when the ball is on the floor",
        "Student 1 calls it zero, and student 2 says that it is negative.",
      ],
    ],
    "D",
    "Both find ΔU = −mgh, where h is the height of the table. Only changes have a physical meaning.",
    "Subtract the two values for each student.",
  ),
  question(
    "far",
    3,
    "hard",
    "A spacecraft moves away from a planet, very far from any other object. What happens to the gravitational potential energy of the spacecraft and the planet, with U = 0 at an infinite distance?",
    [
      [
        "It is positive, and it falls toward zero.",
        "With this zero, the energy of two masses that attract is negative.",
      ],
      [
        "It is negative, and it becomes more negative.",
        "That occurs when the two come closer.",
      ],
      ["It is negative, and it rises toward zero.", null],
      [
        "It is always zero in empty space.",
        "Gravity still acts, so the energy is zero only at an infinite distance.",
      ],
    ],
    "A",
    "U = −Gm₁m₂/r. As r grows, the fraction becomes smaller, so U comes closer to zero from below.",
    "Put a larger r into U = −Gm₁m₂/r.",
  ),
  question(
    "far",
    2,
    "hard",
    "Three equal masses sit at the corners of a triangle with equal sides. One pair by itself has the potential energy −U₀. What is the total potential energy of the three?",
    [
      ["−3U₀", null],
      ["−2U₀", "There is one more pair. Name them: 1–2, 1–3, and 2–3."],
      ["−9U₀", "This squares the number of masses."],
      ["−U₀", "This counts only one pair."],
    ],
    "B",
    "Three masses form three pairs, each with −U₀.",
    "Count the pairs.",
  ),
]);
