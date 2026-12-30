import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "How Federalists and Anti-Federalists differed over central power, examined in Federalist No. 10 and Brutus No. 1.",
  minutes: 9,
  learningGoals: [
    "1.3.A Explain how Federalist and Anti-Federalist views on central government and democracy are reflected in U.S. foundational documents.",
  ],
  bigIdea:
    "Both sides wanted to protect liberty. They disagreed about what threatens it more: a powerful group of citizens, or a powerful government far away.",
  context:
    "You met these two essays in Topic 1.2. Now you read their arguments closely. They are among the most tested documents in the course.",
  sections: [
    section(
      "federalist-10",
      "Madison’s problem: factions.",
      [
        "A faction is a group of citizens who are united by a shared interest that goes against the rights of others or the good of the whole. It can be a minority or a majority.",
        "Madison says that you can fight factions by removing their causes or by controlling their effects. Removing the causes would mean ending liberty or making everyone think alike. The first is worse than the disease, and the second is impossible. So he turns to controlling the effects.",
        "His answer is a large republic. Representatives stand between the people and the laws. And with many different groups spread across a large country, it is hard for any one of them to become a majority and harm the rest.",
        [
          "The most common mistake",
          "Madison never says that factions can be eliminated. He says that their effects can be controlled.",
        ],
      ],
      "You cannot remove factions, so make the republic large enough to control them.",
    ),
    section(
      "brutus-1",
      "Brutus’s problem: distance.",
      [
        "Brutus, an Anti-Federalist who used a pen name, thought that a free republic could not cover such a large area. In a huge country, people would not know their representatives, and representatives would not know them.",
        "He also read the Constitution’s clauses with care. He warned that the Necessary and Proper Clause and the Supremacy Clause would let the national government swallow the states. National taxes and a standing army would do the rest.",
        "Brutus wanted power to stay mostly with the states, in smaller republics where officials live among the people they serve.",
      ],
      "Broad clauses and a distant government will drain power from the states.",
    ),
    section(
      "side-by-side",
      "Put them side by side.",
      [
        table(
          "Two views of a strong central government",
          ["Question", "Federalist No. 10", "Brutus No. 1"],
          [
            ["Best size for a republic", "Large", "Small"],
            [
              "Main threat to liberty",
              "A majority faction",
              "A distant, powerful government",
            ],
            [
              "Role of representatives",
              "Refine the public’s views",
              "Resemble the people closely",
            ],
            ["The Constitution", "Ratify it", "Reject it as written"],
          ],
        ),
        sort(
          "Who would say it?",
          "Decide if each idea fits Madison or Brutus.",
          ["Federalist No. 10", "Brutus No. 1"],
          [
            [
              "More groups make it harder for one to rule",
              0,
              "This is why he wants a large republic.",
            ],
            [
              "The states will lose their power little by little",
              1,
              "He feared the broad clauses.",
            ],
            ["Factions come from human nature", 0, "So their causes cannot be removed."],
            [
              "Citizens cannot hold faraway officials to account",
              1,
              "Distance is his central worry.",
            ],
            [
              "Representatives can filter out passing passions",
              0,
              "Madison wanted views to be refined.",
            ],
          ],
        ),
      ],
      "Same goal, opposite cures.",
    ),
  ],
  terms: {
    Faction:
      "A group united by a shared interest that works against others’ rights or the common good.",
    Federalist:
      "A supporter of ratifying the Constitution and of a stronger national government.",
    "Anti-Federalist":
      "An opponent of the Constitution as written, who wanted more power to stay with the states.",
    "Federalist No. 10":
      "Madison’s essay that says a large republic can control the effects of factions.",
    "Brutus No. 1":
      "An Anti-Federalist essay that warns that a large republic will destroy liberty.",
  },
  connections: [
    {
      type: "Today",
      title: "Are interest groups factions?",
      body: "Madison would recognize much of modern politics: many groups, each pushing for its own goals. Some people see his plan at work in the way that groups block one another. Others think that a few groups have become too strong.",
      transferQuestion:
        "How might Madison and Brutus each react to a national rule on what schools must teach?",
      feedback:
        "Madison might ask if the rule went through a representative process that balanced many interests. Brutus would likely object that a distant government was taking a decision from the states and towns.",
    },
  ],
  sourceIds: ["fiveable", "albert", "federalist"],
});
