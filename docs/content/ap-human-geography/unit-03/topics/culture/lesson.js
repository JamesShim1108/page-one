import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "Culture is what people learn from one another. You can see some of it, and you can only infer the rest.",
  minutes: 6,
  learningGoals: [
    "PSO-3.A Define the characteristics, attitudes, and traits that influence geographers when they study culture.",
  ],
  bigIdea:
    "You were not born knowing how to greet a stranger. Someone taught you, and that is culture.",
  context: "This topic gives you the words for the whole unit.",
  sections: [
    section(
      "traits",
      "Traits, seen and unseen.",
      [
        "Culture is the shared practices, technologies, attitudes, and behaviors that a society passes on. A single piece of it is a cultural trait, such as a kind of bread, a wedding custom, or a rule about shoes in the house.",
        table(
          "Three kinds of traits",
          ["Kind", "What it is", "Example"],
          [
            ["Artifact", "Something that people make or use", "Chopsticks"],
            [
              "Sociofact",
              "A way that people organize themselves",
              "Several generations sharing a home",
            ],
            ["Mentifact", "An idea or a belief", "Respect for elders"],
          ],
        ),
        sort(
          "Material or nonmaterial?",
          "Could you put it in a museum case?",
          ["Material", "Nonmaterial"],
          [
            ["A clay cooking pot", 0, "You can touch it."],
            ["The belief that guests must be fed", 1, "It is an idea."],
            ["A style of roof that sheds snow", 0, "You can see it."],
            ["A bow that shows respect", 1, "It is a behavior, though you can watch it."],
          ],
        ),
      ],
      "Artifact: made. Sociofact: organized. Mentifact: believed.",
    ),
    section(
      "attitudes",
      "Two ways to look at others.",
      [
        table(
          "The same meal, two reactions",
          ["Attitude", "What a visitor says about eating insects"],
          [
            ["Ethnocentrism", "“That is disgusting. Normal people eat beef.”"],
            [
              "Cultural relativism",
              "“Insects are a cheap source of protein here, and people have cooked them for centuries.”",
            ],
          ],
        ),
        "Ethnocentrism judges another culture by the standards of your own. Cultural relativism tries to understand a practice in its own setting. Geographers aim for the second when they study a place.",
        [
          "Understanding is not approving",
          "Cultural relativism does not mean that every practice is good. It means that you find out what a practice means to the people who follow it before you judge it.",
        ],
      ],
      "Understand first. Judge later, if at all.",
    ),
    section(
      "folk-popular",
      "Folk and popular culture.",
      [
        table(
          "Two ends of a scale",
          ["Question", "Folk culture", "Popular culture"],
          [
            [
              "Who shares it?",
              "Small groups that are much alike",
              "Large, mixed societies",
            ],
            ["Where?", "Often rural and isolated", "Often begins in cities"],
            ["How does it spread?", "Slowly, when people move", "Quickly, through media"],
            ["Over time?", "It changes little", "It changes fast"],
            [
              "Over space?",
              "It varies from place to place",
              "It looks the same in many places",
            ],
          ],
        ),
        "Notice the last two rows. Folk culture varies a great deal over space but little over time. Popular culture is the reverse.",
      ],
      "Folk: varies by place. Popular: varies by year.",
    ),
  ],
  terms: {
    Culture:
      "The shared practices, technologies, attitudes, and behaviors that a society passes on.",
    "Cultural trait": "One piece of a culture, such as a food, a tool, or a custom.",
    Ethnocentrism: "Judging another culture by the standards of your own.",
    "Cultural relativism": "Trying to understand a culture on its own terms.",
    "Folk culture": "Customs of a small, similar group, which change slowly.",
    "Popular culture":
      "Customs shared across large, mixed societies, which change quickly.",
    Taboo: "Something that a culture forbids.",
  },
  connections: [
    {
      type: "Look around",
      title: "Find three traits before lunch",
      body: "Think about the first meal that you ate today.",
      transferQuestion: "Name an artifact, a sociofact, and a mentifact in it.",
      feedback:
        "One answer: the bowl and spoon are artifacts. Eating alone in the car, or together at a table, is a sociofact. The idea that eggs are a breakfast food and soup is not is a mentifact. In Japan, soup in the morning is ordinary.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
