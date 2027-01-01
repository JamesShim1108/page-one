import { excerpts, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.2", {
  summary:
    "How to distinguish claims from facts, and how to identify the evidence that supports a claim.",
  minutes: 8,
  learningGoals: [
    "3.A (CLE-1) Identify and explain claims and evidence within an argument.",
  ],
  bigIdea:
    "If nobody could disagree with it, it is not a claim. If nothing holds it up, it is only an opinion.",
  context:
    "On Fiveable, students miss more practice questions here than in the other topics of this unit. The trouble is usually in telling a claim from the evidence beside it.",
  sections: [
    section(
      "claim-or-fact",
      "What makes a sentence a claim.",
      [
        "A claim is a statement that needs to be defended. A sensible person could doubt it. “The bridge was built in 1932” can be looked up. “The bridge should be replaced before anything else in the city” has to be argued.",
        sort(
          "Claim or fact?",
          "Ask if a sensible person could disagree.",
          ["Needs a defense", "Can be looked up"],
          [
            [
              "Schools should teach every student to cook.",
              0,
              "Someone could prefer another subject.",
            ],
            [
              "The United States has fifty states.",
              1,
              "There is nothing to argue about.",
            ],
            ["Lincoln’s shortest speeches are his best.", 0, "It is a judgment."],
            ["The film won three awards in 2019.", 1, "Records can settle it."],
            ["Phones have made us worse at being alone.", 0, "It is open to debate."],
          ],
        ),
        [
          "“Should” is not the only sign",
          "Many claims have no “should,” “best,” or “worst.” “The war was lost at home” is a claim. So test the idea, and not only the words.",
        ],
      ],
      "A claim is something that a sensible reader could doubt.",
    ),
    section(
      "kinds-of-evidence",
      "What can hold a claim up.",
      [
        table(
          "Kinds of evidence",
          ["Kind", "Good at", "Watch for"],
          [
            ["Fact or statistic", "Showing size", "Who was counted, and by whom"],
            [
              "Expert opinion",
              "Explaining hard subjects",
              "An expert in the wrong field",
            ],
            ["Anecdote (a short story)", "Making it human", "One case is not a pattern"],
            ["Example", "Showing that it can work", "Cases that are too different"],
            ["Personal experience", "Earning trust", "What the writer has not seen"],
            ["Analogy", "Making it clear", "Places where the likeness breaks"],
          ],
        ),
        "None of these is always the strongest. A statistic may bore an audience that a story would move. Ask what this audience would trust.",
        sort(
          "What kind of evidence?",
          "Choose the best label.",
          ["Statistic", "Expert opinion", "Anecdote", "Analogy"],
          [
            [
              "“When I was nine, I got lost in that same park.”",
              2,
              "It is a short personal story.",
            ],
            ["“Crime near the park fell by 12 percent.”", 0, "It is a measured number."],
            [
              "“A city without a park is like a house without a window.”",
              3,
              "It compares two unlike things.",
            ],
            [
              "“The head of the city’s parks calls it the safest in the state.”",
              1,
              "It depends on what a specialist says.",
            ],
          ],
        ),
      ],
      "Evidence is chosen for an audience.",
    ),
    section(
      "how-it-works",
      "Follow the thread from evidence to claim.",
      [
        excerpts.julyArgument,
        "The claim is short: nobody doubts that the slave is a man. The evidence is surprising, because it comes from the other side. Slaveholders passed laws that forbid teaching enslaved people to read.",
        "But a law is not proof until the writer says why it matters. Douglass does that next. No one passes such laws about animals. So the laws themselves admit that enslaved people can think.",
        table(
          "Three jobs in one passage",
          ["Job", "In the passage"],
          [
            ["Claim", "“That point is conceded already. Nobody doubts it.”"],
            ["Evidence", "“southern statute books are covered with enactments”"],
            [
              "Reasoning",
              "“When you can point to any such laws, in reference to the beasts of the field”",
            ],
          ],
        ),
        [
          "A question to use every time",
          "Point to the evidence and ask, “So what?” The answer is the reasoning. If the writer has not said it, look for what the writer expects you to supply.",
        ],
      ],
      "Evidence shows. Reasoning says what it shows.",
    ),
  ],
  terms: {
    Claim:
      "A statement that needs to be defended, because a sensible person could doubt it.",
    Evidence:
      "The facts, examples, stories, or opinions that a writer uses to support a claim.",
    Reasoning: "The explanation of how the evidence supports the claim.",
    Anecdote: "A short story about one event, used as evidence.",
    Analogy: "A comparison that explains one thing by its likeness to another.",
    Statistic: "A number that summarizes data.",
  },
  connections: [
    {
      type: "Today",
      title: "Read an advertisement",
      body: "“Nine out of ten dentists recommend it.” The claim is hidden: you should buy this toothpaste. The evidence looks like a statistic and an expert opinion at once. The reasoning is left for you to supply. Which dentists? Recommend it over what?",
      transferQuestion: "What would you need to know before you accept the evidence?",
      feedback:
        "You could ask how many dentists were asked, who asked them, and what the choices were. If they were asked, “Do you recommend this or no toothpaste at all?” the number means very little.",
    },
  ],
  sourceIds: ["exam", "fiveable"],
});
