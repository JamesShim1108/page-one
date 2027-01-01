import { bank as build, question, stimulus, table } from "../../../kit.js";

const heating = stimulus(
  table(
    "Temperature of 100 g of two liquids, heated in the same way (data made up for practice)",
    ["Time (min)", "Liquid X (°C)", "Liquid Y (°C)"],
    [
      ["0", "20", "20"],
      ["2", "26", "33"],
      ["4", "32", "46"],
      ["6", "38", "59"],
    ],
  ),
);

export const bank = build("1.1", [
  question(
    "polarity",
    2,
    "easy",
    "In a model of liquid water, a dashed line joins a hydrogen of one molecule to the oxygen of another. What does the dashed line show?",
    [
      ["A covalent bond", "Covalent bonds join the atoms inside one water molecule."],
      ["A hydrogen bond", null],
      ["An ionic bond", "No electron moves from one molecule to the other."],
      ["A peptide bond", "Peptide bonds join amino acids."],
    ],
    "A",
    "The δ+ hydrogen of one molecule is attracted to the δ− oxygen of its neighbor.",
    "Determine whether the bond is inside one molecule or between two.",
  ),
  question(
    "sticking",
    1,
    "easy",
    "Water is pulled up the narrow tubes of a plant partly because it sticks to the polar walls of the tubes. What is this property called?",
    [
      ["Cohesion", "This is water sticking to water."],
      ["Surface tension", "This concerns the surface of a liquid."],
      ["Adhesion", null],
      ["Evaporation", "This is liquid turning into gas."],
    ],
    "A",
    "Adhesion is the attraction between water and a different surface.",
    "Cohesion is between water molecules. Here, the water adheres to a wall.",
  ),
  question(
    "heat",
    1,
    "easy",
    "Why does sweating cool the skin?",
    [
      [
        "Sweat is always colder than the air around the body.",
        "Sweat starts out at about body temperature.",
      ],
      [
        "Sweat blocks heat from reaching the skin.",
        "Sweat takes heat away. It does not act as a shield.",
      ],
      [
        "Hydrogen bonds release heat into the air as they form.",
        "Hydrogen bonds must break for water to evaporate, and that takes in heat.",
      ],
      ["Water that evaporates takes in heat from the skin.", null],
    ],
    "C",
    "Breaking hydrogen bonds takes energy, and the energy comes from the skin.",
    "Follow the heat. Evaporation takes it in, and it comes from the body.",
  ),
  question(
    "heat",
    4,
    "medium",
    "Based on the data, which liquid is more likely to be water, and why?",
    [
      ["Liquid X, because its temperature rose less for the same heat", null],
      [
        "Liquid X, because it started at a lower temperature",
        "Both liquids started at 20°C.",
      ],
      [
        "Liquid Y, because its temperature rose more for the same heat",
        "A large rise means a low specific heat, and water’s is high.",
      ],
      [
        "Liquid Y, because it reached a temperature near 60°C first",
        "Heating quickly is the opposite of what water does.",
      ],
    ],
    "C",
    "In 6 minutes, X warmed by 18°C and Y by 39°C. The one that warms slowly has the higher specific heat.",
    "High specific heat means a small change in temperature.",
    heating,
  ),
  question(
    "polarity",
    6,
    "medium",
    "Suppose that oxygen and hydrogen shared electrons equally in water. Which prediction is best supported?",
    [
      [
        "Water would have stronger hydrogen bonds and a higher boiling point.",
        "Without partial charges, there would be nothing to form hydrogen bonds.",
      ],
      [
        "Water molecules would split into hydrogen and oxygen gas.",
        "The covalent bonds would still hold each molecule together.",
      ],
      [
        "Water would hold more heat for each degree of warming.",
        "High specific heat comes from hydrogen bonds, and they would be gone.",
      ],
      [
        "Water would evaporate more easily, because its molecules would attract less.",
        null,
      ],
    ],
    "A",
    "Equal sharing means no partial charges, so there would be no hydrogen bonds to hold the molecules in the liquid.",
    "Go step by step: equal sharing, no charges, no hydrogen bonds, weak attraction.",
  ),
  question(
    "sticking",
    3,
    "medium",
    "A student counts how many drops of water fit on a coin before they spill. She then repeats the test with water that has a little soap in it. Which hypothesis does this test?",
    [
      [
        "Soap changes the mass of a water molecule.",
        "Counting drops does not measure the mass of a molecule.",
      ],
      ["Soap lowers the cohesion between water molecules.", null],
      [
        "Soap raises the temperature at which water boils.",
        "Nothing in the test is boiled.",
      ],
      [
        "Soap makes water stick to metal and lose its polarity.",
        "The test compares how high the water piles up, and soap does not change water’s own polarity.",
      ],
    ],
    "D",
    "Water piles up on a coin because of cohesion. If fewer drops fit with soap, cohesion was reduced.",
    "Determine what holds the dome of water together. It is water pulling on water.",
  ),
  question(
    "heat",
    6,
    "hard",
    "A city beside a large lake has cooler summers and warmer winters than a city far from water. Which explanation best uses the properties of water?",
    [
      [
        "The lake absorbs heat in summer and releases it in winter, with little change in its own temperature.",
        null,
      ],
      [
        "The lake remains at the same temperature all year, so the air above it does as well.",
        "The lake does warm and cool. It just does so slowly.",
      ],
      [
        "Water has a low specific heat, so the lake quickly matches the temperature of the air.",
        "Water’s specific heat is high, so the lake lags behind the air.",
      ],
      [
        "Water molecules lose their hydrogen bonds in summer and form covalent bonds in winter.",
        "Covalent bonds between molecules do not form as water cools.",
      ],
    ],
    "B",
    "High specific heat lets the lake take in or release a great deal of heat while its temperature changes only slightly.",
    "“Changes slowly” is not the same as “never changes.”",
  ),
  question(
    "sticking",
    1,
    "hard",
    "As water evaporates from a leaf, more water is pulled up from the roots. Which sequence explains the pull?",
    [
      [
        "Leaving molecules push the rest of the column upward from below.",
        "The pull comes from above, where the water is leaving.",
      ],
      [
        "Covalent bonds between water molecules stretch and then shorten.",
        "Water molecules are joined to one another by hydrogen bonds.",
      ],
      ["Each molecule that leaves pulls on the next one through hydrogen bonds.", null],
      [
        "Water molecules repel one another, so the column spreads out and rises.",
        "Water molecules attract one another.",
      ],
    ],
    "B",
    "Cohesion links the molecules into a column, so pulling on the top pulls on the entire column.",
    "Name the bond between the molecules. It is the hydrogen bond.",
  ),
]);
