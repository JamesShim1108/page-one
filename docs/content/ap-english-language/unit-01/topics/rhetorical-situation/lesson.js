import {
  excerpts,
  image,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "How to identify the elements of a rhetorical situation: writer, audience, purpose, context, and exigence.",
  minutes: 9,
  learningGoals: [
    "1.A (RHS-1) Identify and describe components of the rhetorical situation: the exigence, audience, writer, purpose, context, and message.",
  ],
  bigIdea:
    "Nobody writes into empty air. When you know what pushed a writer to write, and to whom, the choices start to make sense.",
  context:
    "Every reading question and all three essays depend on this. Spend a minute on it before you look at a single word choice.",
  sections: [
    section(
      "six-parts",
      "Six questions to ask of any text.",
      [
        image(
          "situation",
          "A page in the center, labeled message. Around it are five boxes: exigence, why now; writer, who is speaking; audience, who is meant to hear it; purpose, what the goal is; and context, when and where.",
          "Five things that shape a message.",
          [
            "Which box answers the question “Why did the writer write this now, and not last year?”",
            "Exigence. It is the event or problem that pushed the writer to act.",
          ],
        ),
        table(
          "One text, six answers: a student’s email asking a principal to keep the library open late",
          ["Part", "Ask", "Here"],
          [
            [
              "Exigence",
              "What set this off?",
              "The library began to close at 3:00 this week",
            ],
            ["Writer", "Who is speaking?", "A student who has no quiet place at home"],
            ["Audience", "Who should act or change?", "The principal"],
            ["Purpose", "What does the writer want?", "To have the old hours back"],
            [
              "Context",
              "When, where, and in what occasion?",
              "Two weeks before final exams, after a budget cut",
            ],
            ["Message", "What is the main point?", "Late hours are worth their cost"],
          ],
        ),
      ],
      "Before you analyze, name all six in a word or two.",
    ),
    section(
      "exigence-purpose",
      "Exigence is behind the writer. Purpose is ahead.",
      [
        "These two are confused more than any others. The exigence is what happened before: the spark. The purpose is what the writer hopes will happen after.",
        "Neither one is the topic. “Slavery” is a topic. “Douglass was invited to praise a freedom that he and millions of others did not share” is an exigence. “To make his audience see their celebration as hypocrisy” is a purpose.",
        sort(
          "Exigence, purpose, or topic?",
          "A town newspaper prints a letter about a dangerous crossing. Sort the notes that a reader made.",
          ["Exigence", "Purpose", "Topic"],
          [
            [
              "A cyclist was hit there on Monday.",
              0,
              "It happened first and set off the letter.",
            ],
            [
              "To persuade the town to add a stop sign",
              1,
              "It is what the writer wants to happen.",
            ],
            ["Traffic safety", 2, "It names a subject and not a cause or a goal."],
            [
              "To make drivers feel responsible",
              1,
              "A text can have more than one purpose.",
            ],
            [
              "The town had just refused to study the crossing.",
              0,
              "It pushed the writer to act.",
            ],
          ],
        ),
        [
          "Test it with a verb",
          "A purpose begins with “to”: to warn, to persuade, to comfort, to shame. An exigence begins with “because”: because the vote is tomorrow, because someone was hurt.",
        ],
      ],
      "Because of the exigence, the writer has a purpose.",
    ),
    section(
      "read-one",
      "Try it on a real speech.",
      [
        "Read the lines above the passage first. On the exam, this short introduction often gives you the writer, the date, the audience, and the occasion.",
        excerpts.julyOpening,
        "Count the uses of “you” and “your,” and then “I,” “me,” and “us.” Douglass was asked to celebrate with the audience. His pronouns divide the room in two.",
        order(
          "Build a reading",
          "Put these notes in an order that leads from the situation to the choice.",
          [
            "Exigence: he has been asked to speak at a celebration of independence",
            "Audience: citizens of Rochester who enjoy that independence",
            "Purpose: to make them see that the holiday mocks the enslaved",
            "Choice: he answers their invitation with questions and with “yours, not mine”",
            "Effect: the listeners must see themselves as he sees them",
          ],
          "This is the skeleton of a rhetorical analysis: situation, purpose, choice, effect.",
        ),
      ],
      "The introduction to a passage is part of the evidence. Read it twice.",
    ),
    section(
      "audience",
      "“Everyone” is not an audience.",
      [
        "An audience has beliefs, values, needs, and a history. Some of these are shared, and some differ from person to person. Say what this audience already believes, and you will see why the writer begins where he or she does.",
        table(
          "The same request for three audiences",
          ["Audience", "What they care about", "A good place to start"],
          [
            ["Parents", "Their children’s safety", "A story about a near miss"],
            ["The town treasurer", "Cost", "The price of a sign and of a lawsuit"],
            ["Drivers", "Not being blamed", "How hard it is to see around the corner"],
          ],
        ),
        [
          "Judge the first audience and not yourself",
          "A line that seems odd to you may have been perfect for a church in 1852. Ask how it would sound to the people it was written for.",
        ],
      ],
      "Name the audience, and name one thing that it believes.",
    ),
  ],
  terms: {
    "Rhetorical situation":
      "The circumstances of a text: exigence, writer, audience, purpose, context, and message.",
    Exigence: "The event or problem that prompts a writer to create a text.",
    Audience:
      "The people whom a writer wants to reach, with their beliefs, values, and needs.",
    Purpose: "What a writer hopes to accomplish.",
    Context: "The time, place, and occasion of a text.",
    Message: "The main point of a text.",
  },
  connections: [
    {
      type: "Everyday",
      title: "You already do this",
      body: "Think of how you would tell three people that you crashed the family car: your best friend, your mother, and the insurance company. The facts are the same. What you say first, what you leave out, and which words you choose are all different.",
      transferQuestion:
        "What is the exigence in all three cases, and what is your purpose in each?",
      feedback:
        "The exigence is the crash. Your purpose may be to get sympathy from the friend, to calm your mother and be forgiven, and to give the company facts so that it will pay.",
    },
  ],
  sourceIds: ["exam", "fiveable", "albert"],
});
