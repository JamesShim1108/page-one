import { bank as build, question } from "../../../kit.js";

export const bank = build("3.5", [
  question(
    "energy-and-speed",
    4,
    "easy",
    "Samples of He, O₂, and Xe are at the same temperature. Which has the greatest average kinetic energy?",
    [
      ["Only He", "Its atoms are the fastest, but their average energy is the same."],
      ["All equal", null],
      ["Only O₂", "Average kinetic energy depends only on temperature."],
      ["Only Xe", "Its atoms are the heaviest, but they move more slowly."],
    ],
    "A",
    "Average kinetic energy is proportional to the kelvin temperature, whatever the gas.",
    "The question asks about energy. If it asked about speed, the answer would be He.",
  ),
  question(
    "the-theory",
    4,
    "easy",
    "According to the kinetic molecular theory, what causes the pressure of a gas?",
    [
      ["The weight of the gas particles", "Weight has almost no effect in a container."],
      [
        "Attractions between particles",
        "An ideal gas has no attractions between particles.",
      ],
      ["Growth of the particles when heated", "Particles do not change size."],
      ["Collisions of particles with the walls", null],
    ],
    "B",
    "Each collision pushes on the wall, and many collisions together make a steady pressure.",
    "Think of motion rather than of forces between particles.",
  ),
  question(
    "energy-and-speed",
    4,
    "easy",
    "At 300 K, which gas has the greatest average speed?",
    [
      ["H₂", null],
      ["N₂", "Its molar mass is 28 g/mol."],
      ["O₂", "Its molar mass is 32 g/mol."],
      ["CO₂", "It has the largest molar mass here, so its molecules are the slowest."],
    ],
    "D",
    "All four have the same average kinetic energy, so the lightest molecules move fastest.",
    "In KE = ½mv², a smaller mass needs a greater speed for the same energy.",
  ),
  question(
    "the-distribution",
    3,
    "medium",
    "How does the Maxwell-Boltzmann curve of a gas change when the gas is heated?",
    [
      [
        "The peak is higher and farther right.",
        "If the peak moved right and up, the area would grow, but the number of particles is the same.",
      ],
      ["The peak is higher and farther left.", "This occurs when a gas is cooled."],
      ["The peak is lower and farther right.", null],
      [
        "The peak remains in place, and the area grows.",
        "The area remains the same, and the peak moves.",
      ],
    ],
    "A",
    "Speeds increase and spread out, so the curve becomes wider and lower as it moves right.",
    "Keep the area constant. A wider curve must be lower.",
  ),
  question(
    "the-theory",
    6,
    "medium",
    "A gas is compressed to half its volume at a constant temperature. Why does the pressure double?",
    [
      [
        "Particles move twice as fast.",
        "The temperature is constant, so the average speed is constant.",
      ],
      ["Particles hit the walls twice as often.", null],
      [
        "Particles hit the walls twice as hard.",
        "The force of each collision depends on speed, which has not changed.",
      ],
      [
        "Particles begin to repel each other.",
        "Repulsion does not explain the behavior of an ideal gas.",
      ],
    ],
    "C",
    "The same particles are in half the space, so they reach the walls twice as often.",
    "Determine whether the temperature changed. If it did not, speed and force remain the same.",
  ),
  question(
    "energy-and-speed",
    5,
    "medium",
    "A sample of gas is heated from 200 K to 600 K. By what factor does its average kinetic energy change?",
    [
      ["It increases by a factor of 3.", null],
      [
        "It increases by a factor of 9.",
        "This squares the ratio. Energy is proportional to T rather than to T².",
      ],
      ["It increases by a factor of √3.", "This is the change in speed."],
      ["It does not change.", "Average kinetic energy rises with temperature."],
    ],
    "C",
    "Average kinetic energy is proportional to the kelvin temperature, and 600/200 = 3.",
    "Energy corresponds to T. Speed corresponds to the square root of T, because KE = ½mv².",
  ),
  question(
    "energy-and-speed",
    5,
    "hard",
    "At the same temperature, how does the average speed of He atoms (4 g/mol) compare with that of CH₄ molecules (16 g/mol)?",
    [
      [
        "He atoms are 4 times as fast.",
        "This is the ratio of the masses. Speed is squared in KE = ½mv².",
      ],
      ["The speeds are equal.", "The energies are equal, but the masses are not."],
      ["He atoms are half as fast.", "Lighter particles move faster."],
      ["He atoms are 2 times as fast.", null],
    ],
    "A",
    "With equal energies, ½(4)v² = ½(16)u², so v² = 4u² and v = 2u.",
    "Take the square root of the mass ratio.",
  ),
  question(
    "the-distribution",
    3,
    "hard",
    "Two Maxwell-Boltzmann curves are drawn for the same number of particles at the same temperature. Curve 1 has a tall, narrow peak at a low speed. Curve 2 has a low, wide peak at a high speed. Which pair of gases fits?",
    [
      [
        "Curve 1 is Ne, and curve 2 is Ar.",
        "Ar is heavier, so its curve would be the narrow one at lower speeds.",
      ],
      [
        "Curve 1 is He, and curve 2 is Kr.",
        "He is much lighter, so its curve is wide and at high speeds.",
      ],
      ["Curve 1 is Kr, and curve 2 is He.", null],
      ["Both curves are Ar.", "The same gas at the same temperature has one curve."],
    ],
    "B",
    "At one temperature, heavier particles are slower and have a narrower range of speeds.",
    "Tall, narrow, and to the left means heavy. Low, wide, and to the right means light.",
  ),
]);
