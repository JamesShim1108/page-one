import { bank as build, question, stimulus, table } from "../../../kit.js";

const survey = stimulus(
  table(
    "Should colleges consider race in admissions? (percent; made up for practice)",
    ["Group", "Yes", "No", "Not sure"],
    [
      ["Ages 18 to 29", "41", "40", "19"],
      ["Ages 30 to 64", "30", "55", "15"],
      ["Ages 65 and over", "24", "66", "10"],
    ],
  ),
);

export const bank = build("3.13", [
  question(
    "the-debate",
    1,
    "easy",
    "What is the purpose of affirmative action?",
    [
      ["To separate students by race", "This is segregation."],
      [
        "To let courts choose who is hired",
        "Courts review policies but do not choose workers.",
      ],
      ["To open opportunities to groups that were shut out", null],
      ["To set the same tuition for every student", "It is not about price."],
    ],
    "D",
    "It has been used in hiring, contracts, and admissions.",
    "Whom is it meant to help, and why?",
  ),
  question(
    "the-cases",
    2,
    "easy",
    "What did Regents v. Bakke (1978) forbid?",
    [
      ["Setting aside a fixed number of seats by race", null],
      ["Considering race at all", "It allowed race as one factor."],
      ["Admitting students from other states", "This was not at issue."],
      ["Asking applicants to write essays", "This was not at issue."],
    ],
    "B",
    "The medical school had held 16 of 100 places for minority students.",
    "Quotas are fixed numbers.",
  ),
  question(
    "scrutiny",
    1,
    "easy",
    "Which test does the Court use for a government policy that sorts people by race?",
    [
      ["Clear and present danger", "This concerns speech."],
      ["Substantial disruption", "This concerns student speech."],
      [
        "Reasonable basis",
        "This is a light test for laws that do not sort by race or sex.",
      ],
      ["Strict scrutiny", null],
    ],
    "C",
    "There must be a compelling interest, and the policy must be narrowly tailored.",
    "It is the hardest test for a law to pass.",
  ),
  question(
    "the-cases",
    2,
    "medium",
    "How did SFFA v. Harvard (2023) change the law?",
    [
      ["It required colleges to use quotas.", "Quotas had been barred since 1978."],
      ["It barred the use of race itself in college admissions.", null],
      [
        "It ended strict scrutiny for policies about race.",
        "The Court applied strict scrutiny and found that the programs failed.",
      ],
      [
        "It stopped applicants from writing about their own experience of race.",
        "It said that they may still do so.",
      ],
    ],
    "D",
    "It ended the rule from Bakke and Grutter that race could be one factor among many.",
    "What could Harvard do before that it cannot do now?",
  ),
  question(
    "the-debate",
    5,
    "medium",
    "Which argument reflects the color-blind reading of the equal protection clause?",
    [
      ["The government should not treat people differently by race, even to help.", null],
      [
        "The government should use race to make up for past discrimination.",
        "This is the race-conscious reading.",
      ],
      [
        "The government should leave all questions about race to private groups.",
        "This is not about how to read the clause.",
      ],
      [
        "The government should consider race only when most people in a state agree.",
        "The clause does not depend on a vote.",
      ],
    ],
    "C",
    "On this view, the clause protects each person rather than groups.",
    "“Color-blind” means that the law does not see race.",
  ),
  question(
    "the-debate",
    3,
    "medium",
    "Which of the following conclusions do the data support?",
    [
      ["Most people in every age group say yes.", "No group reaches 50 percent."],
      [
        "The oldest group is the least sure of its opinion.",
        "It has the smallest share of “not sure.”",
      ],
      ["Support is lower in the older groups.", null],
      [
        "Young people have more education than older people.",
        "The table does not show education.",
      ],
    ],
    "D",
    "“Yes” falls from 41 to 30 to 24 percent as age rises.",
    "Read down the “Yes” column.",
    survey,
  ),
  question(
    "scrutiny",
    2,
    "hard",
    "In both Grutter (2003) and SFFA (2023), the Court used strict scrutiny, and it reached different results. What best explains this?",
    [
      [
        "The first case was about jobs, and the second was about schools.",
        "Both were about admissions.",
      ],
      ["The Constitution was amended between the two cases.", "It was not."],
      ["The Court in 2023 found the goal of diversity too vague to measure.", null],
      [
        "The Court in 2003 had not yet invented strict scrutiny, and so it used another test.",
        "Grutter applied strict scrutiny.",
      ],
    ],
    "D",
    "In 2003, the Court deferred to the law school’s judgment. In 2023, it asked for goals that a court could check, and found none.",
    "The test has two parts. On which part did the two Courts differ?",
  ),
  question(
    "the-cases",
    1,
    "hard",
    "After 2023, a college wants a class with many types of students. Which step is most clearly allowed?",
    [
      [
        "Adding points for applicants of certain races",
        "This was barred in Gratz, even before 2023.",
      ],
      ["Holding ten percent of its seats for one ethnic group", "This is a quota."],
      [
        "Checking the race of students before it sends its last letters",
        "This uses race in admissions.",
      ],
      ["Giving more weight to applicants from families with low incomes", null],
    ],
    "C",
    "Income is not race, so the policy does not need to pass strict scrutiny.",
    "Which step does not sort people by race?",
  ),
]);
