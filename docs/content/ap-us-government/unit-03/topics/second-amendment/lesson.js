import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.5", {
  summary:
    "One sentence from 1791, and a debate over what its first half does to its second.",
  minutes: 6,
  learningGoals: [
    "3.5.A Explain the extent to which the Supreme Court’s interpretation of the Second Amendment reflects a commitment to individual liberty.",
  ],
  bigIdea:
    "The Court reads the amendment as an individual right. It has not said that the right has no limits.",
  context:
    "The required case is McDonald v. Chicago (2010). You need Heller (2008) to understand it.",
  sections: [
    section(
      "the-text",
      "Twenty-seven words.",
      [
        "“A well regulated Militia, being necessary to the security of a free State, the right of the people to keep and bear Arms, shall not be infringed.”",
        table(
          "Two ways to read the sentence",
          ["Reading", "It stresses", "So the right belongs to"],
          [
            ["Collective", "“A well regulated Militia”", "People who serve in a militia"],
            ["Individual", "“The right of the people”", "Each person"],
          ],
        ),
        "For most of American history, the Court said little about this. Then, in 2008, it chose the second reading.",
      ],
      "Which half of the sentence is in charge?",
    ),
    section(
      "heller-mcdonald",
      "Heller, and then McDonald.",
      [
        table(
          "The two cases side by side",
          [
            "Part",
            "District of Columbia v. Heller (2008)",
            "McDonald v. Chicago (2010) · required",
          ],
          [
            [
              "Law",
              "Washington, D.C., banned handguns at home",
              "Chicago had a similar ban",
            ],
            [
              "New question",
              "Is it an individual right?",
              "Does the right limit states and cities too?",
            ],
            ["Ruling", "Yes", "Yes, through the Fourteenth Amendment"],
            ["Reached", "The national government", "The whole country"],
          ],
        ),
        "D.C. is not a state, so Heller did not settle what states could do. That is what McDonald added. The Court held that keeping a handgun at home for self-defense is a fundamental right, and that the due process clause of the Fourteenth Amendment applies it to the states. Topic 3.7 explains this step, called selective incorporation.",
        [
          "What to write on the exam",
          "Heller: individual right. McDonald: incorporated. If the question is about a state or a city, you need McDonald.",
        ],
      ],
      "Heller found the right. McDonald carried it to the states.",
    ),
    section(
      "limits",
      "Which limits are allowed?",
      [
        "In Heller, the Court said that some rules are still lawful, such as bans on guns in schools and limits on who may own them. In New York State Rifle & Pistol Association v. Bruen (2022), it told judges how to decide: a law must fit the nation’s historical tradition of regulating guns.",
        sort(
          "How did the Court rule?",
          "Choose the result in each case.",
          ["Law struck down or blocked", "Law upheld"],
          [
            [
              "Bruen (2022): New York made people show a special need to carry a gun in public",
              0,
              "The Court found no tradition of such a rule.",
            ],
            [
              "Rahimi (2024): people under a court order for domestic violence may not have guns",
              1,
              "History shows that dangerous people could be disarmed.",
            ],
            [
              "Wolford v. Lopez (2026): Hawaii banned licensed carriers from bringing guns into shops without the owner’s permission",
              0,
              "The Court ruled 6–3 that this went too far.",
            ],
            [
              "McDonald (2010): Chicago’s ban on handguns at home",
              0,
              "The right applies to cities and states.",
            ],
          ],
        ),
        "People still disagree. Some believe that more limits would save lives and that the Court has gone too far. Others believe that the right is being treated as less important than other rights. The Court’s test asks what history allows, and judges often read that history in different ways.",
      ],
      "A right, with limits that have to fit history.",
    ),
  ],
  terms: {
    "Second Amendment": "The amendment that protects the right to keep and bear arms.",
    "District of Columbia v. Heller":
      "The 2008 case that found an individual right to have a gun at home.",
    "McDonald v. Chicago":
      "The 2010 case that applied the Second Amendment to the states.",
    "Historical tradition test":
      "The rule from Bruen that a gun law must fit the nation’s history of gun regulation.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Pick the right case",
      body: "A state passes a law that bans all handguns in private homes. A resident sues.",
      transferQuestion:
        "Which case should the resident rely on most, and why is Heller alone not enough?",
      feedback:
        "McDonald. Heller was about a federal district, so by itself it limits only the national government. McDonald applied the same right to states and cities through the Fourteenth Amendment.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3", "gun-cases"],
});
