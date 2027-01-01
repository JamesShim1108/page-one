import { bank as build, question } from "../../../kit.js";

export const bank = build("1.12", [
  question(
    "four-kinds",
    2,
    "easy",
    "A radio host asks listeners to call in and say if they like the mayor. Which type of bias is most likely?",
    [
      ["Nonresponse bias", "No one was chosen and then failed to answer."],
      [
        "Response bias",
        "The trouble is who answers rather than that the answers are untrue.",
      ],
      ["Voluntary response bias", null],
      ["Undercoverage by age", "Nothing in the story concerns age."],
    ],
    "A",
    "Listeners choose themselves, and those with strong feelings are more likely to call.",
    "Determine who decided who would be in the sample.",
  ),
  question(
    "four-kinds",
    2,
    "easy",
    "A survey about city parks is sent only by email. People without email cannot be chosen. Which type of bias is this?",
    [
      ["Undercoverage bias", null],
      ["Nonresponse bias", "These people never had a chance to respond."],
      ["Response bias", "This concerns answers that are not true."],
      ["Voluntary response bias", "The problem described is who can be chosen."],
    ],
    "B",
    "Part of the population has no chance of being in the sample.",
    "They were excluded before anyone was chosen.",
  ),
  question(
    "direction",
    2,
    "easy",
    "A sample is biased. What will happen if the same method is used with 10 times as many people?",
    [
      ["The bias will disappear.", "Size does not fix a method that leans."],
      [
        "The bias will be 10 times larger than before.",
        "Size does not increase it either.",
      ],
      ["The bias will change direction.", "The method still leans the same way."],
      ["The bias will still be there.", null],
    ],
    "A",
    "Bias comes from the method rather than from the size of the sample.",
    "Random variation becomes smaller with more data. Bias does not.",
  ),
  question(
    "four-kinds",
    2,
    "medium",
    "A random sample of 600 parents is mailed a survey about how busy they are. Only 150 reply. Why might the results be misleading?",
    [
      ["The sample was not random.", "The 600 parents were chosen at random."],
      ["The busiest parents may be the least likely to reply.", null],
      [
        "The survey reached far too many of the parents.",
        "Reaching more people is not a problem.",
      ],
      [
        "The parents who replied chose the questions.",
        "The questions were the same for everyone.",
      ],
    ],
    "D",
    "This is nonresponse bias: the missing parents probably differ on the very thing being measured.",
    "Determine how the people who are missing differ from those who answered.",
  ),
  question(
    "direction",
    2,
    "medium",
    "At a gym, a researcher asks 100 people how often they exercise, and uses the result to estimate exercise for all adults in the city. What is the likely effect?",
    [
      ["The estimate will probably be too high, because gym users exercise more.", null],
      [
        "The estimate will probably be too low, because people at a gym are often tired.",
        "Being tired is not what is measured.",
      ],
      [
        "The estimate will be about right, because 100 is a large enough sample.",
        "Size does not fix bias.",
      ],
      [
        "The effect cannot be predicted, because the sample was not random.",
        "You can often predict the direction by asking who is missing.",
      ],
    ],
    "C",
    "Adults who never go to a gym are excluded, and they probably exercise less.",
    "Compare the people in the sample with the people who are missing.",
  ),
  question(
    "four-kinds",
    2,
    "medium",
    "Which change would best reduce response bias in a survey that asks students if they have cheated on a test?",
    [
      [
        "Have teachers ask each student the question in person",
        "Students may be less honest with a teacher.",
      ],
      ["Ask more students", "A larger sample does not make answers more honest."],
      ["Let students answer without giving their names", null],
      ["Ask only students with high grades", "This would omit other students."],
    ],
    "B",
    "People are more likely to tell the truth when no one can connect the answer to them.",
    "Response bias is about honest answers, so make honesty easier.",
  ),
  question(
    "four-kinds",
    2,
    "hard",
    "A company calls random phone numbers at 2 p.m. on weekdays to ask if people have a full-time job. Fewer people with jobs are home to answer. How would this affect the estimated share of people with full-time jobs?",
    [
      [
        "It would probably be too high, because people with jobs are easier to reach.",
        "They are harder to reach at that time.",
      ],
      [
        "It would be correct, because the numbers were chosen at random.",
        "Random numbers do not help if one group does not answer.",
      ],
      [
        "It would be too high or too low by chance only.",
        "The method leans in one direction.",
      ],
      [
        "It would probably be too low, because many people with jobs would not answer.",
        null,
      ],
    ],
    "B",
    "The people who are missing are the ones with jobs, so the share among those who answer is too small.",
    "Name the missing group, and then decide which way it pushes.",
  ),
  question(
    "direction",
    2,
    "hard",
    "Which question is worded in the least biased way?",
    [
      [
        "“Should the city waste more money on the old stadium?”",
        "“Waste” pushes people toward no.",
      ],
      ["“Do you favor or oppose spending city money to repair the stadium?”", null],
      [
        "“Do you agree that our proud and historic stadium deserves repairs?”",
        "“Proud” and “deserves” push people toward yes.",
      ],
      [
        "“Most residents want repairs. Do you?”",
        "Telling people what others think pushes them to agree.",
      ],
    ],
    "D",
    "It gives both sides and uses no words that praise or blame.",
    "Identify words that carry an opinion.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "convenience",
    2,
    "medium",
    "A student wants to estimate how long the students at her school study each week. She asks the first 30 people who leave the library. What is the main problem?",
    [
      [
        "The sample is too small, because a school has many more students.",
        "A larger sample chosen in the same way would have the same bias.",
      ],
      ["Library users were easy to reach, and they may study more than others.", null],
      [
        "She used a stratified sample.",
        "A stratified sample takes random samples from groups. Chance played no part here.",
      ],
      [
        "She should have asked only her friends.",
        "This would be another convenience sample.",
      ],
    ],
    "A",
    "Chance did not choose the sample, and the place where she asked favors students who study more.",
    "Ask who had no chance to be chosen.",
    { bookOnly: true },
  ),
  question(
    "convenience",
    2,
    "easy",
    "Which of these is a convenience sample?",
    [
      [
        "A computer picks 50 names at random from a list of members.",
        "This is a simple random sample.",
      ],
      [
        "A researcher picks 5 classes at random and surveys everyone in them.",
        "This is a cluster sample, and chance chose the classes.",
      ],
      [
        "A researcher takes every 10th name on a list after a random start.",
        "This is a systematic random sample.",
      ],
      ["An interviewer asks the people who stand nearest to her in a mall.", null],
    ],
    "A",
    "A convenience sample takes the people who are easiest to reach. Chance plays no part.",
    "Look for the method that does not use chance.",
    { bookOnly: true },
  ),
]);
