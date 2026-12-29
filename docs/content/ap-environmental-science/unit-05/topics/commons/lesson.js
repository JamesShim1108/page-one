import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "One extra cow helps the family that owns it. If every family adds one, the pasture dies.",
  minutes: 6,
  learningGoals: ["EIN-2.A Explain the concept of the tragedy of the commons."],
  bigIdea:
    "When a resource is shared and no one limits its use, each user gains by taking more, and everyone shares the loss.",
  context:
    "This idea returns in overgrazing, overfishing, groundwater, and climate change. Learn to explain it once, and you can use it all year.",
  sections: [
    section(
      "idea",
      "One pasture, ten families",
      [
        "Ten families share a pasture that can feed 100 cows. Each family has 10. Then one family adds a cow. It keeps all the milk from that cow, but the cost, a little less grass, is split among all ten families. So the extra cow is a good deal for its owner.",
        "The other families can do the same sum. They add cows too, until there are far more than 100. The cows eat the grass faster than it grows back, and the pasture fails for everyone. No one wanted this to happen. Each person simply did what made sense alone.",
        order(
          "How a commons fails",
          "Put the steps in order.",
          [
            "A resource is open to many users.",
            "One user takes a little more and keeps all the gain.",
            "Others see this and take more too.",
            "The resource is used faster than it can recover.",
            "The resource is depleted, and all the users lose.",
          ],
          "The gain is private, and the cost is shared. That difference drives every step.",
        ),
      ],
      "Private gain, shared cost.",
    ),
    section(
      "where",
      "Which resources are commons?",
      [
        "A commons is open to many people, and what one person takes is gone for the rest. Ocean fish, groundwater under many farms, public grazing land, and the air are examples. For the air, people do not take something out. They put something in, and the cost of the pollution is shared in the same way.",
        sort(
          "Is it a commons?",
          "Would each resource be at risk from this problem?",
          ["At risk as a commons", "Not a commons"],
          [
            [
              "Tuna in the open ocean",
              0,
              "Ships from many countries can catch them, and no single owner limits the catch.",
            ],
            [
              "A fish pond on a private farm",
              1,
              "The owner pays the full cost of taking too many, so the owner has a reason to stop.",
            ],
            [
              "An aquifer under 5,000 farms",
              0,
              "Water that one farm pumps is no longer there for the others.",
            ],
            ["The atmosphere", 0, "Anyone can add pollution, and everyone breathes it."],
            [
              "A town library that limits loans to ten books",
              1,
              "It is shared, but it has a rule that protects it.",
            ],
          ],
        ),
      ],
      "Open to all, and used up by each.",
    ),
    section(
      "fixes",
      "How to prevent it",
      [
        table(
          "Three kinds of solution",
          ["Solution", "Example", "Why it works"],
          [
            [
              "Rules",
              "a limit on the number of fish or cows",
              "No one can take more than a fair share",
            ],
            [
              "Price",
              "a tax or a fee for each ton of pollution",
              "The user pays the cost that was once shared",
            ],
            [
              "Ownership",
              "one owner, or a community that governs its own land",
              "Those who decide also bear the loss",
            ],
          ],
        ),
        [
          "Shared does not always mean ruined",
          "Many villages have managed forests, pastures, and fisheries together for centuries. They set limits, watch one another, and punish cheating. The tragedy comes from open use with no rules, and not from sharing.",
        ],
      ],
      "Limit it, price it, or let its users govern it.",
    ),
  ],
  terms: {
    Commons: "A resource that many people can use and that no one person controls.",
    "Tragedy of the commons":
      "The depletion of a shared resource when people use it in their own interest and not for the common good.",
    Depletion: "The using up of a resource faster than it is replaced.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Name the gain and the cost",
      body: "Two students explain why cod disappeared from a fishing ground. One writes, “People were greedy.” The other writes, “Each boat kept all the money from its extra fish, but the loss of future fish was shared by every boat.”",
      transferQuestion: "Why does the second answer earn the point?",
      feedback:
        "It explains the mechanism. The gain goes to one user, and the cost is spread over all of them, so taking more is sensible for each and harmful for all. “Greedy” only names a feeling.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5", "princeton-7"],
});
