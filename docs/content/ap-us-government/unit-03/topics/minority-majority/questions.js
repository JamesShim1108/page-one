import { bank as build, question } from "../../../kit.js";

export const bank = build("3.12", [
  question(
    "back-and-forth",
    2,
    "easy",
    "What did Plessy v. Ferguson allow?",
    [
      ["Slavery in the Southern states", "The Thirteenth Amendment had ended this."],
      [
        "Voting by women in federal elections",
        "This came with the Nineteenth Amendment.",
      ],
      ["Segregation, if places were “separate but equal”", null],
      ["Districts drawn mainly by race", "This was the issue in Shaw v. Reno."],
    ],
    "D",
    "It stood until Brown rejected it for public schools in 1954.",
    "Three words sum up the rule.",
  ),
  question(
    "back-and-forth",
    1,
    "easy",
    "Which amendment ended slavery?",
    [
      ["The Thirteenth", null],
      ["The Fourteenth", "This gave citizenship and equal protection."],
      ["The Fifteenth", "This barred denying the vote because of race."],
      ["The Tenth", "This concerns powers kept by the states."],
    ],
    "B",
    "It was ratified in 1865.",
    "It is the first of the three that followed the Civil War.",
  ),
  question(
    "strict-scrutiny",
    1,
    "easy",
    "When does the Court use strict scrutiny?",
    [
      ["When a law sorts people by income", "This needs only a reasonable basis."],
      ["When a law sorts people by race", null],
      ["When a law raises taxes on business", "Tax laws receive a light review."],
      ["When a law is passed by a small margin", "The vote does not matter."],
    ],
    "D",
    "The government must show a compelling interest and a narrowly tailored law.",
    "Which reason for sorting people is the most suspicious?",
  ),
  question(
    "districts",
    2,
    "medium",
    "What did the Court hold in Shaw v. Reno?",
    [
      [
        "States may never think about race when they draw districts.",
        "The Court said that race may not be the primary reason without strict scrutiny.",
      ],
      [
        "Federal courts may not hear cases about districts.",
        "Baker v. Carr had said that they may.",
      ],
      [
        "Every state must draw at least one majority-minority district.",
        "It made such districts harder to defend.",
      ],
      ["Districts drawn mainly by race must pass strict scrutiny.", null],
    ],
    "A",
    "This holds even if the goal is to help a minority group elect a candidate.",
    "It connects race with the hardest test.",
  ),
  question(
    "districts",
    2,
    "medium",
    "How are Brown and Shaw alike?",
    [
      ["Both rest on the equal protection clause.", null],
      [
        "Both were won by the NAACP.",
        "The NAACP brought Brown. White voters brought Shaw.",
      ],
      ["Both were about public schools.", "Shaw was about a voting district."],
      [
        "Both upheld a state law that sorted people by race.",
        "Brown struck one down, and Shaw let a challenge to one go forward.",
      ],
    ],
    "D",
    "In each, the question was whether a state could treat people differently because of race.",
    "Which clause appears in both?",
  ),
  question(
    "districts",
    1,
    "medium",
    "What did Louisiana v. Callais (2026) change?",
    [
      [
        "It ended the right of Black citizens to vote in Louisiana.",
        "The right to vote was not at issue.",
      ],
      [
        "It ruled that all of the Voting Rights Act is unconstitutional.",
        "It changed how one section is read.",
      ],
      [
        "It made it harder to use the Voting Rights Act to require majority-minority districts.",
        null,
      ],
      [
        "It ordered every state to draw its districts by computer and without any people.",
        "It did not order this.",
      ],
    ],
    "B",
    "The Court now looks for a strong sign that a state meant to give minority voters less opportunity.",
    "Was the act struck down, or read more narrowly?",
  ),
  question(
    "back-and-forth",
    5,
    "hard",
    "Which evidence best supports the claim that courts do not always protect minority rights?",
    [
      [
        "Brown v. Board of Education was decided 9–0.",
        "In Brown, the Court protected them.",
      ],
      ["Plessy v. Ferguson upheld segregation for more than fifty years.", null],
      [
        "Congress passed the Voting Rights Act in 1965.",
        "This concerns Congress, and it protected rights.",
      ],
      [
        "The Thirteenth Amendment was added in 1865.",
        "This is an amendment rather than a ruling.",
      ],
    ],
    "A",
    "The Court read the equal protection clause in a way that let states separate people by race.",
    "Identify a ruling that a minority group lost.",
  ),
  question(
    "strict-scrutiny",
    1,
    "hard",
    "A state gives extra school money to districts where most families are poor. Many of these districts have mostly Latino students. How would the Court most likely review the law?",
    [
      [
        "With strict scrutiny, because Latino students receive a benefit",
        "The law does not sort by ethnicity.",
      ],
      [
        "With strict scrutiny, because the law is about schools",
        "The subject of a law does not decide the test.",
      ],
      [
        "It would not review it, because states run their own schools",
        "State laws can be challenged under the Fourteenth Amendment.",
      ],
      ["With a light test, because the law sorts by income", null],
    ],
    "A",
    "A law based on income needs a reasonable basis, even if its effects differ by group.",
    "What does the text of the law use to sort people?",
  ),
]);
