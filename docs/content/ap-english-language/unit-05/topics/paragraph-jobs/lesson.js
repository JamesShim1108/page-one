import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "How each paragraph earns its place: a claim, evidence, and the sentence that says what the evidence means.",
  minutes: 9,
  learningGoals: [
    "5.A (REO-1) Describe the line of reasoning and explain whether it supports an argument’s overarching thesis.",
    "6.A (REO-1) Develop a line of reasoning and commentary that explains it throughout an argument.",
  ],
  bigIdea:
    "A body paragraph is not a container for facts. It does one job for the thesis, and commentary tells the reader what the job is.",
  context:
    "Four of the six points on every essay are for evidence and commentary. Most writers have enough evidence. What they leave out is the sentence that explains it.",
  sections: [
    section(
      "jobs",
      "What is this paragraph for?",
      [
        "Jane Addams wanted the city of Chicago to collect its garbage. She could have begun with disease rates. She began with children.",
        excerpts.addamsBoxes,
        "The second sentence walks through a childhood. A toddler climbs the box, older boys fight from behind it, and lovers sit on it. The job of the paragraph is to make garbage personal. Only then does she say what the residents wanted.",
      ],
      "Finish this sentence for each paragraph: “This is here so that the reader will …”",
    ),
    section(
      "parts",
      "Claim, evidence, commentary",
      [
        sort(
          "Which part is it?",
          "The sentences come from one paragraph on school gardens. Decide what each one does.",
          ["Claim", "Evidence", "Commentary"],
          [
            [
              "A school garden teaches patience better than a lecture does.",
              0,
              "It can be argued with, so it is a claim.",
            ],
            [
              "At Bell Street School, sixth graders waited nine weeks for their first tomato.",
              1,
              "It is a fact from one school.",
            ],
            [
              "No teacher had to tell them that some things cannot be hurried; the plants did.",
              2,
              "It says what the nine weeks mean.",
            ],
            [
              "Two of them kept a diary of a single leaf.",
              1,
              "This is a detail that you could check.",
            ],
            [
              "To watch a leaf for a month is to practice the kind of attention that a test cannot measure.",
              2,
              "It explains why the diary matters.",
            ],
          ],
        ),
        [
          "The question that makes commentary",
          "After each piece of evidence, ask “So what?” and answer in a full sentence. If the answer is already in the evidence, ask again.",
        ],
      ],
      "Evidence shows. Commentary says what it shows, and why it counts.",
    ),
    section(
      "link",
      "Tie it to the thesis",
      [
        "A paragraph can be true, interesting, and useless. Here is a quick test: read the thesis aloud, say “because,” and then read the first sentence of the paragraph. If the two do not fit, the paragraph is in the wrong essay, or the thesis is not the one that you are really arguing.",
        order(
          "Build a paragraph",
          "The thesis is that towns should keep their small libraries. Put the sentences in order.",
          [
            "A small library is often the only warm room in town that asks nothing of you.",
            "On a Tuesday in January, I counted fourteen people in ours, and only six of them were reading.",
            "The other eight were doing what people do in a living room: talking, dozing, and waiting for a bus.",
            "A town that closes such a room does not save the cost of heat; it only moves the cold into eight more lives.",
          ],
          "Claim, evidence, more evidence, and commentary that points back to the thesis.",
        ),
      ],
      "Thesis, “because,” paragraph: the three should fit together.",
    ),
  ],
  terms: {
    Commentary: "The writer’s own explanation of how evidence supports a claim.",
    "Line of reasoning": "The order of claims that leads a reader to accept the thesis.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One sentence that earns points",
      body: "In a rhetorical analysis, students often write, “This makes the reader feel sad.” It is a start, but it could be said of almost any passage.",
      transferQuestion:
        "How would you improve this sentence about Addams: “The lovers on the garbage box make the reader feel sad”?",
      feedback:
        "Say what in the words does it, and what it is for. For example: “By giving the lovers ‘enchanted converse’ and then seating them on refuse, Addams lets readers from cleaner streets feel for themselves how little the ward had to offer, before she asks them to pay for a better one.”",
    },
  ],
  sourceIds: ["fiveable-5"],
});
