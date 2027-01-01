import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary: "How to introduce, integrate, and attribute sources in support of a claim.",
  minutes: 8,
  learningGoals: [
    "3.A (CLE-1) Identify and explain claims and evidence within an argument.",
    "4.A (CLE-1) Develop a paragraph that includes a claim and evidence supporting the claim.",
  ],
  bigIdea:
    "In a synthesis essay, you are the host of a conversation. The sources are your guests, and they do not run it.",
  context:
    "The synthesis essay is the first of the three essays on the exam. You get 15 minutes to read six or seven sources, and you must use at least three.",
  sections: [
    section(
      "sandwich",
      "Introduce, quote, explain.",
      [
        order(
          "Build it",
          "Put the parts in the order in which a reader needs them.",
          [
            "Make a claim of your own",
            "Say who is speaking and why this person matters",
            "Give the words, or give the idea in your own words",
            "Explain how it supports your claim",
          ],
          "The source comes in the middle. Your own thinking stands on both sides of it.",
        ),
        table(
          "Three ways to bring in a source",
          ["Way", "Use it when", "Example"],
          [
            [
              "Quote",
              "The words themselves matter",
              "Muir calls the valley a “holier temple” than any church (Source C)",
            ],
            [
              "Paraphrase",
              "You need one idea and not the words",
              "Muir puts the valley above any house of worship (Source C)",
            ],
            [
              "Summarize",
              "You need the main point of a long passage",
              "Muir rejects the dam (Source C)",
            ],
          ],
        ),
      ],
      "Never drop a quotation into a paragraph alone.",
    ),
    section(
      "credit",
      "Credit every borrowed idea.",
      [
        "You must give credit for words, ideas, images, and facts that come from someone else. This holds even when you change every word. On the exam, writing “(Source C)” or “Muir says” is enough.",
        sort(
          "Does it need credit?",
          "Decide for each sentence in your essay.",
          ["Give credit", "No credit needed"],
          [
            ["You quote five words from Source B.", 0, "Any quoted words need a source."],
            [
              "You put an idea from Source D into your own words.",
              0,
              "The words are yours, but the idea is not.",
            ],
            [
              "You tell about a trip that you took with your aunt.",
              1,
              "It is your own experience.",
            ],
            [
              "You use a number from the graph in Source E.",
              0,
              "Data belong to a source too.",
            ],
            [
              "You say that the earth goes around the sun.",
              1,
              "Everyone knows this, so it needs no source.",
            ],
          ],
        ),
        [
          "The usual mistake",
          "Most students credit their quotations. Many forget to credit a paraphrase.",
        ],
      ],
      "New words do not make an idea yours.",
    ),
    section(
      "conversation",
      "Make the sources talk.",
      [
        table(
          "What one source can do to another",
          ["Move", "Sentence to borrow"],
          [
            [
              "Agree and add",
              "What the store owners report, the city’s own numbers confirm",
            ],
            ["Disagree", "Pinchot would reply that…"],
            ["Limit", "This is true in summer, but Source D describes the winter"],
            [
              "Explain",
              "The graph shows that visits rose; Source F shows what this does to a geyser",
            ],
          ],
        ),
        excerpts.draftTrees,
        "Look at sentence 2. The quotation appears with no speaker, and nothing explains what cool sidewalks have to do with an investment. Sentence 4 does better: it says who is speaking. Sentence 6 brings in an objection and walks away from it.",
        [
          "Do not go source by source",
          "A paragraph on Source A, then one on Source B, then one on Source C is a book report. Give each paragraph a claim, and let two sources work on it.",
        ],
      ],
      "Organize by your claims and not by the sources.",
    ),
  ],
  terms: {
    Synthesis: "Joining several sources with your own thinking to make a new argument.",
    Paraphrase: "To put someone’s idea into your own words.",
    "Signal phrase": "Words that say who is speaking, such as “According to the mayor.”",
    Attribution: "Saying where words, ideas, or facts came from.",
    Citation: "A short note, such as “(Source B),” that names the source.",
  },
  connections: [
    {
      type: "Write now",
      title: "Fix a dropped quotation",
      body: "“Shaded sidewalks were nine degrees cooler on summer afternoons” (Source A). Suppose that Source A is a study by a state university.",
      transferQuestion:
        "Rewrite this so that it supports the claim that trees are an investment.",
      feedback:
        "One way: “Shade changes how long people stay. Researchers at the state university found that shaded sidewalks were “nine degrees cooler on summer afternoons” (Source A), and nine degrees can be the difference between looking in one window and walking the whole street.” The claim comes first, the speaker is named, the quotation is short, and the last part says why it matters.",
    },
  ],
  sourceIds: ["fiveable-3", "exam"],
});
