import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.8", {
  summary:
    "How acculturation, assimilation, syncretism, and multiculturalism result from cultural contact.",
  minutes: 6,
  learningGoals: [
    "SPS-3.B Explain how the process of diffusion results in changes to the cultural landscape.",
  ],
  bigIdea:
    "To tell these terms apart, ask one question: what is left of the first culture?",
  context:
    "The exam likes to ask for the difference between acculturation and assimilation.",
  sections: [
    section(
      "four-outcomes",
      "Four outcomes.",
      [
        table(
          "What is left of the first culture?",
          ["Outcome", "What happens", "What is left"],
          [
            ["Acculturation", "A group takes on some traits of another", "Most of it"],
            [
              "Assimilation",
              "A group takes on nearly all of another’s traits",
              "Very little",
            ],
            [
              "Syncretism",
              "Two cultures blend into something new",
              "Parts of both, in a new form",
            ],
            [
              "Multiculturalism",
              "Several cultures live side by side",
              "All of it, with respect for others",
            ],
          ],
        ),
        order(
          "From least change to most",
          "Order these families by how much of the first culture has changed.",
          [
            "They speak Korean at home and work, and live among other Koreans",
            "They speak Korean at home and English at work, and keep Korean holidays",
            "The children answer in English and eat Korean food only at their grandmother’s",
            "The grandchildren know no Korean and celebrate only American holidays",
          ],
          "The second family shows acculturation. The last shows assimilation.",
        ),
      ],
      "Some traits: acculturation. Nearly all: assimilation. Blend: syncretism. Side by side: multiculturalism.",
    ),
    section(
      "blends",
      "New things from old ones.",
      [
        "Syncretism makes something that neither culture had before. In Mexico, the Day of the Dead joins Indigenous ways of honoring ancestors with the Catholic feasts of All Saints and All Souls. In Haiti, Vodou joins West African beliefs with Catholic saints.",
        sort(
          "Which outcome?",
          "Choose the best term.",
          ["Acculturation", "Assimilation", "Syncretism"],
          [
            [
              "Immigrants learn the national language but keep their religion and their food.",
              0,
              "They add new traits and keep the old ones.",
            ],
            ["Tacos are filled with Korean barbecue.", 2, "The two become one new dish."],
            [
              "After three generations, a family’s first language and customs are gone.",
              1,
              "The first culture has been replaced.",
            ],
            [
              "A business owner wears a suit to work and traditional dress at festivals.",
              0,
              "He uses both.",
            ],
            [
              "A church in Peru carves its saints with Inca symbols.",
              2,
              "The art joins two traditions.",
            ],
          ],
        ),
      ],
      "If you could not have it without both cultures, it is syncretism.",
    ),
    section(
      "chosen-or-forced",
      "Chosen or forced?",
      [
        "People often take on new traits by choice, to work or to fit in. Sometimes a government forces them. Boarding schools for Indigenous children in the United States and Canada cut their hair, changed their names, and punished them for speaking their languages. This was forced assimilation.",
        table(
          "Two policies toward newcomers",
          ["Policy", "Idea", "Result that supporters hope for"],
          [
            ["Assimilation", "Everyone should become part of one culture", "Unity"],
            [
              "Multiculturalism",
              "Many cultures can share one country",
              "Fairness, and a richer society",
            ],
          ],
        ),
        "Canada has had an official policy of multiculturalism since 1971. Critics of such policies fear that groups will live separate lives. Critics of assimilation answer that unity should not cost people their identity.",
      ],
      "Ask who made the choice.",
    ),
  ],
  terms: {
    Acculturation: "Taking on some traits of another culture while keeping your own.",
    Assimilation:
      "Taking on nearly all of another culture, so that the first is mostly lost.",
    Syncretism: "The blending of two cultures into something new.",
    Multiculturalism: "Several cultures living side by side, each keeping its identity.",
    "Forced assimilation": "Making a group give up its culture by law or by force.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Two terms in two sentences",
      body: "Compare acculturation and assimilation.",
      transferQuestion:
        "Write a comparison that says what happens to the first culture in each case.",
      feedback:
        "“In acculturation, people add traits of a new culture but keep most of their own, such as immigrants who learn English and still celebrate Diwali. In assimilation, the new culture replaces the first, so that later generations no longer know its language or customs.” Both sentences answer the same question, and this makes it a comparison.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
