import { bank as build, question } from "../../../kit.js";

export const bank = build("1.11", [
  question(
    "other-methods",
    2,
    "easy",
    "A hospital chooses 10 nurses at random from each of its 6 departments. Which method is this?",
    [
      ["Cluster sampling", "A cluster sample would use every nurse in some departments."],
      ["Stratified random sampling", null],
      ["Systematic random sampling", "There is no fixed step after a random start."],
      ["Simple random sampling", "An SRS could have any number from each department."],
    ],
    "A",
    "Some nurses are taken from every department.",
    "Every group is used, and only some units are taken from each.",
  ),
  question(
    "other-methods",
    2,
    "easy",
    "A factory checks the 8th item, chosen at random from the first 25, and then every 25th item after that. Which method is this?",
    [
      [
        "Stratified random sampling",
        "The items are not split into groups of similar units.",
      ],
      ["Cluster sampling", "No whole groups are chosen."],
      ["Simple random sampling", "Items next to each other could never both be chosen."],
      ["Systematic random sampling", null],
    ],
    "C",
    "There is a random start and then a fixed step.",
    "Identify “every kth.”",
  ),
  question(
    "srs",
    2,
    "easy",
    "What is true of a simple random sample of size 30?",
    [
      ["Every group of 30 units has the same chance of being chosen.", null],
      ["Every 30th unit is chosen.", "This describes a systematic sample."],
      ["Thirty units are chosen from each group.", "This describes a stratified sample."],
      [
        "The first 30 units to arrive at the study are the ones chosen.",
        "This is a convenience sample.",
      ],
    ],
    "B",
    "This is the definition of an SRS.",
    "It is about groups of 30 and not only about each single unit.",
  ),
  question(
    "other-methods",
    2,
    "medium",
    "A state chooses 12 of its schools at random and tests every student in them. Why might it choose this method instead of an SRS of students?",
    [
      ["It makes sure that every school is represented.", "Only 12 schools are used."],
      [
        "It gives a more precise estimate than an SRS does in every case.",
        "Cluster samples are often less precise.",
      ],
      ["It takes much less travel to visit only 12 schools.", null],
      [
        "It removes the need for random selection.",
        "The schools are still chosen at random.",
      ],
    ],
    "B",
    "Cluster sampling saves time and travel.",
    "The primary reason for clusters is practical.",
  ),
  question(
    "why-choose",
    2,
    "medium",
    "A gym wants to estimate how many hours its members exercise. Members with a basic plan and members with a premium plan are thought to exercise very different amounts. Which method is likely to give the most precise estimate?",
    [
      [
        "An SRS of all of the members",
        "This works, but it does not use what is known about the plans.",
      ],
      ["A sample of the first 50 members who arrive on Monday", "This is not random."],
      [
        "A cluster sample that uses everyone in one plan chosen at random",
        "This would omit one plan completely.",
      ],
      ["A stratified random sample, with the two plans as strata", null],
    ],
    "A",
    "The strata differ from each other, and members in the same plan are more alike, so stratifying gives a more precise estimate.",
    "Stratify by a variable that is related to what you are measuring.",
  ),
  question(
    "srs",
    2,
    "medium",
    "A student numbers 500 names from 1 to 500 and uses a random number generator to select 25 numbers. The number 118 appears twice. What should the student do?",
    [
      [
        "Survey person 118 twice, and count both of the answers.",
        "When sampling without replacement, each person is chosen once.",
      ],
      ["Ignore the repeat, and choose another random number instead.", null],
      [
        "Start again with a new list of names.",
        "The list is acceptable. Only the repeat needs to be replaced.",
      ],
      [
        "Use person 119 instead of the repeat.",
        "The next number must come from chance rather than from a rule about neighbors.",
      ],
    ],
    "D",
    "The sample needs 25 different people, so repeats are skipped.",
    "Keep chance in charge of every choice.",
  ),
  question(
    "other-methods",
    2,
    "hard",
    "Clusters and strata are both groups. How should the units inside them usually differ?",
    [
      ["Units in a stratum should be alike, and those in a cluster should vary.", null],
      [
        "Units in a stratum should be varied, and units in a cluster should be alike.",
        "This reverses the two.",
      ],
      [
        "Units in both types of groups should be exactly alike.",
        "A cluster of identical units would not represent the population.",
      ],
      [
        "It does not matter, because both methods use every group.",
        "A cluster sample uses only some groups.",
      ],
    ],
    "B",
    "You take a few from every stratum, so a few can stand for the rest. You take whole clusters, so each one must look like the population.",
    "Consider what each group has to stand for.",
  ),
  question(
    "why-choose",
    2,
    "hard",
    "A librarian chooses every 7th day, starting from a random day, to count visitors. Why could this be a poor plan?",
    [
      ["A systematic sample is never random.", "The random start makes it random."],
      [
        "Counting visitors is not a variable.",
        "The number of visitors is a quantitative variable.",
      ],
      ["Each chosen day will be the same weekday.", null],
      [
        "There are too few days in a year for a sample.",
        "About 52 days would be chosen.",
      ],
    ],
    "A",
    "The step of 7 matches a weekly pattern, so the count could be all Mondays, or all Saturdays.",
    "Watch for a step that lines up with a cycle in the data.",
  ),
]);
