import { bank as build, histogram, question, stimulus, table } from "../../../kit.js";

const laps = stimulus(
  histogram(
    "Time that 40 swimmers took to finish a race (made up for practice)",
    "A histogram with bins that are 10 seconds wide from 50 to 110. The counts are 4, 11, 13, 7, 3, and 2.",
    { start: 50, width: 10, counts: [4, 11, 13, 7, 3, 2], unit: "seconds" },
  ),
);
const stems = stimulus(
  table(
    "Weights of 12 puppies. Key: 3 | 5 means 3.5 kilograms (made up for practice)",
    ["Stem", "Leaves"],
    [
      ["2", "8 9"],
      ["3", "1 1 4 6 7"],
      ["4", "0 2 2"],
      ["5", "none"],
      ["6", "1 3"],
    ],
  ),
);

export const bank = build("1.5", [
  question(
    "histograms",
    3,
    "easy",
    "How many swimmers finished in less than 70 seconds?",
    [
      ["11", "This is only the bin from 60 to 70."],
      ["15", null],
      ["28", "This includes the bin from 70 to 80."],
      ["4", "This is only the bin from 50 to 60."],
    ],
    "A",
    "Add the first two bars: 4 + 11 = 15.",
    "“Less than 70” covers every bin to the left of 70.",
    laps,
  ),
  question(
    "histograms",
    3,
    "easy",
    "Why do the bars of a histogram touch?",
    [
      ["The categories are in A to Z order.", "A histogram has no categories."],
      ["Every bin has the same count.", "The counts can differ."],
      [
        "The bars would be too thin if they did not touch.",
        "It is not a matter of looks.",
      ],
      ["Each bin begins where the one before it ends.", null],
    ],
    "C",
    "The bins cover the number line with no space between them.",
    "Consider what is on the horizontal axis.",
  ),
  question(
    "every-value",
    3,
    "easy",
    "What does 4 | 2 stand for in this plot?",
    [
      ["4.2 kilograms", null],
      ["42 kilograms", "Read the key: 3 | 5 means 3.5."],
      ["2.4 kilograms", "The stem comes first."],
      ["4 puppies that weigh 2 kilograms", "Each leaf is one puppy."],
    ],
    "B",
    "The key indicates where the decimal point goes.",
    "Always read the key first.",
    stems,
  ),
  question(
    "every-value",
    3,
    "medium",
    "Why is the stem 5 included, though no puppy weighed from 5.0 to 5.9 kilograms?",
    [
      [
        "It shows that one weight was not recorded.",
        "No value is missing. All 12 are shown.",
      ],
      ["It makes the plot long enough to read.", "Length is not the reason."],
      ["It keeps the scale even, so that the gap can be seen.", null],
      [
        "It holds a place in case a puppy grows.",
        "The plot shows the data that were collected.",
      ],
    ],
    "A",
    "Leaving it out would make the heavy puppies look closer to the others than they are.",
    "An empty row carries information.",
    stems,
  ),
  question(
    "histograms",
    3,
    "medium",
    "What proportion of the swimmers took 80 seconds or more?",
    [
      ["0.12", "12 is the count. Divide by 40."],
      ["0.30", null],
      ["0.18", "This is 7 ÷ 40, which is only one bin."],
      ["0.63", "This also counts the bin from 70 to 80."],
    ],
    "C",
    "7 + 3 + 2 = 12, and 12 ÷ 40 = 0.30.",
    "Add all of the bins to the right of 80, and then divide by the total.",
    laps,
  ),
  question(
    "histograms",
    4,
    "medium",
    "What can NOT be determined from this histogram?",
    [
      ["The number of swimmers in the race", "Add the heights of the bars."],
      ["The bin with the most swimmers", "It is the tallest bar."],
      ["The number who took from 90 to 100 seconds", "This is one bar."],
      ["The exact time of the fastest swimmer", null],
    ],
    "A",
    "A histogram shows only that 4 swimmers finished from 50 up to 60 seconds.",
    "Grouping the values hides the exact ones.",
    laps,
  ),
  question(
    "bin-width",
    3,
    "medium",
    "A student makes a histogram of 500 commute times with only two very wide bins. What is the main problem?",
    [
      ["The pattern in the data is hidden.", null],
      ["The bars cannot touch each other.", "Two bins can touch."],
      ["The counts will not add up to 500.", "They still will."],
      ["The data become categorical.", "Time is still quantitative."],
    ],
    "D",
    "With two bars, you cannot see peaks, tails, or gaps.",
    "Determine what you could say about the shape from two bars.",
  ),
  question(
    "bin-width",
    3,
    "hard",
    "Two histograms are made from the same 60 test scores. One uses bins of 5 points and shows two peaks. The other uses bins of 20 points and shows one peak. What is the best conclusion?",
    [
      ["One of the histograms must have been drawn wrong.", "Both can be correct."],
      ["The scores changed between the two graphs.", "The data are the same."],
      ["The wide bins may be hiding a second group of scores.", null],
      [
        "The narrow bins always show the true shape.",
        "Very narrow bins can show bumps that mean nothing.",
      ],
    ],
    "D",
    "Bin width changes how a histogram looks, so it is wise to try more than one.",
    "Neither width is always right.",
  ),
]);
