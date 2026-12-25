import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.6", {
  summary: "If nothing special is going on, how often would you see something like this?",
  minutes: 7,
  learningGoals: [
    "3.6.A Calculate and interpret a p-value from a simulated or a normal distribution.",
  ],
  bigIdea:
    "A p-value measures surprise. The smaller it is, the harder it is to go on believing the null.",
  context: "This is the idea that people get wrong most often, in class and in the news.",
  sections: [
    section(
      "what-it-is",
      "What a p-value is.",
      [
        "The p-value is the probability of getting a result at least as extreme as the one that you got, if the null hypothesis is true.",
        "A friend says that he can tell bottled water from tap water. You give him 40 tries, and he is right 26 times. If he is only guessing, p = 0.50. How often would a guesser do at least this well?",
        image(
          "p-value-simulation",
          "A dot plot of 200 simulated guessers. Each dot is the number right out of 40. The dots pile up around 20 and range from 12 to 28. The dots at 26 or more are red. There are 8 of them.",
          "200 guessers, made by a computer. Red dots did as well as your friend, or better.",
          [
            "What is the p-value from this simulation?",
            "8/200 = 0.04. If your friend were only guessing, he would be right 26 times or more in about 4% of tests like this one.",
          ],
        ),
      ],
      "Assume the null. Then count how often you would see this, or more.",
    ),
    section(
      "which-tail",
      "Which tail?",
      [
        table(
          "The alternative decides where to look",
          ["Hₐ", "“As extreme” means", "p-value"],
          [
            ["p > p₀", "As high or higher", "Area to the right of z"],
            ["p < p₀", "As low or lower", "Area to the left of z"],
            [
              "p ≠ p₀",
              "As far from the center, on either side",
              "Twice the area in one tail",
            ],
          ],
        ),
        order(
          "From weakest to strongest evidence against the null",
          "Order these p-values.",
          ["0.62", "0.15", "0.04", "0.002"],
          "A small p-value means that the result would be rare if the null were true.",
        ),
      ],
      "One side or both: look at Hₐ.",
    ),
    section(
      "say-it",
      "Say it right.",
      [
        "A test of H₀: p = 0.50 against Hₐ: p > 0.50 gives a p-value of 0.04. “If my friend is only guessing, the probability that he would be right in at least 26 of 40 tries is about 0.04.”",
        sort(
          "Right or wrong?",
          "The p-value is 0.04.",
          ["Right", "Wrong"],
          [
            [
              "“There is a 4% chance that he is guessing.”",
              1,
              "The p-value starts by assuming that he is guessing. It cannot also be the chance of it.",
            ],
            [
              "“If he is guessing, he would do this well or better about 4% of the time.”",
              0,
              "It says “if” and “or better.”",
            ],
            [
              "“There is a 96% chance that he can taste the difference.”",
              1,
              "A p-value is not a probability about a hypothesis.",
            ],
            [
              "“This result would be unusual for someone who was guessing.”",
              0,
              "This is what a small p-value means.",
            ],
          ],
        ),
        [
          "A large p-value proves nothing",
          "If the p-value had been 0.62, the result would fit with guessing. It would also fit with a small amount of skill. So you would say, “There is not convincing evidence,” and not, “He is guessing.”",
        ],
      ],
      "Begin with “if the null is true” every time.",
    ),
  ],
  terms: {
    "p-value":
      "The probability, if the null hypothesis is true, of a result at least as extreme as the one observed.",
    "At least as extreme":
      "As far as the observed result, or farther, in the direction of the alternative.",
    "Null distribution":
      "The distribution of a statistic when the null hypothesis is true.",
    "Convincing evidence": "What you say you have when the p-value is small enough.",
  },
  connections: [
    {
      type: "In the news",
      title: "One headline in twenty",
      body: "Twenty teams test twenty useless pills. Each team would announce a success if its p-value were 0.05 or less.",
      transferQuestion: "What is likely to happen?",
      feedback:
        "About one team in twenty would get a small p-value by luck alone, and that team would be in the news. The other nineteen would not. This is why one surprising study should be repeated before you believe it.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
