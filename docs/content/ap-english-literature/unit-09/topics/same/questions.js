import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const c = stimulus(excerpts.collinsProposal);
const e = stimulus(excerpts.elizabethLetter);

export const bank = build("9.1", [
  question(
    "minor",
    1,
    "easy",
    "Why do minor characters often remain the same from the beginning of a novel to the end?",
    [
      [
        "because their authors forget about them after the first few chapters",
        "They usually have a purpose, and it does not need them to change.",
      ],
      ["because the story is not about them, and their steadiness is of use to it", null],
      [
        "because minor characters are never allowed to learn anything",
        "There is no such rule, and a few of them do.",
      ],
      [
        "because readers are not able to remember more than one change at a time",
        "Readers follow many changes in a long novel.",
      ],
    ],
    "A",
    "A minor character may move the plot along, or may serve as a fixed point beside which a main character’s change can be seen.",
    "What would you use to measure how far something has moved?",
  ),
  question(
    "minor",
    1,
    "easy",
    "How does Mr. Collins understand Elizabeth’s refusal of his proposal?",
    [
      [
        "He is deeply hurt, and he decides that he will never marry anyone at all.",
        "He marries someone else quite soon.",
      ],
      [
        "He is angry with her, and he tells her that she will be sorry one day.",
        "He calls her “uniformly charming.”",
      ],
      [
        "He understands that she means it, and he politely leaves the house at once.",
        "He refuses to believe that she means it.",
      ],
      ["He takes it as a way of making him love her more.", null],
    ],
    "A",
    "He “shall choose to attribute it” to her “wish of increasing my love by suspense, according to the usual practice of elegant females.”",
    "What does he say that “elegant females” usually do?",
    c,
  ),
  question(
    "sees",
    1,
    "easy",
    "What does Elizabeth realize about herself after she has read Darcy’s letter?",
    [
      ["that her pride in her own judgment had made her blind", null],
      [
        "that she has read the letter too quickly and has misunderstood what it says",
        "It is her earlier judgments that were wrong.",
      ],
      [
        "that her sister Jane has been hiding a secret from her for a long time",
        "The discovery concerns herself.",
      ],
      [
        "that she has been in love with Mr. Wickham since the day that they met",
        "She says that love was not her folly.",
      ],
    ],
    "D",
    "“I, who have prided myself on my discernment!” She sees that she had been “blind, partial, prejudiced, absurd.”",
    "What had she been proud of?",
    e,
  ),
  question(
    "sees",
    1,
    "medium",
    "“But vanity, not love, has been my folly.” Why does she correct herself in this way?",
    [
      [
        "She wants to hide from the reader that she has fallen in love with Darcy.",
        "She is being hard on herself, not hiding.",
      ],
      [
        "She thinks that vanity is a smaller fault than being in love would have been.",
        "She thinks that it is the less excusable one.",
      ],
      ["She refuses the kinder excuse and gives herself the true one.", null],
      [
        "She has just remembered that somebody once told her that she was vain.",
        "Nothing in the passage says so.",
      ],
    ],
    "D",
    "Love might have made her blindness forgivable. She will not let herself have it. This honesty is part of the change.",
    "Which of the two would be easier to forgive?",
    e,
  ),
  question(
    "minor",
    1,
    "medium",
    "Mr. Collins gives his reasons for marrying in a numbered list: “first,” “secondly,” “thirdly.” What does this demonstrate about him?",
    [
      [
        "that he has thought about Elizabeth for a long time and wants to get every detail right",
        "She has not been mentioned yet.",
      ],
      [
        "that he is nervous, and that the list helps him to remember what he feels for her",
        "He feels very little, and he is not nervous.",
      ],
      [
        "that he used to be a teacher, and that he has never lost the habit of making lists",
        "He is a clergyman.",
      ],
      [
        "that he has confused a proposal of marriage with a sermon or a business letter",
        null,
      ],
    ],
    "A",
    "None of the three reasons is about her. The third, that Lady Catherine told him to, is the one that he thinks he should have given first.",
    "In which of his reasons does Elizabeth appear?",
    c,
  ),
  question(
    "measure",
    1,
    "medium",
    "How does Mr. Collins serve as a measure for Elizabeth later in the novel?",
    [
      [
        "He gives her advice about Darcy that turns out to be wiser than she had expected.",
        "He gives her no such advice.",
      ],
      ["He never learns to doubt himself, and she does.", null],
      [
        "He becomes a better man by the end, and she is ashamed of having refused him.",
        "He does not change.",
      ],
      [
        "He is the first to tell her that she has been unfair in her judgment of Darcy.",
        "It is Darcy’s letter that shows her this.",
      ],
    ],
    "A",
    "Both of them begin with great confidence in their own opinions. One of them reads a letter twice. The other could read it a hundred times.",
    "What do the two have in common at the beginning?",
    c,
  ),
  question(
    "measure",
    1,
    "medium",
    "“Till this moment, I never knew myself.” Where does this sentence stand in the paragraph, and why does it matter?",
    [
      [
        "It comes first, so that the rest of the paragraph can explain what she means by it.",
        "It is the last thing that she says.",
      ],
      [
        "It comes in the middle, where a reader who is in a hurry might easily pass over it.",
        "It is in the most noticeable place.",
      ],
      [
        "It comes last, after the list of her faults, like the total at the bottom of a bill.",
        null,
      ],
      [
        "It is said by the narrator, who knows more about Elizabeth than she does herself.",
        "Elizabeth says it.",
      ],
    ],
    "A",
    "She has gone through her mistakes one at a time. Only when they have been added up does she see that the mistake was about herself.",
    "What comes before it?",
    e,
  ),
  question(
    "measure",
    1,
    "medium",
    "At the end of a novel, everyone celebrates except the old gardener, who goes on raking leaves. What might his response do?",
    [
      [
        "It might remind us that the world is larger than this family and its happiness.",
        null,
      ],
      [
        "It might show that the author needed something for a minor character to do in the scene.",
        "He could have been left out.",
      ],
      [
        "It might show that the celebration has been going on for a very long time already.",
        "The raking does not indicate this.",
      ],
      [
        "It might show that he has not been told about the good news and is waiting to hear it.",
        "This is possible, but it makes little of the image.",
      ],
    ],
    "D",
    "How a character responds to the ending shows what that character values, and it can change the way that we see the ending.",
    "What does he know that the others have forgotten for the moment?",
  ),
  question(
    "sees",
    1,
    "hard",
    "Elizabeth has been witty about other people’s foolishness for half of the novel. What does this passage do to our memory of those chapters?",
    [
      [
        "It makes us forget them, since they no longer have anything to do with her.",
        "It sends us back to them.",
      ],
      [
        "It makes us see that we had enjoyed her judgments and had been fooled by them, too.",
        null,
      ],
      [
        "It shows that the narrator had been warning us about her in every chapter.",
        "Most readers are taken in along with her.",
      ],
      [
        "It proves that she was wrong about everyone whom she had laughed at.",
        "She was quite right about Mr. Collins.",
      ],
    ],
    "C",
    "We liked Wickham because she did. When she says “blind,” she is speaking for a good many readers.",
    "Whom did you believe, and why?",
    e,
  ),
  question(
    "measure",
    7,
    "hard",
    "Which of the following claims about Mr. Collins is worth an essay?",
    [
      [
        "Mr. Collins is a minor character who is very funny and who proposes to Elizabeth.",
        "This describes him and claims nothing.",
      ],
      [
        "Mr. Collins represents the clergy, who were very important people at that time.",
        "This is a remark about history.",
      ],
      [
        "Mr. Collins is a static character, because he does not change during the novel.",
        "This applies a label.",
      ],
      [
        "Mr. Collins is what Elizabeth might have become: a clever talker who never listens to himself.",
        null,
      ],
    ],
    "A",
    "It joins the two characters in a way that a reader might not expect, and it could be argued with.",
    "Which one makes you think again about Elizabeth?",
    c,
  ),
]);
