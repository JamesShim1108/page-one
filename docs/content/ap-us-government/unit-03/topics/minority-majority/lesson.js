import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.12", {
  summary:
    "How the Supreme Court has both restricted and protected the rights of minority groups.",
  minutes: 7,
  learningGoals: [
    "3.12.A Explain how the government has at times restricted, and at other times protected, the civil rights of minority groups.",
  ],
  bigIdea:
    "Majorities can win elections. Courts and the Constitution are supposed to protect those who cannot.",
  context:
    "Two required cases meet here, Brown and Shaw v. Reno. You met Shaw in Topic 2.3.",
  sections: [
    section(
      "back-and-forth",
      "Forward and back.",
      [
        image(
          "equal-protection-timeline",
          "A timeline. 1863 and 1865: the Emancipation Proclamation and the Thirteenth Amendment, protected. 1896: Plessy v. Ferguson, restricted. 1954: Brown v. Board of Education, protected. 1965: the Voting Rights Act, protected. 1993: Shaw v. Reno, race limited in drawing districts. 2026: Louisiana v. Callais, race limited further in drawing districts.",
          "Green marks protection for minority groups. Red marks a restriction. Gold marks a limit on the use of race that the Court applies to everyone.",
          [
            "In which direction does history move here?",
            "It does not move in one direction. Rights grew after the Civil War, were taken away for more than half a century, and grew again. The last two cases show a debate about whether the government may use race even to help a minority group.",
          ],
        ),
        "The Emancipation Proclamation (1863) and the Thirteenth Amendment (1865) ended slavery. But Southern states soon passed laws that separated people by race. In Plessy v. Ferguson (1896), the Court said that this was allowed if the separate places were equal. They were almost never equal.",
      ],
      "“Separate but equal” lasted for 58 years.",
    ),
    section(
      "strict-scrutiny",
      "How closely does the Court look?",
      [
        table(
          "When a law treats groups differently",
          ["The law sorts people by", "The Court asks", "The government usually"],
          [
            [
              "Race",
              "Is there a compelling interest, and is the law narrowly tailored to it? (strict scrutiny)",
              "Loses",
            ],
            [
              "Sex",
              "Is there an important interest, and is the law closely related to it?",
              "Has a hard time",
            ],
            [
              "Age, income, and most other things",
              "Is there any reasonable basis?",
              "Wins",
            ],
          ],
        ),
        sort(
          "Which test?",
          "Choose the test that the Court would use.",
          ["Strict scrutiny", "Reasonable basis"],
          [
            [
              "A state gives a tax cut to people over 65.",
              1,
              "Age needs only a reasonable basis.",
            ],
            [
              "A school assigns students to classes by race.",
              0,
              "Race gets the closest look.",
            ],
            [
              "A city charges higher fees for large trucks.",
              1,
              "This does not sort people by race or sex.",
            ],
            [
              "A state draws a district mainly to gather voters of one race.",
              0,
              "Shaw v. Reno says so.",
            ],
          ],
        ),
      ],
      "The more suspicious the reason, the closer the look.",
    ),
    section(
      "districts",
      "Drawing districts by race.",
      [
        "After 1990, North Carolina drew a long, thin district so that Black voters would be the majority there and could elect someone they chose. White voters sued. In Shaw v. Reno (1993), the Court held that districts drawn mainly by race must pass strict scrutiny, even if the purpose is to help a minority group.",
        "In Louisiana v. Callais (2026), the Court went further. Louisiana had drawn a second district with a Black majority after lower courts said that the Voting Rights Act probably required it. By 6 to 3, the Court struck the map down. It said that Section 2 of the act is broken only when there is strong reason to think that a state drew its map on purpose to give minority voters less opportunity because of their race.",
        table(
          "Two views of the same map",
          ["View", "Argument"],
          [
            [
              "Race should not decide",
              "Equal protection means that a state may not sort voters by race, whatever its reason",
            ],
            [
              "Race has to be seen",
              "Where people vote along racial lines, a minority may never win a seat unless the map takes notice",
            ],
          ],
        ),
      ],
      "Shaw: strict scrutiny, even for a map that is meant to help.",
    ),
  ],
  terms: {
    "Plessy v. Ferguson":
      "The 1896 case that allowed segregation if places were “separate but equal.”",
    "Strict scrutiny":
      "The hardest test for a law: it must serve a compelling interest and be narrowly tailored.",
    "Majority-minority district":
      "A district in which a racial or ethnic minority makes up most of the voters.",
    "Shaw v. Reno":
      "The 1993 case that applied strict scrutiny to districts drawn mainly by race.",
    "Thirteenth Amendment": "The 1865 amendment that ended slavery.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Put Brown and Shaw together",
      body: "Both cases rest on the equal protection clause. In Brown, Black families won. In Shaw, white voters won.",
      transferQuestion:
        "What principle can explain both results, and what would a critic say?",
      feedback:
        "The principle is that the government should not sort people by race. A critic would say that the two are not alike: in Brown, race was used to shut a group out, and in Shaw, it was used to let one in. The justices themselves have divided on this question for decades.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3", "callais"],
});
