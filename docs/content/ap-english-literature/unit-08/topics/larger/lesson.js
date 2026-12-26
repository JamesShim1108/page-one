import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.5", {
  summary:
    "One point on each essay is for a more complex understanding. You cannot buy it with a fancy word.",
  minutes: 9,
  learningGoals: [
    "7.B, 7.C, and 7.D (LAN-1) Develop a thesis, commentary, and evidence that show a complex understanding of a text.",
  ],
  bigIdea:
    "Sophistication is not decoration. It is an argument that has made room for what does not fit.",
  context:
    "The course guide names three ways toward this point: a broader context, an alternative reading, and a useful analogy.",
  sections: [
    section(
      "other",
      "Let the other reading in",
      [
        excerpts.stoppingWoods,
        "Suppose that your thesis is that the speaker is torn between beauty and duty. Someone else hears a wish for a much longer sleep. You could ignore this. You could also use it: “The poem never tells us how tired he is, and by the second ‘sleep,’ we have begun to be afraid to ask.”",
        order(
          "Bring in another reading",
          "Put the steps in order.",
          [
            "State your own reading, with words from the poem.",
            "Name the other reading fairly.",
            "Say which words support it.",
            "Say what the poem gains because both are possible.",
          ],
          "You have not given up your thesis. You have given it something to stand against.",
        ),
      ],
      "Make the other reading work for you.",
    ),
    section(
      "wide",
      "Open a window at the end",
      [
        excerpts.poisonTree,
        sort(
          "A window or a wall?",
          "Which endings open the essay out, and which ones close it down?",
          ["Opens out", "Closes down"],
          [
            [
              "In conclusion, Blake uses an extended metaphor to describe anger.",
              1,
              "We knew this on the first page.",
            ],
            [
              "We praise people who keep their temper; Blake asks us to look at where they keep it.",
              0,
              "It takes the poem into our own lives in one step.",
            ],
            [
              "This poem teaches us that we should always tell people when we are angry.",
              1,
              "It turns the poem into advice.",
            ],
            [
              "The foe steals one apple, and the speaker has been eating from that tree for years.",
              0,
              "It sees the poem again from another side.",
            ],
          ],
        ),
      ],
      "End somewhere that you could not have reached in the first paragraph.",
    ),
    section(
      "analogy",
      "A small light",
      [
        "An analogy can make a hard idea clear at once. “The repeated line works like a hand that stays on the door after someone has said goodnight.” It should be short, it should be exact, and it should send the reader back to the poem.",
        table(
          "Plain and good, or grand and empty?",
          ["Grand and empty", "Plain and good"],
          [
            [
              "The poet weaves a rich tapestry of emotions.",
              "He is not sad until the word “But.”",
            ],
            [
              "This timeless masterpiece speaks to us all.",
              "Most of us have sat in a parked car like this.",
            ],
            [
              "The profound symbolism transcends mere words.",
              "The apple is the only bright thing in the poem.",
            ],
          ],
        ),
        [
          "Read it aloud",
          "If you would be embarrassed to say the sentence to a friend, it is probably empty.",
        ],
      ],
      "Say the plainest true thing that you can.",
    ),
  ],
  terms: {
    "Alternative interpretation": "Another reasonable reading of the same text.",
    Sophistication:
      "On the exam, a complex understanding that is shown throughout an essay.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "When to try for it",
      body: "The sophistication point is one of six. Many strong essays do not earn it.",
      transferQuestion: "If you have ten minutes left, should you work on this point?",
      feedback:
        "First make sure of the other five: a thesis with a claim, evidence in every paragraph, and a sentence of commentary after each quotation. Then look back over the essay for the detail that you were hoping nobody would ask about. Write two honest sentences about it. This is the most likely way to earn the sixth.",
    },
  ],
  sourceIds: ["fiveable-8"],
});
