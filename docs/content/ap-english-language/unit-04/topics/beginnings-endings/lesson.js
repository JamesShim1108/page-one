import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary:
    "How to write introductions and conclusions suited to an argument’s purpose and audience.",
  minutes: 11,
  learningGoals: [
    "1.A (RHS-1) Identify and describe components of the rhetorical situation: the exigence, audience, writer, purpose, context, and message.",
    "2.A (RHS-1) Write introductions and conclusions appropriate to the purpose and context of the rhetorical situation.",
  ],
  bigIdea:
    "A reader decides at the beginning whether to trust you and at the end what to do with what you said.",
  context:
    "Unit 1 looked at the situation around a text: who writes, to whom, and why. The first and last paragraphs are where a writer deals with that situation most directly.",
  sections: [
    section(
      "openings",
      "An opening has two jobs.",
      [
        "It has to get the reader’s attention, and it has to point the way. Many writers do the first job and forget the second. Here is an opening that does both.",
        excerpts.duboisQuestion,
        "Du Bois puts the reader in a room with him. People come close, say something polite, and avoid what they are thinking. By the time we hear the real question, “How does it feel to be a problem?”, we have watched several people fail to ask it. Some of his readers were among them.",
        table(
          "Ways to open",
          ["Way", "Good for", "Take care"],
          [
            [
              "A short scene or story",
              "Making a large subject human",
              "It must lead to your point",
            ],
            [
              "A question",
              "Showing what is at stake",
              "Do not ask one with an easy answer",
            ],
            [
              "A surprising fact",
              "Waking up a reader who thinks he knows",
              "Say where it comes from",
            ],
            [
              "A quotation",
              "Joining a debate that has already begun",
              "Answer it, and do not only admire it",
            ],
            ["Some history", "Readers who need the background", "Keep it short"],
          ],
        ),
      ],
      "Get attention, and then use it to point at your claim.",
    ),
    section(
      "straight-in",
      "You can also walk straight in.",
      [
        "Some writers state a position in the first sentence. This works when the audience already knows the subject and the position itself is the surprise.",
        excerpts.thoreauMotto,
        "Thoreau begins with a saying that many of his readers accepted. He agrees with it heartily. Then he follows it further than they had meant to go: if an army can be misused, so can a government. The first sentence made friends, and the second paragraph asks them for something.",
        sort(
          "What is the opening doing?",
          "Each sentence is the first one in an essay. Choose what it does.",
          ["Tells a story", "Asks a question", "States a position", "Gives a fact"],
          [
            [
              "The night the power failed, my street met itself for the first time.",
              0,
              "It begins an event.",
            ],
            [
              "No child should have to choose between lunch and a bus ticket.",
              2,
              "It takes a side at once.",
            ],
            [
              "Last Tuesday, our cafeteria threw away 212 whole apples.",
              3,
              "It offers a number that may surprise.",
            ],
            [
              "What would you save if you had four minutes to leave your home?",
              1,
              "It asks the reader to answer.",
            ],
          ],
        ),
      ],
      "Begin where your audience is, and then move.",
    ),
    section(
      "endings",
      "An ending should add something.",
      [
        "“In conclusion, I have shown that…” is a list of what the reader has just read. A good ending makes the same idea feel larger, or asks the reader to do something with it.",
        excerpts.thoreauDawn,
        "These are the last lines of Walden. Earlier in the book, Thoreau praised the morning as the time when we are most awake. The last lines return to that image and widen it. The dawn is no longer an hour of the day. It is a way of paying attention.",
        table(
          "Ways to close",
          ["Way", "The question that it answers"],
          [
            ["Say why it matters beyond this case", "So what?"],
            ["Ask the reader to act", "What now?"],
            ["Offer a solution", "How?"],
            ["Return to the opening", "What do we see now that we did not see then?"],
          ],
        ),
        [
          "On the exam",
          "You have 40 minutes for each essay. One strong sentence that opens and one that closes are enough. Never give up a body paragraph to write a longer introduction.",
        ],
      ],
      "End with something that the reader could not have understood on the first page.",
    ),
  ],
  terms: {
    Introduction:
      "The opening of an argument. It brings in the subject, gains the reader’s attention, and often states the thesis.",
    Conclusion:
      "The ending of an argument. It brings the reasoning together and says why it matters.",
    Anecdote: "A short account of a real event, told to make a point.",
    "Call to action": "Words that ask an audience to do something.",
  },
  connections: [
    {
      type: "Try it",
      title: "Two openings for one letter",
      body: "You want a stop sign at the corner by your school. You will write to the city council, and you will also speak to parents at a meeting.",
      transferQuestion:
        "Which opening would you use for each audience: the number of accidents there in five years, or the morning when a car stopped a foot from your sister?",
      feedback:
        "There is no single right answer, but the council has to defend its decisions with facts, so the number would help it. Parents will picture their own children, so the story may move them faster. You could then use the other one second.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
