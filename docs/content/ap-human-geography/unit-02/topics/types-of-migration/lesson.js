import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.11", {
  summary:
    "How to distinguish forced from voluntary migration, and internal from international migration.",
  minutes: 7,
  learningGoals: ["2.11 (IMP-2.D) Describe types of forced and voluntary migration."],
  bigIdea:
    "The word for a migrant decides what help that person can get. That is why the differences matter.",
  context:
    "Mixing up refugees, displaced persons, and asylum seekers is the most common mistake in this topic.",
  sections: [
    section(
      "forced",
      "Forced migration.",
      [
        "In forced migration, people have no real choice. Between the 1500s and the 1800s, more than 12 million Africans were forced onto ships and carried to the Americas as slaves. Today, most forced migrants are fleeing war, persecution, or disaster.",
        table(
          "Three terms to keep apart",
          ["Term", "Crossed a border?", "Status"],
          [
            ["Refugee", "Yes", "Recognized as needing protection"],
            ["Asylum seeker", "Yes", "Has asked for protection and is waiting"],
            [
              "Internally displaced person (IDP)",
              "No",
              "Has fled but is still in his or her own country",
            ],
          ],
        ),
        sort(
          "Which term fits?",
          "Ask about the border first, and then about the decision.",
          ["Refugee", "Asylum seeker", "IDP"],
          [
            [
              "A family flees fighting and lives in a camp in another part of its own country.",
              2,
              "It has not crossed a border.",
            ],
            [
              "A journalist has fled abroad and is waiting to hear if she may stay.",
              1,
              "Her case is not decided.",
            ],
            [
              "A man was threatened for his religion, and a neighboring country has recognized his need for protection.",
              0,
              "He crossed a border and has the status.",
            ],
            [
              "Villagers move to their country’s capital after a militia attacks.",
              2,
              "They are still inside the country.",
            ],
          ],
        ),
      ],
      "Border crossed and recognized: refugee. Still waiting: asylum seeker. No border: IDP.",
    ),
    section(
      "voluntary",
      "Voluntary migration.",
      [
        table(
          "Seven kinds",
          ["Kind", "What happens"],
          [
            ["Transnational", "People move across borders and keep strong ties to home"],
            ["Internal", "People move within one country"],
            ["Chain", "People follow family or friends who moved first"],
            ["Step", "People move in stages, such as village, town, city"],
            ["Guest worker", "People move for a set time to work"],
            ["Rural-to-urban", "People move from the countryside to a city"],
            [
              "Transhumance",
              "Herders move animals with the seasons, often up and down mountains",
            ],
          ],
        ),
        sort(
          "Which kind of voluntary migration?",
          "Choose the best label.",
          ["Chain", "Step", "Guest worker", "Transhumance"],
          [
            [
              "Her sister had found her a room, so she moved to the same street in Toronto.",
              0,
              "She followed family.",
            ],
            [
              "He worked in a small town for two years, then in a city, and then in the capital.",
              1,
              "He moved in stages.",
            ],
            [
              "Each June, the family takes its sheep to high pastures.",
              3,
              "It moves with the seasons for its animals.",
            ],
            [
              "He signed a two-year contract to build roads in Qatar.",
              2,
              "He moved for work for a set time.",
            ],
          ],
        ),
        [
          "One move, several labels",
          "A woman who leaves a village for a city in her own country, because her brother is there, is part of internal, rural-to-urban, and chain migration.",
        ],
      ],
      "Ask why they moved, how far, and whom they followed.",
    ),
    section(
      "gray-area",
      "Between the two.",
      [
        "Real cases are not always clear. A farmer whose land has turned to dust may say that he chose to leave. How much of a choice was it?",
        "Labels have consequences. International law protects refugees from being sent back into danger. It gives no such promise to people who leave because of poverty or a changing climate.",
        [
          "On the exam",
          "Use the word that fits the facts you are given. If no one has crossed a border, do not write “refugee.”",
        ],
      ],
      "Ask how much choice there was.",
    ),
  ],
  terms: {
    "Forced migration": "A move that people make because they have no real choice.",
    "Voluntary migration": "A move that people choose to make.",
    Refugee:
      "A person who has crossed a border to escape danger and is recognized as needing protection.",
    "Internally displaced person":
      "A person who has fled home but has not crossed a border.",
    "Asylum seeker":
      "A person who has asked another country for protection and is waiting for a decision.",
    "Chain migration":
      "A move in which people follow family or friends who moved before them.",
    "Step migration": "A move made in stages, often from smaller places to larger ones.",
    "Guest worker":
      "A person who is allowed to work in another country for a limited time.",
    Transhumance: "The seasonal movement of herders and their animals.",
  },
  connections: [
    {
      type: "Everyday",
      title: "Why the whole village lives on one street",
      body: "In many cities, people from one distant town live within a few blocks of each other. The first person wrote home. The second had a place to sleep. By the tenth, there was a shop that sold the right bread.",
      transferQuestion:
        "Which kind of migration is this, and what does each new arrival do to the pull?",
      feedback:
        "It is chain migration. Each arrival makes the move easier for the next, with a room, a job lead, and a familiar language, so the pull grows stronger.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
