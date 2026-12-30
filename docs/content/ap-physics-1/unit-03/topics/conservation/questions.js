import { bank as build, question } from "../../../kit.js";

export const bank = build("3.4", [
  question(
    "mechanical",
    2,
    "easy",
    "A ball is dropped from rest from a height of 5 m. Air resistance is negligible. How fast is it just before it lands?",
    [
      ["50 m/s", "This multiplies g by the height."],
      ["10 m/s", null],
      ["100 m/s", "You found v². One more step gives v."],
      ["7.1 m/s", "This omits the 2: √(gh)."],
    ],
    "A",
    "mgh = ½mv², so v = √(2(10)(5)) = 10 m/s.",
    "All of the potential energy turns into kinetic energy.",
  ),
  question(
    "mechanical",
    3,
    "medium",
    "Three children start from rest at the top of three smooth slides. The slides have the same height and different shapes. Who is fastest at the bottom?",
    [
      [
        "The child on the steepest slide",
        "That child may arrive first, but with the same speed.",
      ],
      ["The child on the longest slide", "The length does not matter without friction."],
      ["The heaviest child", "The mass cancels."],
      ["All three have the same speed", null],
    ],
    "B",
    "The same height means that the same potential energy turns into kinetic energy for each kilogram. The shape changes only the time.",
    "What does v = √(2gh) depend on?",
  ),
  question(
    "system",
    3,
    "medium",
    "A student studies a falling rock and writes: “Gravity does work mgh on the rock, and the rock also loses potential energy mgh, so ΔK = 2mgh.” What is the error?",
    [
      ["The student counts the effect of gravity twice.", null],
      [
        "The rock gains potential energy as it falls.",
        "The potential energy of the rock–Earth system decreases.",
      ],
      ["Kinetic energy cannot come from gravity.", "It does: ΔK = mgh."],
      [
        "The work done by gravity on a falling rock is negative.",
        "The force and the motion both point down, so it is positive.",
      ],
    ],
    "D",
    "For the rock alone, gravity does work, and there is no potential energy. For the rock and Earth, there is potential energy, and no outside work.",
    "What is the system in each half of the sentence?",
  ),
  question(
    "friction",
    2,
    "medium",
    "A 2 kg block slides from rest down a rough track and drops 4 m in height. It reaches the bottom at 6 m/s. How much mechanical energy was dissipated?",
    [
      ["80 J", "This is all of the potential energy at the start."],
      ["36 J", "This is the kinetic energy at the bottom."],
      ["44 J", null],
      ["116 J", "This adds the two. Subtract them."],
    ],
    "D",
    "At the start U = 2(10)(4) = 80 J. At the end K = ½(2)(36) = 36 J. The difference is 80 − 36 = 44 J.",
    "Compare the energy at the top with the energy at the bottom.",
  ),
  question(
    "mechanical",
    2,
    "medium",
    "A 0.50 kg block is pushed against a spring with k = 200 N/m, which is squeezed by 0.10 m. The block is released on a smooth level floor. How fast does it leave the spring?",
    [
      ["4.0 m/s", "This is v². Take the square root."],
      ["1.4 m/s", "This omits one of the two factors of ½."],
      ["20 m/s", "This is the force of the spring at the start."],
      ["2.0 m/s", null],
    ],
    "B",
    "½(200)(0.10²) = 1 J = ½(0.50)v², so v² = 4.0, and v = 2.0 m/s.",
    "Set the energy of the spring equal to the kinetic energy.",
  ),
  question(
    "charts",
    3,
    "medium",
    "A block slides across a rough, level floor and stops. The system is the block and the floor. Which of the following statements about the energy is correct?",
    [
      [
        "The energy of the system is destroyed by friction.",
        "Energy is never destroyed.",
      ],
      ["The kinetic energy turns into thermal energy in the system.", null],
      [
        "The energy of the system falls to zero.",
        "The block and the floor now have more thermal energy.",
      ],
      [
        "The kinetic energy turns into potential energy.",
        "The height does not change, and friction has no potential energy.",
      ],
    ],
    "A",
    "Friction acts inside the system. The total remains the same, and the thermal energy grows as the kinetic energy falls.",
    "Feel the brakes of a bicycle after a stop. Where did the energy go?",
  ),
  question(
    "system",
    3,
    "hard",
    "A crane lifts a crate at a constant speed. The system is the crate and Earth. Is the mechanical energy of the system conserved?",
    [
      [
        "Yes, because the speed of the crate is constant.",
        "The kinetic energy is constant, but the potential energy grows.",
      ],
      [
        "Yes, because energy is always conserved.",
        "Energy as a whole is, but this system receives energy from outside.",
      ],
      ["No, because the crane does work from outside the system.", null],
      [
        "No, because gravity does negative work on the system.",
        "Gravity is internal to the crate and Earth.",
      ],
    ],
    "D",
    "K remains the same, and U grows. The additional energy comes from the crane, which is outside the system.",
    "Does K + U change? What is outside?",
  ),
  question(
    "mechanical",
    2,
    "hard",
    "A pendulum bob is pulled to the side until it is 0.45 m above its lowest point, and it is released from rest. The cord is 1.0 m long, and the bob’s mass is 2 kg. What is the tension in the cord at the lowest point?",
    [
      ["38 N", null],
      ["18 N", "This is mv²/r, the net force. The cord also has to balance the weight."],
      ["29 N", "This adds only half of the needed net force. Use v², not ½v²."],
      [
        "20 N",
        "This is the weight. The bob moves in a circle, so the cord must pull harder.",
      ],
    ],
    "D",
    "Energy: v² = 2(10)(0.45) = 9 m²/s². Then F_T − 20 = 2(9)/1.0 = 18, so F_T = 38 N.",
    "Use energy to find v², and then use the second law for a circle.",
  ),
]);
