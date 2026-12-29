import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.7", {
  summary:
    "The Bill of Rights once limited only the national government. One clause, and a century of cases, changed that.",
  minutes: 6,
  learningGoals: [
    "3.7.A Explain the implications of the doctrine of selective incorporation.",
  ],
  bigIdea:
    "The First Amendment says “Congress.” The Fourteenth says “State.” Incorporation joins them.",
  context:
    "You need this idea for McDonald, Gideon, and almost any case in which a state or a city is sued.",
  sections: [
    section(
      "before",
      "At first, only Congress.",
      [
        "In 1833, the Court said that the Bill of Rights did not bind the states. A state could, for example, have an official church, and some did in the early years of the nation.",
        "After the Civil War, the Fourteenth Amendment (1868) told the states: “nor shall any State deprive any person of life, liberty, or property, without due process of law.”",
        image(
          "incorporation",
          "A diagram. On the left is the Bill of Rights, which limits the national government. In the middle is the due process clause of the Fourteenth Amendment. Rights pass through it one case at a time: free speech, 1925; a lawyer, 1963; arms, 2010. On the right are the states and cities, which are then limited too.",
          "One right at a time passes through the Fourteenth Amendment.",
          [
            "Why is it called “selective”?",
            "Because the Court has not applied the whole Bill of Rights at once. It takes one right in one case and asks if it is fundamental. A few parts, such as the grand jury in the Fifth Amendment, still do not bind the states.",
          ],
        ),
      ],
      "The Fourteenth Amendment is the door.",
    ),
    section(
      "one-at-a-time",
      "One right at a time.",
      [
        order(
          "Through the door",
          "Put these in the order in which the Court applied them to the states.",
          [
            "Gitlow v. New York: freedom of speech",
            "Mapp v. Ohio: no use of illegally seized evidence",
            "Gideon v. Wainwright: a lawyer for people who cannot pay",
            "McDonald v. Chicago: the right to bear arms",
          ],
          "The dates are 1925, 1961, 1963, and 2010. Gitlow himself lost his case, but the Court said that freedom of speech binds the states.",
        ),
        sort(
          "Does incorporation matter here?",
          "It matters when a state or a city is limited by the Bill of Rights.",
          ["Yes", "No"],
          [
            [
              "A city bans handguns, and a resident sues.",
              0,
              "A city is part of a state.",
            ],
            [
              "Congress passes a law against criticizing the president.",
              1,
              "The First Amendment limits Congress directly.",
            ],
            [
              "A state tries a man with no lawyer.",
              0,
              "This is the situation in Gideon.",
            ],
            [
              "The FBI searches a home with no warrant.",
              1,
              "The FBI is national, so the Fourth Amendment applies directly.",
            ],
          ],
        ),
      ],
      "State or city? Think Fourteenth.",
    ),
    section(
      "why-it-matters",
      "What changed.",
      [
        table(
          "The effect of incorporation",
          ["Before", "After"],
          [
            [
              "Your rights depended on your state",
              "Basic rights are the same in every state",
            ],
            [
              "States could make many rules with no federal limit",
              "Federal courts can strike down state laws that break these rights",
            ],
            [
              "The Bill of Rights limited one government",
              "It limits thousands: states, counties, cities, and schools",
            ],
          ],
        ),
        "This moved power from the states to the federal courts, so it is also a story about federalism. Still, states keep room to act. They can regulate conduct even when it is tied to religion, as they have with polygamy and with peyote.",
      ],
      "More uniform rights, less power for the states.",
    ),
  ],
  terms: {
    "Selective incorporation":
      "The process by which the Court applies rights in the Bill of Rights to the states, one case at a time.",
    "Due process clause":
      "The words in the Fifth and Fourteenth Amendments that bar taking life, liberty, or property without fair process.",
    "Fourteenth Amendment":
      "The 1868 amendment that limits states with its due process and equal protection clauses.",
    "Gitlow v. New York": "The 1925 case that said freedom of speech binds the states.",
  },
  connections: [
    {
      type: "Links in the course",
      title: "Back to Unit 1",
      body: "The Tenth Amendment keeps for the states the powers that are not given to the nation. Incorporation limits what states can do with those powers.",
      transferQuestion:
        "Would an Anti-Federalist in 1791 have been pleased with selective incorporation?",
      feedback:
        "You could argue both ways. Anti-Federalists wanted strong protection for liberty, and this spreads it. But they feared a distant national government above all, and here national courts strike down state laws. Many would have liked the rights and disliked the judges.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
