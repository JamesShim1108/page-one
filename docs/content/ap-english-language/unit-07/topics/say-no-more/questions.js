import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const f = stimulus(excerpts.franklinConvention);
const d = stimulus(excerpts.draftAbsolute);

export const bank = build("7.1", [
  question(
    "hedge",
    3,
    "easy",
    "Which word makes a claim the easiest to prove wrong?",
    [
      [
        "“often,” because it can mean almost any number of times",
        "This is vague, but one exception does not defeat it.",
      ],
      ["“always,” because one exception is enough to defeat it", null],
      [
        "“many,” because nobody can say how many that is",
        "One exception does not defeat it.",
      ],
      [
        "“some,” because it leaves out most of the cases",
        "A single case is enough to support it.",
      ],
    ],
    "C",
    "An absolute claim promises that there are no exceptions. A reader needs to find only one.",
    "How many exceptions would it take to sink each claim?",
  ),
  question(
    "hedge",
    3,
    "easy",
    "What does it mean to qualify a claim?",
    [
      [
        "To show that you have the degrees and the experience to make it",
        "This is another meaning of the word.",
      ],
      [
        "To repeat it in stronger words at the end of the essay",
        "This does not limit it.",
      ],
      ["To take it back as soon as somebody objects to it", "You still hold the claim."],
      ["To say how far it goes and where it stops", null],
    ],
    "B",
    "A qualified claim is a careful claim. It says “in most cases” or “unless,” and it means it.",
    "Consider drawing a border around the claim.",
  ),
  question(
    "accept",
    3,
    "easy",
    "What does Franklin say about the Constitution in his first sentence?",
    [
      ["He dislikes parts of it now but may come to approve of them later.", null],
      ["He will leave the hall unless it is changed.", "He plans to agree to it."],
      [
        "He approves of every part of it and always has.",
        "He says that there are parts that he does not approve.",
      ],
      [
        "He has not read all of it and so cannot judge.",
        "He speaks as a man who knows it well.",
      ],
    ],
    "C",
    "“I do not at present approve,” he says, “but I am not sure I shall never approve them.” Each half limits the other.",
    "Consider the words “at present.”",
    f,
  ),
  question(
    "hedge",
    3,
    "medium",
    "What do the words “at present” add to Franklin’s first sentence?",
    [
      [
        "They tell the audience what time of day it is.",
        "“At present” means “now,” in a wider sense.",
      ],
      ["They show that he is in a hurry to finish.", "Nothing suggests this."],
      ["They leave room for him to change his mind.", null],
      ["They make his objection sound stronger and more urgent.", "They make it milder."],
    ],
    "D",
    "Without them, he would be stating a fixed opinion. With them, he is describing the opinion he holds today.",
    "Read the sentence without the phrase. What door has closed?",
    f,
  ),
  question(
    "accept",
    3,
    "medium",
    "Why does Franklin tell the story of the French lady who has never met anyone but herself who is always right?",
    [
      [
        "To show that women should have been invited to the meeting",
        "This is not his point.",
      ],
      ["To praise the French for their help in the war", "The story is a gentle joke."],
      [
        "To prove that the Church of England makes no mistakes",
        "He is laughing at this idea as well.",
      ],
      ["To let the delegates laugh at a fault that they share with her", null],
    ],
    "A",
    "She says aloud what everybody secretly thinks. Once they have laughed at her, it is harder to insist that they alone are right.",
    "Who else in the room believes that he is always right?",
    f,
  ),
  question(
    "accept",
    3,
    "medium",
    "Which part of the passage works as a concession, one that Franklin then answers?",
    [
      [
        "“For having lived long, I have experienced many instances”",
        "This gives a reason and gives nothing up.",
      ],
      ["“I agree to this Constitution with all its faults, if they are such”", null],
      [
        "“I think it will astonish our enemies, who are waiting with confidence”",
        "This looks at the effect on others.",
      ],
      ["“I think a general Government necessary for us”", "This is a reason to agree."],
    ],
    "A",
    "He grants that there are faults, and then, with “if they are such,” he wonders whether they are faults at all.",
    "Where does he admit something against his own side?",
    f,
  ),
  question(
    "hedge",
    4,
    "medium",
    "Which revision of sentence 2 best fits the evidence in sentence 3?",
    [
      [
        "No student has ever learned very much from homework.",
        "This is still an absolute claim.",
      ],
      [
        "Homework has always been a waste of time for students of every age.",
        "The review found some help for older students.",
      ],
      ["Younger children seem to learn very little from it.", null],
      [
        "It is possible that homework may perhaps have some kind of effect on some students.",
        "This says so little that it cannot be wrong.",
      ],
    ],
    "D",
    "The review speaks of two groups, and it found hardly any effect in one of them. The claim should be the same size as the evidence.",
    "Which claim is exactly as large as the finding?",
    d,
  ),
  question(
    "hedge",
    4,
    "medium",
    "A writer changes “Zoos are cruel” to “Zoos that keep elephants in small yards are cruel.” What has changed?",
    [
      ["The claim is narrower, so she can prove it with evidence about elephants.", null],
      [
        "The claim has become a fact, and so nobody can dispute it.",
        "“Cruel” can still be disputed.",
      ],
      [
        "The writer has shown that she does not really care about animals.",
        "She has only been more exact.",
      ],
      [
        "The claim has become weaker, and so it is not worth making any more.",
        "It is easier to defend and still worth arguing.",
      ],
    ],
    "C",
    "A clause such as “that keep elephants in small yards” tells the reader exactly which zoos she means.",
    "How many zoos did each version accuse?",
  ),
  question(
    "accept",
    3,
    "hard",
    "Franklin was the oldest and one of the most famous men in the room. How does his way of qualifying his views suit that situation?",
    [
      [
        "It hides the fact that he had no opinion about the Constitution.",
        "He states a clear opinion.",
      ],
      [
        "If a man of his standing can doubt himself, others can do so without shame.",
        null,
      ],
      [
        "It shows the others that he is too tired to argue with them any longer.",
        "The speech is a careful argument.",
      ],
      [
        "It orders the younger men to agree with him because of his age.",
        "He gives them an example, not an order.",
      ],
    ],
    "A",
    "He does not tell them to be humble. He is humble in front of them, and he makes age a reason for doubt.",
    "What would a delegate who disliked the plan feel free to do after this speech?",
    f,
  ),
  question(
    "hedge",
    4,
    "hard",
    "How could the writer revise sentence 4 so that it follows from the evidence?",
    [
      [
        "Therefore, every school in the country must ban homework at once.",
        "This goes further than the draft.",
      ],
      [
        "Therefore, homework is good for some people and bad for other people.",
        "This says nothing that a school could act on.",
      ],
      [
        "Therefore, someone should do a great many more studies before anyone decides anything.",
        "This avoids a position.",
      ],
      ["Therefore, elementary schools should ask what their homework is for.", null],
    ],
    "B",
    "The evidence is weakest for homework in the lower grades, so that is where the conclusion has force.",
    "About which students did the review say “hardly at all”?",
    d,
  ),
]);
