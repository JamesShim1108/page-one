import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.12", {
  summary:
    "The political, economic, and cultural effects of migration on places of origin and destination.",
  minutes: 6,
  learningGoals: [
    "2.12 (IMP-2.E) Explain historical and contemporary geographic effects of migration.",
  ],
  bigIdea:
    "Migration carries more than people. Money, food, music, votes, and skills move too, and not all in the same direction.",
  context: "This topic ends the unit and leads to the next one, on culture.",
  sections: [
    section(
      "two-places",
      "Two places, gains and losses.",
      [
        table(
          "Effects at each end",
          ["Place", "Gains", "Losses"],
          [
            [
              "Origin",
              "Money sent home, and less pressure on jobs",
              "Young workers and skilled people",
            ],
            [
              "Destination",
              "Workers, new businesses, and new foods and ideas",
              "Pressure on housing and schools, at least at first",
            ],
          ],
        ),
        "Remittances are money that migrants send home. In some countries, such as Honduras and Nepal, they add up to more than a fifth of the whole economy. They pay for food, school fees, and new roofs.",
        "Brain drain is the loss of skilled people. If a country trains 100 doctors and 60 go abroad, it has paid for a health system in another place.",
        sort(
          "Which end, and is it a gain?",
          "Sort each effect.",
          ["Origin gains", "Origin loses", "Destination gains"],
          [
            [
              "A mother in Manila pays school fees with money from her son in Dubai.",
              0,
              "Remittances help families at home.",
            ],
            [
              "Half of a country’s new nurses leave within a year.",
              1,
              "This is brain drain.",
            ],
            [
              "Farms find enough people to pick the fruit.",
              2,
              "The new place gains workers.",
            ],
            [
              "A village has houses but no one under 40 to live in them.",
              1,
              "The young have gone.",
            ],
            [
              "A street has ten new restaurants from three countries.",
              2,
              "Newcomers open businesses.",
            ],
          ],
        ),
      ],
      "Say which place, and say if it gains or loses.",
    ),
    section(
      "three-kinds",
      "Economic, political, cultural.",
      [
        table(
          "Three kinds of effects",
          ["Kind", "Example"],
          [
            ["Economic", "Wages, remittances, and new businesses"],
            ["Political", "New voters, debates over the border, and new laws"],
            ["Cultural", "Languages, foods, places of worship, and music"],
          ],
        ),
        "An ethnic enclave is a neighborhood in which many people share a background, such as a Chinatown. It helps newcomers to find work and housing, and it changes the look of the city.",
        [
          "Effects last",
          "Migrations of long ago still shape places. The Spanish names of cities in the southwestern United States and the sugar islands’ African music are both effects of migration, one of them forced.",
        ],
      ],
      "Name the kind of effect that the question asks for.",
    ),
    section(
      "write-it",
      "Make it geographic.",
      [
        "A geographic effect says what changes in a place. “Migrants were sad” may be true, but it is not a geographic effect. “Schools in the village closed because the young families had left” is one.",
        [
          "Check three things",
          "Which place? Which kind of effect? How does the migration cause it? If one is missing, the point may be too.",
        ],
        "Scale helps as well. At the national scale, a country may gain from remittances. At the local scale, one of its villages may be losing its school.",
      ],
      "Place, kind, and cause.",
    ),
  ],
  terms: {
    Remittances: "Money that migrants send to people in their home country.",
    "Brain drain": "The loss of educated or skilled people from a place.",
    "Ethnic enclave": "A neighborhood where many people share a cultural background.",
    Origin: "The place that a migrant leaves.",
    Destination: "The place to which a migrant moves.",
  },
  connections: [
    {
      type: "Two sides",
      title: "Is it a loss or an investment?",
      body: "The Philippines trains many more nurses than its hospitals hire. Tens of thousands work abroad and send money home. Meanwhile, some rural clinics at home cannot find staff.",
      transferQuestion:
        "Give one reason to call this a benefit and one reason to call it a cost.",
      feedback:
        "It is a benefit because remittances support families and add to the economy. It is a cost because people in poor rural areas may go without care. The two can be true at once, at different scales.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
