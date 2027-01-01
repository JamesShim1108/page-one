import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.11", {
  summary: "How to select a random sample, and when each sampling method is appropriate.",
  minutes: 8,
  learningGoals: [
    "1.11.A Identify a sampling method, given a description of a study.",
    "1.11.B Justify the appropriateness of a sampling method for a given situation.",
  ],
  bigIdea:
    "Chance is fair in a way that people are not. A random sample gives every part of the population a chance to be seen.",
  context:
    "Topic 1.10 said that random selection lets you generalize. This topic shows how to do it.",
  sections: [
    section(
      "srs",
      "Start with a simple random sample.",
      [
        "In a simple random sample, or SRS, every group of n units has the same chance of being the sample. It works like names in a hat.",
        "To choose 20 of 350 students, give each student a different number from 1 to 350. Then use a random number generator to pick 20 different numbers. The students with those numbers are the sample.",
        [
          "Say it fully on the exam",
          "Give each unit a number, say how the numbers are chosen, say what to do about repeats, and say who is in the sample. Leaving out repeats is a common way to lose a point.",
        ],
        "Sampling without replacement means that a unit can be chosen only once. Sampling with replacement means that it can be chosen again.",
      ],
      "Number the units, choose numbers at random, and ignore repeats.",
    ),
    section(
      "other-methods",
      "Three other random methods.",
      [
        image(
          "sampling",
          "Three panels, each with four groups of dots. Stratified: a few dots are chosen from every group. Cluster: all of the dots are chosen from one whole group. Systematic: dots in a line are chosen at regular steps after a random start.",
          "Filled dots are in the sample.",
          [
            "In which method could a whole group be missing from the sample?",
            "Cluster. Only some groups are chosen. In a stratified sample, every group is represented.",
          ],
        ),
        table(
          "How each method works",
          ["Method", "What you do", "Best when"],
          [
            [
              "Stratified",
              "Split into groups of similar units, and take an SRS from each",
              "Groups differ from one another",
            ],
            [
              "Cluster",
              "Split into groups that are each like the population, choose some at random, and use everyone in them",
              "Units are far apart or hard to list",
            ],
            [
              "Systematic",
              "Choose a random start, and then take every kth unit",
              "Units arrive in a line",
            ],
          ],
        ),
        sort(
          "Which method?",
          "Look at how the groups are used.",
          ["Stratified", "Cluster", "Systematic", "SRS"],
          [
            [
              "A school chooses 15 students at random from each grade.",
              0,
              "Some are taken from every group.",
            ],
            [
              "A school chooses 5 homerooms at random and surveys everyone in them.",
              1,
              "Whole groups are taken.",
            ],
            [
              "Starting from a random shopper, a store asks every 20th one.",
              2,
              "There is a fixed step after a random start.",
            ],
            [
              "A computer picks 60 names from the list of all students.",
              3,
              "Every group of 60 has the same chance.",
            ],
            [
              "A city chooses 8 blocks at random and visits every home on them.",
              1,
              "Whole blocks are taken.",
            ],
          ],
        ),
      ],
      "Stratified: some from every group. Cluster: everyone from some groups.",
    ),
    section(
      "why-choose",
      "Why not always use an SRS?",
      [
        "An SRS can, by bad luck, miss a small group. If a school has 40 seniors and 960 others, an SRS of 50 might include no seniors at all. A stratified sample makes sure that they are there.",
        "Stratifying also makes estimates more precise when units in the same stratum are alike and the strata differ. If ninth graders and twelfth graders have very different amounts of homework, stratify by grade.",
        "Cluster samples are usually chosen to save time and money. Visiting every home on 8 blocks takes far less travel than visiting 100 homes across a city. The cost is precision, unless each cluster looks like the whole population.",
      ],
      "Stratify to be precise. Cluster to save time.",
    ),
  ],
  terms: {
    "Simple random sample (SRS)":
      "A sample chosen so that every group of n units is equally likely.",
    "Stratified random sample":
      "A sample made by taking an SRS from each of several groups of similar units.",
    Strata:
      "Groups of units that are alike in a way that matters to the study. One group is a stratum.",
    "Cluster sample":
      "A sample made by choosing whole groups at random and using every unit in them.",
    "Systematic random sample":
      "A sample made by choosing a random start and then every kth unit.",
    "Without replacement": "Chosen in a way that a unit can be picked only once.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Stratified or cluster?",
      body: "Both begin with groups, so they are easy to confuse. Ask two questions. Are all of the groups used, or only some? And from a chosen group, do you take some units, or all of them?",
      transferQuestion:
        "A theater chooses 6 rows at random and surveys everyone in those rows. The people in front paid more than the people in back. What problem might this cause?",
      feedback:
        "The rows differ in price, so each row is not like the whole audience. If most of the chosen rows are in front, the sample will have too many people who paid more. Stratifying by section would be better.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
