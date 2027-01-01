import { bank as build, question } from "../../../kit.js";

export const bank = build("4.3", [
  question(
    "interpret",
    4,
    "easy",
    "A 95% confidence interval for the mean sleep of all students at a school is (6.4, 7.0) hours. Which interpretation is correct?",
    [
      [
        "95% of the students sleep between 6.4 and 7.0 hours",
        "The interval concerns the mean rather than single students.",
      ],
      ["We are 95% confident that it contains the mean sleep", null],
      [
        "There is a 95% chance that the next student sleeps 6.7 hours",
        "It does not predict a single student.",
      ],
      [
        "The mean of the sample has a 95% chance of being in it",
        "The mean of the sample is always in the middle of it.",
      ],
    ],
    "A",
    "Name the parameter, which is the mean for the entire population.",
    "Is an interval for a mean about people or about a mean?",
  ),
  question(
    "claim",
    4,
    "easy",
    "A 95% interval for a mean is (12.1, 14.9) minutes. Is there convincing evidence that the mean is greater than 12?",
    [
      ["No, because 12 is close to 12.1", "What matters is whether 12 is inside."],
      ["No, because an interval cannot support a claim", "It can."],
      ["Yes, because 13.5 is in the middle", "The middle is not the reason."],
      ["Yes, because all of the values are greater than 12", null],
    ],
    "C",
    "Every plausible value for the mean is above 12.",
    "Is 12 in the interval?",
  ),
  question(
    "width",
    2,
    "easy",
    "A researcher uses the same data but changes from 95% to 99% confidence. What happens to the interval?",
    [
      ["It becomes wider", null],
      ["It remains the same width", "The critical value changes."],
      ["It moves to a new center", "The center is still x̄."],
      ["It becomes narrower", "More confidence costs width."],
    ],
    "B",
    "The critical value is larger, so the margin of error grows.",
    "To be more sure of catching a fish, would you use a larger net or a smaller one?",
  ),
  question(
    "claim",
    4,
    "medium",
    "For each of 35 students, a teacher finds the score after minus the score before. A 95% interval for the mean difference is (−1.2, 4.6). What can she conclude?",
    [
      ["The scores increased by 4.6 points", "This is only the largest plausible value."],
      [
        "The scores did not change at all",
        "The interval does not prove that there was no change.",
      ],
      ["There is not convincing evidence of a change", null],
      [
        "The scores went down, since −1.2 is negative",
        "Most of the interval is positive, and 0 is inside.",
      ],
    ],
    "A",
    "The interval contains 0, so no change is still plausible.",
    "Which value would mean no change? Is it inside?",
  ),
  question(
    "level",
    4,
    "medium",
    "What does “95% confidence” mean?",
    [
      ["95% of the data are inside the interval", "The interval is not about the data."],
      [
        "The interval has a 5% chance of being wrong",
        "A finished interval either contains μ or does not.",
      ],
      ["The sample mean is 95% accurate", "This phrase has no clear meaning."],
      ["About 95% of intervals made in this way contain μ", null],
    ],
    "C",
    "The confidence level describes the method in repeated sampling.",
    "Consider making hundreds of intervals from hundreds of samples.",
  ),
  question(
    "width",
    2,
    "medium",
    "A confidence interval from a sample of 40 has a width of 8. About how wide would it be with a sample of 160?",
    [
      ["2", "This divides by 4 and forgets the square root."],
      ["4", null],
      ["16", "This is in the opposite direction."],
      ["8", "A larger sample makes it narrower."],
    ],
    "D",
    "The width is roughly proportional to 1/√n. Four times the sample cuts the width in half.",
    "What is the square root of 4?",
  ),
  question(
    "claim",
    4,
    "hard",
    "A company says that its light bulbs last 1,000 hours on average. A 95% interval from a random sample is (962, 995). What should a buyer conclude?",
    [
      [
        "The claim is true, since 995 is close to 1,000",
        "1,000 is outside of the interval.",
      ],
      ["Every bulb lasts less than 995 hours", "The interval concerns the mean."],
      ["There is convincing evidence that the mean is less than 1,000", null],
      [
        "Nothing, because the sample might not be normal",
        "If the conditions are met, the interval can be used.",
      ],
    ],
    "A",
    "All of the plausible values are below 1,000.",
    "Where is 1,000 compared with the interval?",
  ),
  question(
    "level",
    4,
    "hard",
    "From the same population, 200 researchers each take a random sample and make a 90% interval for μ. About how many of the intervals will miss μ?",
    [
      ["20", null],
      ["10", "This would be 5% of 200."],
      ["180", "This is the number that will contain μ."],
      ["0", "Some samples are unusual."],
    ],
    "C",
    "10% of 200 is 20. No one knows which ones they are.",
    "What percent will miss?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "interpret",
    4,
    "medium",
    "A 95% confidence interval for the mean weight of all the apples in an orchard is (148, 156) grams. What does the interval describe?",
    [
      [
        "The weights of 95% of the apples in the orchard",
        "Single apples vary much more than the mean does.",
      ],
      [
        "The weights of 95% of the apples in the sample",
        "The interval is about a mean, not about single apples.",
      ],
      ["Plausible values for the mean weight of all the apples in the orchard", null],
      [
        "Plausible values for the mean weight of only those apples in the sample",
        "The mean of the sample is known. It is 152 grams.",
      ],
    ],
    "A",
    "A confidence interval for a mean estimates the population mean.",
    "Ask two questions: single values or a mean, and sample or population?",
    { bookOnly: true },
  ),
]);
