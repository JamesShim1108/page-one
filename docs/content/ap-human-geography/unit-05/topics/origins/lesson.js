import { lesson as build, routeMap, section, sort } from "../../../kit.js";

export const lesson = build("5.3", {
  summary:
    "There were no tomatoes in Italy, no chili peppers in Thailand, and no potatoes in Ireland until people carried them there.",
  minutes: 8,
  learningGoals: [
    "SPS-5.A Identify major centers of domestication of plants and animals.",
    "SPS-5.B Explain how plants and animals diffused globally.",
  ],
  bigIdea:
    "Farming began in several places on its own. Then people moved the crops, and the crops changed the world.",
  context:
    "In Unit 3, you studied how languages and religions spread. Food travels in the same ways.",
  sections: [
    section(
      "hearths",
      "More than one beginning",
      [
        routeMap({
          title: "Four early hearths",
          caption:
            "Some of the places where farming began. Coastlines: Natural Earth, public domain.",
          alt: "World map with four early centers of farming marked: Central America, the Fertile Crescent, the Indus River valley, and Southeast Asia.",
          view: [-125, -35, 150, 60],
          routes: [
            {
              label: "Wheat spreads to Europe and the Indus",
              points: [
                [8, 47],
                [21, 41],
                [31, 38],
                [41, 35],
                [55, 33],
                [70, 28],
              ],
            },
          ],
          places: [
            { name: "Central America", at: [-97, 18], clue: "Corn, beans, and squash" },
            {
              name: "Fertile Crescent",
              at: [41, 35],
              clue: "Wheat, barley, sheep, and goats, about 11,000 years ago",
              side: "left",
            },
            { name: "Indus Valley", at: [70, 28], clue: "Cotton and humped cattle" },
            {
              name: "Southeast Asia",
              at: [102, 15],
              clue: "Bananas, taro, and chickens",
              side: "left",
            },
          ],
        }),
        "To domesticate a plant or an animal is to change it, over many generations, to suit people. Farmers kept seeds from the best plants. They bred the calmest animals. A wild ear of corn was once shorter than your finger. The line on the map shows how one crop, wheat, traveled from its hearth.",
        "The course description names the Fertile Crescent, the Indus River valley, Southeast Asia, and Central America. China, the Andes, and parts of Africa were hearths too. Their first crops were different, and this is the best evidence that farming was invented more than once.",
      ],
      "Several hearths, different crops.",
    ),
    section(
      "exchange",
      "The Columbian Exchange",
      [
        "After 1492, ships carried plants, animals, people, and germs between the Americas and the rest of the world.",
        sort(
          "Which way did it go?",
          "Where did each one start?",
          ["From the Americas", "To the Americas"],
          [
            ["Potatoes", 0, "They come from the Andes."],
            [
              "Horses",
              1,
              "Spaniards brought them, and they changed life on the Great Plains.",
            ],
            ["Corn", 0, "It was first grown in Mexico."],
            ["Wheat", 1, "It came from the Fertile Crescent by way of Europe."],
            ["Smallpox", 1, "It killed a large part of the people of the Americas."],
            ["Tomatoes", 0, "Italian cooks had none before the 1500s."],
          ],
        ),
        "The results were not the same on both sides. In Europe, Africa, and Asia, new foods helped the population to grow. In the Americas, disease killed most of the people in many regions within a century or so. Europeans then brought enslaved Africans to work the plantations. Some of them knew how to grow rice, and planters in South Carolina became rich on that knowledge.",
      ],
      "Food to one side, disease to the other.",
    ),
    section(
      "spread",
      "Naming the diffusion",
      [
        "When settlers carry seeds to a new home, this is relocation diffusion. When farmers copy a neighbor’s new crop, it is contagious diffusion. When a king tells his people to plant potatoes, it is hierarchical. Frederick the Great did this in Prussia in the 1700s.",
      ],
      "Ask who carried it, and how.",
    ),
  ],
  terms: {
    Domestication:
      "The changing of wild plants or animals, over generations, to suit human needs.",
    Hearth: "A place where an idea or a practice began.",
    "Fertile Crescent":
      "A region of Southwest Asia where wheat, barley, sheep, and goats were first domesticated.",
    "Columbian Exchange":
      "The movement of plants, animals, people, and diseases between the Americas and the rest of the world after 1492.",
    "First Agricultural Revolution":
      "The change from hunting and gathering to farming, which began about 11,000 years ago.",
  },
  connections: [
    {
      type: "Course link",
      title: "Back to population",
      body: "Between 1700 and 1900, the population of Europe more than tripled.",
      transferQuestion:
        "How could the potato be one of the causes, and why should you not say that it was the only one?",
      feedback:
        "Potatoes give more calories per acre than wheat and grow in poor, cold soil, so the same land could feed more people. But death rates also fell because of better farming, transport, and cleaner cities. Say “one cause.”",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
