import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "How participatory, pluralist, and elite models describe representative democracy.",
  minutes: 7,
  learningGoals: [
    "1.2.A Explain how models of representative democracy are visible in major institutions, policies, events, or debates in the U.S.",
  ],
  bigIdea:
    "Democracy does not have only one shape. Power can run through many individuals, through organized groups, or through a smaller number of people.",
  context:
    "Topic 1.1 said that power comes from the people. This topic asks how much the people should decide for themselves.",
  sections: [
    section(
      "three-models",
      "Many people, many groups, or a few?",
      [
        table(
          "Three models of representative democracy",
          ["Model", "Who has influence", "What it looks like"],
          [
            [
              "Participatory",
              "Many individuals, taking part directly",
              "Town meetings, ballot measures, protests",
            ],
            ["Pluralist", "Organized groups that compete", "Interest groups, lobbying"],
            [
              "Elite",
              "A smaller number of people with resources or expertise",
              "Appointed judges, the Electoral College",
            ],
          ],
        ),
        [
          "“Elite” is a label and not an insult",
          "In this course, elite democracy means that participation is limited and that fewer people make the decisions. The exam does not ask you to say if that is good or bad.",
        ],
        sort(
          "Which model fits best?",
          "Ask who has the influence.",
          ["Participatory", "Pluralist", "Elite"],
          [
            [
              "Voters in a state approve a law on the ballot.",
              0,
              "Individuals decide directly.",
            ],
            [
              "Farm groups and food companies both lobby on the same bill.",
              1,
              "Groups compete to shape policy.",
            ],
            ["Federal judges are appointed for life.", 2, "Voters do not choose them."],
            [
              "Neighbors speak and vote at a town meeting.",
              0,
              "Many people take part in person.",
            ],
            [
              "A civil rights group files a brief in a court case.",
              1,
              "An organized group tries to influence the result.",
            ],
          ],
        ),
      ],
      "Participatory: individuals. Pluralist: groups. Elite: a few.",
    ),
    section(
      "in-the-constitution",
      "All three are in the Constitution.",
      [
        "The House of Representatives was elected by voters from the start. That leans toward participatory democracy. The First Amendment protects the right to join with others and petition the government. That makes room for groups.",
        "Other parts put some distance between voters and decisions. Electors choose the president, and judges are appointed. Until the Seventeenth Amendment (1913), state legislatures chose senators.",
        "So a question will rarely ask, “Which model is the United States?” It will describe one institution or one event and ask which model it fits.",
      ],
      "Match the model to the feature in front of you and not to the whole country.",
    ),
    section(
      "the-debate",
      "An argument from 1787 that has not ended.",
      [
        "Federalist No. 10 and Brutus No. 1 disagree about this. Madison, in Federalist No. 10, wanted elected representatives to refine what the public wants. He expected many groups to compete in a large country.",
        "Brutus wanted a government close to the people. He argued that in a very large republic, representatives would not know the people and could not be held to account. That leans toward broad participation.",
        [
          "Look for the reason",
          "Both writers feared a loss of liberty. Madison feared a majority group that takes over. Brutus feared a distant government.",
        ],
      ],
      "Madison trusts size and representation. Brutus trusts closeness and participation.",
    ),
  ],
  terms: {
    "Participatory democracy":
      "A model that stresses broad participation by individuals in politics.",
    "Pluralist democracy":
      "A model that stresses organized groups that compete to influence policy.",
    "Elite democracy":
      "A model that stresses limited participation, with fewer people making decisions.",
    "Representative democracy":
      "A system in which people elect others to make policy for them.",
    "Electoral College":
      "The electors, chosen by the states, who formally elect the president.",
  },
  connections: [
    {
      type: "Today",
      title: "Ballot measures",
      body: "In about half of the states, voters can put a law on the ballot themselves. There is no national version of this. So the amount of participatory democracy that you have depends partly on your state.",
      transferQuestion:
        "Interest groups often spend heavily on ballot measures. Which two models meet there?",
      feedback:
        "The vote itself is participatory. The groups that write, fund, and advertise the measure are pluralist.",
    },
  ],
  sourceIds: ["fiveable", "albert", "federalist"],
});
