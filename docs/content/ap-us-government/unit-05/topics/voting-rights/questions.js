import { bank as build, question } from "../../../kit.js";

export const bank = build("5.1", [
  question(
    "amendments",
    1,
    "easy",
    "Which amendment lowered the voting age to 18?",
    [
      ["The Nineteenth Amendment", "This one is about sex."],
      ["The Twenty-fourth Amendment", "This one is about poll taxes."],
      ["The Twenty-sixth Amendment", null],
      ["The Seventeenth Amendment", "This one is about electing senators."],
    ],
    "B",
    "It was ratified in 1971, during the Vietnam War.",
    "It is the most recent of the voting amendments.",
  ),
  question(
    "models",
    1,
    "easy",
    "A voter says, “Unemployment has fallen since she took office, so I will vote for her again.” Which model does this fit?",
    [
      ["Retrospective voting", null],
      ["Prospective voting", "This looks at what a candidate may do later."],
      ["Straight-ticket voting", "The voter does not mention a party."],
      [
        "Rational choice voting",
        "The voter judges a record and does not mention a personal gain.",
      ],
    ],
    "B",
    "The voter looks back at the record of the person in office.",
    "Is the voter talking about the past or the future?",
  ),
  question(
    "amendments",
    1,
    "medium",
    "Before 1964, a state charged citizens two dollars to vote in a presidential election. Which amendment ended this?",
    [
      [
        "The Fifteenth Amendment",
        "It bars denial by race, and the fee applied to everyone.",
      ],
      ["The Fourteenth Amendment", "The amendment that names poll taxes came later."],
      ["The Nineteenth Amendment", "This one is about sex."],
      ["The Twenty-fourth Amendment", null],
    ],
    "A",
    "It bans a poll tax in federal elections.",
    "The fee has a name: a poll tax.",
  ),
  question(
    "vra",
    1,
    "medium",
    "Why did Congress pass the Voting Rights Act in 1965, although the Fifteenth Amendment already existed?",
    [
      [
        "The amendment covered only elections for the Senate.",
        "It covers all elections.",
      ],
      ["States still used devices such as literacy tests to block Black voters.", null],
      [
        "The Supreme Court had struck down the amendment as a violation of federalism.",
        "The Court cannot strike down an amendment.",
      ],
      ["The amendment had an end date of 1965.", "It has none."],
    ],
    "C",
    "The law gave the national government tools to enforce the amendment.",
    "Think of the difference between a promise and its enforcement.",
  ),
  question(
    "vra",
    1,
    "medium",
    "What was the effect of Shelby County v. Holder (2013)?",
    [
      [
        "Certain states could change voting rules without first getting federal approval.",
        null,
      ],
      [
        "Literacy tests became legal again in the states that had once used them.",
        "They are still banned.",
      ],
      [
        "All states now need approval from the national government to change voting rules.",
        "The ruling went in the opposite direction.",
      ],
      [
        "Congress lost the power to pass any law about voting.",
        "The Court said that Congress could write a new formula.",
      ],
    ],
    "D",
    "The Court struck down the formula that decided which places needed preclearance.",
    "Preclearance means approval in advance.",
  ),
  question(
    "models",
    1,
    "medium",
    "Which voter is the best example of rational choice voting?",
    [
      [
        "A student who votes the way that her parents do",
        "This is habit or socialization.",
      ],
      [
        "A driver who votes for every candidate of his party",
        "This is straight-ticket voting.",
      ],
      ["A teacher who votes for the candidate who would raise teachers’ pay", null],
      [
        "A retired soldier who votes against a mayor because the city’s roads got worse during her term",
        "He judges a record, so this is retrospective.",
      ],
    ],
    "D",
    "The teacher weighs the candidates by her own interest.",
    "Look for a voter who asks, “What is in it for me?”",
  ),
  question(
    "amendments",
    1,
    "hard",
    "How did the Seventeenth Amendment expand democratic participation?",
    [
      [
        "It gave each state a number of senators based on its population.",
        "Each state still has two.",
      ],
      ["It let voters choose senators in place of state legislatures.", null],
      [
        "It gave voters the power to remove a senator before the end of a term.",
        "There is no recall for members of Congress.",
      ],
      ["It set a limit of two terms for each senator.", "Senators have no term limit."],
    ],
    "A",
    "Senators became directly answerable to the people of a state.",
    "Who chose senators in 1787?",
  ),
  question(
    "amendments",
    5,
    "hard",
    "Which evidence best supports the claim that an amendment alone may not secure a right?",
    [
      [
        "The Twenty-sixth Amendment was ratified in about three months.",
        "This is about speed, and not about whether it worked.",
      ],
      [
        "Women voted in some Western states before 1920.",
        "This shows a right that came before an amendment.",
      ],
      [
        "The Constitution has been amended 27 times since it was ratified.",
        "The number of amendments does not show whether any of them worked.",
      ],
      [
        "Few Black citizens could vote in Mississippi in 1960, 90 years after the Fifteenth Amendment.",
        null,
      ],
    ],
    "B",
    "The right was in the Constitution, and people were still kept from using it.",
    "You need a case in which the words existed and the right did not.",
  ),
]);
