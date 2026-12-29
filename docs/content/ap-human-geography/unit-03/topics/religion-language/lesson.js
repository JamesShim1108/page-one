import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.7", {
  summary:
    "Some religions want you to join. Others you are usually born into. The map shows the difference.",
  minutes: 8,
  learningGoals: [
    "IMP-3.B Explain what factors lead to the diffusion of universalizing and ethnic religions.",
  ],
  bigIdea:
    "To explain a map of religion, ask two questions: does it seek converts, and who carried it?",
  context:
    "Students miss about 28 percent of practice questions here. The usual mistake is to say that Hinduism or Judaism spread by missionaries.",
  sections: [
    section(
      "two-kinds",
      "Two kinds of religion.",
      [
        table(
          "Universalizing and ethnic",
          ["Question", "Universalizing", "Ethnic"],
          [
            ["Who is it for?", "Everyone", "Mostly one people"],
            ["Does it seek converts?", "Yes", "Usually not"],
            [
              "How does it spread?",
              "Expansion and relocation",
              "Mostly relocation, when members move",
            ],
            [
              "Where on the map?",
              "Many regions",
              "Near the hearth, and where members have migrated",
            ],
            ["Examples", "Christianity, Islam, Buddhism, Sikhism", "Hinduism, Judaism"],
          ],
        ),
        sort(
          "Which kind?",
          "Decide what each fact suggests.",
          ["Universalizing", "Ethnic"],
          [
            ["Missionaries are sent to other continents.", 0, "It looks for converts."],
            [
              "More than nine in ten members live in or near one country.",
              1,
              "It has stayed near its hearth.",
            ],
            [
              "Most members abroad come from families that migrated.",
              1,
              "It moved with its people.",
            ],
            [
              "Members of many ethnic groups on four continents share the faith.",
              0,
              "It is open to all.",
            ],
          ],
        ),
      ],
      "Universalizing: come in. Ethnic: born in.",
    ),
    section(
      "hearths",
      "Where they began, and how they traveled.",
      [
        table(
          "Five religions",
          ["Religion", "Hearth", "How it spread"],
          [
            [
              "Hinduism",
              "South Asia (the Indus and Ganges plains)",
              "With migrants, including workers sent to Trinidad and Fiji under British rule",
            ],
            [
              "Buddhism",
              "The Ganges plain, in South Asia",
              "Along the Silk Road and by sea, with help from the emperor Ashoka",
            ],
            [
              "Judaism",
              "The eastern Mediterranean",
              "With the diaspora, after Jews were driven from their land",
            ],
            [
              "Christianity",
              "The eastern Mediterranean",
              "By missionaries, by emperors, and later with European colonies",
            ],
            [
              "Islam",
              "Arabia",
              "By conquest near its hearth, and by traders in Africa and Southeast Asia",
            ],
          ],
        ),
        [
          "Buddhism left home",
          "Buddhism began in India, but few people there are Buddhist now. Most live in East and Southeast Asia.",
        ],
      ],
      "Know one hearth and one path for each.",
    ),
    section(
      "language-tree",
      "Languages have families.",
      [
        image(
          "language-tree",
          "A tree of languages. Indo-European is the family. It divides into branches: Germanic, Romance, Indo-Iranian, and Balto-Slavic. Germanic includes English and German. Romance includes Spanish and French. Indo-Iranian includes Hindi and Persian. Balto-Slavic includes Russian and Polish.",
          "One family, four of its branches, and two languages from each.",
          [
            "Which is closer to English: German, or French?",
            "German, because both are in the Germanic branch. English has many French words, since French-speaking Normans ruled England after 1066. But borrowed words do not change a language’s branch.",
          ],
        ),
        "Nearly half of the world’s people speak an Indo-European language as their first. The family spread with migration and farming thousands of years ago, and its European branches spread again with colonies.",
        "A dialect is a regional form of a language, with its own words and sounds. The line on a map where a word changes, such as from “soda” to “pop,” is called an isogloss.",
      ],
      "Family, branch, language, dialect: from the largest to the smallest.",
    ),
  ],
  terms: {
    "Universalizing religion": "A religion that is open to everyone and seeks converts.",
    "Ethnic religion":
      "A religion tied to one people, which spreads mainly when they move.",
    Missionary: "A person who travels to persuade others to join a religion.",
    Diaspora: "People of one origin who live scattered outside their homeland.",
    "Language family": "A group of languages that come from one older language.",
    Dialect: "A regional form of a language, with its own words and sounds.",
    Isogloss: "A line on a map that marks where a word or a sound changes.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Hindu temples in Trinidad",
      body: "About one in five people in Trinidad and Tobago is Hindu, though the islands are 9,000 miles from India.",
      transferQuestion: "Explain this pattern in two sentences.",
      feedback:
        "Hinduism is an ethnic religion, so it did not come by missionaries. After Britain ended slavery, it brought workers from India to its sugar plantations in the 1800s, and they carried their religion with them, which is relocation diffusion.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
