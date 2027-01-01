import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.11", {
  summary:
    "How the government responded to social movements through court decisions and legislation.",
  minutes: 6,
  learningGoals: ["3.11.A Explain how the government has responded to social movements."],
  bigIdea:
    "A court can say that something is wrong. It often takes a law, and people to enforce it, to make it stop.",
  context:
    "The required case is Brown v. Board of Education (1954). Know what each of the three laws covers.",
  sections: [
    section(
      "brown",
      "Brown v. Board of Education.",
      [
        "In Topeka, Kansas, Linda Brown’s school for Black children was farther away than the nearest white school. Her family and others, helped by the NAACP and its lawyer Thurgood Marshall, sued.",
        table(
          "The case in four lines",
          ["Part", "Brown v. Board of Education (1954) · required"],
          [
            [
              "Question",
              "Does separating public school children by race deny them equal protection?",
            ],
            ["Ruling", "Yes, by a vote of 9–0"],
            [
              "Reason",
              "“Separate educational facilities are inherently unequal,” even if the buildings are alike",
            ],
            ["Overturned", "Plessy v. Ferguson (1896), for public schools"],
          ],
        ),
        "The Court could not enforce its own ruling. In 1955, it told schools to act “with all deliberate speed,” and many Southern districts did almost nothing. Ten years after Brown, only about 1 in 100 Black children in the South went to school with white children.",
      ],
      "Brown changed the law in a day. It did not change the schools in a day.",
    ),
    section(
      "three-laws",
      "Three laws.",
      [
        table(
          "What each law bans",
          ["Law", "Covers", "Bans discrimination by"],
          [
            [
              "Civil Rights Act of 1964",
              "Public places, such as hotels and restaurants; jobs; programs with federal money",
              "Race, color, religion, national origin, and, for jobs, sex",
            ],
            [
              "Voting Rights Act of 1965",
              "Voting: literacy tests, and changes to voting rules in some states",
              "Race",
            ],
            ["Title IX (1972)", "Schools and colleges that get federal money", "Sex"],
          ],
        ),
        sort(
          "Which law?",
          "Choose the law that best fits each case.",
          ["Civil Rights Act", "Voting Rights Act", "Title IX"],
          [
            ["A restaurant will not serve Black customers.", 0, "It is a public place."],
            [
              "A county makes Black citizens pass a reading test before they can register.",
              1,
              "The act suspended these tests.",
            ],
            [
              "A college has teams for men and none for women.",
              2,
              "It gets federal money and treats the sexes unequally.",
            ],
            [
              "A company will not hire people of a certain religion.",
              0,
              "The act covers jobs.",
            ],
          ],
        ),
      ],
      "1964: places and jobs. 1965: votes. 1972: schools and sex.",
    ),
    section(
      "who-responds",
      "Which branch did what?",
      [
        order(
          "From ruling to result",
          "Put these events in order.",
          [
            "The Supreme Court decides Brown",
            "President Eisenhower sends troops to Little Rock so that nine Black students can enter a school",
            "Congress passes the Civil Rights Act",
            "Marchers are beaten in Selma, Alabama, and Congress passes the Voting Rights Act",
          ],
          "The dates are 1954, 1957, 1964, and 1965. Courts, a president, and Congress each played a part, and a movement pushed all three.",
        ),
        [
          "Which power did Congress use?",
          "For the Civil Rights Act, it used its power over commerce, since hotels and restaurants serve travelers. For the Voting Rights Act, it used the Fifteenth Amendment.",
        ],
      ],
      "Court, president, and Congress, with people pushing.",
    ),
  ],
  terms: {
    "Brown v. Board of Education":
      "The 1954 case that ended legal segregation by race in public schools.",
    "Civil Rights Act of 1964":
      "The law that bans discrimination in public places and jobs.",
    "Voting Rights Act of 1965": "The law that bans discrimination by race in voting.",
    "Title IX":
      "The 1972 law that bans discrimination by sex in schools that get federal money.",
    "De jure segregation": "Separation that is required by law.",
    "De facto segregation":
      "Separation that exists in practice, though no law requires it.",
  },
  connections: [
    {
      type: "Read a graph in words",
      title: "What did the law add to the ruling?",
      body: "In the South, about 1 percent of Black students were in school with white students in 1964. By the early 1970s, it was more than 80 percent. In between came the Civil Rights Act, which let the government cut off money to segregated schools.",
      transferQuestion: "What does this suggest about courts and Congress?",
      feedback:
        "It suggests that a ruling without enforcement may change little, and that Congress has a tool that courts lack: money. It does not prove that Brown was useless. The law came from a movement that Brown had encouraged, and courts kept ordering plans in the same years.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
