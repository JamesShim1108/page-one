import { bank as build, question, stimulus, table } from "../../../kit.js";

const basket = stimulus(
  table(
    "The basket: 25 loaves of bread and 5 shirts",
    ["Year", "Loaf of bread", "Shirt"],
    [
      ["1 (base year)", "$4", "$20"],
      ["2", "$5", "$20"],
      ["3", "$5", "$25"],
    ],
  ),
);

export const bank = build("2.4", [
  question(
    "basket",
    1,
    "easy",
    "What does the consumer price index compare?",
    [
      ["The incomes of consumers in different years", "The CPI concerns prices."],
      ["The cost of the same basket in different years", null],
      [
        "What consumers choose to buy in different years",
        "The basket is fixed, whatever people choose.",
      ],
      [
        "The prices of all goods that a country makes",
        "This is closer to the GDP deflator.",
      ],
    ],
    "D",
    "The basket remains the same, so any change in its cost comes from prices.",
    "What remains fixed?",
  ),
  question(
    "rate",
    3,
    "easy",
    "The CPI rises from 200 to 206. What is the inflation rate?",
    [
      ["6%", "6 is the change in points. Divide it by 200."],
      ["2.9%", "This divides by the new index."],
      ["106%", "Inflation is the change rather than the level."],
      ["3%", null],
    ],
    "A",
    "(206 − 200) ÷ 200 = 0.03, or 3%.",
    "Divide the change by the old number.",
  ),
  question(
    "rate",
    1,
    "easy",
    "Inflation was 7% last year and is 3% this year. What is this called?",
    [
      ["Disinflation", null],
      ["A lower price level", "The price level increased by 3%."],
      ["Zero real growth", "This concerns output rather than prices."],
      ["Deflation", "In deflation, prices fall. Here they still rise."],
    ],
    "D",
    "Prices are still rising, but more slowly than before.",
    "Are prices decreasing, or only rising more slowly?",
  ),
  question(
    "basket",
    3,
    "medium",
    "What is the CPI in year 2?",
    [
      ["88.9", "This inverts the fraction."],
      ["225", "This is the cost of the basket in dollars."],
      ["112.5", null],
      ["125", "This uses only the price of bread."],
    ],
    "B",
    "Year 1: 25 × 4 + 5 × 20 = $200. Year 2: 25 × 5 + 5 × 20 = $225. 225 ÷ 200 × 100 = 112.5.",
    "Find the cost of the entire basket in each year.",
    basket,
  ),
  question(
    "rate",
    3,
    "medium",
    "What is the inflation rate from year 2 to year 3?",
    [
      ["12.5%", "This divides the change by the cost in year 1."],
      ["25%", "This is the change since the base year."],
      ["0%", "Bread costs the same, but shirts do not."],
      ["11.1%", null],
    ],
    "A",
    "The basket costs $225 in year 2 and $250 in year 3. (250 − 225) ÷ 225 = 11.1%.",
    "Which year is the old one here?",
    basket,
  ),
  question(
    "real",
    3,
    "medium",
    "A nurse’s pay rises from $30 to $33 an hour while the CPI rises from 100 to 120. What happens to her real wage?",
    [
      ["It rises by $3 an hour.", "This is the change in her nominal wage."],
      ["It falls to $27.50 an hour.", null],
      ["It remains the same.", "Her pay and prices did not rise by the same percentage."],
      ["It rises by 10%.", "Her pay rose by 10%, but prices rose by 20%."],
    ],
    "C",
    "33 ÷ 120 × 100 = $27.50 in base-year dollars, less than $30.",
    "Divide by the new CPI, and multiply by 100.",
  ),
  question(
    "bias",
    2,
    "medium",
    "The price of oranges doubles, and many people buy apples in their place. Why does this make the CPI overstate the rise in the cost of living?",
    [
      [
        "The CPI drops oranges from the basket.",
        "The basket does not change immediately.",
      ],
      ["The CPI omits food prices.", "Food is in the CPI."],
      ["The CPI goes on counting the oranges.", null],
      [
        "Apples are not made in the country.",
        "Where they are grown does not matter to the CPI.",
      ],
    ],
    "A",
    "With a fixed basket, the index misses the way in which people avoid the higher price. This is substitution bias.",
    "What does the index assume that people do?",
  ),
  question(
    "real",
    2,
    "hard",
    "A worker’s contract gives her a 4% raise every year. In which year does her real wage rise the most?",
    [
      ["A year with deflation of 1%", null],
      ["A year with inflation of 4%", "Her real wage remains the same."],
      [
        "A year with inflation of 1%",
        "Her real wage rises by about 3%, but one year is better.",
      ],
      ["A year with inflation of 6%", "Her real wage falls by about 2%."],
    ],
    "D",
    "Real growth is about 4% minus inflation: 4 − (−1) = 5%.",
    "Subtract the inflation rate, and watch the sign.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "bias",
    1,
    "medium",
    "This year’s model of a phone costs 10% more than last year’s and is twice as fast. Why might the CPI overstate inflation in this case?",
    [
      [
        "It counts the phone once for each year that it is used.",
        "The CPI compares prices. It does not count years of use.",
      ],
      [
        "It changes the basket at once when people buy the new phone.",
        "The basket is fixed for a time. It does not follow each purchase.",
      ],
      ["It may not fully count the better quality.", null],
      [
        "It leaves out goods whose prices rise.",
        "It includes them, and that is how it measures inflation.",
      ],
    ],
    "B",
    "Part of the higher price pays for a better phone, so it is not all inflation.",
    "Ask whether the buyer gets the same product for the higher price.",
    { bookOnly: true },
  ),
]);
