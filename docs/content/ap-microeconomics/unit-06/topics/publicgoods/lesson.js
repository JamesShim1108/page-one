import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.3", {
  summary: "How public and private goods differ in rivalry and excludability.",
  minutes: 8,
  learningGoals: [
    "POL-3.C Define rival and excludable goods, and explain how these traits affect behavior.",
  ],
  bigIdea:
    "If you cannot keep people out, you cannot make them pay, and a private market will make too little of the good.",
  context: "Some goods fail in the market because of what they are.",
  sections: [
    section(
      "traits",
      "Two questions about any good",
      [
        "Rival: if I use it, is there less for you? A sandwich is rival, and a radio signal is not. Excludable: can the seller keep out people who do not pay? A theater can, and a lighthouse cannot.",
        table(
          "Four kinds of goods",
          ["Kind", "Rival?", "Excludable?", "Examples"],
          [
            ["Private good", "Yes", "Yes", "Sandwiches, shoes, haircuts"],
            [
              "Public good",
              "No",
              "No",
              "National defense, a flood barrier, street lights",
            ],
            ["Common resource", "Yes", "No", "Fish in the open ocean, a shared pasture"],
            ["Club good", "No", "Yes", "Streaming services, an uncrowded toll road"],
          ],
        ),
        sort(
          "Place each good",
          "Ask both questions.",
          ["Private good", "Public good", "Common resource"],
          [
            [
              "A slice of pizza",
              0,
              "One person eats it, and the shop can ask for money first.",
            ],
            [
              "A tornado siren",
              1,
              "Everyone in town hears it, and one listener takes nothing from another.",
            ],
            [
              "Wild mushrooms in an open forest",
              2,
              "Anyone may pick them, and each one can be picked only once.",
            ],
            [
              "A city’s clean air",
              1,
              "Everyone breathes it, and nobody can be shut out.",
            ],
            [
              "A seat in a public school classroom",
              0,
              "A seat is rival, and a school could turn people away. Governments may still provide it free.",
            ],
          ],
        ),
        [
          "Public does not mean “made by the government”",
          "Cities sell bus rides, and a bus seat is a private good. Look at the two traits and not at who provides the good.",
        ],
      ],
      "Rival? Excludable?",
    ),
    section(
      "rider",
      "The free rider",
      [
        "A village of 100 homes could build a flood barrier for $50,000. It is worth $1,000 to each home, $100,000 in all, so it should be built. A volunteer goes from door to door. But each family thinks: “If the others pay, I am safe without paying. If they do not, my $500 will not build it.” So the bag stays almost empty.",
        "People who enjoy a good without paying for it are free riders. Because of them, private firms rarely make public goods. Governments step in, since they can collect taxes from everyone.",
      ],
      "Why pay if you cannot be kept out?",
    ),
    section(
      "commons",
      "Too many boats",
      [
        "Common resources have the opposite problem. An open lake is full of fish. Each boat gains the full value of its catch, but the loss of fish for next year is spread over all boats. So everyone takes too much. This is called the tragedy of the commons.",
        table(
          "Two different problems",
          ["Kind", "What happens", "What can help"],
          [
            ["Public good", "Too little is made", "The government provides it"],
            [
              "Common resource",
              "Too much is used",
              "Fees, limits, licenses, or ownership",
            ],
          ],
        ),
      ],
      "Too little of one, too much use of the other.",
    ),
  ],
  terms: {
    "Rival good": "A good that one person’s use leaves less of for others.",
    "Excludable good": "A good that people can be kept from using if they do not pay.",
    "Private good": "A good that is rival and excludable.",
    "Public good": "A good that is neither rival nor excludable.",
    "Free rider": "A person who enjoys a good without paying for it.",
    "Common resource":
      "A resource that is rival and not excludable, so people overuse it.",
  },
  connections: [
    {
      type: "Look back",
      title: "The same dilemma",
      body: "Each family’s choice about the flood barrier can be written as a payoff table.",
      transferQuestion:
        "What is each family’s dominant strategy, and which idea from Unit 4 does this look like?",
      feedback:
        "Not paying. It is better for the family whatever the others do. When everyone follows it, nobody gets a barrier, and all are worse off. It is a prisoner’s dilemma with 100 players.",
    },
  ],
  sourceIds: ["khan", "fiveable-6", "albert-6"],
});
