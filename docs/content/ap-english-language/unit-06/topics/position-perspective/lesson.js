import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.1", {
  summary:
    "How to distinguish position from perspective, and how to recognize bias and the limitations of a source.",
  minutes: 9,
  learningGoals: [
    "3.A (CLE-1) Identify and explain claims and evidence within an argument.",
    "4.A (CLE-1) Develop a paragraph that includes a claim and evidence, and account for the biases and limits of sources.",
  ],
  bigIdea:
    "Before you use a source, ask three things. What does it want? Where is it standing? What does it leave out?",
  context:
    "The synthesis essay gives you six or seven sources. Readers can tell at once whether you have thought about who is speaking or have only collected quotations.",
  sections: [
    section(
      "same",
      "Same view, different window",
      [
        "Three people have come to a school board meeting. The question is whether school should start an hour later.",
        excerpts.voicesBell,
        "The driver and the doctor begin with exactly the same sentence. Their position on sleep is the same. But he sees the change from the front of a bus, and she sees it from a study. This is what perspective means: the background, the interests, and the experience through which a person looks at a subject.",
        sort(
          "Position or perspective?",
          "Decide what each sentence tells you.",
          ["A position", "A perspective"],
          [
            [
              "She has worked as a nurse on night shifts for eleven years.",
              1,
              "It tells you where she stands and not what she wants.",
            ],
            [
              "She thinks that hospitals should limit shifts to ten hours.",
              0,
              "It is a view that someone could dispute.",
            ],
            [
              "He owns the restaurant next to the proposed bike lane.",
              1,
              "It explains what he sees and what he may gain or lose.",
            ],
            [
              "He says that the bike lane should be built on another street.",
              0,
              "It is what he wants.",
            ],
          ],
        ),
      ],
      "Position: what they want. Perspective: where they see it from.",
    ),
    section(
      "weigh",
      "How far to trust it",
      [
        table(
          "Questions for a source",
          ["Ask", "Why it matters"],
          [
            [
              "Who is it, and how would they know?",
              "A bus driver knows roads better than a doctor does.",
            ],
            [
              "What do they gain?",
              "Gain does not make a claim false, but it is a reason to check.",
            ],
            ["When was it written?", "A figure from 1995 may no longer be true."],
            [
              "How do they treat people who disagree?",
              "This is the quickest test for bias.",
            ],
          ],
        ),
        "The coach fails the last test. He says, “No serious person supports it.” A source that cannot imagine an honest opponent is telling you about itself, and very little about the plan.",
      ],
      "Judge a source by what it can see and by how it treats the other side.",
    ),
    section(
      "limits",
      "Say what is missing",
      [
        "The doctor does something that the coach would never do. She tells the board what her study left out. You might think that this makes her argument weaker. It does the opposite. When a source shows you its limits, you know that it is not hiding them.",
        order(
          "Use a source with a limit",
          "Put the sentences in order, so that the writer uses the study fairly.",
          [
            "A later start would give students more sleep.",
            "In one study of 400 students, they slept forty minutes more on school nights.",
            "The study did not include students who work after school.",
            "Those students go to bed latest of all, so there is good reason to think that they need the hour most.",
          ],
          "Claim, evidence, limit, and then what the writer makes of the limit.",
        ),
      ],
      "Name the gap, and then think about it out loud.",
    ),
  ],
  terms: {
    Perspective:
      "The background, interests, and experience that shape how someone sees a subject.",
    Bias: "A leaning that keeps a source from treating other positions fairly.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "One clause that shows you noticed",
      body: "On the synthesis essay, you can show that you understand a source’s perspective in a few words: “As someone who sells the product, she …”",
      transferQuestion:
        "How would you introduce the bus driver in an essay that supports a later start?",
      feedback:
        "For example: “Even a driver who warns that the plan would need ‘nine more drivers’ begins by granting that students would sleep more.” His job makes the admission stronger, because he has a reason to be against the plan.",
    },
  ],
  sourceIds: ["fiveable-6"],
});
