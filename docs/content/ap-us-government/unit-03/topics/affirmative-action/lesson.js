import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.13", {
  summary:
    "Can the government use race to undo what was done because of race? The Court has given more than one answer.",
  minutes: 6,
  learningGoals: [
    "3.13.A Describe the debates about affirmative action policies on the Supreme Court.",
  ],
  bigIdea:
    "Both sides claim the equal protection clause. They disagree about what it is for.",
  context:
    "No case here is required, but the debate is. Be ready to explain both sides fairly.",
  sections: [
    section(
      "the-debate",
      "Two readings of one clause.",
      [
        "Affirmative action means policies that take race, ethnicity, or sex into account to open jobs or schools to groups that were shut out. Supporters and critics both want equal treatment. They define it differently.",
        table(
          "The two sides",
          ["Compare", "Color-blind reading", "Race-conscious reading"],
          [
            [
              "Equal protection means",
              "The government may not treat people differently by race, for any reason",
              "The government may use race to undo the effects of discrimination",
            ],
            [
              "Best argument",
              "Sorting people by race is wrong, even with good intentions, and it can hurt others who did nothing",
              "Ignoring race does not make its effects go away",
            ],
            ["Justice who argued it", "Clarence Thomas", "Thurgood Marshall"],
          ],
        ),
        sort(
          "Which reading?",
          "Decide which side would say each sentence.",
          ["Color-blind", "Race-conscious"],
          [
            [
              "“The way to stop discrimination is to stop discriminating.”",
              0,
              "It rejects any use of race. Chief Justice Roberts wrote a similar line in 2007.",
            ],
            [
              "“You cannot put a weight on one runner for 300 years and call the race fair when you take it off.”",
              1,
              "It asks the law to deal with past harm.",
            ],
            [
              "“An applicant should be judged as a person and not as a member of a group.”",
              0,
              "It rejects sorting by group.",
            ],
            [
              "“A class with many kinds of students teaches everyone more.”",
              1,
              "This is the argument from diversity.",
            ],
          ],
        ),
      ],
      "The clause is the same. The history that each side sees in it is different.",
    ),
    section(
      "the-cases",
      "How the rulings moved.",
      [
        order(
          "Admissions at the Court",
          "Put these cases in order, earliest first.",
          [
            "Bakke: no fixed number of seats, but race may be one factor",
            "Grutter: a law school may look at race as part of the whole person",
            "Fisher: a university’s plan survives a close look",
            "SFFA v. Harvard: race may not be used in admissions",
          ],
          "The dates are 1978, 2003, 2016, and 2023. On the same day as Grutter, in Gratz v. Bollinger, the Court struck down a plan that gave a fixed number of points for race.",
        ),
        table(
          "What each ruling allowed",
          ["Case", "Allowed", "Not allowed"],
          [
            [
              "Regents v. Bakke (1978)",
              "Race as one factor",
              "Quotas, or a set number of seats",
            ],
            [
              "Grutter v. Bollinger (2003)",
              "Looking at each applicant as a whole, race included",
              "Automatic points (in Gratz)",
            ],
            [
              "SFFA v. Harvard (2023)",
              "Letting applicants write about how race has affected their lives",
              "Using race itself in admissions",
            ],
          ],
        ),
      ],
      "1978 to 2023: allowed as one factor. Since 2023: not allowed in college admissions.",
    ),
    section(
      "scrutiny",
      "The test in action.",
      [
        "Because these policies sort by race, the Court uses strict scrutiny. In Grutter, it said that a diverse student body is a compelling interest. In 2023, it said that this goal was too vague to measure and that the programs had no clear end. So the test stayed the same, and the answer changed.",
        [
          "Be exact about 2023",
          "Students for Fair Admissions v. Harvard was about college admissions. It did not decide every question about jobs, contracts, or military academies.",
        ],
      ],
      "Same test, different answer.",
    ),
  ],
  terms: {
    "Affirmative action":
      "Policies that consider race, ethnicity, or sex to open opportunities to groups that were shut out.",
    Quota: "A fixed number of places set aside for a group.",
    "Regents v. Bakke": "The 1978 case that barred quotas but let race be one factor.",
    "Grutter v. Bollinger":
      "The 2003 case that let a law school consider race as part of a full review.",
    "SFFA v. Harvard": "The 2023 case that ended the use of race in college admissions.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "State both sides fairly",
      body: "The Argument Essay asks you to answer another view. That works only if you can state it as its supporters would.",
      transferQuestion:
        "Write one sentence for each side of this debate that the other side would accept as fair.",
      feedback:
        "Color-blind: “People who hold this view believe that the Constitution protects each person, and that being judged by race is an injury even when it is meant to help someone else.” Race-conscious: “People who hold this view believe that equality has to be judged by results in real life, and that ignoring race leaves old injuries in place.” Neither sentence calls the other side ignorant or cruel.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
