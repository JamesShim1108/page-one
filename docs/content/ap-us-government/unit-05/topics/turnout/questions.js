import { bank as build, question, stimulus, table } from "../../../kit.js";

const national = stimulus(
  table(
    "National turnout, percent of eligible voters",
    ["Year", "Turnout"],
    [
      ["2012", "58.6%"],
      ["2014", "36.7%"],
      ["2016", "60.1%"],
      ["2018", "50.0%"],
      ["2020", "66.6%"],
      ["2022", "46.2%"],
      ["2024", "63.9%"],
    ],
  ),
);

export const bank = build("5.2", [
  question(
    "zigzag",
    3,
    "easy",
    "What pattern do the data show?",
    [
      [
        "Turnout rises in every election.",
        "It falls in 2014, 2018, 2022, and 2024 from the election before.",
      ],
      ["Turnout is higher in presidential years than in midterms.", null],
      [
        "Turnout is above 50% in every year shown.",
        "It was 36.7% in 2014 and 46.2% in 2022.",
      ],
      ["Turnout in midterms has fallen each time.", "It rose from 2014 to 2018."],
    ],
    "D",
    "The years 2012, 2016, 2020, and 2024 are all higher than the years in between.",
    "Mark the presidential years first.",
    national,
  ),
  question(
    "who-votes",
    1,
    "easy",
    "What is political efficacy?",
    [
      ["The right to vote in every election", "This is suffrage."],
      ["The share of eligible people who vote", "This is turnout."],
      [
        "A lasting sense of loyalty to one political party",
        "This is party identification.",
      ],
      ["The belief that your participation matters", null],
    ],
    "C",
    "People with high efficacy are more likely to vote.",
    "It is something that a person feels.",
  ),
  question(
    "rules",
    1,
    "medium",
    "Which change by a state would most likely raise turnout?",
    [
      ["Letting voters register on Election Day", null],
      ["Closing polling places two hours earlier", "This gives people less time."],
      [
        "Moving the deadline to register from 10 days to 30 days before the election",
        "More people would miss it.",
      ],
      [
        "Ending voting by mail for people who are at home",
        "This makes voting harder for them.",
      ],
    ],
    "C",
    "It removes a deadline that many people miss.",
    "Find the change that removes a step or a limit.",
  ),
  question(
    "zigzag",
    3,
    "medium",
    "Which of the following conclusions about 2014 and 2018 is best supported?",
    [
      [
        "More people voted in 2018 because a president was on the ballot.",
        "Neither year had a presidential race.",
      ],
      [
        "Turnout rose because of a new national law on registration.",
        "The table gives no cause.",
      ],
      ["Even for the same type of election, turnout can change a great deal.", null],
      [
        "Half of all registered voters took part in 2018.",
        "The figure is a share of eligible voters.",
      ],
    ],
    "A",
    "Both were midterms, and turnout rose by more than 13 points.",
    "First ask whether the two are the same type of election.",
    national,
  ),
  question(
    "who-votes",
    1,
    "medium",
    "Which pair of facts would best predict that a person votes?",
    [
      [
        "The person is 22 and has moved this year.",
        "Young people and recent movers vote less.",
      ],
      [
        "The person is 35 and thinks that politics is a waste of time.",
        "Low efficacy predicts staying home.",
      ],
      ["The person is 28 and did not finish high school.", "Both predict lower turnout."],
      ["The person is 70 and has a college degree.", null],
    ],
    "B",
    "Turnout rises with age and with education.",
    "Use the two strongest demographic predictors.",
  ),
  question(
    "rules",
    1,
    "medium",
    "Why can turnout differ so much from one state to another in the same presidential election?",
    [
      [
        "The Constitution requires different voting ages in different states.",
        "It is 18 in all of them.",
      ],
      ["States set many of their own rules on registration and on ways to vote.", null],
      [
        "Only some states allow women and minorities to vote.",
        "Amendments protect these rights everywhere.",
      ],
      [
        "Congress decides how many people in each state are allowed to vote.",
        "Congress sets no such number.",
      ],
    ],
    "D",
    "States also differ in the age and education of their people, and in how close the race is.",
    "Who runs elections in the United States?",
  ),
  question(
    "vote-choice",
    1,
    "hard",
    "A researcher wants to predict whom a person will vote for, and not whether the person will vote. Which fact is most useful?",
    [
      ["The person’s party identification", null],
      [
        "The person’s registration date",
        "This tells little about whom the person supports.",
      ],
      [
        "The hours of the person’s polling place",
        "This affects whether the person votes.",
      ],
      [
        "The person’s sense of political efficacy",
        "This also predicts whether, not for whom.",
      ],
    ],
    "D",
    "Party identification is the strongest single predictor of vote choice.",
    "Separate two questions: will they vote, and for whom?",
  ),
  question(
    "rules",
    5,
    "hard",
    "Which evidence would best support the claim that a voter ID law lowered turnout in a state?",
    [
      [
        "Turnout fell in the first election after the law, which was a midterm that followed a presidential election.",
        "Midterms are always lower, so the law may have had no effect.",
      ],
      [
        "Many voters told a poll that they disliked the law.",
        "An opinion is not a change in turnout.",
      ],
      [
        "Turnout fell in that state from one midterm to the next, but not in similar states with no new law.",
        null,
      ],
      [
        "The state had lower turnout than the nation both before and after the law.",
        "This shows no change.",
      ],
    ],
    "A",
    "It compares the same type of election and uses similar states as a control.",
    "Identify a fair comparison: same type of election, similar states.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "vote-choice",
    1,
    "medium",
    "A voter usually supports one party but chooses the other party’s candidate for governor because of her record as a mayor. Which factor decided this vote?",
    [
      ["Candidate characteristics", null],
      [
        "Demographic characteristics",
        "The story does not mention the voter’s age, religion, race, or gender.",
      ],
      ["Voter turnout", "Turnout is whether people vote, not whom they choose."],
      ["Party identification", "The voter went against the usual party."],
    ],
    "D",
    "The voter trusted this candidate’s experience more than the party label.",
    "Ask what the voter named as the reason.",
    { bookOnly: true },
  ),
]);
