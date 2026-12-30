import { bank as build, question, stimulus, table } from "../../../kit.js";

const sleep = stimulus(
  table(
    "Job and sleep of 250 adults (made up for practice)",
    ["Job", "7 hours or more", "Less than 7", "Total"],
    [
      ["Day", "120", "30", "150"],
      ["Night", "40", "60", "100"],
      ["Total", "160", "90", "250"],
    ],
  ),
);

export const bank = build("2.2", [
  question(
    "three-kinds",
    3,
    "easy",
    "What proportion of all of the adults work at night and sleep 7 hours or more?",
    [
      [
        "0.40",
        "This divides by the 100 who work at night. The question concerns all of the adults.",
      ],
      ["0.25", "This divides by the 160 who sleep 7 hours or more."],
      ["0.16", null],
      ["0.64", "This is the proportion of all adults who sleep 7 hours or more."],
    ],
    "A",
    "This is a joint relative frequency: 40/250 = 0.16.",
    "“Of all of the adults” indicates what belongs in the denominator.",
    sleep,
  ),
  question(
    "three-kinds",
    3,
    "easy",
    "Which number is a marginal relative frequency for this table?",
    [
      ["150/250 = 0.60", null],
      ["120/250 = 0.48", "This is a joint relative frequency."],
      ["120/150 = 0.80", "This is a conditional relative frequency."],
      ["120/160 = 0.75", "This is conditional on sleeping 7 hours or more."],
    ],
    "B",
    "It is a row total divided by the total for the table.",
    "Identify a number from the edge on top.",
    sleep,
  ),
  question(
    "find-the-group",
    3,
    "easy",
    "Among adults who work at night, what proportion sleep less than 7 hours?",
    [
      ["0.24", "This divides by all 250 adults."],
      ["0.67", "This divides by the 90 who sleep less than 7 hours."],
      ["0.36", "This is the proportion of all adults who sleep less than 7 hours."],
      ["0.60", null],
    ],
    "A",
    "The group is the 100 who work at night: 60/100 = 0.60.",
    "“Among” names the group.",
    sleep,
  ),
  question(
    "claims",
    4,
    "medium",
    "Which comparison best supports the claim that job and sleep are associated?",
    [
      [
        "0.48 of all adults work days and sleep 7 hours or more, and 0.16 work nights and do.",
        "The groups have different sizes, so joint values are not a fair comparison.",
      ],
      [
        "0.80 of day workers sleep 7 hours or more, compared with 0.40 of night workers.",
        null,
      ],
      [
        "0.60 of the adults work days, compared with 0.40 who work nights.",
        "This concerns job only.",
      ],
      [
        "0.80 of day workers sleep 7 hours or more, and 0.67 of short sleepers work nights.",
        "These have different groups on the bottom.",
      ],
    ],
    "A",
    "It asks the same question of the two groups and obtains very different answers.",
    "Find the choice that compares like with like.",
    sleep,
  ),
  question(
    "claims",
    3,
    "medium",
    "If job and sleep were not associated, about how many of the 100 night workers would sleep 7 hours or more?",
    [
      ["40", "This is what was observed."],
      ["50", "This assumes that half of any group does so. Use the margin of the table."],
      ["64", null],
      ["80", "This uses the percent for day workers."],
    ],
    "D",
    "Overall, 160/250 = 0.64 sleep 7 hours or more. With no association, each group would match this.",
    "Which value would every group share?",
    sleep,
  ),
  question(
    "find-the-group",
    4,
    "medium",
    "In a town, 30% of voters are under 40. Of voters under 40, 20% voted by mail. Which question does the 20% answer?",
    [
      [
        "What proportion of voters who voted by mail are under 40?",
        "Here the group is people who voted by mail.",
      ],
      [
        "What proportion of all voters are under 40 and voted by mail?",
        "This is 0.30 × 0.20 = 0.06.",
      ],
      [
        "What proportion of all voters voted by mail?",
        "This is not about one age group.",
      ],
      ["What proportion of voters under 40 voted by mail?", null],
    ],
    "A",
    "The group is voters under 40, and the 20% is a part of that group.",
    "What comes after “of”?",
  ),
  question(
    "find-the-group",
    3,
    "hard",
    "At a school, 40% of students play a sport, and 25% of those who play a sport are in the band. In all, 15% of students are in the band. What proportion of band members play a sport?",
    [
      ["0.10", "This is the proportion of all students who do both."],
      ["0.25", "This is the proportion of athletes who are in the band."],
      ["0.38", "This divides 15% by 40%."],
      ["0.67", null],
    ],
    "B",
    "Suppose that there are 100 students. Then 40 play a sport, 10 do both, and 15 are in the band: 10/15 is about 0.67.",
    "Make a table for 100 students.",
  ),
  question(
    "claims",
    4,
    "hard",
    "At each of two hospitals, a higher percent of patients recovered with drug A than with drug B. When the hospitals are combined, a higher percent recovered with drug B. How is this possible?",
    [
      [
        "One of the percents must have been calculated incorrectly.",
        "This can happen with correct numbers.",
      ],
      [
        "The hospitals treated different numbers of very sick patients with each drug.",
        null,
      ],
      [
        "Drug B works better, and the results at each hospital are due to chance.",
        "The combined percent is the misleading one here.",
      ],
      [
        "The two hospitals must have had exactly the same number of patients.",
        "This would make it less likely.",
      ],
    ],
    "C",
    "If drug A was given mostly at the hospital with the sickest patients, its combined percent is pulled down. A third variable can hide or reverse an association.",
    "What could be different about who got each drug?",
  ),
]);
