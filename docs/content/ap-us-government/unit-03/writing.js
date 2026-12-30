// Free-response practice in the AP U.S. Government format: SCOTUS Comparison (4 points)
// and Concept Application (3 points).
import { frq } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "A shirt in the hallway",
    headline: "Compare a new case about student speech with a required case.",
    kind: "SCOTUS Comparison",
    prompt:
      "This case is made up for practice. In Rivera v. Lakeside School District, a public high school told Ana Rivera to turn her shirt inside out. The shirt said “Close the Old Mill” and was about a local factory that many families worked for. Some students complained that they disliked it. No class was interrupted. Rivera refused, was suspended for three days, and sued. A court ruled that the school had violated her rights.",
    parts: [
      {
        id: "a",
        ask: "Identify the constitutional clause that is common to both Rivera v. Lakeside School District and Tinker v. Des Moines Independent Community School District (1969).",
        points: [
          [
            "Common clause",
            "Earn the point for the free speech clause of the First Amendment.",
          ],
        ],
        answer: "Both cases rest on the free speech clause of the First Amendment.",
        review: ["3.3", "required-cases", "Schenck and Tinker"],
      },
      {
        id: "b1",
        ask: "Describe the facts and the ruling in Tinker that you will compare with Rivera.",
        points: [
          [
            "Facts and ruling in Tinker",
            "Earn the point for relevant facts and the holding, such as that students were suspended for wearing black armbands to protest the Vietnam War, and the Court ruled that the school could not punish them without a substantial disruption.",
          ],
        ],
        answer:
          "In Tinker, students wore black armbands to protest the Vietnam War and were suspended. The Supreme Court ruled that student speech is protected unless it substantially disrupts the work of the school.",
        review: ["3.3", "required-cases", "Schenck and Tinker"],
      },
      {
        id: "b2",
        ask: "Explain why the facts in both cases led to a similar ruling.",
        points: [
          [
            "Link the facts to the ruling",
            "Earn the point for explaining that in both cases students expressed a view peacefully, with no substantial disruption, so the school could not punish them.",
          ],
        ],
        answer:
          "In both cases, a student used clothing to express a view about a public question, and classes went on as usual. Because other students’ dislike is not a substantial disruption, the school had no good reason to stop the message, and so each ruling favored the student.",
        review: ["3.3", "limits", "Four types of limits"],
      },
      {
        id: "c",
        ask: "Describe an action that people in the town who disagree with the ruling in Rivera could take to limit its effect.",
        points: [
          [
            "Action",
            "Earn the point for an action that could work, such as appealing the ruling, electing a new school board, or asking the board for a dress code that treats every message in the same way.",
          ],
        ],
        answer:
          "They could ask the school board to adopt a dress code that bans all writing on clothing. Because it would not depend on the message, a court would be more likely to see it as a rule about manner and to let it stand.",
        review: ["3.3", "limits", "Four types of limits"],
      },
    ],
    alternate:
      "In (c), you could state that the district might appeal to a higher court and argue that the shirt upset families who depend on the factory, though dislike alone would probably not be enough.",
    errors: [
      "Writing only “the First Amendment” in (a). Name the clause: free speech.",
      "Describing Tinker with no ruling, or a ruling with no facts.",
      "In (b2), repeating both cases without explaining why the facts matter.",
      "In (c), saying that voters can overturn a court ruling directly. They cannot.",
    ],
  }),
  frq(3, 2, {
    title: "A law about phones",
    headline: "Apply the balance between liberty and safety to a new law.",
    kind: "Concept Application",
    prompt:
      "This scenario is hypothetical. After a string of robberies, a state passes a law that lets police search the phone of anyone they arrest, without asking a judge. The governor says, “Every hour that we spend waiting for a signature is an hour that a thief can use.” A civil liberties group announces that it will challenge the law.",
    parts: [
      {
        id: "a",
        ask: "Describe the constitutional protection that the group is most likely to use against the law.",
        points: [
          [
            "Constitutional protection",
            "Earn the point for describing the Fourth Amendment’s protection against unreasonable searches, which usually requires a warrant.",
          ],
        ],
        answer:
          "The group will use the Fourth Amendment, which protects people from unreasonable searches and usually requires police to obtain a warrant from a judge.",
        review: ["3.6", "fourth", "Searches in a digital age"],
      },
      {
        id: "b",
        ask: "In the context of the scenario, explain why that protection applies to a law passed by a state and not only to acts of the national government.",
        points: [
          [
            "Incorporation",
            "Earn the point for explaining that the Fourteenth Amendment’s due process clause applies the Fourth Amendment to the states (selective incorporation), so this state’s law can be struck down.",
          ],
        ],
        answer:
          "The Bill of Rights at first limited only the national government. Through selective incorporation, the Supreme Court has used the due process clause of the Fourteenth Amendment to apply the Fourth Amendment to the states. Therefore, a state law that lets police search phones without a warrant can be struck down.",
        review: ["3.7", "before", "At first, only Congress"],
      },
      {
        id: "c",
        ask: "In the context of the scenario, explain how the governor’s statement reflects the tension between individual liberty and public order.",
        points: [
          [
            "Tension",
            "Earn the point for explaining both sides: the governor stresses speed and safety, and the law would reduce the privacy of people who are arrested.",
          ],
        ],
        answer:
          "The governor argues that the need to catch thieves quickly outweighs the delay of asking a judge. This favors public order. But the judge’s signature is the step that protects people, including those who are arrested by mistake, from having their private lives searched. The law would gain speed by giving up that protection.",
        review: ["3.6", "weigh", "The same scale, three times"],
      },
    ],
    alternate:
      "In (a), you can add that in Riley v. California (2014) the Court ruled that police generally need a warrant to search the phone of a person whom they have arrested.",
    errors: [
      "Naming the Fourth Amendment in (a) without describing what it protects.",
      "Answering (b) with the supremacy clause. That clause puts federal law above state law, but incorporation comes from the Fourteenth Amendment.",
      "Giving only one side in (c). A tension has two.",
      "Omitting the scenario. Parts (b) and (c) ask for it.",
    ],
  }),
];
