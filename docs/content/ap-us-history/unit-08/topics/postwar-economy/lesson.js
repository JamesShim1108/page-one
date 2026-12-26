// Original Page One lesson for CED Topic 8.4.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.4", {
  summary:
    "A house in Levittown, New York, sold for $7,990, and a veteran could buy it with almost nothing down. A Black veteran could not buy it at all.",
  minutes: 9,
  goals: [
    "Explain the causes of the postwar boom.",
    "Explain why so many families moved to suburbs, and who was kept out.",
    "Explain the rise of the Sun Belt.",
  ],
  bigIdea:
    "Private business, federal spending, and a baby boom produced the longest growth in the nation’s history. It remade the map, and government policy decided who could share in it.",
  context:
    "The boom was not only private business at work. For each change, look for the federal money behind it.",
  sections: [
    section(
      "boom",
      "Why the economy boomed",
      ["WXT"],
      [
        table(
          "Babies and televisions",
          ["Year", "Births", "Homes with a television"],
          [
            ["1945", "2,858,000", "Almost none"],
            ["1950", "3,632,000", "3,875,000"],
            ["1955", "4,104,000", "30,700,000"],
            ["1960", "4,258,000", "45,750,000"],
          ],
        ),
        sort(
          "Where did the push come from?",
          "Sort the causes of growth.",
          ["Government", "Families and business"],
          [
            [
              "The G.I. Bill pays for veterans to go to college.",
              0,
              "Almost eight million veterans used it to study or train.",
            ],
            [
              "Couples have more children, and buy more.",
              1,
              "Babies needed clothes, houses, and schools.",
            ],
            [
              "Billions go to defense contracts in the Cold War.",
              0,
              "Aircraft and electronics grew on this money.",
            ],
            [
              "Families spend what they had saved during the war.",
              1,
              "There had been little to buy.",
            ],
            [
              "Washington pays for 40,000 miles of highways.",
              0,
              "The Interstate Highway Act dates from 1956.",
            ],
          ],
        ),
      ],
      "Public money and private spending drove growth together.",
    ),
    section(
      "suburbs",
      "The road to the suburbs",
      ["MIG", "SOC"],
      [
        "The builder William Levitt used the methods of the assembly line. Crews moved from lot to lot, each with one task, and at the peak a house was finished every sixteen minutes. The Federal Housing Administration backed the loans, so buying was often cheaper than renting.",
        "The same agency marked Black neighborhoods as bad risks and would not back loans there. Levitt would not sell to Black families. A house is the largest thing that most families own, and its value can be passed to children. Being kept out of this market is one reason for the gap in wealth between white and Black families that remains today.",
      ],
      "Federal loans built white suburbs and passed Black buyers by.",
    ),
    section(
      "sun-belt",
      "South and west",
      ["MIG", "WXT"],
      [
        "People and jobs also moved to the Sun Belt, from Florida to California. Defense plants and military bases were there, wages and taxes were lower, unions were weaker, and air conditioning made the summers bearable.",
        "Votes moved with people. The region gained seats in Congress, and politicians who wanted low taxes and strong defense did well there. Keep this in mind for the rise of the conservative movement in Topic 8.14.",
        order(
          "A chain of effects",
          "Put the links in order, from cause to effect.",
          [
            "The Cold War brings large defense budgets.",
            "New plants open in California, Texas, and the South.",
            "Workers and their families move there.",
            "The census gives those states more seats in the House.",
            "The region gains more influence over national politics.",
          ],
          "This is a causation chain that you can use for the whole second half of the century.",
        ),
      ],
      "Defense money and cheap land shifted power to the South and West.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Who is missing?",
      body: "By 1960, about three in five families owned a home. In 1962, a writer named Michael Harrington argued that more than 40 million Americans lived in poverty that others did not see.",
      transferQuestion: "How could both of these facts be true at once?",
      feedback:
        "An average can rise while many people stay poor. Suburbs and highways also made poverty harder to see, because better-off families no longer passed through poor neighborhoods. Harrington’s book helped to lead to the war on poverty.",
      links: [
        {
          topicId: "apush-8-9",
          sectionId: "the-program",
          label: "Go to the Great Society",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8", "historical-statistics"],
});
