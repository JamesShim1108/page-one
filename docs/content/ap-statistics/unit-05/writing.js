// Free-response practice in the AP Statistics format (10 points for each question).
// The arithmetic was checked with a computer.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "Cold days, hot chocolate",
    headline: "Interpret regression output, apply the line, and evaluate its fit.",
    kind: "Practices 3 and 4",
    prompt:
      "A café recorded the high temperature and the number of cups of hot chocolate that it sold on 30 days in winter and spring. Temperatures were from 24°F to 66°F. The scatterplot looks linear, and the residual plot shows no pattern. Computer output for the least-squares regression line is shown. (The data are hypothetical.)",
    blocks: [
      table(
        "Cups sold and temperature",
        ["Predictor", "Coefficient"],
        [
          ["Constant", "148"],
          ["Temperature (°F)", "−1.9"],
          ["r²", "0.81"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Write the equation of the least-squares regression line. Define your variables.",
        points: [
          [
            "Equation",
            "Earn the point for predicted cups = 148 − 1.9(temperature), with both variables named.",
          ],
        ],
        answer: "Predicted number of cups = 148 − 1.9(high temperature in °F).",
        review: ["5.5", "output", "Read a printout"],
      },
      {
        id: "b",
        ask: "Interpret the slope in context.",
        points: [
          [
            "Slope",
            "Earn the point for stating that the number decreases by 1.9 cups for each additional degree.",
          ],
          [
            "Prediction",
            "Earn the point for using the word “predicted,” or an equivalent.",
          ],
        ],
        answer:
          "For each additional degree Fahrenheit, the predicted number of cups sold decreases by 1.9.",
        review: ["5.5", "slope", "Slope and intercept in words"],
      },
      {
        id: "c",
        ask: "On a day with a high of 40°F, the café sold 79 cups. Calculate and interpret the residual.",
        points: [
          ["Residual", "Earn the point for 79 − (148 − 1.9 × 40) = 79 − 72 = 7."],
          [
            "Interpretation",
            "Earn the point for stating that the café sold 7 more cups than the model predicts for a day of 40°F.",
          ],
        ],
        answer:
          "The prediction is 148 − 1.9(40) = 72 cups. The residual is 79 − 72 = 7. The café sold 7 more cups than the model predicts for a day with a high of 40°F.",
        review: ["5.4", "compute", "Observed minus predicted"],
      },
      {
        id: "d",
        ask: "Find the correlation, and describe the association.",
        points: [
          [
            "Correlation",
            "Earn the point for r = −0.9, with the negative sign because the slope is negative.",
          ],
          [
            "Description",
            "Earn the point for a strong, negative, linear association between temperature and cups sold.",
          ],
        ],
        answer:
          "r = −√0.81 = −0.9, since the slope is negative. There is a strong, negative, linear association between temperature and the number of cups sold.",
        review: ["5.2", "meaning", "What r says"],
      },
      {
        id: "e",
        ask: "Interpret r² in context.",
        points: [
          [
            "r²",
            "Earn the point for “81% of the variation in the number of cups sold is explained by the linear relationship with temperature.”",
          ],
        ],
        answer:
          "81% of the variation in the number of cups sold is explained by the linear relationship with temperature.",
        review: ["5.5", "rsquared", "r²"],
      },
      {
        id: "f",
        ask: "Is a linear model appropriate? Explain.",
        points: [
          [
            "Appropriate",
            "Earn the point for stating yes, because the residual plot shows no pattern.",
          ],
        ],
        answer:
          "Yes. The residual plot shows no pattern, so a line has captured the form of the association.",
        review: ["5.4", "plot", "The residual plot"],
      },
      {
        id: "g",
        ask: "The owner uses the model to predict sales for a day with a high of 95°F. Explain why this is not a good idea.",
        points: [
          [
            "Extrapolation",
            "Earn the point for stating that 95°F is outside the range of 24°F to 66°F, or that the model gives a negative number of cups.",
          ],
        ],
        answer:
          "95°F is far outside the temperatures in the data, 24°F to 66°F, so this is extrapolation. The model predicts 148 − 1.9(95) = −32.5 cups, which is impossible.",
        review: ["5.3", "range", "Inside or outside?"],
      },
    ],
    alternate:
      "In (d), you could say “fairly strong.” The sign and the word “linear” matter more.",
    errors: [
      "Giving r = 0.9. The slope is negative, so r is negative.",
      "Omitting “predicted” in (b).",
      "Subtracting in the wrong order in (c). It is observed minus predicted.",
      "Using r or r² as the reason in (f). The residual plot is the evidence for the form.",
    ],
  }),
  frq(5, 2, {
    title: "Does practice help?",
    headline: "Compare two studies of the same question.",
    kind: "Practices 1 to 4",
    prompt:
      "A music teacher wants to know whether more practice leads to better scores on a playing test. In Study 1, she asks a random sample of 50 students from her large program how many minutes they practice each day, and she records their scores. The least-squares line is: predicted score = 58 + 0.45(minutes), with r = 0.62. Practice times were from 5 to 60 minutes. In Study 2, she assigns 60 volunteers at random to practice for 15 or for 45 minutes a day for a month. The mean score is higher in the 45-minute group, and a two-sample t-test gives a p-value of 0.003. (The data are hypothetical.)",
    parts: [
      {
        id: "a",
        ask: "For Study 1, name the explanatory variable and the response variable.",
        points: [
          [
            "Variables",
            "Earn the point for minutes of practice each day as the explanatory variable and the score as the response.",
          ],
        ],
        answer:
          "The explanatory variable is minutes of practice each day, and the response variable is the score on the test.",
        review: ["5.1", "axes", "Set it up"],
      },
      {
        id: "b",
        ask: "Interpret r = 0.62 in context.",
        points: [
          [
            "Correlation",
            "Earn the point for a moderate, positive, linear association between daily practice and score.",
          ],
        ],
        answer:
          "There is a moderate, positive, linear association between minutes of practice and test score.",
        review: ["5.2", "meaning", "What r says"],
      },
      {
        id: "c",
        ask: "Use the line to predict the score of a student who practices for 40 minutes a day. A student who practices for 40 minutes scored 70. Did the model overestimate or underestimate the score? By how much?",
        points: [
          ["Prediction", "Earn the point for 58 + 0.45(40) = 76."],
          [
            "Residual",
            "Earn the point for stating that the model overestimated by 6 points (residual −6).",
          ],
        ],
        answer:
          "The predicted score is 58 + 0.45(40) = 76. The residual is 70 − 76 = −6, so the model overestimated the score by 6 points.",
        review: ["5.4", "sign", "What the sign says"],
      },
      {
        id: "d",
        ask: "Find and interpret r².",
        points: [
          ["Value", "Earn the point for 0.62² ≈ 0.38."],
          [
            "Interpretation",
            "Earn the point for about 38% of the variation in scores is explained by the linear relationship with minutes of practice.",
          ],
        ],
        answer:
          "r² = 0.62² ≈ 0.38. About 38% of the variation in scores is explained by the linear relationship with minutes of practice.",
        review: ["5.5", "rsquared", "r²"],
      },
      {
        id: "e",
        ask: "The teacher says that Study 1 shows that practice causes higher scores. Give another explanation for the association.",
        points: [
          [
            "Other explanation",
            "Earn the point for naming a variable that could affect both, such as interest in music or years of playing, and linking it to both.",
          ],
        ],
        answer:
          "Students who have played for more years may practice more each day and also score higher. Their experience, and not the extra minutes, could explain the higher scores.",
        review: ["5.2", "cause", "What r does not mean"],
      },
      {
        id: "f",
        ask: "State a conclusion for Study 2 with α = 0.05, and explain why this study can support a claim about cause.",
        points: [
          [
            "Conclusion",
            "Earn the point for 0.003 is less than 0.05, so there is convincing evidence that the mean score is higher with 45 minutes of practice than with 15.",
          ],
          [
            "Cause",
            "Earn the point for stating that the students were assigned to the two times at random.",
          ],
        ],
        answer:
          "Because 0.003 is less than 0.05, we reject H₀. There is convincing evidence that the mean score is higher with 45 minutes of daily practice than with 15 for students like these. The students were assigned at random, so other differences between the groups should balance out, and the practice time is the likely cause.",
        review: ["4.8", "cause", "What may you say about cause?"],
      },
      {
        id: "g",
        ask: "To which students may the result of Study 2 be applied? Explain.",
        points: [
          [
            "Scope",
            "Earn the point for students like the volunteers, because they were not a random sample of all students.",
          ],
        ],
        answer:
          "Only to students like the volunteers. They were not chosen at random from all students, and people who volunteer may be more eager than others.",
        review: ["4.9", "conditions", "Check the conditions"],
      },
    ],
    alternate:
      "In (e), age, private lessons, or interest in music would work, as long as you link it to both variables.",
    errors: [
      "Calling r = 0.62 “62%.” Only r² can be read as a percent of variation.",
      "Naming a lurking variable in (e) without explaining how it affects both practice and scores.",
      "Confusing random assignment and random sampling. The first is about cause, and the second is about the population.",
      "Writing “proves” in (f).",
    ],
  }),
];
