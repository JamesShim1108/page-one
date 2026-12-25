import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.8", {
  summary:
    "A good test can still be wrong, and in two ways. Decide in advance which one you fear more.",
  minutes: 7,
  learningGoals: [
    "3.8.A Identify Type I and Type II errors, and power.",
    "3.8.B Calculate the probabilities of these errors.",
    "3.8.C Identify factors that affect the probability of each error.",
    "3.8.D Interpret Type I and Type II errors, and their consequences.",
  ],
  bigIdea: "Type I: you cry wolf. Type II: you miss the wolf.",
  context:
    "Exam questions ask you to describe an error in context and then to give a consequence. These are two separate points.",
  sections: [
    section(
      "two-errors",
      "Two ways to be wrong.",
      [
        image(
          "errors-grid",
          "A grid of four boxes. The columns say what is really true: H0 is true, or Ha is true. The rows say what you decide. If you reject H0 when H0 is true, it is a Type I error, with probability alpha. If you reject H0 when Ha is true, you are correct, and the probability is the power. If you fail to reject H0 when H0 is true, you are correct. If you fail to reject H0 when Ha is true, it is a Type II error.",
          "You see only the row. The column is hidden from you.",
          [
            "You reject the null. Which error is possible, and which is not?",
            "Only a Type I error is possible, because a Type II error happens when you fail to reject. After a decision, you know which mistake you might have made.",
          ],
        ),
        sort(
          "Type I or Type II?",
          "A new alarm is tested. H₀: there is no fire. Hₐ: there is a fire.",
          ["Type I error", "Type II error", "No error"],
          [
            ["The alarm rings, and there is no fire.", 0, "It is a false alarm."],
            ["The alarm is silent, and there is a fire.", 1, "It missed something real."],
            ["The alarm rings, and there is a fire.", 2, "It did its job."],
            ["The alarm is silent, and there is no fire.", 2, "It did its job here too."],
          ],
        ),
      ],
      "Type I: evidence for something false. Type II: no evidence for something true.",
    ),
    section(
      "how-likely",
      "How likely is each one?",
      [
        table(
          "Three probabilities",
          ["Name", "Probability", "How it is set"],
          [
            ["Type I error", "α", "You choose it, often 0.05"],
            ["Type II error", "1 − power", "It depends on several things"],
            [
              "Power",
              "The chance of rejecting H₀ when it is false",
              "You want it to be high",
            ],
          ],
        ),
        table(
          "What raises power (and lowers Type II errors)",
          ["Change", "Why it helps", "What it costs"],
          [
            ["A larger sample", "p̂ varies less", "Time and money"],
            ["A larger α", "It is easier to reject", "More Type I errors"],
            [
              "A true value farther from p₀",
              "The difference is easier to see",
              "You cannot choose this",
            ],
          ],
        ),
        [
          "The trade",
          "If you lower α from 0.05 to 0.01, you will have fewer false alarms, and you will miss more real effects. Only more data lets you improve one without making the other worse.",
        ],
      ],
      "More data is the only free lunch, and it is not free.",
    ),
    section(
      "in-context",
      "Say what it would mean.",
      [
        "A city tests its water. H₀: the proportion of unsafe samples is 0.02, which the law allows. Hₐ: it is greater than 0.02.",
        table(
          "Describe, and then give a consequence",
          ["Error", "What happened", "A consequence"],
          [
            [
              "Type I",
              "The city finds convincing evidence that the water is unsafe, but it is safe",
              "It spends money on repairs that it does not need",
            ],
            [
              "Type II",
              "The city does not find convincing evidence that the water is unsafe, but it is unsafe",
              "People go on drinking water that can make them ill",
            ],
          ],
        ),
        "Here a Type II error is worse, so the city might choose a larger α, such as 0.10, and a large sample. In a trial, a Type I error would put an innocent person in prison, so we ask for very strong evidence.",
      ],
      "Say what you concluded, what was true, and what follows.",
    ),
  ],
  terms: {
    "Type I error":
      "Finding convincing evidence for the alternative when the null hypothesis is true.",
    "Type II error":
      "Not finding convincing evidence for the alternative when the alternative is true.",
    Power: "The probability that a test rejects a null hypothesis that is false.",
    Alpha: "The significance level, which is also the probability of a Type I error.",
  },
  connections: [
    {
      type: "Your choice",
      title: "Set the alarm",
      body: "You design a test for a rare disease. A positive result leads to a second, safer test. A negative result sends the person home.",
      transferQuestion:
        "Which error is worse here, and how would this affect your choice of α?",
      feedback:
        "Take the null to be that the person is healthy. A Type I error sends a healthy person for a second test, which costs time and worry. A Type II error sends a sick person home. The second is worse, so you would accept a larger α in order to miss fewer cases.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
