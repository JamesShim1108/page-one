import { bank as build, question } from "../../../kit.js";

export const bank = build("2.12", [
  question(
    "three-distributions",
    4,
    "easy",
    "What is a sampling distribution of a mean?",
    [
      [
        "The distribution of the values in one sample",
        "This is the distribution of a sample.",
      ],
      [
        "The distribution of the values in the population",
        "This has individuals rather than means.",
      ],
      ["The distribution of the means of all samples of one size", null],
      ["The distribution of the sizes of many samples", "The size remains the same."],
    ],
    "A",
    "It shows how the sample mean varies from sample to sample.",
    "What is one dot in the graph?",
  ),
  question(
    "clt",
    4,
    "easy",
    "What does the central limit theorem state about the means of large random samples?",
    [
      ["They are always equal to the population mean.", "They vary around it."],
      ["Their distribution is approximately normal.", null],
      [
        "Their distribution has the same shape as the population.",
        "This is true of the data in a large sample rather than of the means.",
      ],
      [
        "They make the population normal.",
        "Taking samples does not change the population.",
      ],
    ],
    "C",
    "This holds whatever the shape of the population.",
    "The theorem is about means rather than about individuals.",
  ),
  question(
    "build-one",
    2,
    "easy",
    "A student takes 500 random samples of 20 songs and plots the mean length of each sample. How many dots does the graph have?",
    [
      ["500", null],
      ["20", "This is the size of each sample."],
      ["10,000", "This is the number of songs in all of the samples."],
      ["1", "This would be for one sample."],
    ],
    "C",
    "Each sample gives one mean, and each mean is one dot.",
    "What does one sample add to the graph?",
  ),
  question(
    "clt",
    4,
    "medium",
    "House prices in a city are strongly skewed right. A researcher takes one random sample of 500 houses and makes a histogram of the prices. What shape is most likely?",
    [
      [
        "Approximately normal, by the central limit theorem",
        "The theorem concerns sample means rather than the prices in one sample.",
      ],
      ["Uniform, because the sample is random", "Random does not mean flat."],
      [
        "Skewed left, because the sample is large",
        "A large sample looks like its population.",
      ],
      ["Skewed right, like the population", null],
    ],
    "A",
    "Each value in the histogram is one house. A large sample looks like the population that it came from.",
    "Are the bars counting houses or means?",
  ),
  question(
    "clt",
    4,
    "medium",
    "Which sample size gives a sampling distribution of the mean that is closest to normal, if the population is skewed?",
    [
      ["n = 2", "Means of 2 values are still quite skewed."],
      ["n = 10", "This is better than 2 but not the best here."],
      ["n = 100", null],
      ["They are all equally close.", "It gets closer as n grows."],
    ],
    "B",
    "The larger the samples, the closer the distribution of their means is to normal.",
    "What does the theorem need?",
  ),
  question(
    "three-distributions",
    4,
    "medium",
    "The heights of all trees in a forest have a mean of 18 meters. Many random samples of 50 trees are taken, and the mean of each is recorded. Around what value will these means be centered?",
    [
      ["18 meters", null],
      [
        "18 ÷ 50 meters",
        "The center does not shrink with the sample size. The spread does.",
      ],
      ["18 × 50 meters", "This concerns the total height of a sample."],
      [
        "It cannot be known, because the samples are random.",
        "The center of the means is known, although each mean varies.",
      ],
    ],
    "D",
    "Sample means vary, but they vary around the mean of the population.",
    "If you averaged all of the sample means, what would you get?",
  ),
  question(
    "clt",
    4,
    "hard",
    "The weights of a type of bird are normal. A biologist takes random samples of 4 birds. Which of the following statements about the sampling distribution of the mean weight is correct?",
    [
      [
        "It is not normal, because 4 is too small a sample.",
        "Large samples are needed only when the population is not normal.",
      ],
      ["It is normal, because the population is normal.", null],
      ["It is skewed, because small samples are always skewed.", "They are not."],
      [
        "Its shape cannot be known without more samples.",
        "The shape follows from the shape of the population.",
      ],
    ],
    "A",
    "When the population is normal, means are normal for any sample size.",
    "Do you need the central limit theorem here?",
  ),
  question(
    "build-one",
    4,
    "hard",
    "Two students simulate the sampling distribution of a mean from the same population. Mia uses 1,000 samples of size 10. Noah uses 1,000 samples of size 90. How will their graphs differ?",
    [
      [
        "Noah’s will be centered at a higher value.",
        "Both are centered at the population mean.",
      ],
      ["Noah’s will have more dots.", "Both have 1,000 dots."],
      ["Mia’s will have a smaller spread.", "Means of small samples vary more."],
      ["Mia’s will have a larger spread.", null],
    ],
    "C",
    "Means of 10 values vary more from sample to sample than means of 90 do.",
    "Which sample mean would you trust more?",
  ),
]);
