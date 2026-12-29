import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.5", {
  summary: "How to write the third essay, with no passage in front of you.",
  minutes: 12,
  learningGoals: [
    "7.B (LAN-1) Develop a thesis statement that conveys a defensible claim about an interpretation of literature and that may establish a line of reasoning.",
    "7.D (LAN-1) Select and use relevant and sufficient evidence to both develop and support a line of reasoning.",
  ],
  bigIdea:
    "The third essay tests whether you can say what a whole work means and prove it from memory.",
  context:
    "Question 3 is the literary argument. It gives you an idea, such as a secret or a return home, and a list of works. You may use one from the list or another work of equal quality. It is worth 6 points, like the other two essays.",
  sections: [
    section(
      "prompt",
      "The prompt has two halves. Answer both.",
      [
        "The first half names something to look for, such as a character who keeps a secret. The second half is always about meaning. It asks how that thing “contributes to an interpretation of the work as a whole.”",
        "Many essays answer only the first half. They describe the secret in detail and never say what it does.",
        table(
          "From the prompt to a thesis",
          ["Step", "Example with A Doll’s House"],
          [
            ["Find the thing", "Nora has borrowed money and hidden it."],
            [
              "Ask what is complex",
              "She is ashamed of the secret and proud of it at the same time.",
            ],
            [
              "Ask what the work says",
              "In this house, the one brave thing that she has done must be called a crime.",
            ],
            [
              "Write one sentence",
              "Nora’s secret is the proof that she is a grown person, and by making her hide it, the play shows how little room the marriage has for one.",
            ],
          ],
        ),
      ],
      "What it is, what is complex about it, and what it says about the whole.",
    ),
    section(
      "evidence",
      "Evidence from memory can still be specific.",
      [
        "You will not have the book, and nobody expects long quotations. Evidence can be a scene, a choice, an object, or a few words that you happen to remember. What matters is that it could come only from this work.",
        sort(
          "Is it specific enough?",
          "Each sentence is meant to be evidence in an essay on Great Expectations.",
          ["Too general", "Specific"],
          [
            ["Pip goes through many hard times.", 0, "Most main characters do."],
            [
              "Pip would pay money to keep Joe out of London.",
              1,
              "It is one choice, and it comes from one scene.",
            ],
            [
              "Miss Havisham stops the clocks at twenty minutes to nine.",
              1,
              "Nobody could mistake it for another book.",
            ],
            ["Pip learns an important lesson about life.", 0, "Say which one, and when."],
            [
              "At the end, Pip holds the hand of the convict who paid for his fine clothes.",
              1,
              "One image contains the whole change.",
            ],
          ],
        ),
        [
          "Do not tell the whole story",
          "The reader of your essay knows the plot. Mention an event only to say something about it. If two sentences in a row begin with “Then,” stop and explain.",
        ],
      ],
      "One scene, one choice, one object. Then say what it shows.",
    ),
    section(
      "reasoning",
      "Put your claims in an order that goes somewhere.",
      [
        "A line of reasoning is the path from your first claim to your last one. If you could change the order of your paragraphs and nobody would notice, you have a list.",
        order(
          "Build a line of reasoning",
          "These are the first sentences of four paragraphs about Pip. Put them in the order that makes the best argument.",
          [
            "Pip’s shame begins as something that he catches from someone else.",
            "Once he has money, he no longer needs Estella to make him ashamed, because he does it himself.",
            "That is why the visit from Joe hurts: Pip sees his own unkindness and goes on with it.",
            "Only when he has lost the money can he use the same shame to judge himself fairly.",
          ],
          "Each sentence uses the one before it: “no longer needs,” “That is why,” “the same shame.”",
        ),
        "Look at the small words at the start of each sentence. “Once,” “that is why,” and “only when” do the work of joining. They also keep you honest, because you cannot write “that is why” unless it is.",
      ],
      "Each paragraph should need the one before it.",
    ),
    section(
      "prepare",
      "Prepare four works, not forty.",
      [
        "Choose three or four long works that you know well and that differ from one another. For each one, keep a single page of notes. Reading it again takes five minutes.",
        table(
          "One page for each work",
          ["Write down", "Example: Trifles"],
          [
            [
              "Main people, and what each one wants",
              "Mrs. Hale wants to make up for never visiting",
            ],
            [
              "Three scenes that you can describe closely",
              "the towels, the birdcage, the box",
            ],
            ["One object that comes back", "the quilt"],
            ["A conflict of values", "the law against loyalty to a neighbor"],
            ["What the ending decides", "the women hide the evidence"],
          ],
        ),
      ],
      "A few works that you know well will fit almost any prompt.",
    ),
  ],
  terms: {
    "Literary argument":
      "An essay that defends an interpretation of a work with evidence and reasoning.",
    "Work as a whole":
      "The complete novel or play, including its ending. The exam uses this phrase to ask for meaning and not only for detail.",
    "Sufficient evidence":
      "Evidence that is good enough, and there is enough of it, to support each claim.",
  },
  connections: [
    {
      type: "Exam",
      title: "Choosing in two minutes",
      body: "You read a prompt about a character who must choose between duty and desire. Two works on the list are familiar. You loved one of them, but you read it two years ago. You found the other one dull, but you finished it last month.",
      transferQuestion: "Which would you choose, and how would you decide?",
      feedback:
        "Try to write down three specific scenes from each. Use the one that gives you three. Loving a book does not help if all that you remember is that you loved it.",
    },
  ],
  sourceIds: ["overview", "fiveable-3", "albert-3"],
});
