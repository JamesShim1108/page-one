import { bank as build, question } from "../../../kit.js";

export const bank = build("5.5", [
  question(
    "three",
    1,
    "easy",
    "Which three conditions must a collision satisfy in order to produce a reaction?",
    [
      ["Pressure, volume, and temperature", "These describe a gas."],
      ["Contact, enough energy, and the correct orientation", null],
      ["A catalyst, heat, and light", "None of these is needed for every reaction."],
      ["Mass, charge, and polarity", "These are not the conditions of the model."],
    ],
    "D",
    "Most collisions fail because of the second or third condition.",
    "Meet, hit hard, and face the right way.",
  ),
  question(
    "three",
    6,
    "easy",
    "Two molecules collide with more than the activation energy, but they bounce apart unchanged. What is the best explanation?",
    [
      ["The temperature is 0 K.", "Then they would not move."],
      [
        "The reaction has no activation energy.",
        "Then almost every collision would work.",
      ],
      ["There are too few collisions.", "This collision did happen."],
      ["They hit in the incorrect orientation.", null],
    ],
    "A",
    "Energy alone is not enough.",
    "Which condition is left?",
  ),
  question(
    "distribution",
    3,
    "medium",
    "A sample of gas is heated. How does its Maxwell-Boltzmann curve change?",
    [
      ["The peak moves right and becomes lower.", null],
      [
        "The peak remains where it is and becomes higher.",
        "The number of molecules has not changed.",
      ],
      [
        "The area under the curve becomes larger.",
        "The area stands for the number of molecules.",
      ],
      ["The peak moves left and becomes higher.", "This occurs when a gas is cooled."],
    ],
    "C",
    "Energies spread out toward higher values, and the area remains the same.",
    "The average energy increases, but the number of molecules does not.",
  ),
  question(
    "distribution",
    6,
    "medium",
    "Why does a rise of 10°C often double the rate of a reaction?",
    [
      [
        "It doubles the number of collisions each second.",
        "It raises this number by only about 2%.",
      ],
      ["It lowers the activation energy by half.", "Temperature does not change Eₐ."],
      ["A much larger fraction of collisions have at least Eₐ.", null],
      [
        "It doubles the average kinetic energy.",
        "This would take a doubling of the kelvin temperature.",
      ],
    ],
    "A",
    "The tail of the energy curve grows quickly as temperature rises.",
    "Consider the tail of the curve.",
  ),
  question(
    "three",
    6,
    "medium",
    "Why does a higher concentration make a reaction faster?",
    [
      ["The particles have more energy.", "This is the effect of temperature."],
      ["The activation energy is lower.", "Concentration does not change it."],
      [
        "The particles face the right way more often.",
        "The share of good orientations is the same.",
      ],
      ["The particles collide more often.", null],
    ],
    "A",
    "More particles in each liter means more collisions each second.",
    "What changes when particles are more crowded?",
  ),
  question(
    "distribution",
    3,
    "medium",
    "On a Maxwell-Boltzmann curve, what does the area to the right of Eₐ show?",
    [
      ["The energy that the reaction releases", "This is not on the graph."],
      ["The molecules with enough energy to react", null],
      [
        "The molecules that have already reacted",
        "The graph shows energies rather than products.",
      ],
      ["The time that the reaction takes", "The graph has no time axis."],
    ],
    "D",
    "They have a kinetic energy of at least Eₐ.",
    "What is on the horizontal axis?",
  ),
  question(
    "distribution",
    6,
    "medium",
    "At the same temperature, reaction X has a higher Eₐ than reaction Y. If all else is equal, which is true?",
    [
      [
        "X is faster, because its collisions release more energy.",
        "Eₐ is energy that is needed rather than released.",
      ],
      [
        "Both have the same rate, because the temperature is the same.",
        "The fraction of good collisions differs.",
      ],
      ["X is slower, because fewer collisions have enough energy.", null],
      [
        "X has fewer collisions each second.",
        "Eₐ does not change how often particles collide.",
      ],
    ],
    "D",
    "A higher Eₐ leaves a smaller tail to its right.",
    "Move the Eₐ line to the right. What happens to the tail?",
  ),
  question(
    "three",
    6,
    "hard",
    "Two reactions have the same Eₐ, temperature, and concentrations. In one, two single atoms collide. In the other, two large molecules must meet at one small spot. Which is faster?",
    [
      ["The atoms, because any direction of collision works", null],
      [
        "The large molecules, because they are easier to hit",
        "Most of these hits are in the wrong place.",
      ],
      ["Neither, because Eₐ is the same", "Orientation matters as well."],
      [
        "The large molecules, because they are heavier",
        "Mass does not make collisions succeed.",
      ],
    ],
    "D",
    "Atoms are the same on every side, so orientation is not a problem.",
    "Which collisions can be in the incorrect orientation?",
  ),
]);
