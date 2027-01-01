import { bank as build, question, stimulus, table } from "../../../kit.js";

const drinks = stimulus(
  table(
    "Drinks sold at a stand in one day (made up for practice)",
    ["Drink", "Frequency"],
    [
      ["Water", "54"],
      ["Lemonade", "36"],
      ["Iced tea", "18"],
      ["Juice", "12"],
    ],
  ),
);
const clubs = stimulus(
  table(
    "Students in at least one club at two schools (made up for practice)",
    ["School", "In a club", "Total students"],
    [
      ["North", "180", "600"],
      ["South", "210", "1,000"],
    ],
  ),
);

export const bank = build("1.3", [
  question(
    "two-tables",
    3,
    "easy",
    "What is the relative frequency of lemonade?",
    [
      ["0.36", "This treats the total as 100. The total is 120."],
      ["0.30", null],
      ["0.67", "This compares lemonade with water."],
      ["3.33", "A relative frequency is never more than 1. Divide by the total."],
    ],
    "A",
    "The total is 54 + 36 + 18 + 12 = 120, and 36 ÷ 120 = 0.30.",
    "Find the total before you divide.",
    drinks,
  ),
  question(
    "two-tables",
    3,
    "easy",
    "What must the relative frequencies in a table add up to, except for rounding?",
    [
      ["The number of categories", "This has no fixed link to the proportions."],
      ["The number of units", "This is the sum of the frequencies."],
      ["100", "This would be the sum of percents."],
      ["1", null],
    ],
    "C",
    "Every unit is in one category, so the parts make one whole.",
    "Proportions add to 1. Percents add to 100.",
  ),
  question(
    "same-information",
    4,
    "easy",
    "In a sample of 40 phones, 14 had a cracked screen. Which of the following statements describes this correctly?",
    [
      ["35% of the phones in the sample had a cracked screen.", null],
      ["14% of the phones in the sample had a cracked screen.", "14 is the count."],
      ["35 of the phones in the sample had a cracked screen.", "35 is the percent."],
      [
        "40% of the phones in the sample had a cracked screen.",
        "40 is the size of the sample.",
      ],
    ],
    "B",
    "14 ÷ 40 = 0.35, or 35%.",
    "Keep the count and the percent apart.",
  ),
  question(
    "comparing",
    4,
    "medium",
    "Which of the following statements about the two schools is correct?",
    [
      [
        "Clubs are more common at South, because 210 is greater than 180.",
        "South has many more students, so compare proportions.",
      ],
      ["Clubs are equally common at the two schools.", "30% and 21% are not equal."],
      ["Clubs are more common at North, because 30% is greater than 21%.", null],
      [
        "The schools cannot be compared, because they have different numbers of students.",
        "Proportions let you compare them.",
      ],
    ],
    "A",
    "180 ÷ 600 = 0.30, and 210 ÷ 1,000 = 0.21.",
    "“More common” is about the share rather than the count.",
    clubs,
  ),
  question(
    "two-tables",
    3,
    "medium",
    "A relative frequency table for 250 pets shows dogs 0.44, cats 0.36, and other. How many pets are in the category “other”?",
    [
      ["20", "This is 20%, and the question asks for a count."],
      ["50", null],
      ["110", "This is the number of dogs."],
      ["200", "This is the number of dogs and cats."],
    ],
    "A",
    "1 − 0.44 − 0.36 = 0.20, and 0.20 × 250 = 50.",
    "Find the missing proportion first, and then multiply by the total.",
  ),
  question(
    "comparing",
    4,
    "medium",
    "A town plans to send buses to two schools and needs enough seats for every rider. Which number should it use?",
    [
      [
        "The proportion of students who ride at each school",
        "A proportion does not indicate how many seats are needed.",
      ],
      ["The ratio of the two schools’ sizes", "This does not say who rides."],
      ["The proportion of students who do not ride", "Seats are needed for riders."],
      ["The number of students who ride at each school", null],
    ],
    "A",
    "Seats are filled by people, so the count is what matters here.",
    "Decide what the number is for before you choose it.",
  ),
  question(
    "same-information",
    4,
    "hard",
    "At a clinic, the ratio of patients with insurance to patients without it is 7 to 3. What proportion of patients have insurance?",
    [
      ["7/10", null],
      ["7/3", "A proportion cannot be greater than 1. The total is 7 + 3."],
      ["3/7", "This compares the two groups with each other."],
      ["3/10", "This is the proportion without insurance."],
    ],
    "B",
    "For every 10 patients, 7 have insurance.",
    "A ratio compares part to part. A proportion compares part to whole.",
  ),
  question(
    "comparing",
    4,
    "hard",
    "A headline says, “Twice as many injuries in soccer as in wrestling at our school.” The school has 90 soccer players and 20 wrestlers. There were 18 injuries in soccer and 9 in wrestling. What is the best response?",
    [
      [
        "The headline is false, because wrestling had more injuries.",
        "Soccer had 18, and wrestling had 9.",
      ],
      [
        "The headline is true, so soccer is the more dangerous sport.",
        "The proportion of players who were hurt is higher in wrestling.",
      ],
      ["The headline is true, but a wrestler was more likely to be injured.", null],
      [
        "The headline is false, because the teams are different sizes.",
        "The count in the headline is correct.",
      ],
    ],
    "B",
    "The rate is 18 ÷ 90 = 0.20 in soccer and 9 ÷ 20 = 0.45 in wrestling.",
    "A true count can still give the wrong idea about risk.",
  ),
]);
