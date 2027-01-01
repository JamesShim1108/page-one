import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("4.5", {
  summary:
    "How boundaries are established and administered, including maritime boundaries.",
  minutes: 9,
  learningGoals: [
    "IMP-4.B Explain the nature and function of international and internal boundaries.",
  ],
  bigIdea:
    "A boundary sets the limit of a state’s sovereignty. On land and at sea, people argue about where it is, how it works, and who gets what lies beneath it.",
  context: "You can now name a boundary. This lesson is about what it does all day.",
  sections: [
    section(
      "steps",
      "From words to walls",
      [
        order(
          "Making a border",
          "Put the four stages in order.",
          [
            "Define it in a treaty, in words.",
            "Delimit it by drawing it on a map.",
            "Demarcate it on the ground with fences, posts, or walls.",
            "Administer it, with guards, passports, and customs officers.",
          ],
          "Remember them as words, map, ground, and guards.",
        ),
        "Not every border goes through all four. Much of the line between the United States and Canada is only a cleared strip through the forest. In parts of the Sahara, there is nothing at all to show that you have left one country and entered another.",
      ],
      "Words, map, ground, guards.",
    ),
    section(
      "disputes",
      "Four ways to disagree",
      [
        table(
          "What are they arguing about?",
          ["Type of dispute", "The question", "Example"],
          [
            [
              "Definitional",
              "What do the words of the treaty mean?",
              "Does “the river” mean its middle or its bank?",
            ],
            [
              "Locational",
              "Where should the line be?",
              "India and Pakistan both claim Kashmir",
            ],
            [
              "Operational",
              "How should the border work?",
              "How many migrants may cross, and how are they checked?",
            ],
            [
              "Allocational",
              "Who gets the resource?",
              "One oil field lies under two countries",
            ],
          ],
        ),
        "Boundaries often follow a culture, a nation, or an economy. Some are made by policy. The zone between the two Koreas is a demilitarized zone, about 2.5 miles wide. It was set up in 1953 to keep two armies apart, and it divides people who speak the same language.",
        "A border can also shape how people feel and trade. When members of the European Union stopped checking passports at many of their borders, workers began to live in one country and work in the next. A closed border does the reverse. After enough years, people on each side may feel that they are different.",
      ],
      "Words, place, working, or resources.",
    ),
    section(
      "sea",
      "Who owns the sea?",
      [
        image(
          "sea-zones",
          "A side view of a coast and the sea. From the shore outward, the territorial sea reaches 12 nautical miles, the contiguous zone reaches 24, and the exclusive economic zone reaches 200. Beyond that are the high seas. Point A is on land near the shore, point B is in the territorial sea, point C is about halfway across the exclusive economic zone, and point D is on the high seas.",
          "The zones of the sea under the Law of the Sea. Distances are not to scale. Original drawing by Page One.",
          [
            "At which points may the coastal state stop a foreign fishing boat?",
            "At B and at C. At B, the state is sovereign. At C, it controls the resources, and this includes the fish. At D, no state is in charge.",
          ],
        ),
        "The United Nations Convention on the Law of the Sea, or UNCLOS, sets these zones. The territorial sea is almost like land. Foreign ships may pass through if they do so peacefully. In the exclusive economic zone, the state does not rule the water itself, but it controls what can be taken from it.",
        "This explains why states fight over rocks. An island can bring with it a circle of sea 200 nautical miles in every direction. In the South China Sea, China, Vietnam, the Philippines, and others claim the same small islands and the fish, gas, and shipping lanes around them. When less than 400 nautical miles separate two countries, their zones overlap, and they have to agree on a line between them.",
      ],
      "12: nearly sovereign. 200: resources only.",
    ),
  ],
  terms: {
    Delimitation: "Drawing a boundary on a map.",
    Demarcation: "Marking a boundary on the ground, as with posts or a fence.",
    "Territorial sea":
      "Water up to 12 nautical miles from the coast, where the coastal state is sovereign.",
    "Exclusive economic zone":
      "Water up to 200 nautical miles from the coast, where the state controls the resources.",
    UNCLOS:
      "The United Nations treaty that sets the zones of the sea and the rights of states in them.",
    "Allocational dispute": "A disagreement over how to share a resource at a boundary.",
    "Demilitarized zone": "An area where, by agreement, armies may not operate.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two disputes that look alike",
      body: "Two countries both say that an empty island is theirs. Another two agree on their border but argue over the water in the river that crosses it.",
      transferQuestion: "Classify each dispute, and say how you know.",
      feedback:
        "The first is locational, because the question is where the boundary should run. The second is allocational, because the border is settled and the argument is about sharing a resource. The mention of water does not make the first one allocational, and an island does not make the second one locational.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
