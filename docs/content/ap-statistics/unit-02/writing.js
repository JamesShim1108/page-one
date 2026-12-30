// Free-response practice in the AP Statistics format (10 points for each question).
// Keys are checked in tests/kit-courses.test.mjs.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "Streaming and sleep",
    headline: "Use a two-way table to find probabilities and to test for independence.",
    kind: "Practices 3 and 4",
    prompt:
      "A researcher asked a random sample of 400 students at a large university if they stream shows after midnight on most nights and if they usually feel rested. (The data are hypothetical.)",
    blocks: [
      table(
        "Streaming and rest",
        ["Streams after midnight", "Rested", "Not rested", "Total"],
        [
          ["Yes", "48", "112", "160"],
          ["No", "168", "72", "240"],
          ["Total", "216", "184", "400"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "One of the students in the sample is chosen at random. Find the probability that the student streams after midnight and is not rested.",
        points: [["Joint probability", "Earn the point for 112/400 = 0.28."]],
        answer: "P(streams and not rested) = 112/400 = 0.28.",
        review: ["2.2", "three-kinds", "Three types of relative frequency"],
      },
      {
        id: "a2",
        ask: "Find the probability that the student streams after midnight or is not rested.",
        points: [
          [
            "Setup",
            "Earn the point for adding the two totals and subtracting the overlap: 160 + 184 − 112.",
          ],
          ["Result", "Earn the point for 232/400 = 0.58."],
        ],
        answer:
          "P(streams or not rested) = 160/400 + 184/400 − 112/400 = 232/400 = 0.58.",
        review: ["2.7", "union", "Or: take away the overlap"],
      },
      {
        id: "b",
        ask: "Find the probability that the student is rested, given that the student streams after midnight.",
        points: [
          ["Group", "Earn the point for using 160 as the denominator."],
          ["Result", "Earn the point for 48/160 = 0.30."],
        ],
        answer: "P(rested | streams) = 48/160 = 0.30.",
        review: ["2.6", "shrink", "Shrink the group"],
      },
      {
        id: "c",
        ask: "Are streaming after midnight and being rested independent for the students in this sample? Justify your answer with probabilities.",
        points: [
          [
            "Comparison",
            "Earn the point for comparing two correct values, such as P(rested | streams) = 0.30 and P(rested) = 216/400 = 0.54.",
          ],
          [
            "Conclusion",
            "Earn the point for stating that the events are not independent, because the values differ.",
          ],
        ],
        answer:
          "P(rested) = 216/400 = 0.54, and P(rested | streams) = 0.30. These are not equal, so the events are not independent. Students in the sample who stream after midnight are less likely to be rested.",
        review: ["2.7", "independent", "Independent: no news"],
      },
      {
        id: "d1",
        ask: "Are the two events mutually exclusive? Justify your answer.",
        points: [
          [
            "Mutually exclusive",
            "Earn the point for no, because 48 students do both, so P(streams ∩ rested) = 48/400 = 0.12, which is not 0.",
          ],
        ],
        answer:
          "No. There are 48 students who stream after midnight and are rested. The joint probability is 48/400 = 0.12, which is not 0.",
        review: ["2.5", "justify", "Prove it with a number"],
      },
      {
        id: "d2",
        ask: "A classmate says that these results show that streaming after midnight causes students to feel tired. Is this conclusion justified? Explain.",
        points: [
          [
            "Cause",
            "Earn the point for no, because students were not randomly assigned to stream or not, so another variable could explain the association.",
          ],
          [
            "Context",
            "Earn the point for naming a possible variable in context, such as a job or stress that keeps students up late.",
          ],
        ],
        answer:
          "No. This was an observational study, and nobody was assigned to stream or not. A confounding variable could explain the association. For example, students who work late may stream shows after they get home and may be tired because of the job.",
        review: ["2.1", "association", "Is there an association?"],
      },
    ],
    alternate:
      "In (c), you can compare P(streams and rested) = 0.12 with P(streams) × P(rested) = 0.40 × 0.54 = 0.216. They are not equal, so the events are not independent.",
    errors: [
      "Adding 160 and 184 in part (a) without subtracting the 112 students who are in both groups.",
      "Dividing by 400 in part (b). “Given” means that the group is the 160 who stream.",
      "Writing “not independent” in part (c) with no numbers to compare.",
      "Confusing independent and mutually exclusive.",
    ],
  }),
  frq(2, 2, {
    title: "Checking the chips",
    headline: "Use a normal model and a binomial model in one problem.",
    kind: "Practices 3 and 4",
    prompt:
      "A machine fills bags of chips. The weights of the bags are approximately normal with a mean of 152 grams and a standard deviation of 2 grams. The label says 150 grams, and a bag that weighs less than 150 grams is called light.",
    parts: [
      {
        id: "a",
        ask: "Find the probability that a randomly chosen bag is light. Show your work.",
        points: [
          [
            "Model",
            "Earn the point for naming the normal distribution with its mean and standard deviation, or for a labeled sketch.",
          ],
          [
            "Z-score",
            "Earn the point for z = (150 − 152)/2 = −1, or for a clear boundary and direction.",
          ],
          ["Result", "Earn the point for about 0.16 (0.159 with technology)."],
        ],
        answer:
          "Let W be the weight of a bag. W is approximately normal with a mean of 152 grams and a standard deviation of 2 grams. For 150 grams, z = (150 − 152)/2 = −1. P(W < 150) = P(z < −1), or about 0.16.",
        review: ["2.11", "areas", "Find areas, or work backward"],
      },
      {
        id: "b1",
        ask: "An inspector chooses 10 bags at random. Let X be the number that are light. Explain why X can be modeled by a binomial distribution.",
        points: [
          [
            "Conditions",
            "Earn the point for the four conditions in context: each bag is light or not, the bags are independent, there are 10 bags, and the probability is about 0.16 for each.",
          ],
        ],
        answer:
          "Each bag is light or it is not. The bags are chosen at random from a very large number, so they can be treated as independent. The number of bags is fixed at 10, and the probability that a bag is light is the same for each, about 0.16.",
        review: ["2.10", "check", "Four checks"],
      },
      {
        id: "b2",
        ask: "Find the probability that at least 1 of the 10 bags is light.",
        points: [
          ["Setup", "Earn the point for 1 − P(X = 0), or 1 − (1 − 0.16)¹⁰."],
          ["Result", "Earn the point for about 0.83 (0.823 to 0.825)."],
        ],
        answer: "P(X ≥ 1) = 1 − P(X = 0) = 1 − 0.84¹⁰, or about 1 − 0.175 = 0.825.",
        review: ["2.10", "formula", "The formula, in three pieces"],
      },
      {
        id: "c",
        ask: "Find the mean of X, and interpret it in context.",
        points: [
          ["Mean", "Earn the point for 10(0.16) = 1.6."],
          [
            "Interpretation",
            "Earn the point for stating that over many random samples of 10 bags, the average number of light bags would be about 1.6.",
          ],
        ],
        answer:
          "μ = np = 10(0.16) = 1.6 bags. If the inspector took many random samples of 10 bags, the average number of light bags in a sample would be about 1.6.",
        review: ["2.10", "center-spread", "The mean and the spread"],
      },
      {
        id: "d",
        ask: "The company wants only 2.5% of bags to be light. The standard deviation will remain at 2 grams. What should the mean weight be? Show your work.",
        points: [
          [
            "Boundary",
            "Earn the point for stating that 150 grams must be about 2 standard deviations below the mean (z = −1.96 is more exact).",
          ],
          [
            "New mean",
            "Earn the point for about 154 grams (153.92), with work that uses 150 = μ − 2(2).",
          ],
        ],
        answer:
          "In a normal distribution, about 2.5% of values are more than 2 standard deviations below the mean. Therefore, 150 = μ − 2(2), and μ = 154 grams.",
        review: ["2.11", "rule", "68, 95, 99.7"],
      },
    ],
    alternate:
      "In (a), the empirical rule is enough. 150 grams is 1 standard deviation below the mean. About 68% of bags are within 1, so 32% are outside, and half of these, 16%, are light.",
    errors: [
      "Giving only a calculator command. Name the distribution, its mean, and its standard deviation.",
      "Listing the binomial conditions in part (b) without the chips.",
      "Stating in part (c) that a sample will have 1.6 light bags. A mean describes many samples.",
      "Lowering the mean in part (d). To have fewer light bags, the machine must put in more.",
    ],
  }),
];
