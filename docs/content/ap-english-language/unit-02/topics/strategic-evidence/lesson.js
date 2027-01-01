import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary:
    "How to select evidence that serves a specific purpose and sufficiently supports a claim.",
  minutes: 7,
  learningGoals: [
    "3.A (CLE-1) Identify and explain claims and evidence within an argument.",
    "4.A (CLE-1) Develop a paragraph that includes a claim and evidence supporting the claim.",
  ],
  bigIdea:
    "Do not ask only if the evidence is true. Ask what it does for this reader at this point.",
  context: "Topic 1.2 named kinds of evidence. This topic asks how to choose among them.",
  sections: [
    section(
      "jobs",
      "What evidence can do.",
      [
        table(
          "Six jobs for evidence",
          ["Job", "Example, in an essay on noise"],
          [
            ["Illustrate", "A day in the life of a nurse who lives by an airport"],
            ["Clarify", "“Sixty decibels is about as loud as conversation”"],
            ["Set a mood", "Rain on a roof, before the highway was built"],
            ["Give an example", "One city that moved its truck route"],
            ["Associate", "Noise is to sleep what smoke is to breath"],
            ["Amplify", "And it is not one night, but every night, for years"],
          ],
        ),
        sort(
          "What is it doing?",
          "Choose the main job.",
          ["Clarify", "Illustrate", "Amplify"],
          [
            [
              "“An acre is a little smaller than a football field.”",
              0,
              "It makes a hard idea easy to picture.",
            ],
            [
              "“Take Rosa, who has worked two jobs since she was sixteen.”",
              1,
              "One person shows what the idea looks like in life.",
            ],
            [
              "“Not ten families. Not a hundred. Eleven thousand.”",
              2,
              "It makes the point grow.",
            ],
            [
              "“A ‘living wage’ means enough for food, rent, and a bus pass.”",
              0,
              "It explains a term.",
            ],
          ],
        ),
      ],
      "Before you add evidence, finish the sentence “I am using this to…”",
    ),
    section(
      "right-fit",
      "Relevant, strong, and enough.",
      [
        table(
          "Three tests",
          ["Test", "Ask", "Fails when"],
          [
            [
              "Relevant",
              "Does it prove this claim?",
              "It is true but about something else",
            ],
            [
              "Credible",
              "Would this audience trust it?",
              "The source has something to sell",
            ],
            ["Sufficient", "Is there enough?", "One case has to stand for thousands"],
          ],
        ),
        "Good evidence does three things at once. It makes the reasoning stronger, it connects with what the audience feels and values, and it makes the writer seem fair and well informed.",
        [
          "Sufficient does not mean a lot",
          "Three strong pieces that you explain are better than eight that you only list. Quality counts as well as quantity.",
        ],
      ],
      "True is not enough. It has to be relevant, credible, and sufficient.",
    ),
    section(
      "see-it",
      "A writer who chooses with care.",
      [
        excerpts.jamesArt,
        "James could have quoted a study. Instead he uses two short examples: logic never made anyone reason rightly, and ethics never made anyone behave rightly. His listeners do not need to look these up. They can test them against people they know.",
        "The examples also do a second job. Nobody laughs at logic for this, so the teachers can accept that psychology has limits without thinking less of it, or of him.",
        [
          "Ask why this and not that",
          "When you analyze evidence, imagine what else the writer could have used. The difference between the two shows you the choice.",
        ],
      ],
      "Say what the evidence does for this audience.",
    ),
  ],
  terms: {
    "Relevant evidence": "Evidence that bears directly on the claim.",
    "Sufficient evidence":
      "Evidence that is strong enough, and that there is enough of, to support a claim.",
    Credibility: "The quality of being believed or trusted.",
    Illustrate: "To show what an idea looks like through a case or a picture.",
    Amplify: "To make a point seem larger or more important.",
  },
  connections: [
    {
      type: "Try it",
      title: "Three readers, three pieces of evidence",
      body: "Claim: our town should plant more trees. You have a study of summer temperatures, a photograph of the main street in 1920, and the price that the town paid last year for heat-related ambulance calls.",
      transferQuestion:
        "Which would you use first for the mayor, for older residents, and for a science teacher?",
      feedback:
        "One good answer: the ambulance costs for the mayor, who thinks about the budget; the photograph for older residents, who may remember the trees; and the study for the science teacher, who will ask how you know. You could defend another match if you explained it.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
