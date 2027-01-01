import { bank as build, question } from "../../../kit.js";

export const bank = build("1.1", [
  question(
    "kinds",
    3,
    "easy",
    "Which of the following is a vector?",
    [
      ["A mass of 3 kg", "Mass has a size and no direction."],
      ["A displacement of 6 m to the west", null],
      ["A time of 4 s", "Time does not point anywhere in space."],
      ["A speed of 12 m/s", "Speed is only the magnitude of a velocity."],
    ],
    "D",
    "A vector has a size and a direction, and “to the west” is a direction.",
    "Identify the one that says which way.",
  ),
  question(
    "signs",
    2,
    "easy",
    "Right is positive. A dog runs 12 m to the right and then 7 m to the left. What is its displacement?",
    [
      ["+19 m", "This adds the two distances and ignores the turn."],
      [
        "−5 m",
        "The dog ends to the right of its starting point, so the sign is positive.",
      ],
      [
        "−19 m",
        "Neither the size nor the sign fits: the second part undoes some of the first.",
      ],
      ["+5 m", null],
    ],
    "A",
    "(+12) + (−7) = +5 m. The dog ends 5 m to the right of where it started.",
    "Did the dog end up 19 m from where it started?",
  ),
  question(
    "signs",
    3,
    "medium",
    "Up is positive. Ball A has a velocity of −14 m/s, and ball B has a velocity of +9 m/s. Which of the following statements is correct?",
    [
      ["Ball A is faster, and it is moving down.", null],
      [
        "Ball A is slowing down, because its velocity is negative.",
        "You need the acceleration to know whether a ball slows down.",
      ],
      [
        "The balls have the same speed in opposite directions.",
        "The directions are opposite, but 14 is not 9.",
      ],
      [
        "Ball B is faster, because +9 is greater than −14.",
        "The sign only gives the direction. Compare 14 with 9.",
      ],
    ],
    "D",
    "The speeds are 14 m/s and 9 m/s. The minus sign says that ball A moves down.",
    "What does the minus sign indicate, and what does the number indicate?",
  ),
  question(
    "arrows",
    1,
    "easy",
    "Vector P is drawn as an arrow 4 cm long that points left, and it stands for 20 m/s. Using the same scale, how should a velocity of 30 m/s to the right be drawn?",
    [
      ["An arrow 4 cm long that points right", "The length must grow with the speed."],
      [
        "An arrow 6 cm long that points left",
        "The length is correct, but this arrow points in the wrong direction.",
      ],
      ["An arrow 6 cm long that points right", null],
      [
        "An arrow 14 cm long that points right",
        "The scale is 5 m/s for each centimeter, so lengths multiply. They do not add.",
      ],
    ],
    "B",
    "Each centimeter stands for 20 ÷ 4 = 5 m/s. Therefore, 30 m/s needs 30 ÷ 5 = 6 cm, and the arrow points right.",
    "Check both the length and the way it points.",
  ),
  question(
    "signs",
    2,
    "medium",
    "East is positive. A drone flies +40 m, −65 m, and then +10 m. What are its displacement and the distance that it flew?",
    [
      [
        "Displacement +15 m, distance 115 m",
        "The distance is correct. Add the displacements again: 40 − 65 + 10.",
      ],
      [
        "Displacement −15 m, distance 15 m",
        "This gives the magnitude of the displacement as the distance.",
      ],
      [
        "Displacement 115 m, distance −15 m",
        "The two are switched. A distance is never negative.",
      ],
      ["Displacement −15 m, distance 115 m", null],
    ],
    "C",
    "40 − 65 + 10 = −15 m. The distance is 40 + 65 + 10 = 115 m.",
    "One of the two can be negative, and the other cannot.",
  ),
  question(
    "signs",
    3,
    "medium",
    "A student chooses up as positive and writes +15 m/s for a ball that is thrown up. Later in the same problem, she writes +10 m/s² for the acceleration due to gravity. What is the error?",
    [
      [
        "The first velocity should be negative, because gravity pulls the ball down.",
        "The sign of a velocity shows the direction of motion, which is up.",
      ],
      ["The acceleration should be −10 m/s², because it points down.", null],
      [
        "Both signs should be positive only while the ball is rising.",
        "The choice of direction holds for the entire problem.",
      ],
      [
        "There is no error, because gravity always has a positive sign.",
        "The sign depends on the direction that she chose as positive.",
      ],
    ],
    "A",
    "Once up is positive, everything that points down is negative. Gravity points down during the entire flight.",
    "Which way does each of the two vectors point?",
  ),
  question(
    "kinds",
    3,
    "medium",
    "A car travels around a circular track at a constant 40 m/s and returns to its starting point. Which of the following quantities is not zero for the full lap?",
    [
      [
        "Its displacement",
        "It starts and ends at the same point, so its displacement is zero.",
      ],
      ["The change in its speed", "The speed is a steady 40 m/s."],
      ["The distance that it traveled", null],
      [
        "The change in its velocity from start to finish",
        "It returns with the same speed in the same direction, so the change is zero.",
      ],
    ],
    "B",
    "Distance includes the entire path, so it equals the length of the track.",
    "Which quantity cares about the path?",
  ),
  question(
    "signs",
    2,
    "hard",
    "Vectors F and G lie along one line. F has a magnitude of 8 and G has a magnitude of 5. What are the only two possible magnitudes of F + G?",
    [
      ["3 and 13", null],
      ["8 and 5", "These are the magnitudes of the two vectors by themselves."],
      ["−3 and 13", "A magnitude is never negative."],
      ["0 and 13", "The sum is 0 only if the two have the same size."],
    ],
    "D",
    "If they point the same way, the sum is 8 + 5 = 13. If they point in opposite ways, it is 8 − 5 = 3.",
    "Along one line they can point the same way or in opposite ways.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "arrows",
    1,
    "easy",
    "In a diagram, 1 cm stands for 5 m/s. Which velocity does an arrow 3 cm long that points up show?",
    [
      ["15 m/s down", "The tip of the arrow shows the direction, and it points up."],
      ["3 m/s up", "This reads the length of the arrow without using the scale."],
      ["15 m/s up", null],
      ["1.7 m/s up", "This divides 5 by 3. Each centimeter adds 5 m/s."],
    ],
    "A",
    "The length gives 3 × 5 = 15 m/s, and the tip gives the direction.",
    "Use the scale for the size and the tip for the direction.",
    { bookOnly: true },
  ),
]);
