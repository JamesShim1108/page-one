import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const cats = stimulus(excerpts.darwinCats);
const water = stimulus(excerpts.kellerWater);

export const bank = build("3.4", [
  question(
    "methods",
    5,
    "easy",
    "A writer traces how one closed factory led to empty shops, lower taxes, and a shorter school year. Which method is this?",
    [
      [
        "Narration",
        "The events are linked as causes rather than told as one person’s story.",
      ],
      ["Definition", "No term is explained."],
      ["Description", "The writer does not paint a picture of one thing."],
      ["Cause and effect", null],
    ],
    "A",
    "Each loss is shown to bring about the next.",
    "What do the words “led to” tell you?",
  ),
  question(
    "story",
    5,
    "easy",
    "What does narration in an argument need besides events?",
    [
      ["Reflection on what the events mean", null],
      ["At least three characters", "One person is enough."],
      ["A surprise at the end", "This may be fun, but it is not required."],
      [
        "Events that nobody has heard of before",
        "A common event can make a strong point.",
      ],
    ],
    "C",
    "Reflection links the story to the claim.",
    "What turns a story into evidence?",
  ),
  question(
    "chain",
    5,
    "easy",
    "In Darwin’s passage, what do the mice do to the bees?",
    [
      ["They carry pollen to the bees’ flowers.", "Bees carry the pollen."],
      ["They keep cats away from the nests.", "Cats hunt the mice."],
      ["They destroy the bees’ combs and nests.", null],
      [
        "They eat the clover that the bees need.",
        "The passage does not say that mice eat clover.",
      ],
    ],
    "D",
    "This is the middle link: with more mice, there are fewer bees.",
    "Find the sentence that begins “The number of humble-bees.”",
    cats,
  ),
  question(
    "chain",
    5,
    "medium",
    "What is the effect of telling the chain from the flowers back to the cats?",
    [
      [
        "It proves that flowers appeared on earth before cats.",
        "The passage is not about which came first in history.",
      ],
      ["It leads readers by steps to an unlikely conclusion.", null],
      [
        "It hides the weak evidence for the role of the bees.",
        "He gives his own experiments on the bees at the start.",
      ],
      [
        "It shows that Darwin was not sure where to begin.",
        "The order is clear, since each link depends on the next.",
      ],
    ],
    "D",
    "Readers accept bees, then mice, and then cats. The odd claim comes only when it has support.",
    "Imagine the passage with its last sentence first.",
    cats,
  ),
  question(
    "chain",
    5,
    "medium",
    "Why does Darwin quote Mr. Newman?",
    [
      ["To support links that he did not test", null],
      ["To show that experts disagree about bees", "Newman’s words support Darwin."],
      [
        "To make fun of people who study small animals",
        "He says with respect that Newman “has long attended to” them.",
      ],
      ["To describe the experiments on clover", "Darwin did those himself."],
    ],
    "D",
    "Darwin studied how bees visit flowers. Newman knew about mice and nests.",
    "Which facts come from Darwin, and which from Newman?",
    cats,
  ),
  question(
    "story",
    5,
    "medium",
    "What is the primary purpose of Keller’s story about the water?",
    [
      [
        "To teach readers how to spell with their hands",
        "She mentions the spelling but does not explain how it is done.",
      ],
      [
        "To complain that her teacher was too strict",
        "The teacher’s act brings her joy.",
      ],
      ["To describe a well-house on a summer day", "The place is only the setting."],
      ["To show when she first understood words", null],
    ],
    "C",
    "Before this, spelling was a game for her fingers. Now “everything had a name.”",
    "What does she know at the end that she did not know at the start?",
    water,
  ),
  question(
    "story",
    5,
    "medium",
    "Why does Keller return to the broken doll at the end?",
    [
      [
        "To show that the doll could easily be repaired",
        "She tries “vainly” to put it together.",
      ],
      ["To show that language has changed what she can feel", null],
      [
        "To explain how the doll came to be broken",
        "The note before the passage tells this, and she does not explain it here.",
      ],
      [
        "To suggest that her teacher should have hidden the doll",
        "The teacher is not mentioned at the end.",
      ],
    ],
    "A",
    "The same broken doll now brings “repentance and sorrow” for the first time. She has changed, and the doll has not.",
    "Notice the words “for the first time.”",
    water,
  ),
  question(
    "methods",
    6,
    "medium",
    "A student wants to persuade the city that a new highway will harm a small neighborhood. Which plan uses cause and effect best?",
    [
      ["Define “highway,” and then define “neighborhood.”", "This is definition."],
      ["Describe the houses, the trees, and the corner store.", "This is description."],
      [
        "Show that the road will close the store, and that older residents will lose their only shop.",
        null,
      ],
      [
        "Tell about the day when the student’s own family moved into the neighborhood ten years ago.",
        "This is narration, and it does not deal with the highway.",
      ],
    ],
    "B",
    "Each step leads to the next, and the last one is a harm that the city should care about.",
    "Identify steps joined by “and then, because of this.”",
  ),
  question(
    "chain",
    5,
    "hard",
    "Darwin writes that it is “quite credible” that cats “might determine” the frequency of flowers. What does this wording accomplish?",
    [
      [
        "It admits that the whole chain is only a joke.",
        "The tone has some humor, but the evidence is serious.",
      ],
      ["It claims that cats are the only cause.", "“Might” claims much less than this."],
      [
        "It shows that he has no evidence at all.",
        "He has just given evidence for each link.",
      ],
      ["It fits the claim to the evidence.", null],
    ],
    "C",
    "He has support for each link but has not tested the entire chain, and his words say so.",
    "Compare “might determine” with “determines.”",
    cats,
  ),
  question(
    "story",
    6,
    "hard",
    "A student ends a paragraph with, “I finally finished the race, and everyone cheered.” Her thesis is that failure teaches more than success. Which sentence should come next?",
    [
      [
        "It was the best day of my life, and I will always remember it.",
        "This is a feeling with no link to failure.",
      ],
      [
        "The race was five kilometers long, and it began at eight.",
        "This adds facts that the argument does not need.",
      ],
      ["But I learned more from the two races that I did not finish.", null],
      [
        "Everyone should run a race at least once, because running is good for the heart and for the mind.",
        "This is a different claim.",
      ],
    ],
    "A",
    "It reflects on the story and ties it to the thesis about failure.",
    "Which one could begin with “This shows that failure…”?",
  ),
]);
