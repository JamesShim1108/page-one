import { lesson as build, order, section } from "../../../kit.js";

export const lesson = build("4.2", {
  summary:
    "In 1914, European empires ruled most of Africa. Today it has 54 states. The lines on the map are left over from both.",
  minutes: 8,
  learningGoals: [
    "PSO-4.B Explain the processes that have shaped contemporary political geography.",
  ],
  bigIdea:
    "Empires drew many of today’s borders. The idea that peoples should govern themselves broke the empires but mostly kept the lines.",
  context: "You have the vocabulary. Now for the history behind the map.",
  sections: [
    section(
      "sovereignty",
      "Two powerful ideas",
      [
        "The first idea is sovereignty. A state has the right to run its own affairs, and other states should keep out.",
        "The second is self-determination. A people has the right to choose its own government. It sounds much like the first. In practice, the two collide. When Catalans say that they have a right to vote on leaving Spain, and Spain says that its territory cannot be divided, each side is using one of these ideas against the other.",
      ],
      "States claim sovereignty. Peoples claim self-determination.",
    ),
    section(
      "empires",
      "Lines drawn from far away",
      [
        "Imperialism is one power extending its control over others, by force, money, or influence. Colonialism is the most direct kind, in which the power takes the land and rules it.",
        "In 1884 and 1885, representatives of European powers met in Berlin to agree on rules for claiming Africa. No African was invited. Over the next 30 years, nearly the whole continent was divided. The lines cut through the lands of peoples such as the Somali and the Ewe, and they put rivals together under one flag.",
        [
          "Give the reason and not only the event",
          "“Colonial borders caused conflict” earns little. Say how. “They ignored ethnic lines, so groups that had never shared a government had to compete for control of one.”",
        ],
      ],
      "Superimposed lines, with long shadows.",
    ),
    section(
      "after",
      "New states from old",
      [
        "After 1945, colonies demanded and won independence. In Africa, 17 states became independent in 1960 alone. Most new governments kept the colonial borders, because redrawing them would have started a war with every neighbor.",
        "A state can also break up from within. Devolution is the movement of power from the center to regions. In 1991, the Soviet Union came apart along national lines into 15 states. Yugoslavia followed, with terrible wars.",
        order(
          "From colony to country",
          "Put the events in order, from the earliest to the latest.",
          [
            "European powers set rules for claiming Africa at Berlin.",
            "Empires rule most of the continent.",
            "Two world wars weaken the empires, and independence movements grow.",
            "Seventeen African states become independent in one year.",
            "The Soviet Union breaks up into 15 states.",
            "South Sudan leaves Sudan after a vote.",
          ],
          "The dates are 1884–1885, about 1914, 1945, 1960, 1991, and 2011.",
        ),
      ],
      "Independence, and then devolution.",
    ),
  ],
  terms: {
    Sovereignty: "The right of a state to govern itself without outside control.",
    "Self-determination": "The right of a people to choose their own government.",
    Colonialism:
      "The direct rule, and often the settling, of a place by an outside power.",
    Imperialism:
      "The extension of a state’s power over other places by force, trade, or influence.",
    Devolution:
      "The movement of power from a central government to regions within a state.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Link the past to the present",
      body: "Nigeria has more than 250 ethnic groups. Britain joined its northern and southern colonies in 1914 for reasons of cost.",
      transferQuestion:
        "Explain how this decision could affect politics in Nigeria today.",
      feedback:
        "It put groups with different religions, languages, and histories into one state. Parties and voters often divide along these lines, and regions compete for power and for oil money. The country has responded by dividing power among 36 states.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
