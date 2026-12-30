import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.5", {
  summary:
    "How colonialism, imperialism, and trade shaped the diffusion of cultural practices.",
  minutes: 6,
  learningGoals: [
    "SPS-3.A Explain how historical processes impact current cultural patterns.",
  ],
  bigIdea:
    "Many of today’s maps of language and religion are old maps of trade and empire.",
  context:
    "Explain questions on this topic want a link from a past force to a pattern that you can see now.",
  sections: [
    section(
      "three-forces",
      "Three forces.",
      [
        table(
          "What moved culture before the telephone",
          ["Force", "How it spread culture", "What you can see today"],
          [
            [
              "Trade",
              "Merchants carried goods, words, and beliefs",
              "Islam in Indonesia, brought by traders",
            ],
            [
              "Colonialism",
              "One country ruled another and brought settlers, schools, and laws",
              "French in Senegal; Spanish in Peru",
            ],
            [
              "Imperialism",
              "A strong country controlled others, with or without settlers",
              "English as a language of law in India",
            ],
          ],
        ),
        order(
          "From ship to street sign",
          "Put these steps in order to explain why Portuguese is spoken in Brazil.",
          [
            "Portugal claims land in South America",
            "Settlers and officials arrive and bring their language",
            "Schools, churches, and courts use Portuguese",
            "Most families speak it at home, even after independence",
          ],
          "Empires end. Languages often stay.",
        ),
      ],
      "Trade, colonies, and empires drew many of today’s patterns.",
    ),
    section(
      "new-languages",
      "When languages meet.",
      [
        table(
          "Four words to keep apart",
          ["Term", "Meaning", "Example"],
          [
            [
              "Pidgin",
              "A simple mix that is used for trade. It is nobody’s first language.",
              "Early trade speech in West African ports",
            ],
            [
              "Creole",
              "A mix that children grow up speaking",
              "Haitian Creole, from French and West African languages",
            ],
            [
              "Lingua franca",
              "A language shared by people who have different first languages",
              "Swahili in East Africa; English in air travel",
            ],
            [
              "Official language",
              "The language that a government uses",
              "Portuguese in Angola",
            ],
          ],
        ),
        sort(
          "Pidgin, creole, or lingua franca?",
          "Choose the best term.",
          ["Pidgin", "Creole", "Lingua franca"],
          [
            [
              "Sailors and merchants use a few hundred mixed words to bargain.",
              0,
              "It is simple and is used only for trade.",
            ],
            [
              "Children on an island grow up with a mixed language as their own.",
              1,
              "It has become a first language.",
            ],
            [
              "A pilot from Brazil and a controller in Korea speak English.",
              2,
              "Neither one grew up with it.",
            ],
            [
              "Traders from ten peoples along a coast all use Swahili.",
              2,
              "It links people with different first languages.",
            ],
          ],
        ),
      ],
      "A pidgin that has children becomes a creole.",
    ),
    section(
      "exchange",
      "More than words.",
      [
        "After 1492, plants, animals, people, and diseases crossed the Atlantic in both directions. This was the Columbian Exchange. Potatoes went to Ireland, and tomatoes went to Italy. Horses and wheat came to the Americas. So did diseases that killed most of the Indigenous population.",
        "Colonizers also pushed out local cultures on purpose. Many governments took Indigenous children from their families and put them in schools where their languages were forbidden. Some of those languages are gone, and others are being taught again today.",
        [
          "Diffusion is not always a gift",
          "A trait can spread because people like it. It can also spread because they are forced to take it. On the exam, say which.",
        ],
      ],
      "Ask who chose, and who had no choice.",
    ),
  ],
  terms: {
    Colonialism:
      "Rule by one country over another place, usually with settlers from the ruling country.",
    Imperialism: "The policy of extending a country’s power over other places.",
    "Lingua franca": "A language used by people who have different first languages.",
    Pidgin: "A simple mix of languages used for trade, which is nobody’s first language.",
    Creole: "A mixed language that has become the first language of a community.",
    "Columbian Exchange":
      "The movement of plants, animals, people, and diseases across the Atlantic after 1492.",
  },
  connections: [
    {
      type: "History",
      title: "A language made by trade",
      body: "Swahili is a Bantu language of the coast of East Africa. It has many words from Arabic, because Arab merchants traded there for centuries. Today, more than 100 million people use it.",
      transferQuestion:
        "Why did several governments in East Africa choose it as a national language after independence?",
      feedback:
        "It was already a lingua franca that many peoples knew, and it did not belong to one powerful group or to the former European rulers. A shared African language could work as a centripetal force.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
