import { bank as build, question, stimulus, table } from "../../../kit.js";

const hill = stimulus(
  table(
    "Energies for an elementary reaction (made up for practice)",
    ["Point", "Energy (kJ/mol)"],
    [
      ["Reactants", "30"],
      ["Transition state", "115"],
      ["Products", "55"],
    ],
  ),
);

export const bank = build("5.6", [
  question(
    "parts",
    5,
    "easy",
    "What is the activation energy of the forward reaction?",
    [
      ["115 kJ/mol", "Subtract the energy of the reactants."],
      ["85 kJ/mol", null],
      ["25 kJ/mol", "This is the overall change."],
      ["60 kJ/mol", "This is for the reverse reaction."],
    ],
    "A",
    "115 − 30 = 85 kJ/mol.",
    "Top minus start.",
    hill,
  ),
  question(
    "parts",
    5,
    "easy",
    "What is the overall energy change, and what does its sign mean?",
    [
      [
        "−25 kJ/mol, and energy is released",
        "The products are higher than the reactants.",
      ],
      ["+85 kJ/mol, and energy is absorbed", "This is the activation energy."],
      ["−60 kJ/mol, and energy is released", "This compares the wrong points."],
      ["+25 kJ/mol, and energy is absorbed", null],
    ],
    "B",
    "55 − 30 = +25 kJ/mol. The products have more energy.",
    "Products minus reactants.",
    hill,
  ),
  question(
    "parts",
    5,
    "medium",
    "What is the activation energy of the reverse reaction?",
    [
      ["60 kJ/mol", null],
      ["25 kJ/mol", "This is the overall change."],
      ["140 kJ/mol", "Subtract. Do not add."],
      ["85 kJ/mol", "This is for the forward reaction."],
    ],
    "C",
    "115 − 55 = 60 kJ/mol. The reverse reaction starts at the products.",
    "Where does the reverse reaction start?",
    hill,
  ),
  question(
    "transition",
    1,
    "easy",
    "What is true of the transition state?",
    [
      ["It is a stable product that you can collect.", "It lasts for only an instant."],
      ["It has the lowest energy on the path.", "It has the highest."],
      ["Its bonds are partly broken and partly formed.", null],
      ["Every collision reaches it.", "Most do not have enough energy."],
    ],
    "A",
    "It is the arrangement at the top of the energy profile.",
    "What is happening to the bonds at the top of the hill?",
  ),
  question(
    "speed",
    6,
    "medium",
    "Reaction P releases 300 kJ/mol and has Eₐ = 150 kJ/mol. Reaction Q releases 20 kJ/mol and has Eₐ = 40 kJ/mol. At the same temperature, which is probably faster?",
    [
      [
        "P, because it releases more energy",
        "The energy released does not set the speed.",
      ],
      ["P, because its Eₐ is larger", "A larger Eₐ makes a reaction slower."],
      ["Neither, because the temperature is the same", "The activation energies differ."],
      ["Q, because its Eₐ is smaller", null],
    ],
    "A",
    "More collisions have at least 40 kJ/mol than 150 kJ/mol.",
    "Which number is about speed?",
  ),
  question(
    "speed",
    6,
    "medium",
    "What does a higher temperature change on a reaction energy profile?",
    [
      ["It lowers the peak.", "A catalyst gives a lower peak. Heat does not."],
      ["Nothing. More collisions can get over the peak.", null],
      ["It raises the reactants to the top.", "The profile shows potential energy."],
      ["It raises the products.", "The profile remains the same."],
    ],
    "C",
    "Temperature changes the energies of the collisions rather than the height of the hill.",
    "Does heat change the hill or the hikers?",
  ),
  question(
    "parts",
    5,
    "medium",
    "A reaction has Eₐ(forward) = 50 kJ/mol and ΔE = −120 kJ/mol. What is Eₐ(reverse)?",
    [
      [
        "70 kJ/mol",
        "The reverse reaction starts below the reactants, so its climb is longer.",
      ],
      ["120 kJ/mol", "This is only the size of ΔE."],
      ["170 kJ/mol", null],
      ["−50 kJ/mol", "An activation energy here is positive."],
    ],
    "B",
    "50 − Eₐ(reverse) = −120, so Eₐ(reverse) = 170 kJ/mol.",
    "Sketch the profile, and climb from the right side.",
  ),
  question(
    "speed",
    6,
    "hard",
    "Two reactions have the same rate at 300 K. Both are heated to 320 K, and reaction R speeds up more than reaction S. What does this demonstrate?",
    [
      ["R has a larger Eₐ than S.", null],
      ["R releases more energy than S.", "ΔE does not decide this."],
      ["R has a catalyst, and S does not.", "The data do not show this."],
      [
        "R has a smaller Eₐ than S.",
        "A small Eₐ makes the rate less sensitive to temperature.",
      ],
    ],
    "D",
    "The larger the activation energy, the more a rise in temperature helps.",
    "The Arrhenius equation links k, Eₐ, and temperature.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "transition",
    1,
    "medium",
    "Two particles collide and reach the transition state. What can happen next?",
    [
      [
        "They stay there as a stable substance that can be collected.",
        "The transition state lasts for only an instant.",
      ],
      [
        "They need more energy from a catalyst before anything happens.",
        "From the top of the hill, both directions lead down in energy.",
      ],
      ["They can form products or go back to the reactants.", null],
      [
        "They must form products, because they have passed the activation energy.",
        "Reaching the top does not guarantee products.",
      ],
    ],
    "D",
    "At the top of the energy profile, bonds are partly broken and partly formed, and the particles can go either way.",
    "Picture a ball at the top of a hill.",
    { bookOnly: true },
  ),
]);
