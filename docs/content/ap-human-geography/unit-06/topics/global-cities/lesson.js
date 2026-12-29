import { lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("6.3", {
  summary: "A few cities make decisions that the rest of the world feels by dinnertime.",
  minutes: 5,
  learningGoals: ["PSO-6.B Explain how cities embody processes of globalization."],
  bigIdea:
    "World cities are powerful because of what passes through them and not because of how many people live in them.",
  context: "You can rank cities by size or by influence. The two lists are not the same.",
  sections: [
    section(
      "world",
      "At the top of the list",
      [
        "New York, London, and Tokyo are usually placed at the top of the world’s urban hierarchy. Paris, Hong Kong, Singapore, Dubai, and Shanghai are close behind. World cities have stock exchanges, the main offices of global companies, international law firms, and media that people in other countries follow.",
        "Such firms gather for a reason. A bank needs lawyers, the lawyers need accountants, and all of them want to be near the clients that they share.",
        table(
          "Compare two cities (made up for practice)",
          [
            "City",
            "Population (millions)",
            "Headquarters of global firms",
            "Foreign cities with direct flights",
          ],
          [
            ["J", "17", "1", "28"],
            ["K", "8", "58", "210"],
          ],
        ),
        "City J is a megacity. City K is a world city. If a question gives you a table like this one, look at the columns that measure influence.",
      ],
      "Influence, not size.",
    ),
    section(
      "links",
      "Nodes in a network",
      [
        "Cities are joined by flights, shipping lines, undersea cables, and flows of money and people. Money may be lent in London for a building in Nairobi, designed by architects in Copenhagen, with steel from Shanghai.",
        "When the course description says that cities “mediate” global processes, it means that the world reaches a country through its main cities and that the cities change what passes through. Hip-hop reached South Korea by way of Seoul, and what came out was something new.",
        order(
          "How a shock travels",
          "Put the events in order.",
          [
            "A large bank in New York fails.",
            "Share prices fall in London and Tokyo within hours.",
            "Banks around the world lend less.",
            "A factory in another country cannot borrow money and closes.",
            "People in a small town lose their jobs.",
          ],
          "The crisis of 2008 spread in this way, through world cities to small places.",
        ),
      ],
      "The network carries good things and bad ones.",
    ),
  ],
  terms: {
    "World city":
      "A city with great influence on the global economy, culture, or politics, such as London.",
    "Urban hierarchy": "A ranking of cities by their size, services, or influence.",
    Globalization: "The growing links among people and places around the world.",
    Node: "A point where the lines of a network meet.",
  },
  connections: [
    {
      type: "Course link",
      title: "Back to diffusion",
      body: "A clothing style appears in Tokyo, then in other large cities around the world, and later in smaller towns.",
      transferQuestion:
        "What type of diffusion is this, and what part do world cities play?",
      feedback:
        "It is hierarchical diffusion. The style moves from the most influential cities to less influential ones. World cities are linked by media, shops, and travel, so the style jumps between them before it reaches small towns nearby.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
