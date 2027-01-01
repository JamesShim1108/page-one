import { bank as build, question } from "../../../kit.js";

export const bank = build("4.8", [
  question(
    "interpret",
    4,
    "easy",
    "A 95% interval for the difference in mean commute, city − suburb, is (−14, −6) minutes. What does the interval indicate?",
    [
      ["City commutes are 6 to 14 minutes longer on average", "The sign is negative."],
      ["City commutes are 6 to 14 minutes shorter on average", null],
      ["The two commutes take the same time", "0 is not in the interval."],
      [
        "Every single city commute is at least 6 to 14 minutes long",
        "It concerns a difference in means.",
      ],
    ],
    "A",
    "City − suburb is negative, so the mean for the city is lower.",
    "Which mean must be smaller for the difference to be negative?",
  ),
  question(
    "claim",
    4,
    "easy",
    "Which 95% interval for μ₁ − μ₂ gives convincing evidence of a difference?",
    [
      ["(−3.1, 0.4)", "It goes from negative to positive."],
      ["(−0.2, 6.5)", "It contains 0."],
      ["(−5.0, 5.0)", "Its center is 0."],
      ["(1.3, 7.9)", null],
    ],
    "C",
    "0 is not in the interval, so “no difference” is not plausible.",
    "Identify the one that omits 0.",
  ),
  question(
    "interpret",
    4,
    "easy",
    "What must an interpretation of an interval for μ₁ − μ₂ include?",
    [
      ["The two populations and the variable, in context", null],
      ["The name of the calculator and the menu that was used", "This is never needed."],
      ["The values of s₁ and s₂", "These are used in the calculation only."],
      [
        "The size of each sample and how it was taken",
        "This is useful but is not a part of the interpretation.",
      ],
    ],
    "B",
    "For example, “the difference in mean height (boys − girls) for all students at the school.”",
    "What would a reader need to know what the numbers are about?",
  ),
  question(
    "claim",
    4,
    "medium",
    "A 95% interval for the difference in mean test score, new method − old method, is (−1.5, 8.2). A salesperson says, “The interval is mostly positive, so the new method is better.” What is the best reply?",
    [
      [
        "He is correct, since 8.2 is much greater than 1.5 is",
        "Size does not decide it.",
      ],
      ["He is correct, since the middle is positive", "The middle is only the estimate."],
      ["He is incorrect, since 0 is a plausible difference", null],
      ["He is incorrect, since the interval is too narrow", "It is wide."],
    ],
    "A",
    "The interval contains 0, so there is not convincing evidence of a difference.",
    "Is 0 inside or outside?",
  ),
  question(
    "claim",
    4,
    "medium",
    "A 95% interval for the difference in mean weight loss, plan A − plan B, is (0.4, 1.1) pounds. A magazine writes, “Plan A is FAR better.” What is the best comment?",
    [
      [
        "The headline is correct, since 0 is not in the interval",
        "This shows a difference rather than a large one.",
      ],
      ["The headline is incorrect, since the plans are equal", "0 is not plausible."],
      [
        "The headline is correct, since 1.1 is more than twice 0.4",
        "These are the ends of the interval.",
      ],
      ["Plan A does better on average, but by about a pound at most", null],
    ],
    "C",
    "The evidence for a difference is convincing. Its size is small.",
    "Separate “Is there a difference?” from “How large is it?”",
  ),
  question(
    "cause",
    4,
    "medium",
    "A random sample of coffee drinkers and one of tea drinkers give an interval for the difference in mean stress that is entirely above 0. Does this justify the claim that coffee causes stress?",
    [
      [
        "Yes, because 0 is not in the interval",
        "This shows a difference rather than its cause.",
      ],
      ["No, because no one assigned people to coffee or tea", null],
      [
        "No, because the interval might be wrong",
        "This is always true and is not the primary reason.",
      ],
      [
        "Yes, because the samples were random",
        "This allows us to speak about the populations.",
      ],
    ],
    "D",
    "People who choose coffee may differ in other ways, such as working longer hours.",
    "What type of study allows a claim about cause?",
  ),
  question(
    "interpret",
    2,
    "hard",
    "An interval for μ₁ − μ₂ is (3, 9). What is the interval for μ₂ − μ₁ from the same data?",
    [
      ["(3, 9)", "Changing the order changes the signs."],
      ["(−3, 9)", "Both ends change sign."],
      ["(−9, −3)", null],
      ["(1/9, 1/3)", "These are reciprocals."],
    ],
    "A",
    "Reverse the signs, and then write the smaller number first.",
    "If A is 3 to 9 more than B, how does B compare with A?",
  ),
  question(
    "claim",
    2,
    "hard",
    "A 90% interval for μ₁ − μ₂ is (0.2, 5.8). What do we know about the 95% interval from the same data?",
    [
      ["It is wider, and it might contain 0", null],
      [
        "It is narrower, and it does not contain 0",
        "More confidence gives a wider interval.",
      ],
      ["It has a different center", "The center does not change."],
      [
        "It cannot contain 0, since the 90% interval does not",
        "A wider interval may reach 0.",
      ],
    ],
    "C",
    "The lower limit of 0.2 is close to 0, and the 95% interval stretches farther in both directions.",
    "Does the interval grow or shrink? How close is 0?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "cause",
    4,
    "hard",
    "Sixty volunteers are assigned at random to a new or an old training plan. The interval for the difference in mean improvement (new − old) is entirely above 0. What can be claimed?",
    [
      [
        "The new plan caused more improvement, for all adults.",
        "The volunteers were not a random sample of all adults.",
      ],
      ["The new plan caused more improvement, for people like these volunteers.", null],
      [
        "The new plan is linked to more improvement, but it cannot be called the cause.",
        "The plans were assigned at random, so a claim about cause is justified.",
      ],
      [
        "Nothing can be claimed, because volunteers were used.",
        "Using volunteers limits who the result applies to. It does not remove the result.",
      ],
    ],
    "A",
    "Random assignment allows a claim about cause. Without random sampling, the result applies only to similar people.",
    "Ask two questions: was there random assignment, and was there random sampling?",
    { bookOnly: true },
  ),
]);
