import { bank as build, question, stimulus, table } from "../../../kit.js";

const two = stimulus(
  table(
    "A country that makes only boats and tents",
    ["Year", "Boats", "Price of a boat", "Tents", "Price of a tent"],
    [
      ["1 (base year)", "10", "$100", "50", "$20"],
      ["2", "12", "$110", "50", "$24"],
    ],
  ),
);

export const bank = build("2.6", [
  question(
    "two",
    1,
    "easy",
    "Nominal GDP rises by 5%, and output does not change. What must have occurred?",
    [
      ["The population grew by 5%.", "Population does not enter nominal GDP."],
      ["Prices rose by 5%.", null],
      ["The base year was changed.", "This would not change nominal GDP."],
      ["Real GDP rose by 5%.", "Real GDP follows output, which did not change."],
    ],
    "A",
    "Nominal GDP is price times quantity. With the same quantities, only prices can have raised it.",
    "Nominal GDP has two parts. Which one moved?",
  ),
  question(
    "two",
    1,
    "easy",
    "Which prices are used to calculate real GDP?",
    [
      ["The prices of the current year", "These give nominal GDP."],
      [
        "The average of all prices since the base year",
        "Only one year’s prices are used.",
      ],
      [
        "The prices that consumers expect next year",
        "Expected prices are not used in GDP.",
      ],
      ["The prices of the base year", null],
    ],
    "B",
    "Holding prices at base-year levels means that only changes in output can change the total.",
    "What is held still?",
  ),
  question(
    "deflator",
    3,
    "easy",
    "Nominal GDP is $900 billion, and the GDP deflator is 150. What is real GDP?",
    [
      ["$600 billion", null],
      [
        "$750 billion",
        "This subtracts 150. The deflator is an index rather than an amount.",
      ],
      ["$450 billion", "This is half of nominal GDP."],
      ["$1,350 billion", "This multiplies by 1.5. Divide."],
    ],
    "C",
    "900 ÷ 150 × 100 = $600 billion.",
    "Prices are above the base year, so real GDP must be smaller.",
  ),
  question(
    "two",
    3,
    "medium",
    "What is real GDP in year 2, in year 1 prices?",
    [
      ["$2,520", "This uses the prices of year 2, so it is nominal GDP."],
      ["$2,000", "This is GDP in year 1."],
      ["$2,200", null],
      ["$2,400", "This uses the new price of tents."],
    ],
    "A",
    "12 × $100 + 50 × $20 = $2,200.",
    "Use the quantities of year 2 and the prices of year 1.",
    two,
  ),
  question(
    "deflator",
    3,
    "medium",
    "What is the GDP deflator in year 2, to the nearest whole number?",
    [
      ["126", "This divides nominal GDP by real GDP in year 1."],
      ["87", "This divides real GDP by nominal GDP."],
      ["110", "This is the change in real GDP, or in the price of boats only."],
      ["115", null],
    ],
    "B",
    "Nominal GDP is 12 × 110 + 50 × 24 = $2,520. 2,520 ÷ 2,200 × 100 ≈ 115.",
    "Nominal ÷ real × 100, both for year 2.",
    two,
  ),
  question(
    "growth",
    3,
    "medium",
    "Nominal GDP grew by 7%, and the deflator rose by 3%. About how much did output change?",
    [
      ["It rose by 10%.", "Subtract inflation, and do not add it."],
      ["It rose by 4%.", null],
      ["It fell by 4%.", "Nominal growth was larger than inflation, so output rose."],
      ["It rose by 7%.", "Part of this growth was in prices."],
    ],
    "A",
    "Real growth is about 7 − 3 = 4%.",
    "Take out the part that is only prices.",
  ),
  question(
    "deflator",
    1,
    "medium",
    "How is the GDP deflator different from the CPI?",
    [
      ["It covers only what consumers buy.", "This describes the CPI."],
      ["It omits the prices of services.", "Services are a large part of GDP."],
      ["It covers all goods and services that the country makes.", null],
      ["It is not an index number.", "It is an index, with a base year of 100."],
    ],
    "D",
    "Machines, public services, and exports are in GDP, so their prices are in the deflator. Imports are not.",
    "What is in GDP that is not in a shopping basket?",
  ),
  question(
    "growth",
    2,
    "hard",
    "In 1990, a country’s nominal GDP was smaller than its real GDP, measured in 2017 prices. What does this demonstrate?",
    [
      ["Prices were lower in 1990 than in 2017.", null],
      [
        "There was a recession in 1990.",
        "The information provided does not show a change in output.",
      ],
      [
        "Real GDP in 1990 was calculated wrongly.",
        "This is normal for a year before the base year.",
      ],
      [
        "Output was higher in 1990 than in 2017.",
        "This compares two measures for the same year.",
      ],
    ],
    "D",
    "Real GDP values the output of 1990 at the higher prices of 2017, so it is larger than nominal GDP.",
    "Which prices does each measure use?",
  ),
]);
