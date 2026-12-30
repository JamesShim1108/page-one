import { bank as build, question } from "../../../kit.js";

export const bank = build("2.9", [
  question(
    "center",
    2,
    "easy",
    "A child rides on a carousel at 3 m/s, 4.5 m from the center. What is the magnitude of the child’s acceleration?",
    [
      ["0 m/s²", "The speed is steady, but the direction changes all the time."],
      ["2.0 m/s²", null],
      ["13.5 m/s²", "This multiplies the speed by the radius."],
      ["0.67 m/s²", "This omits the square on the speed."],
    ],
    "A",
    "a_c = v²/r = 9/4.5 = 2.0 m/s², toward the center.",
    "Square the speed before you divide.",
  ),
  question(
    "supply",
    3,
    "easy",
    "A car rounds a flat, level curve without skidding. Which force points toward the center of the curve?",
    [
      [
        "The centripetal force from the engine",
        "“Centripetal” describes the net force. It is not a separate one.",
      ],
      [
        "Kinetic friction from the road",
        "The tires do not slide sideways, so the friction is static.",
      ],
      ["The normal force from the road", "On a flat road it points straight up."],
      ["Static friction from the road", null],
    ],
    "B",
    "Only the road pushes sideways on the car, and the tires do not slip.",
    "Do the tires slide sideways?",
  ),
  question(
    "supply",
    3,
    "medium",
    "A ball on a string moves in a circle on a smooth table. The string breaks. What path does the ball follow, seen from above?",
    [
      ["A straight line along the tangent of the circle", null],
      [
        "A spiral that slowly moves outward",
        "Without the string, no force bends the path at all.",
      ],
      [
        "The same circle for a short time",
        "A circle needs a force toward the center, and it is gone.",
      ],
      ["Straight outward, away from the center", "No force pushes the ball outward."],
    ],
    "D",
    "With no net force, the ball keeps the velocity that it has when the string breaks. That velocity is along the tangent.",
    "In which direction is the ball moving when the string breaks?",
  ),
  question(
    "loop",
    2,
    "medium",
    "What is the minimum speed at which a car can pass through the top of a circular loop with a radius of 10 m and remain on the track?",
    [
      ["100 m/s", "This is v². Take the square root."],
      ["14 m/s", "This is √(2gr), the speed after a fall of 10 m."],
      ["10 m/s", null],
      ["1.0 m/s", "This divides g by r before the root."],
    ],
    "D",
    "At the least speed, gravity alone turns the car: mg = mv²/r. Therefore, v = √(10 × 10) = 10 m/s.",
    "What is the normal force at the least possible speed?",
  ),
  question(
    "loop",
    2,
    "medium",
    "A 50 kg person rides through the bottom of a circular dip with a radius of 20 m at 10 m/s. How large is the normal force on the person?",
    [
      ["250 N", "This is mv²/r, the net force. The seat also has to balance the weight."],
      [
        "500 N",
        "This is the weight. The person accelerates upward, so the seat pushes harder.",
      ],
      ["300 N", "Check the size of mv²/r: 50 × 100 ÷ 20."],
      ["750 N", null],
    ],
    "B",
    "F_N − mg = mv²/r. Therefore, F_N = 500 + 50(100)/20 = 750 N.",
    "At the bottom, the center is above the person.",
  ),
  question(
    "orbits",
    2,
    "medium",
    "Satellite B orbits Earth in a circle with 4 times the radius of the orbit of satellite A. How does the period of B compare with the period of A?",
    [
      ["4 times as long", "The period also depends on the speed, which is lower for B."],
      ["8 times as long", null],
      ["64 times as long", "This is the factor for T². Take the square root."],
      ["16 times as long", "T² grows with r³, not with r⁴."],
    ],
    "A",
    "T² is proportional to r³. 4³ = 64, and √64 = 8.",
    "Find the factor for T² first.",
  ),
  question(
    "orbits",
    3,
    "medium",
    "Two satellites move in the same circular orbit. One has twice the mass of the other. How do their speeds compare?",
    [
      [
        "The heavier one is faster, because gravity pulls it harder.",
        "The pull is twice as large, but so is the mass that it must turn.",
      ],
      [
        "The heavier one is slower, because it is harder to move.",
        "The pull on it is also twice as large.",
      ],
      ["They have the same speed, because the mass cancels.", null],
      [
        "The heavier one is √2 times as fast.",
        "The satellite’s mass cancels, so no factor is left.",
      ],
    ],
    "B",
    "GMm/r² = mv²/r gives v = √(GM/r). The mass of the satellite is not in it.",
    "Write the second law for the satellite, and look for m.",
  ),
  question(
    "center",
    3,
    "hard",
    "A car on a circular track is speeding up. Which of the following statements describes its acceleration?",
    [
      ["It points partly toward the center and partly forward.", null],
      [
        "It points exactly forward, along the track.",
        "The direction of motion changes too, so there is a part toward the center.",
      ],
      [
        "It points exactly away from the center.",
        "No part of the acceleration points outward.",
      ],
      ["It points exactly toward the center.", "That is true only at a constant speed."],
    ],
    "C",
    "The part toward the center turns the car, and the tangential part speeds it up. The total is their vector sum.",
    "The velocity changes in two ways. Which part goes with each?",
  ),
]);
