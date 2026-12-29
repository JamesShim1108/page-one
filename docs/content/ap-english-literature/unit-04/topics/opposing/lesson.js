import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary:
    "A man loves his wife and cannot stand a mark on her cheek. Who is the enemy in this story?",
  minutes: 10,
  learningGoals: [
    "1.A (CHR-1) Identify and describe what specific textual details reveal about a character’s perspective and motives.",
    "1.C (CHR-1) Explain the function of contrasting characters.",
    "1.D (CHR-1) Describe how textual details reveal nuances and complexities in characters’ relationships.",
  ],
  bigIdea:
    "Conflict grows where values collide. Find out what each character cannot give up, and you will find the story.",
  context:
    "Prose fiction passages often show two people in one room who want different things. Many questions ask what a single line of dialogue shows about one of them.",
  sections: [
    section(
      "who",
      "Look for what stands in the way",
      [
        "The protagonist is the main character. The antagonist is whatever opposes the main character. It may be another person. It may also be a storm, a town with strict rules, or a fear.",
        sort(
          "What is the antagonist?",
          "Each story has a protagonist who wants something. Decide what stands in the way.",
          ["A person", "Society or nature", "The protagonist"],
          [
            [
              "A girl wants to study, and her uncle hides her books.",
              0,
              "The uncle acts against her.",
            ],
            [
              "Two climbers want to reach a hut before the snow closes the pass.",
              1,
              "The mountain does not hate them, but it opposes them.",
            ],
            [
              "A man wants to apologize, and each time he begins, his pride stops him.",
              2,
              "Nobody is in his way but himself.",
            ],
            [
              "A teacher wants to marry, but the town fires any woman teacher who does.",
              1,
              "The rules of a whole community are against her.",
            ],
          ],
        ),
      ],
      "An antagonist does not have to be a villain, or even a person.",
    ),
    section(
      "values",
      "What does each one care about?",
      [
        excerpts.birthmarkAsk,
        "He speaks as a scientist. Here is a flaw, and flaws can be fixed. He even means it as praise: she is “so nearly perfect.” She hears something else. “You cannot love what shocks you!” For her, love is not a prize for being perfect.",
        "Neither of them is lying, and neither is cruel. This is why the scene hurts. Their values are different, and they have only just found out.",
        table(
          "Two people, one mark",
          ["Aylmer", "Georgiana"],
          [
            ["“the visible mark of earthly imperfection”", "“so often called a charm”"],
            ["wants to improve what he loves", "wants to be loved as she is"],
            ["looks at her cheek", "looks at his face"],
          ],
        ),
      ],
      "Name what each character values, and the conflict will explain itself.",
    ),
    section(
      "words",
      "Small words, large feelings",
      [
        "Look at how her feelings move in a few lines: she smiles, blushes, reddens with anger, and bursts into tears. Hawthorne gives us four different reactions so that we can watch her understand.",
        "Now read the ending. He has made a liquid that will take the mark away.",
        excerpts.birthmarkEnd,
        "She calls him “poor,” and he answers, “richest.” He thinks that they are talking about the same thing. She praises his aim and names his mistake in one breath: he has “rejected the best the earth could offer.” The best that the earth could offer had a mark on its cheek.",
        order(
          "Watch her understand",
          "Put Georgiana’s responses in order, from the first scene to the last.",
          [
            "She smiles, because people have called the mark a charm.",
            "She blushes when she sees that he is serious.",
            "She is angry, and then she weeps.",
            "She pities him.",
          ],
          "She begins by believing him about the mark and ends by seeing him more clearly than he sees himself.",
        ),
      ],
      "Follow the changes in one character’s responses, line by line.",
    ),
  ],
  terms: {
    Protagonist: "The main character in a narrative.",
    Antagonist: "The person, force, or inner conflict that opposes the protagonist.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Beyond the label",
      body: "It is easy to write, “Aylmer is the antagonist.” It earns nothing by itself.",
      transferQuestion: "What would you have to add?",
      feedback:
        "Say what is at stake, and quote a few words. For example: “Aylmer opposes his own happiness: he calls his wife ‘nearly perfect,’ and it is the word ‘nearly’ that he cannot live with.”",
    },
  ],
  sourceIds: ["fiveable-4"],
});
