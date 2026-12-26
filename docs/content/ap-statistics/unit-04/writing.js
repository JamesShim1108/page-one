// Free-response practice in the AP Statistics format (10 points for each question).
// The arithmetic was checked with a computer.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "Do the new shoes help?",
    headline: "Test a claim about paired data, from the design to the conclusion.",
    kind: "Practices 2, 3, and 4",
    prompt:
      "Twelve volunteers who run for a school team each ran one mile in their old shoes and one mile in a new kind of shoe, a week apart. The order was decided at random for each runner. The coach wants to know whether times are shorter, on average, in the new shoes. For the differences (old − new), the mean is 1.8 seconds, and the standard deviation is 2.4 seconds. A dotplot of the 12 differences is roughly symmetric with no outliers. (The data are made up for practice.)",
    parts: [
      {
        id: "a",
        ask: "Explain why the coach should use a procedure for paired data.",
        points: [
          [
            "Pairs",
            "Earn the point for saying that each runner gives two times, one for each kind of shoe, so the two lists are not independent.",
          ],
        ],
        answer:
          "Each runner ran in both kinds of shoe, so each time in the old shoes has a partner, the same runner’s time in the new shoes. The two lists are not independent, and the coach should work with the 12 differences.",
        review: ["4.2", "choose", "One list or pairs?"],
      },
      {
        id: "b",
        ask: "Name the test, define the parameter, and state the hypotheses.",
        points: [
          [
            "Procedure and parameter",
            "Earn the point for a one-sample t-test for a mean difference, with μd defined as the mean difference in mile time (old − new) for all runners like these.",
          ],
          ["Hypotheses", "Earn the point for H₀: μd = 0 and Hₐ: μd > 0."],
        ],
        answer:
          "Use a one-sample t-test for a population mean difference. Let μd be the mean difference in time for a mile, in seconds (old − new), for all runners like those in the study. H₀: μd = 0, and Hₐ: μd > 0.",
        review: ["4.4", "paired", "Pairs again"],
      },
      {
        id: "c",
        ask: "Check the conditions for the test.",
        points: [
          [
            "Randomization",
            "Earn the point for saying that the order of the shoes was assigned at random. (The 10% condition is not needed for an experiment.)",
          ],
          [
            "Sample data",
            "Earn the point for saying that 12 is less than 30, but the graph of the differences shows no strong skewness or outliers.",
          ],
        ],
        answer:
          "The order of the shoes was decided at random for each runner, so the randomization condition is met, and no 10% check is needed for an experiment. There are fewer than 30 differences, but their dotplot is roughly symmetric with no outliers.",
        review: ["4.4", "conditions", "Conditions, with numbers"],
      },
      {
        id: "d",
        ask: "Calculate the test statistic and the p-value.",
        points: [
          [
            "Test statistic",
            "Earn the point for t = 1.8/(2.4/√12) ≈ 2.60, with 11 degrees of freedom.",
          ],
          ["p-value", "Earn the point for about 0.012."],
        ],
        answer:
          "The standard error is 2.4/√12 ≈ 0.693, so t = 1.8/0.693 ≈ 2.60, with 11 degrees of freedom. The area to the right is about 0.012.",
        review: ["4.5", "statistic", "The test statistic"],
      },
      {
        id: "e",
        ask: "State a conclusion, with α = 0.05.",
        points: [
          ["Decision", "Earn the point for comparing 0.012 with 0.05 and rejecting H₀."],
          [
            "Conclusion",
            "Earn the point for saying in context that there is convincing evidence that the mean time is shorter in the new shoes for runners like these.",
          ],
        ],
        answer:
          "Because 0.012 is less than 0.05, we reject H₀. There is convincing evidence that, for runners like those in the study, the mean time for a mile is shorter in the new shoes than in the old ones.",
        review: ["4.5", "conclusion", "The conclusion"],
      },
      {
        id: "f",
        ask: "A newspaper writes, “The new shoes will make everyone faster.” Give one reason that this is not justified.",
        points: [
          [
            "Scope",
            "Earn the point for a valid reason, such as that the runners were 12 volunteers from one team and not a random sample, or that the test is about the mean and not about every runner.",
          ],
        ],
        answer:
          "The runners were volunteers from one school team and not a random sample of all people, so the result may not apply to others. The test is also about the average, and some runners may have been slower in the new shoes.",
        review: ["4.8", "cause", "What may you say about cause?"],
      },
    ],
    alternate:
      "If you subtract the other way (new − old), the mean is −1.8, Hₐ is μd < 0, and t is −2.60. The p-value and the conclusion are the same.",
    errors: [
      "Using a two-sample t-test. The same 12 runners are in both lists.",
      "Checking the graph of the old times or the new times. The graph that matters is the one of the differences.",
      "Writing the hypotheses with x̄d.",
      "Writing “the shoes work” with no mention of the mean or of the p-value.",
    ],
  }),
  frq(4, 2, {
    title: "Two bus lines",
    headline: "Estimate a difference between two means, and use it to judge a claim.",
    kind: "Practices 2, 3, and 4",
    prompt:
      "A city runs thousands of buses on each of two lines every month. An official takes a random sample of 40 trips on the Red Line and an independent random sample of 45 trips on the Blue Line. The table shows the times for the trip, in minutes. (The data are made up for practice.)",
    blocks: [
      table(
        "Trip times, in minutes",
        ["Line", "n", "Mean", "Standard deviation"],
        [
          ["Red", "40", "41.2", "11"],
          ["Blue", "45", "34.6", "13"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Name the procedure for estimating the difference in mean trip time, and define the parameter.",
        points: [
          [
            "Procedure",
            "Earn the point for a two-sample t-interval for a difference between two population means.",
          ],
          [
            "Parameter",
            "Earn the point for μR − μB, the difference in mean trip time (Red − Blue) for all trips on the two lines in the month.",
          ],
        ],
        answer:
          "Use a two-sample t-interval for the difference between two population means. The parameter is μR − μB, the difference in mean trip time, in minutes, for all trips on the Red Line and all trips on the Blue Line that month.",
        review: ["4.7", "choose", "Two groups, or pairs?"],
      },
      {
        id: "b",
        ask: "Check the conditions.",
        points: [
          [
            "Randomization and 10%",
            "Earn the point for independent random samples, with 40 and 45 each less than 10% of the thousands of trips.",
          ],
          ["Sample data", "Earn the point for 40 ≥ 30 and 45 ≥ 30."],
        ],
        answer:
          "The two samples are random and independent. There are thousands of trips on each line, so 40 and 45 are each less than 10%. Both samples have at least 30 trips.",
        review: ["4.7", "conditions", "Check both samples"],
      },
      {
        id: "c",
        ask: "Calculate a 95% confidence interval. (With technology, there are about 82.8 degrees of freedom, and t* = 1.989.)",
        points: [
          ["Setup", "Earn the point for (41.2 − 34.6) ± 1.989√(11²/40 + 13²/45)."],
          ["Interval", "Earn the point for about (1.4, 11.8) minutes."],
        ],
        answer:
          "The point estimate is 41.2 − 34.6 = 6.6. The standard error is √(121/40 + 169/45) ≈ 2.604. The margin of error is 1.989(2.604) ≈ 5.18. The interval is 6.6 ± 5.18, or about (1.4, 11.8) minutes.",
        review: ["4.7", "build", "Build one"],
      },
      {
        id: "d",
        ask: "Interpret the interval in context.",
        points: [
          [
            "Interpretation",
            "Earn the point for “We are 95% confident that the interval from 1.4 to 11.8 minutes contains the difference in mean trip time (Red − Blue) for all trips on the two lines.”",
          ],
        ],
        answer:
          "We are 95% confident that the interval from 1.4 to 11.8 minutes contains the difference in mean trip time (Red − Blue) for all trips on the two lines that month.",
        review: ["4.8", "interpret", "Read the signs"],
      },
      {
        id: "e",
        ask: "The official says that trips on the two lines take the same time, on average. Does the interval give convincing evidence against this claim? Explain.",
        points: [
          [
            "Answer with 0",
            "Earn the point for saying yes, because 0 is not in the interval.",
          ],
        ],
        answer:
          "Yes. A difference of 0 is not in the interval, so equal means are not plausible. All of the plausible values are positive, so the mean for the Red Line is higher.",
        review: ["4.8", "claim", "Where is zero?"],
      },
      {
        id: "f",
        ask: "The official wants a margin of error about half as large, with the same confidence. Describe how to change the samples.",
        points: [
          [
            "Sample size",
            "Earn the point for saying that both samples should be about four times as large, since the margin of error is roughly proportional to 1/√n.",
          ],
        ],
        answer:
          "She should take samples about four times as large, 160 trips on the Red Line and 180 on the Blue Line. The margin of error is roughly proportional to 1/√n, so four times the sample cuts it in half.",
        review: ["4.3", "width", "What makes it wide"],
      },
      {
        id: "g",
        ask: "Can the official conclude that the route of the Red Line causes the longer trips? Explain.",
        points: [
          [
            "Cause",
            "Earn the point for saying no, because trips were not assigned to lines at random, with a possible other cause.",
          ],
        ],
        answer:
          "No. This was not an experiment, and nothing was assigned at random. The Red Line may run at busier times or carry more riders, and either one could make its trips longer.",
        review: ["4.8", "cause", "What may you say about cause?"],
      },
    ],
    alternate:
      "If you use the smaller of 39 and 44 for the degrees of freedom, t* = 2.023, and the interval is about (1.3, 11.9). The conclusion does not change.",
    errors: [
      "Adding 40 and 45 to check for a sample of 30. Check each sample by itself.",
      "Interpreting the interval as the time of 95% of the trips.",
      "Leaving out the order of subtraction, so that no one knows which line is slower.",
      "Writing “twice as large” in (f). Twice the sample divides the margin of error by only √2.",
    ],
  }),
];
