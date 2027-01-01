// Prose fiction analysis practice in the AP English Literature format (6 points).
import { excerpts, frq } from "../kit.js";

const body = {
  evidence:
    "Earn the point if you give specific evidence from the passage, such as quoted words.",
  some: "Earn the point if you also explain how some of the evidence relates to your thesis.",
  line: "Earn the point if every claim has specific evidence, and your paragraphs build one line of reasoning.",
};
const rows = (consistent, sophistication) => [
  ["Evidence", body.evidence],
  ["Some commentary", body.some],
  ["A line of reasoning", body.line],
  ["Consistent commentary", consistent],
  ["Sophistication", sophistication],
];

export const writingQuizzes = [
  frq(1, 1, {
    title: "At the silk counter",
    headline: "Explain how Chopin makes a small purchase matter.",
    kind: "Prose fiction analysis",
    prompt:
      "The passage below is from Kate Chopin’s “A Pair of Silk Stockings” (1897). Mrs. Sommers, a mother with little money, has come to a store to buy clothes for her children. Read the passage carefully. Then, in a well-written essay, analyze how Chopin uses literary elements and techniques to convey the complexity of Mrs. Sommers’s response to the stockings.",
    blocks: [excerpts.silkCounter],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Explain what is complex about her response.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of her response that you can defend. A thesis that only repeats the prompt, or only lists techniques, does not earn it.",
          ],
        ],
        answer:
          "Chopin shows that Mrs. Sommers is drawn to the stockings less by greed than by exhaustion: the silk tempts her, but what it offers is a rest from having to decide anything at all.",
        review: ["1.5", "claim", "Summary, or a claim?"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: rows(
          "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one technique adds to the meaning.",
          "Earn the point if the entire essay shows a deeper understanding, for example by exploring the tension between freedom and the loss of control. One good sentence is not enough.",
        ),
        answer:
          "At first, the silk reaches Mrs. Sommers before she has any chance to refuse it. “By degrees she grew aware” that her hand was on something “very soothing.” The hand acts, and the mind follows. The slow pace of the sentence copies her slow waking. She has not chosen to touch the stockings, and so she does not seem guilty. Chopin has taken care to make desire arrive like an accident.\n\nThe language soon grows richer and more dangerous. Mrs. Sommers smiles as if she had been asked to look at “a tiara of diamonds,” a comparison that measures how far such things are from her life. Then the stockings “glide serpent-like through her fingers.” The serpent recalls an old story of temptation, and it warns us that something will be lost. Yet the words around it, “soft, sheeny luxurious,” are full of pleasure. We are made to feel the warning and the delight together, as she does, though she seems to notice only the delight.\n\nThe last lines explain why she gives in, and the reason is surprising. She is “taking a rest” from thought, which is called a “laborious and fatiguing function.” Those are words for housework. Thinking, for Mrs. Sommers, has meant counting, patching, and planning for other people. When a “mechanical impulse” takes over, she is “freed . . . of responsibility.” It is an uneasy type of freedom. A machine is not free, and neither is a person who is ruled by an impulse. Chopin lets both ideas stand: this is the first restful hour that she has had in years, and she has had to give up herself in order to have it.\n\nThe narrator does not blame her or excuse her. By staying so close to her senses, and by telling us what she does not tell herself, the passage asks us to see how tired a person must be before a pair of stockings can feel like an escape.",
        review: ["1.5", "paragraph", "Put it together"],
      },
    ],
    alternate:
      "You could focus on point of view. One paragraph could show how the narrator remains inside her senses, and another could show how the narrator steps back in the last lines to name what she does not know about herself.",
    errors: [
      "Retelling the passage. Each paragraph should begin with an idea and not with an event.",
      "Calling her greedy or selfish. Judge less, and explain more.",
      "Naming “simile” or “imagery” and moving on.",
      "Missing the word “complexity.” The prompt wants more than one feeling.",
    ],
  }),
  frq(1, 2, {
    title: "The lid on the box",
    headline: "Explain what an ending shows about a character who will not say it.",
    kind: "Prose fiction analysis",
    prompt:
      "The passage below is the end of Katherine Mansfield’s “Miss Brill” (1920). Miss Brill spends every Sunday in the public gardens, where she likes to imagine that she has a part in the scene. On this day, she has overheard a young couple mock her and her fur. Read the passage carefully. Then, in a well-written essay, analyze how Mansfield uses literary elements and techniques to convey Miss Brill’s complex response to what she has heard.",
    blocks: [excerpts.brillEnd],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Explain what is complex about her response.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of her response that you can defend. “She is sad” is too simple to guide an essay.",
          ],
        ],
        answer:
          "Mansfield shows that Miss Brill now understands how others see her, and that she still cannot say so: her grief can be read only in what she skips, how fast she moves, and the object to which she gives her tears.",
        review: ["1.5", "claim", "Summary, or a claim?"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: rows(
          "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one technique adds to her response.",
          "Earn the point if the entire essay shows a deeper understanding, for example by exploring how she both knows and refuses to know. One good sentence is not enough.",
        ),
        answer:
          "The first sign of her pain is something that does not happen. “But to-day she passed the baker’s by.” The word “but” and the words “to-day” tell us that a habit has been broken. Mansfield does not stop to explain. She lists the actions one after another, “climbed the stairs, went into the little dark room,” and the flat rhythm makes Miss Brill seem to move without thinking. Someone who had been chatting to herself all afternoon now has nothing to say.\n\nThe room answers for her. It is “dark” and “little,” and between two dashes the narrator adds, “her room like a cupboard.” A cupboard is a place for things that are not being used. The phrase is set apart, as if it had slipped out before she could stop it. If she has thought of the comparison herself, then she has begun to see her life from the outside, as the young couple saw it.\n\nWhat she does next shows how hard she fights that knowledge. She takes off the fur “quickly; quickly, without looking.” The repeated word makes the act seem almost violent, and to refuse to look is to admit that there is something to see. Then comes the last line: “she thought she heard something crying.” The sentence moves the grief from the woman to the box. The verb “thought” keeps us inside her mind, where the sound is a puzzle. Outside of it, we know at once who is crying. The distance between what she can say and what we can hear is the saddest thing in the passage.\n\nShe has shut the fur away as the young couple wished to shut her away. In doing so she joins them for a moment, and she becomes both the one who is hurt and the one who closes the lid.",
        review: ["1.4", "limits", "What the narrator cannot tell you"],
      },
    ],
    alternate:
      "You could build the essay on the fur alone. It is a companion at the start of the day and a thing to be hidden at the end, so what she does to it shows what she feels about herself.",
    errors: [
      "Writing that the fur is really crying, or that it is a ghost.",
      "Saying “the author feels sorry for her” with no words from the passage as evidence.",
      "Treating the baker’s shop as a small detail. A broken habit is a strong clue.",
      "Ending with a lesson, such as “we should be kind to old people,” instead of an interpretation.",
    ],
  }),
];
