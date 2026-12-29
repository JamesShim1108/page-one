import { excerpts, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("6.3", {
  summary:
    "Nick Carraway tells you on the first page that he does not judge people. Keep your eye on him.",
  minutes: 10,
  learningGoals: [
    "4.C (NAR-1) Identify and describe details, diction, or syntax that reveal a narrator’s perspective.",
    "4.D (NAR-1) Explain how a narrator’s reliability affects a narrative.",
  ],
  bigIdea:
    "Every narrator chooses what to tell. The choices, the repetitions, and the silences are evidence about the narrator.",
  context:
    "Reliable and unreliable are not two boxes. Most narrators can be trusted about some things and not about others. Find out which.",
  sections: [
    section(
      "bias",
      "The man who does not judge",
      [
        excerpts.gatsbyNick,
        "He is charming. He tells us a story about his father, he makes a small joke about bores, and he says that he holds back his opinions. By the end of the page, we have agreed to listen to him for two hundred more.",
        sort(
          "What he says and what he does",
          "Decide whether each line describes what Nick claims or what we see him do.",
          ["What he claims", "What we see"],
          [
            [
              "He is slow to judge people.",
              0,
              "“I’m inclined to reserve all judgements.”",
            ],
            [
              "He calls some of the people who trusted him “bores.”",
              1,
              "This is a judgment, and rather a funny one.",
            ],
            [
              "He says that young men’s secrets are copied and full of gaps.",
              1,
              "He has judged a whole class of people at once.",
            ],
            [
              "He is tolerant.",
              0,
              "He uses the word himself, and then admits that he was “boasting.”",
            ],
          ],
        ),
      ],
      "Put the narrator’s picture of himself beside his sentences.",
    ),
    section(
      "clash",
      "He catches himself, now and then",
      [
        "“And, after boasting this way of my tolerance, I come to the admission that it has a limit.” So he does hear himself. This makes him hard to pin down. He is not a liar. He is an intelligent man with strong feelings, and he would like to think that he is above them.",
        "He says that he wants “no more riotous excursions” into the human heart. Then he takes us on one. We learn as much from the fact that he is telling this story as from anything in it.",
        [
          "A better word than “unreliable”",
          "Ask, “Unreliable about what?” You can trust Nick about what people said and wore. Be careful when he tells you what they deserved.",
        ],
      ],
      "Ask what the narrator can be trusted about, and what he cannot.",
    ),
    section(
      "select",
      "The verdict",
      [
        excerpts.gatsbyCareless,
        "Now the man who does not judge gives a judgment. Look at its shape: “They were careless people, Tom and Daisy.” The charge comes first, and the names are read out afterward, as in a court.",
        "And look at the word. We say “careless” about spilled milk. Three people have died. Is Nick being gentle? Or is he using their own small word for it, the one they would use? The sentence does not tell you. That is why you can write about it.",
        order(
          "Nick’s judgments grow",
          "Put these in order, from the opening of the novel to the end.",
          [
            "He says that he reserves his judgments.",
            "He admits that his tolerance has a limit.",
            "He calls Tom and Daisy careless people.",
            "He shakes Tom’s hand, as one would with a child.",
          ],
          "The first two are in the opening pages, and the last two come at the end. He finishes a long way from where he began.",
        ),
      ],
      "Look at which word the narrator chose, and at the words that he could have chosen.",
    ),
  ],
  terms: {
    Reliability: "How far a reader can trust a narrator’s account.",
    Bias: "A leaning toward or against someone that affects what a narrator tells.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The missing thing",
      body: "What a narrator does not mention can be the strongest evidence in an essay. It is also the easiest to overuse.",
      transferQuestion: "How can you write about something that is not on the page?",
      feedback:
        "Tie it to something that is. For example: “Nick tells us that Tom and Daisy ‘let other people clean up the mess,’ and he does not say who those people were. He was one of them, and he is still at it: the novel is the cleaning.”",
    },
  ],
  sourceIds: ["fiveable-6"],
});
