import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.12", {
  summary:
    "The sources of bias in sampling, and why a larger sample does not correct them.",
  minutes: 7,
  learningGoals: ["1.12.A Identify potential sources of bias in sampling methods."],
  bigIdea:
    "Bias is not bad luck. It is a method that misses in the same direction every time, so repeating it or making it larger only makes you more sure of a wrong answer.",
  context:
    "Topic 1.11 gave you good methods. This topic shows what goes wrong, even when the method looks good.",
  sections: [
    section(
      "four-kinds",
      "Four kinds of bias.",
      [
        table(
          "What went wrong, and with whom",
          ["Bias", "What happens"],
          [
            [
              "Voluntary response",
              "People choose themselves, and those with strong feelings are more likely to answer",
            ],
            [
              "Undercoverage",
              "Part of the population has no chance, or a smaller chance, of being chosen",
            ],
            [
              "Nonresponse",
              "People were chosen, but they do not answer, and they differ from those who do",
            ],
            ["Response", "People answer, but their answers lean away from the truth"],
          ],
        ),
        sort(
          "Which bias?",
          "Ask who is missing, or what is wrong with the answers.",
          ["Voluntary response", "Undercoverage", "Nonresponse", "Response"],
          [
            [
              "A news site asks its readers to click on an answer.",
              0,
              "The readers choose themselves.",
            ],
            [
              "A phone survey uses only landline numbers.",
              1,
              "People without a landline cannot be chosen.",
            ],
            [
              "Of 1,000 people who were mailed a survey, 120 returned it.",
              2,
              "They were chosen, but most did not answer.",
            ],
            [
              "A police officer asks teenagers if they have broken the law.",
              3,
              "They may not tell the truth to an officer.",
            ],
            [
              "The question is “Do you agree that the unfair fee should end?”",
              3,
              "The wording pushes people to one side.",
            ],
          ],
        ),
        [
          "Undercoverage or nonresponse?",
          "Undercoverage happens before anyone is chosen. Nonresponse happens after. Ask whether the missing people ever had a chance.",
        ],
      ],
      "Who is missing, when did they go missing, or are the answers wrong?",
    ),
    section(
      "convenience",
      "Easy samples.",
      [
        "A convenience sample takes the people who are easiest to reach, such as the first 40 to walk by. Chance plays no part, so there is no reason to think that they stand for the population. This usually causes undercoverage.",
        "Most online polls combine two problems. Only visitors to the site can answer, and only those who feel like it do.",
      ],
      "If chance did not choose, expect bias.",
    ),
    section(
      "direction",
      "Say which way it leans.",
      [
        "Naming the bias is half of the answer. The other half is saying whether the result is probably too high or too low, and why.",
        table(
          "A complete answer in three steps",
          ["Step", "Example"],
          [
            [
              "Who is missing, or what is off?",
              "People who work at night were not home at 7 p.m. to answer",
            ],
            [
              "How do they differ on this variable?",
              "They probably sleep fewer hours than people who answered",
            ],
            [
              "Which way does it push the result?",
              "So the sample mean is probably higher than the true mean",
            ],
          ],
        ),
        [
          "More people will not fix it",
          "A larger sample makes random variation smaller. It does nothing about bias. A million readers who chose themselves are still a voluntary response sample.",
        ],
      ],
      "Who, how they differ, and which way it pushes.",
    ),
  ],
  terms: {
    Bias: "An error in the method that makes a statistic too large, or too small, again and again.",
    "Voluntary response bias":
      "Bias from a sample made of people who chose to take part.",
    "Undercoverage bias":
      "Bias from a method that leaves out part of the population or makes it less likely to be chosen.",
    "Nonresponse bias":
      "Bias that occurs when people who were chosen do not answer and differ from those who do.",
    "Response bias":
      "Bias from answers that lean away from the truth, as with a leading question.",
    "Convenience sample": "A sample of units that are easy to reach.",
  },
  connections: [
    {
      type: "History",
      title: "2.4 million answers, and still wrong",
      body: "In 1936, the magazine Literary Digest predicted that Alf Landon would beat Franklin Roosevelt for president. It had 2.4 million answers. Roosevelt won easily. The mailing list had come largely from car and telephone records, which left out many poorer voters, and most people on it did not reply.",
      transferQuestion: "Name the two kinds of bias in this poll.",
      feedback:
        "Undercoverage, because the list left out many people who had no car or telephone. And nonresponse, because most of the people who were chosen did not answer.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
