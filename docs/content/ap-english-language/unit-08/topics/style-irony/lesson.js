import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.2", {
  summary:
    "Swift’s most famous essay is written by a man whom Swift could not stand. How do we know?",
  minutes: 10,
  learningGoals: [
    "7.A (STL-1) Explain how word choice, comparisons, and syntax contribute to the specific tone or style of a text.",
    "8.A (STL-1) Use words, comparisons, and syntax to convey a specific tone or style in an argument.",
  ],
  bigIdea:
    "Irony is a gap between what the words say and what the writer means. The writer trusts you to see the gap.",
  context:
    "Style is the mix of a writer’s words, sentences, and habits. In satire, the style belongs to a mask. Your job is to describe the mask, and then the face behind it.",
  sections: [
    section(
      "notice",
      "Something is wrong here",
      [
        "In 1729, many people in Ireland were starving. Swift had already written plain pamphlets full of sensible advice, and they had changed very little. So he invented a new kind of helper: a calm, polite man who is good with numbers.",
        excerpts.swiftProposal,
        "Notice what the speaker is like. He is humble. He has asked an expert. He has done the arithmetic. He sounds like every reasonable report that you have ever been asked to read. The style says, “You can trust me,” and the content says that this man is a monster.",
        sort(
          "Style or signal?",
          "Which phrases build the reasonable voice, and which ones let us see that something is badly wrong?",
          ["Builds the voice", "Gives the game away"],
          [
            [
              "“I shall now therefore humbly propose”",
              0,
              "It is the language of a committee.",
            ],
            [
              "“stewed, roasted, baked, or boiled”",
              1,
              "The words belong to cooking, and he is speaking of a child.",
            ],
            ["“already computed”", 0, "He has counted, so he must be careful."],
            ["“reserved for breed”", 1, "This is a word for cattle, used of children."],
            [
              "“I make no doubt”",
              0,
              "It is the confidence of a man who has never been interrupted.",
            ],
          ],
        ),
      ],
      "Irony lives in the distance between the manner and the matter.",
    ),
    section(
      "mask",
      "The speaker is not the author",
      [
        "Whenever a speaker says something that no decent person would say, and says it nicely, look for a mask. Then keep two names apart in your essay: “the speaker proposes,” but “Swift shows.”",
        table(
          "Two people, one text",
          ["The speaker", "Swift"],
          [
            ["thinks of the poor as a cost", "thinks of the speaker as the problem"],
            ["is proud of his plan", "has built the plan to be unbearable"],
            [
              "wants us to agree",
              "wants us to refuse, and then to ask what we have agreed to already",
            ],
          ],
        ),
      ],
      "Say who is talking and who is pulling the strings.",
    ),
    section(
      "target",
      "Find the target",
      [
        "Read the last sentence again. The food will be right for landlords, “who, as they have already devoured most of the parents, seem to have the best title to the children.” In the speaker’s mouth, this is a remark about customers. In Swift’s, it is an accusation. The landlords have been eating the poor for years. The proposal only adds a cookbook.",
        order(
          "From shock to blame",
          "Put the reader’s thoughts in order.",
          [
            "This man seems careful and polite.",
            "Wait. Did he say that?",
            "Nobody could mean this. The writer must be up to something.",
            "What he describes is terrible. But how are these children being treated now?",
          ],
          "The shock is only the road. The last question is the destination.",
        ),
        [
          "When irony fails",
          "Irony needs a reader who shares the writer’s values. In a timed essay, a little goes a long way. If there is any chance that you will be taken seriously, say it straight.",
        ],
      ],
      "Ask who should be blushing when the piece is over.",
    ),
  ],
  terms: {
    Irony:
      "A gap between what is said and what is meant, or between what is expected and what happens.",
    Satire:
      "Writing that uses irony, humor, or exaggeration to criticize people or society.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Do not stop at “ironic”",
      body: "“Swift is being ironic” earns very little. It tells the reader that you were not fooled, and nothing else.",
      transferQuestion: "What should the next sentence say?",
      feedback:
        "Say what the gap makes the audience do. For example: “Because the speaker’s manners are perfect, readers cannot dismiss him as a madman; they have to admit that they have heard this voice before, in reports that counted the poor and did not feed them.”",
    },
  ],
  sourceIds: ["fiveable-8"],
});
