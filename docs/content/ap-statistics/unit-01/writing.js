// Free-response practice in the AP Statistics format (10 points for each question).
// Keys are checked in tests/kit-courses.test.mjs.
import { boxplots, frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "Waiting for help",
    headline: "Compare two boxplots, test for outliers, and justify a claim.",
    kind: "Practices 3 and 4",
    prompt:
      "A company has two help lines. For each line, a manager took a random sample of 200 calls from last month and recorded how long each caller waited, in minutes. The boxplots and the table summarize the wait times. (The data are hypothetical.)",
    blocks: [
      boxplots(
        "Wait times for two help lines",
        "Two boxplots on one scale. Line 1: whiskers at 1 and 14, box from 4 to 8, median 5, and outliers at 17 and 22. Line 2: whiskers at 2 and 12, box from 6 to 9, median 8.",
        {
          rows: [
            { label: "Line 1", five: [1, 4, 5, 8, 14], outliers: [17, 22] },
            { label: "Line 2", five: [2, 6, 8, 9, 12] },
          ],
          from: 0,
          to: 24,
          step: 2,
          unit: "minutes",
        },
      ),
      table(
        "Summary of the wait times, in minutes",
        ["Line", "Mean", "SD", "Q1", "Median", "Q3"],
        [
          ["1", "6.4", "3.6", "4", "5", "8"],
          ["2", "7.5", "2.1", "6", "8", "9"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the variable that was recorded for each call, and state whether it is categorical or quantitative.",
        points: [
          ["Variable", "Earn the point for the wait time, in minutes."],
          ["Kind", "Earn the point for quantitative."],
        ],
        answer:
          "The variable is the time that the caller waited, in minutes. It is quantitative.",
        review: ["1.2", "kinds", "Types of variables"],
      },
      {
        id: "b",
        ask: "Use the 1.5 × IQR rule to show that a wait of 17 minutes is an outlier for line 1.",
        points: [
          ["Fence", "Earn the point for 8 + 1.5(8 − 4) = 14."],
          [
            "Comparison",
            "Earn the point for stating that 17 is greater than 14, so it is an outlier.",
          ],
        ],
        answer:
          "The IQR is 8 − 4 = 4 minutes. The upper fence is 8 + 1.5(4) = 14 minutes. A wait of 17 minutes is greater than 14 minutes, so it is an outlier.",
        review: ["1.7", "outliers", "Two rules for outliers"],
      },
      {
        id: "c",
        ask: "Compare the distributions of wait times for the two lines.",
        points: [
          [
            "Center",
            "Earn the point for stating that the median wait is longer on line 2 (8 minutes) than on line 1 (5 minutes).",
          ],
          [
            "Spread",
            "Earn the point for a correct comparison, such as a larger IQR on line 1 (4 minutes) than on line 2 (3 minutes).",
          ],
          [
            "Shape or unusual features",
            "Earn the point for stating that line 1 is skewed right or has outliers and that line 2 does not.",
          ],
        ],
        answer:
          "The median wait is longer on line 2 (8 minutes) than on line 1 (5 minutes). Waits on line 1 vary more, with an IQR of 4 minutes, compared with 3 minutes on line 2. The distribution for line 1 is skewed right, with outliers at 17 and 22 minutes, but line 2 has no outliers.",
        review: ["1.9", "two-groups", "Two groups, side by side"],
      },
      {
        id: "d",
        ask: "The manager wants to describe a typical wait on line 1. Should she use the mean or the median? Justify your answer.",
        points: [
          ["Choice", "Earn the point for the median."],
          [
            "Justification",
            "Earn the point for stating that line 1 is skewed right or has outliers, and that the median is resistant while the mean is pulled up.",
          ],
        ],
        answer:
          "She should use the median. The wait times on line 1 are skewed right with two outliers. These pull the mean up to 6.4 minutes, but the median, 5 minutes, is resistant to them.",
        review: ["1.7", "choosing", "Which ones should you use?"],
      },
      {
        id: "e",
        ask: "Can the manager apply these results to all calls to the two lines last month? Explain.",
        points: [
          [
            "Generalize",
            "Earn the point for yes, because the calls were randomly selected from all of last month’s calls on each line.",
          ],
        ],
        answer:
          "Yes. The 200 calls for each line were selected at random from all of last month’s calls to that line, so the results can be applied to them.",
        review: ["1.10", "scope", "What may you claim?"],
      },
    ],
    alternate:
      "In (c), you can compare the ranges instead of the IQRs. On line 1, waits go from 1 to 22 minutes, and on line 2, from 2 to 12 minutes, so line 1 again varies more.",
    errors: [
      "Measuring the fence from the median in part (b). It starts at Q3.",
      "Writing two separate descriptions in part (c) with no comparing words.",
      "Comparing the mean of one line with the median of the other.",
      "Omitting minutes or wait times. Answers without context can lose points.",
    ],
  }),
  frq(1, 2, {
    title: "Does music help you study?",
    headline:
      "Evaluate a study, identify a confounding variable, and design an improved study.",
    kind: "Practices 1 and 2",
    prompt:
      "A student wants to know if listening to music while studying affects scores on a vocabulary quiz. At her school, she posts a notice that asks for people to take part, and 60 students answer it. She asks each one if he or she usually listens to music while studying. All 60 students study the same 30 words for 20 minutes and then take the same quiz. The 35 students who usually listen to music had a lower mean score than the 25 who do not.",
    parts: [
      {
        id: "a",
        ask: "Is this an observational study or an experiment? Justify your answer.",
        points: [
          ["Type", "Earn the point for observational study."],
          [
            "Reason",
            "Earn the point for stating that the students were not assigned to listen to music or not. They were only asked about their habit.",
          ],
        ],
        answer:
          "It is an observational study. The student did not assign anyone to listen to music. She only recorded what each person usually does.",
        review: ["1.10", "watch-or-assign", "Observational study or experiment?"],
      },
      {
        id: "b",
        ask: "Describe one confounding variable, and explain how it could account for the difference in mean scores.",
        points: [
          [
            "Variable linked to the habit",
            "Earn the point for a variable with a clear link to listening to music while studying.",
          ],
          [
            "Variable linked to the score",
            "Earn the point for explaining how the same variable could affect quiz scores.",
          ],
        ],
        answer:
          "One possible confounding variable is how interested a student is in vocabulary. Students who find it boring may be more likely to turn on music. They may also learn fewer words, whether music is playing or not. Therefore, the lower mean could come from less interest and not from music.",
        review: ["1.10", "confounding", "Why watching cannot prove cause"],
      },
      {
        id: "c",
        ask: "Describe how to carry out a completely randomized experiment with these 60 students to investigate the effect of music.",
        points: [
          [
            "Random process",
            "Earn the point for a method that uses chance correctly, such as numbering the students from 1 to 60 and using a random number generator to choose 30 different numbers.",
          ],
          [
            "Treatments",
            "Earn the point for saying which group studies with music and which studies without it.",
          ],
          [
            "Comparison",
            "Earn the point for stating that the mean quiz scores of the two groups are compared at the end.",
          ],
        ],
        answer:
          "Give each student a different number from 1 to 60. Use a random number generator to obtain 30 different numbers from 1 to 60, and skip repeats. The 30 students with those numbers study the words for 20 minutes with music. The other 30 study the same words for the same time without music. Give everyone the same quiz, and compare the mean scores of the two groups.",
        review: ["1.13", "four-principles", "Four things that a good experiment has"],
      },
      {
        id: "d",
        ask: "Suppose that the experiment in part (c) shows a difference that is too large to be due to chance. State a conclusion about cause and about the students to whom it applies. Justify both parts.",
        points: [
          [
            "Cause",
            "Earn the point for stating that music caused the difference, because the treatments were assigned at random.",
          ],
          [
            "Scope",
            "Earn the point for stating that the result applies only to students like these, because they were volunteers and not a random sample.",
          ],
        ],
        answer:
          "Because the students were randomly assigned, it is reasonable to say that the music caused the difference in mean scores. But the 60 students were volunteers and not a random sample, so the conclusion applies only to students like the ones who took part.",
        review: ["1.13", "why-block", "What an experiment can claim"],
      },
      {
        id: "e",
        ask: "The student plans to run the experiment again with both ninth graders and twelfth graders. Explain one advantage of blocking by grade.",
        points: [
          [
            "Advantage of blocking",
            "Earn the point for explaining that grade level may affect scores, and that blocking separates this variation from the effect of music.",
          ],
        ],
        answer:
          "Twelfth graders may already know more vocabulary and score higher. If she blocks by grade, music is compared with no music among students in the same grade. The variation from grade is separated out, so the effect of music is easier to see.",
        review: ["1.13", "why-block", "Why block?"],
      },
    ],
    alternate:
      "In (c), you can also put 60 slips of paper in a hat, 30 marked “music” and 30 marked “no music.” Mix them well, and have each student draw one without putting it back.",
    errors: [
      "Naming a variable in part (b) that is linked to only one side. A confounding variable needs both links.",
      "Writing “randomly split them” in part (c). Describe exactly how chance is used and what happens to repeats.",
      "Confusing random selection and random assignment in part (d).",
      "Stating in part (e) that blocking makes the results apply to more people. It makes the comparison more precise.",
    ],
  }),
];
