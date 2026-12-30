import {
  excerpts,
  image,
  lesson as build,
  order,
  section,
  sort,
  table,
} from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "Claim, evidence, reasoning. Build one good paragraph, and you can build an essay.",
  minutes: 8,
  learningGoals: [
    "4.A (CLE-1) Develop a paragraph that includes a claim and evidence supporting the claim.",
  ],
  bigIdea:
    "Evidence does not speak for itself. The sentence after the quotation is where you do the arguing.",
  context:
    "Each essay on the exam is worth 6 points, and 4 of them are for evidence and commentary. Those points are earned one paragraph at a time.",
  sections: [
    section(
      "shape",
      "The shape of a paragraph.",
      [
        image(
          "paragraph",
          "A paragraph drawn as three stacked bars. The first, a short bar, is labeled claim: what you want the reader to believe. The second is labeled evidence: what you can show. The third and largest is labeled reasoning: how it proves the claim. An arrow runs from reasoning back up to claim.",
          "The reasoning should be at least as long as the evidence.",
          [
            "Why does an arrow run from the bottom back to the top?",
            "The reasoning has to return to the claim. If it does not, the reader is left with a fact and no point.",
          ],
        ),
        order(
          "Put the paragraph together",
          "Order the sentences.",
          [
            "The city should turn the empty lot on Fifth Street into a community garden.",
            "Last spring, volunteers planted a garden on a similar lot on Oak Avenue.",
            "By August, 34 families had picked vegetables there.",
            "Most of them lived within three blocks, so the garden fed the people who were closest to it.",
            "Fifth Street is two miles from a grocery store, so a garden there would do even more.",
          ],
          "It begins with the claim, gives the evidence, and ends with what the evidence means for this lot.",
        ),
      ],
      "Say it, show it, and explain it.",
    ),
    section(
      "weave",
      "Weave the words of others into your own.",
      [
        "You can quote, paraphrase, or summarize. Whichever you choose, it has to fit into your own sentence. A quotation that stands alone, as if it had been dropped on the page, is a common mistake.",
        table(
          "Four ways to use one source",
          ["Way", "Example"],
          [
            [
              "Dropped in (avoid)",
              "Students are tired. “Half the room is still asleep when the bell rings.”",
            ],
            [
              "Quoted",
              "Ms. Ortiz, who teaches first period, says that “half the room is still asleep.”",
            ],
            [
              "Paraphrased",
              "According to Ms. Ortiz, many of her students arrive too tired to learn.",
            ],
            [
              "Summarized",
              "Teachers of early classes report that students are exhausted.",
            ],
          ],
        ),
        [
          "Tell the reader whose words they are",
          "A few words about the source, such as “who teaches first period,” tell the reader why the person is worth hearing.",
        ],
        sort(
          "Quote, paraphrase, or summary?",
          "Decide how each sentence uses its source.",
          ["Quotation", "Paraphrase", "Summary"],
          [
            [
              "Douglass tells the crowd that the holiday is “yours, not mine.”",
              0,
              "The exact words are in quotation marks.",
            ],
            [
              "Douglass tells the crowd that the holiday belongs to them and not to him.",
              1,
              "One idea is put in new words at about the same length.",
            ],
            [
              "In his speech, Douglass attacks slavery as a betrayal of the nation’s ideals.",
              2,
              "A whole speech becomes one sentence.",
            ],
            [
              "James admits that some teachers may be let down by his lectures.",
              1,
              "One sentence is put in new words.",
            ],
          ],
        ),
      ],
      "No quotation should stand alone.",
    ),
    section(
      "revise",
      "Fix a weak paragraph.",
      [
        excerpts.draftGarden,
        "This draft has good evidence and no claim. The reader learns about two lots and is never told what to do. It also has a sentence that does no work.",
        table(
          "What to change",
          ["Problem", "Where", "Fix"],
          [
            ["No claim", "Before sentence 1", "Add what the council should do"],
            [
              "A sentence that is off the subject",
              "Sentence 5",
              "Cut it, though it is true",
            ],
            [
              "Evidence with no reasoning",
              "After sentence 4",
              "Say why the Oak Avenue garden matters for Fifth Street",
            ],
          ],
        ),
        "The exam’s writing questions work this way. You are given a draft and asked which sentence to add, cut, or move. The best answer is the one that does what the writer needs at that spot.",
      ],
      "A true sentence can still be the wrong sentence.",
    ),
  ],
  terms: {
    Commentary: "Your own explanation of how the evidence supports your claim.",
    Quotation: "The exact words of a source, in quotation marks.",
    Paraphrase:
      "A restatement of a source’s idea in your own words, at about the same length.",
    Summary: "A short statement of the main point of a longer source.",
    "Signal phrase": "Words that introduce a source, such as “according to Ms. Ortiz.”",
    "Topic sentence": "The sentence that states the claim of a paragraph.",
  },
  connections: [
    {
      type: "Write now",
      title: "Two sentences of reasoning",
      body: "Here is a claim and its evidence: “Our town should plant more street trees. On a July afternoon, the shaded side of Pine Street was 11 degrees cooler than the sunny side.” The paragraph stops there. (The numbers are hypothetical.)",
      transferQuestion: "Write two sentences that link the evidence to the claim.",
      feedback:
        "One answer: “A difference of 11 degrees can decide whether an older person walks to the store or stays home. If one row of trees can do that for Pine Street, more trees could make the whole town easier to live in during the summer.” The first sentence says why the number matters, and the second returns to the claim.",
    },
  ],
  sourceIds: ["exam", "fiveable"],
});
