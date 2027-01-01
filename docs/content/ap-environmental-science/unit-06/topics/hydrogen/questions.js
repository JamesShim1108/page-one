import { bank as build, question, stimulus, table } from "../../../kit.js";

const buses = stimulus(
  table(
    "Carbon dioxide for each kilometer that a bus travels (made up for practice)",
    ["Bus", "From the exhaust (g)", "From making the fuel (g)"],
    [
      ["Diesel", "1,100", "250"],
      ["Hydrogen from natural gas", "0", "900"],
      ["Hydrogen from water, with wind power", "0", "40"],
    ],
  ),
);

export const bank = build("6.11", [
  question(
    "cell",
    1,
    "easy",
    "What does a hydrogen fuel cell emit as it generates electricity?",
    [
      ["Carbon dioxide", "No carbon goes into the cell."],
      ["Water", null],
      ["Sulfur dioxide", "This comes from burning coal and oil."],
      ["Methane", "This is a fuel rather than a product of the cell."],
    ],
    "A",
    "Hydrogen joins with oxygen from the air to form water.",
    "What do H₂ and O₂ make?",
  ),
  question(
    "cell",
    1,
    "easy",
    "Which two substances react in a hydrogen fuel cell?",
    [
      ["Hydrogen and carbon", "There is no carbon in the cell."],
      ["Hydrogen and nitrogen", "Nitrogen passes through without reacting."],
      ["Oxygen and methane", "This is the burning of natural gas."],
      ["Hydrogen and oxygen", null],
    ],
    "A",
    "The hydrogen is the fuel, and the oxygen comes from the air.",
    "Water is H₂O.",
  ),
  question(
    "source",
    1,
    "medium",
    "Why is hydrogen called an energy carrier and not an energy source?",
    [
      ["Energy is needed to make it.", null],
      ["It cannot release energy in a car.", "It releases energy in a fuel cell."],
      ["It is too heavy to be moved.", "It is the lightest gas."],
      [
        "It is found in large wells near the surface.",
        "Hydrogen on Earth is mostly locked up in compounds.",
      ],
    ],
    "B",
    "The hydrogen returns energy that someone put in to separate it from water or methane.",
    "What has to happen before you have hydrogen gas?",
  ),
  question(
    "source",
    1,
    "medium",
    "When is the use of hydrogen fuel cells nearly free of carbon dioxide?",
    [
      [
        "When the hydrogen is made from natural gas",
        "Making it this way releases carbon dioxide.",
      ],
      [
        "When the hydrogen is made with electricity from coal",
        "The coal plant releases carbon dioxide.",
      ],
      ["When the hydrogen is made from water with clean electricity", null],
      [
        "Whenever the car is driven slowly",
        "Speed does not change where the hydrogen came from.",
      ],
    ],
    "A",
    "Splitting water gives hydrogen and oxygen. If the electricity is clean, no step releases much carbon dioxide.",
    "Follow the energy back to its source.",
  ),
  question(
    "judge",
    1,
    "medium",
    "What is one reason that hydrogen cars are not common?",
    [
      ["They release more smoke than diesel cars.", "They release only water."],
      ["They can be driven only in the rain.", "Weather is not the issue."],
      ["Hydrogen cannot be made from water.", "It can, with electricity."],
      ["Few stations sell hydrogen.", null],
    ],
    "A",
    "The technology costs a great deal, and hydrogen is difficult to store and move.",
    "Think about cost and about where you would fill the tank.",
  ),
  question(
    "source",
    5,
    "medium",
    "What do the data demonstrate about hydrogen from natural gas?",
    [
      [
        "The bus releases more from its exhaust than a diesel bus does.",
        "It releases none from its exhaust.",
      ],
      ["The exhaust is clean, but making the fuel is not.", null],
      [
        "It is as clean as hydrogen made with wind power.",
        "It releases 900 g for each kilometer, compared with 40 g.",
      ],
      ["Making the fuel releases no CO₂.", "It releases 900 g for each kilometer."],
    ],
    "A",
    "0 g leaves the exhaust, but 900 g is released earlier, when the hydrogen is made.",
    "Consider both columns.",
    buses,
  ),
  question(
    "source",
    6,
    "medium",
    "How much less CO₂ in all does the bus with hydrogen from wind power release than the diesel bus, for each kilometer?",
    [
      ["1,100 g", "This compares only the exhaust."],
      ["210 g", "This compares only the making of the fuel."],
      ["1,310 g", null],
      ["1,350 g", "This is the total for the diesel bus."],
    ],
    "B",
    "Diesel: 1,100 + 250 = 1,350 g. Hydrogen from wind: 0 + 40 = 40 g. 1,350 − 40 = 1,310 g.",
    "Add both columns for each bus.",
    buses,
  ),
  question(
    "source",
    7,
    "hard",
    "A mayor says, “We should buy hydrogen buses, because they are pollution-free.” Which response is most accurate?",
    [
      ["It depends on how the hydrogen is made.", null],
      [
        "The mayor is incorrect, because all hydrogen comes from coal.",
        "Hydrogen can be made in several ways.",
      ],
      [
        "The mayor is correct only if the buses are small.",
        "The size of the bus is not the point.",
      ],
      [
        "The mayor is correct, because nothing leaves the exhaust.",
        "Water leaves the exhaust, and making the fuel also counts.",
      ],
    ],
    "D",
    "With hydrogen from natural gas, the total is 900 g/km. With wind power, it is 40 g/km.",
    "Compare the two hydrogen rows.",
    buses,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "judge",
    7,
    "medium",
    "A car with a hydrogen fuel cell gives off only water. Why might it still cause carbon dioxide emissions?",
    [
      ["Making the hydrogen may use fossil fuels.", null],
      ["Hydrogen turns into carbon dioxide in the air.", "Hydrogen contains no carbon."],
      [
        "The water vapor breaks down into carbon dioxide.",
        "Water contains no carbon either.",
      ],
      [
        "The fuel cell burns gasoline along with the hydrogen.",
        "A fuel cell combines hydrogen and oxygen. It burns no gasoline.",
      ],
    ],
    "D",
    "Most hydrogen is made from natural gas or with electricity, so the emissions can happen before the car is filled.",
    "Look at the steps before the tank is filled.",
    { bookOnly: true },
  ),
]);
