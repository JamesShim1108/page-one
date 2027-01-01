import { bank as build, question, stimulus, table } from "../../../kit.js";

const countries = stimulus(
  table(
    "Three countries (made up for practice)",
    [
      "Country",
      "Population (millions)",
      "Energy use in 2010 (EJ)",
      "Energy use in 2020 (EJ)",
    ],
    [
      ["Dalen", "50", "10.0", "9.0"],
      ["Esto", "400", "12.0", "21.0"],
      ["Faro", "30", "0.3", "0.6"],
    ],
  ),
);

export const bank = build("6.2", [
  question(
    "who",
    1,
    "easy",
    "Which sources supply most of the world’s energy?",
    [
      ["Wind and solar", "They are growing quickly but supply a small share."],
      ["Fossil fuels", null],
      ["Nuclear power and dams", "Each supplies a small share."],
      [
        "Wood and charcoal",
        "They matter in many countries, but not for the world’s total.",
      ],
    ],
    "A",
    "Fossil fuels supply about four fifths of the energy that people use.",
    "Consider what runs cars, factories, and most power plants.",
  ),
  question(
    "who",
    1,
    "easy",
    "What usually happens to energy use as a country industrializes?",
    [
      ["It falls, because machines save people so much work.", "Machines need energy."],
      ["It shifts entirely to wood.", "Countries use less wood as they develop."],
      [
        "It remains the same for many years and then falls.",
        "Industry and transport need more energy.",
      ],
      ["It rises, and more of it comes from fossil fuels.", null],
    ],
    "C",
    "Factories, cars, and appliances all increase demand, and fossil fuels meet most of it at first.",
    "What do new factories need?",
  ),
  question(
    "why",
    1,
    "medium",
    "A country has large beds of coal and few other fuels. Why does it most likely depend on coal?",
    [
      ["Coal is available and cheap there.", null],
      ["Coal is renewable.", "It is a fossil fuel."],
      ["Coal is the cleanest fossil fuel.", "Natural gas is."],
      [
        "Coal is needed to make steel cars run.",
        "Most cars run on gasoline or electricity.",
      ],
    ],
    "B",
    "Availability and price usually matter more than the environment when a country chooses its energy.",
    "What would a power company look at first?",
  ),
  question(
    "why",
    1,
    "medium",
    "Which is an example of a government rule that changes energy use?",
    [
      ["A cold winter raises the demand for heat.", "This is weather."],
      ["A company finds a new gas field.", "This changes availability."],
      ["A tax makes gasoline more expensive.", null],
      ["Oil becomes scarce, so its price rises.", "This is a change in price."],
    ],
    "A",
    "A tax is a rule made by a government. It raises the price, so people drive less or buy more efficient cars.",
    "Who decides on taxes?",
  ),
  question(
    "math",
    6,
    "medium",
    "What was the percent change in Esto’s energy use from 2010 to 2020?",
    [
      ["9%", "This is the difference in EJ rather than a percent."],
      ["43%", "This divides by the later value, 21."],
      ["175%", "21 is 175% of 12, but the increase is 75%."],
      ["75%", null],
    ],
    "A",
    "(21.0 − 12.0) ÷ 12.0 × 100 = 75%.",
    "Divide the change by the value for 2010.",
    countries,
  ),
  question(
    "math",
    6,
    "medium",
    "Which country used the most energy per person in 2020?",
    [
      ["Esto, with 21 EJ per million people", "21 EJ is the total. Divide it by 400."],
      ["Dalen, with 0.18 EJ per million people", null],
      [
        "Faro, with 0.02 EJ per million people",
        "The figure is correct, but it is the lowest of the three.",
      ],
      [
        "Esto, with 0.05 EJ per million people",
        "The figure is correct, but Dalen’s is larger.",
      ],
    ],
    "C",
    "Dalen: 9.0 ÷ 50 = 0.18. Esto: 21.0 ÷ 400 ≈ 0.05. Faro: 0.6 ÷ 30 = 0.02.",
    "Divide energy by population for each country.",
    countries,
  ),
  question(
    "who",
    5,
    "hard",
    "Which pattern in the table is typical of a developed country with a steady population?",
    [
      [
        "Faro’s energy use doubled in ten years.",
        "This is typical of a developing country.",
      ],
      [
        "Esto’s energy use grew by 9 EJ.",
        "Fast growth is typical of a country that is industrializing.",
      ],
      ["Dalen’s total use has fallen a little.", null],
      ["All three countries used more energy in 2020.", "Dalen used less."],
    ],
    "B",
    "Developed countries use a great deal for each person. With better efficiency, the total can level off or fall.",
    "Which country is no longer growing in its use of energy?",
    countries,
  ),
  question(
    "math",
    6,
    "hard",
    "A city of 2 × 10⁶ people uses 4.8 × 10¹⁶ J in a year. How much is this for each person?",
    [
      ["2.4 × 10¹⁰ J", null],
      ["9.6 × 10²² J", "This multiplies the two numbers."],
      ["2.4 × 10⁸ J", "Check the exponent: 16 − 6 = 10."],
      ["2.4 × 10²² J", "This multiplies by 10⁶. Divide the powers of ten."],
    ],
    "D",
    "4.8 ÷ 2 = 2.4, and 10¹⁶ ÷ 10⁶ = 10¹⁰.",
    "Divide the numbers, and subtract the exponents.",
  ),
]);
