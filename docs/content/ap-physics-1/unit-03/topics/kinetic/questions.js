import { bank as build, question, stimulus, table } from "../../../kit.js";

export const bank = build("3.1", [
  question(
    "formula",
    2,
    "easy",
    "What is the kinetic energy of a 4 kg ball that moves at 5 m/s?",
    [
      ["20 J", "This is mv, the momentum. Square the speed and take half."],
      ["50 J", null],
      ["10 J", "This takes half of mv. The speed has to be squared."],
      ["100 J", "This leaves out the ½."],
    ],
    "A",
    "K = ½(4)(5²) = 50 J.",
    "Square the speed before you multiply.",
  ),
  question(
    "formula",
    2,
    "medium",
    "A car speeds up from 10 m/s to 30 m/s. By what factor does its kinetic energy grow?",
    [
      ["3", "The speed triples, but the energy depends on the square of the speed."],
      ["6", "This doubles the factor of 3. Square it."],
      ["20", "This is the change in speed, not a ratio."],
      ["9", null],
    ],
    "A",
    "K is proportional to v², and 3² = 9.",
    "What happens to v² when v triples?",
  ),
  question(
    "scalar",
    3,
    "easy",
    "Two identical carts move toward each other at the same speed. Each has the kinetic energy K. What is the total kinetic energy of the pair?",
    [
      ["2K, because energy has no direction", null],
      ["K, because one of the two is negative", "Kinetic energy is never negative."],
      [
        "It cannot be found without the direction.",
        "The direction does not matter for a scalar.",
      ],
      [
        "0, because the velocities cancel",
        "Velocities are vectors and can cancel. Energies cannot.",
      ],
    ],
    "B",
    "Kinetic energy is a scalar that is never negative, so the two amounts add.",
    "Does a square ever come out negative?",
  ),
  question(
    "formula",
    2,
    "medium",
    "Object X has twice the mass of object Y. Both have the same kinetic energy. How does the speed of X compare with the speed of Y?",
    [
      [
        "X is 2 times as fast.",
        "The heavier object must be slower to have the same energy.",
      ],
      [
        "X is ½ as fast.",
        "Then ½mv² would be only half as large for X. Remember the square.",
      ],
      ["X is about 0.71 times as fast.", null],
      ["They have the same speed.", "Then X would have twice the energy."],
    ],
    "D",
    "2m·v_X² = m·v_Y² gives v_X = v_Y/√2, or about 0.71 v_Y.",
    "Set the two kinetic energies equal, and solve for the ratio of the speeds.",
  ),
  question(
    "scalar",
    3,
    "medium",
    "A passenger walks to the front of a moving train. Why do a person on the train and a person on the ground find different values for the passenger’s kinetic energy?",
    [
      [
        "One of them has made an error, because energy is conserved.",
        "Conserved means constant in time. It does not mean the same in all frames.",
      ],
      [
        "The passenger’s mass is different in the two frames.",
        "The mass is the same in this course.",
      ],
      [
        "Kinetic energy depends on the direction of motion.",
        "It depends only on the speed.",
      ],
      ["They measure different speeds for the passenger.", null],
    ],
    "A",
    "K = ½mv², and the speed depends on the reference frame.",
    "Which quantity in ½mv² depends on the observer?",
  ),
  question(
    "formula",
    2,
    "medium",
    "A 0.20 kg ball has a kinetic energy of 40 J. What is its speed?",
    [
      ["400 m/s", "This value is the square of the speed."],
      ["20 m/s", null],
      ["200 m/s", "This divides the energy by the mass and stops."],
      ["14 m/s", "Do not drop the ½ from ½mv²."],
    ],
    "D",
    "40 = ½(0.20)v², so v² = 400, and v = 20 m/s.",
    "Solve for v² first.",
  ),
  question(
    "formula",
    3,
    "hard",
    "A student wants a straight-line graph from these data. What should she plot against the kinetic energy, and what is the slope of K against that quantity?",
    [
      [
        "The speed, with a slope equal to half of the mass",
        "K against v is a curve, because v is squared.",
      ],
      [
        "The speed, with a slope equal to the momentum",
        "K against v is a curve, because v is squared.",
      ],
      ["The square of the speed, with a slope equal to half of the mass", null],
      [
        "The square of the speed, with a slope equal to the mass",
        "The axis is right. Look at the ½ in the equation.",
      ],
    ],
    "A",
    "K = (½m)v² is a straight line in v², with the slope ½m = 0.40 kg.",
    "Which power of the speed is in the equation?",
    stimulus(
      table(
        "Kinetic energy of a cart at different speeds",
        ["Speed (m/s)", "Kinetic energy (J)"],
        [
          ["1.0", "0.40"],
          ["2.0", "1.6"],
          ["3.0", "3.6"],
          ["4.0", "6.4"],
        ],
      ),
    ),
  ),
  question(
    "scalar",
    3,
    "hard",
    "A cart with kinetic energy K hits a wall and bounces back at half of its speed. What is its kinetic energy after the bounce?",
    [
      ["K/4", null],
      ["K/2", "Half the speed does not give half the energy."],
      ["−K/4", "The size is right. The change of direction does not make it negative."],
      ["−K/2", "Kinetic energy is never negative, and the speed is squared."],
    ],
    "C",
    "(½)² = ¼. The direction does not matter.",
    "Square the factor, and then think about the sign.",
  ),
]);
