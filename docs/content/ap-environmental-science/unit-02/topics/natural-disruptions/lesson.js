import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary:
    "How fires, storms, ice ages, and other natural events change ecosystems over days and over millennia.",
  minutes: 9,
  learningGoals: [
    "ERT-2.G Explain how natural disruptions, both short- and long-term, impact an ecosystem.",
  ],
  bigIdea:
    "Disruption is a normal part of nature. What matters is how large it is, how often it comes, and how long it lasts.",
  context:
    "Not every change in an ecosystem is caused by people. Some natural disruptions are as large as, or larger than, many human ones.",
  sections: [
    section(
      "time-scales",
      "Disruptions happen on many time scales.",
      [
        table(
          "How often does it happen?",
          ["Pattern", "Meaning", "Example"],
          [
            [
              "Periodic",
              "At regular intervals",
              "Tides, seasons, and cicadas that come out every 13 or 17 years",
            ],
            [
              "Episodic",
              "Now and then, at irregular intervals",
              "Droughts, floods, and fires",
            ],
            ["Random", "With no pattern", "Volcanic eruptions and asteroid impacts"],
          ],
        ),
        sort(
          "Periodic, episodic, or random?",
          "Choose the best description.",
          ["Periodic", "Episodic", "Random"],
          [
            [
              "High tide covers the rocks twice a day.",
              0,
              "It repeats on a regular schedule.",
            ],
            ["An asteroid strikes Earth.", 2, "There is no pattern to when it happens."],
            [
              "El Niño returns every 2 to 7 years.",
              1,
              "It returns, but not at even intervals.",
            ],
            [
              "A grassland dries out every winter and turns green every summer.",
              0,
              "The seasons repeat each year.",
            ],
          ],
        ),
        "Some species depend on disruption. The cones of some lodgepole pines are sealed with resin and open in the heat of a fire, so their seeds fall on open ground.",
      ],
      "Periodic is regular, episodic is occasional, and random has no pattern.",
    ),
    section(
      "climate-and-sea-level",
      "Climate and sea level have always changed.",
      [
        "Earth’s climate has changed over geological time for many reasons, including changes in its orbit, volcanic activity, and the movement of continents.",
        "Ice controls much of the change in sea level. During the last ice age, about 20,000 years ago, so much water was held in glaciers that sea level was about 120 meters lower than it is now. People and animals could walk between Asia and North America.",
        order(
          "From ice age to island",
          "Put the events in order.",
          [
            "Earth’s climate warms",
            "Glaciers melt",
            "Water flows into the oceans",
            "Sea level rises",
            "Low land floods, and hills become islands",
          ],
          "Each step causes the next one. In a cooling climate, the chain runs the other way.",
        ),
        [
          "Natural change and human change",
          "Climate has changed naturally in the past. That does not mean that the present warming is natural. Unit 9 looks at the evidence that people are causing it, and at how much faster it is.",
        ],
      ],
      "More land ice means lower seas, and less land ice means higher seas.",
    ),
    section(
      "habitat-and-migration",
      "Habitats change, and wildlife moves.",
      [
        "A major environmental change usually changes habitat over a large area. In 1980, the eruption of Mount St. Helens flattened about 600 square kilometers of forest in minutes.",
        "Animals may move in response. Short-term migration follows food, water, or safety, such as deer leaving a burned area. Long-term migration is a shift in where a species lives, such as trees and mammals moving north as the ice sheets melted.",
        "Species that cannot move, or that find no suitable habitat in reach, may die out.",
      ],
      "Wildlife can migrate for a season or shift its range for good.",
    ),
  ],
  terms: {
    "Natural disruption": "A natural event or process that changes an ecosystem.",
    Periodic: "Happening at regular intervals.",
    Episodic: "Happening occasionally, at irregular intervals.",
    Migration:
      "The movement of organisms from one place to another, for a short or a long time.",
  },
  connections: [
    {
      type: "Looking back",
      title: "Diversity and disruption",
      body: "Topic 2.1 said that ecosystems with more species recover more easily. After a fire, a diverse forest has some plants that resprout from roots, some whose seeds are opened by heat, and some whose seeds blow in.",
      transferQuestion: "Why does sea level fall during an ice age?",
      feedback:
        "Water that evaporates from the ocean falls as snow and stays on land as glacial ice, so less water returns to the sea.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
