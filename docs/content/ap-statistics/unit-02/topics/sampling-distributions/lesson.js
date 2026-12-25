import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.12", {
  summary:
    "Take a sample, find its mean, and do it again. The means form a bell, even if the data do not.",
  minutes: 8,
  learningGoals: [
    "2.12.A Describe a sampling distribution, and use the central limit theorem.",
  ],
  bigIdea:
    "One sample gives one number. A sampling distribution shows all the numbers that you could have gotten.",
  context: "Everything in Units 3, 4, and 5 stands on this topic. Go slowly.",
  sections: [
    section(
      "three-distributions",
      "Three distributions. Keep them apart.",
      [
        table(
          "The heights of students in a city",
          ["Distribution", "What is in it", "Example"],
          [
            ["Population", "Every individual", "The height of every student"],
            ["One sample", "The individuals you chose", "The heights of 40 students"],
            [
              "Sampling distribution",
              "A statistic from every possible sample",
              "The mean height of each possible group of 40",
            ],
          ],
        ),
        sort(
          "Which distribution?",
          "What is one dot in each graph?",
          ["Population", "One sample", "Sampling distribution"],
          [
            [
              "A dot for each of the 25 bags that an inspector weighed",
              1,
              "Each dot is one bag in a single sample.",
            ],
            [
              "A dot for the mean of each of 1,000 samples of 25 bags",
              2,
              "Each dot is a statistic from a whole sample.",
            ],
            [
              "A dot for the tallest student in each of 500 samples",
              2,
              "The tallest height in a sample is a statistic too.",
            ],
            [
              "A dot for every bag that the factory made",
              0,
              "Each dot is one individual, and all are there.",
            ],
          ],
        ),
        [
          "What is one dot?",
          "Ask this about any graph. If one dot is a person, it shows data. If one dot is a mean, it shows a sampling distribution.",
        ],
      ],
      "Individuals, chosen individuals, or statistics.",
    ),
    section(
      "build-one",
      "Build one by simulation.",
      [
        order(
          "Approximate a sampling distribution",
          "Put the steps in order.",
          [
            "Take a random sample of size n from the population",
            "Calculate the statistic, such as the mean",
            "Put a dot on the graph for that statistic",
            "Repeat many times with new samples of the same size",
            "Describe the shape, center, and spread of the dots",
          ],
          "The size n stays the same each time. Repeating more often gives a smoother picture of the same distribution.",
        ),
      ],
      "Sample, calculate, plot, repeat.",
    ),
    section(
      "clt",
      "The central limit theorem.",
      [
        image(
          "central-limit",
          "Three histograms made by a computer. The first is a population that is strongly skewed right. The second shows the means of many samples of 5: it is less skewed. The third shows the means of many samples of 40: it is narrow and close to a normal curve. All three have the same mean.",
          "The population stays skewed. The means do not.",
          [
            "What happens to the center and the spread as the samples get larger?",
            "The center stays at the mean of the population. The spread gets smaller, because large samples vary less.",
          ],
        ),
        "The theorem says that when the sample size is large, the sampling distribution of the sample mean is approximately normal, whatever the shape of the population. The larger the samples, the closer it is.",
        "If the population is itself normal, the sampling distribution of the mean is normal for any sample size.",
        [
          "What it does not say",
          "It does not say that the population becomes normal, or that a large sample looks normal. A large sample from a skewed population looks skewed. Only the means are close to normal.",
        ],
      ],
      "Large samples: the means are close to normal.",
    ),
  ],
  terms: {
    "Sampling distribution":
      "The distribution of a statistic over all possible samples of the same size.",
    "Central limit theorem":
      "For large samples, the sampling distribution of the sample mean is approximately normal, whatever the shape of the population.",
    Statistic: "A number that is calculated from a sample.",
    "Sampling variability":
      "The way that a statistic changes from one sample to another.",
    Population: "All of the individuals that you want to know about.",
  },
  connections: [
    {
      type: "Industry",
      title: "Why inspectors weigh samples",
      body: "A cereal factory cannot weigh every box. Every hour, an inspector weighs 40 boxes and finds the mean. If the mean is far from the target, the machine is stopped.",
      transferQuestion: "Why look at the mean of 40 boxes and not at a single box?",
      feedback:
        "A single box varies a lot, so one light box may mean nothing. Means of 40 vary much less and are close to normal. So the inspector knows what a normal hour looks like, and a mean far from the target is strong evidence that something is wrong.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
