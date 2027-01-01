import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const d = stimulus(excerpts.dollDoor);
const e = stimulus(excerpts.elizabethLetter);

export const bank = build("9.5", [
  question(
    "event",
    7,
    "easy",
    "The literary argument question often asks students to connect one part of a work to “the work as a whole.” What does this mean?",
    [
      [
        "Students should tell the whole of the story, so that nothing will be left out.",
        "This would be a summary.",
      ],
      [
        "Students should say how the part helps the entire work to mean what it means.",
        null,
      ],
      [
        "Students should write about every one of the characters at least once.",
        "This would leave no time for ideas.",
      ],
      [
        "Students should give the number of chapters or acts that the work contains.",
        "This is a fact with no use here.",
      ],
    ],
    "A",
    "The part may be a scene, an object, a setting, or a choice. The question is always what would be missing without it.",
    "What would the work lose if this part were taken out?",
  ),
  question(
    "event",
    7,
    "easy",
    "Which type of scene is usually the most useful in this essay?",
    [
      [
        "a scene that you find easy, because nothing much happens in it",
        "There may be little to say about it.",
      ],
      [
        "a scene that you have not read but have heard about in class",
        "You will not be able to be specific.",
      ],
      [
        "the opening scene, whatever the question happens to be",
        "It will not suit every question.",
      ],
      ["a scene in which something changes and cannot be changed back", null],
    ],
    "C",
    "At a turning point, values collide, and what the characters do shows what they care about most.",
    "Consider a door that shuts.",
  ),
  question(
    "timing",
    7,
    "easy",
    "A student has forty minutes for the literary argument essay. What is the best use of the first five minutes?",
    [
      [
        "to choose the work, write a one-sentence claim, and list three or four scenes",
        null,
      ],
      [
        "to write the introduction as quickly as possible, before there is time to worry",
        "You may find yourself with an introduction to another essay.",
      ],
      [
        "to count the lines in the booklet and work out how many to fill",
        "The number of lines is not a goal.",
      ],
      [
        "to copy out the whole question, so as not to forget what it says",
        "It is printed in front of you.",
      ],
    ],
    "B",
    "Five minutes of choosing will save you from discovering in the third paragraph that you have picked the wrong book.",
    "What do you need to know before you write the first word?",
  ),
  question(
    "event",
    7,
    "medium",
    "A question asks about a character who leaves home. How could a writer connect Nora’s leaving with the play as a whole?",
    [
      [
        "Nora leaves home, and this is the last event in the play, so it is very important.",
        "Its place is not a reason.",
      ],
      [
        "Nora leaves home because her husband has been unkind to her about some money.",
        "This is a cause rather than a meaning.",
      ],
      [
        "Everyone in the play has treated the house as a gift to her; by leaving, she shows us that it was a condition.",
        null,
      ],
      [
        "Nora leaves home at night, in winter, which must have been very cold and unpleasant.",
        "This adds detail without any thought.",
      ],
    ],
    "A",
    "It takes the event and uses it to see the entire play again.",
    "Which one makes you think differently about the first act?",
    d,
  ),
  question(
    "compare",
    7,
    "medium",
    "A student is writing an essay about Elizabeth’s change of mind. Which scene from earlier in the novel would be most useful?",
    [
      [
        "the scene in which the weather keeps Jane at a neighbor’s house for several days",
        "This has little to do with her judgment.",
      ],
      [
        "the scene in which her father goes into his library and closes the door behind him",
        "This might suit an essay about him.",
      ],
      [
        "the scene in which the family talks about how many miles it is to the nearest town",
        "This does not bear on the claim.",
      ],
      [
        "the scene in which she believes Wickham at once, because he agrees with her",
        null,
      ],
    ],
    "A",
    "The letter undoes what that scene did. If you set the two side by side, the change can be measured.",
    "When did she make the mistake that she now regrets?",
    e,
  ),
  question(
    "timing",
    7,
    "medium",
    "Halfway through the literary argument essay, a student cannot recall the name of a minor character. What should the student do?",
    [
      [
        "Leave the scene out, even if it is the best evidence available, and find another scene in which every name is remembered.",
        "The scene matters more than the name.",
      ],
      [
        "Describe the person by what he or she does, such as “the friend who lends her the money,” and go on.",
        null,
      ],
      [
        "Stop writing, and think about the name until it comes back.",
        "There is not enough time.",
      ],
      [
        "Make up a name that sounds right, and hope that the reader will not know.",
        "A wrong name can cost you trust.",
      ],
    ],
    "A",
    "Readers score what you do well. A clear description shows that you know the work.",
    "What does the reader need to know in order to follow you?",
  ),
  question(
    "compare",
    7,
    "medium",
    "Which paragraph opening shows that an essay has a line of reasoning?",
    [
      [
        "Another important scene in this novel is the one that takes place at the ball.",
        "“Another” could begin any paragraph at all.",
      ],
      [
        "In Chapter 34, Darcy comes to the house and asks Elizabeth to marry him.",
        "This begins a summary.",
      ],
      [
        "If the ball teaches her to trust her own eyes, the letter teaches her what they missed.",
        null,
      ],
      [
        "There are many other examples of pride that could be mentioned in this essay.",
        "This announces a list.",
      ],
    ],
    "D",
    "It looks back at the last paragraph and forward to the next one in the same sentence.",
    "Which one could not be moved to another place in the essay?",
  ),
  question(
    "event",
    7,
    "medium",
    "Which use of a quotation would be the most effective in an essay on A Doll’s House?",
    [
      [
        "a few exact words, such as “a stranger,” placed inside a sentence of your own",
        null,
      ],
      [
        "no quotation at all, and a note to say that you have forgotten them",
        "You need not draw attention to it.",
      ],
      [
        "a famous line that has nothing to do with the paragraph in which it stands",
        "It would look like decoration.",
      ],
      [
        "a long speech that has been copied out from memory with several mistakes in it",
        "Length and mistakes will both hurt you.",
      ],
    ],
    "D",
    "When Nora says that she can take nothing “from a stranger,” three words carry eight years of marriage. You can remember three words.",
    "How many words do you need?",
    d,
  ),
  question(
    "compare",
    7,
    "hard",
    "Two students write about the same scene. One says that it is sad. The other says that it is sad because it is the first time that the character has told the truth. Why is the second better?",
    [
      [
        "It is longer, and longer sentences are always given more points.",
        "Length alone earns nothing.",
      ],
      [
        "It says what the feeling depends on, and so it can be tested against the rest of the work.",
        null,
      ],
      [
        "It uses the word “because,” which has to appear in every paragraph.",
        "No single word is required.",
      ],
      [
        "It agrees with what most readers have thought about the scene.",
        "Agreement is not a measure.",
      ],
    ],
    "A",
    "“The first time” sends us back to every earlier scene. The claim is now about the entire work.",
    "Which one can you check?",
  ),
  question(
    "timing",
    7,
    "hard",
    "A student has three minutes remaining, and the essay has no conclusion. What is the best course of action?",
    [
      [
        "Write “The End,” so that the reader will know that the essay is finished.",
        "This adds nothing.",
      ],
      [
        "Repeat the introduction, with all of the same sentences but in a somewhat different order.",
        "The reader has already read it.",
      ],
      [
        "Begin a new body paragraph on a scene that has not been mentioned yet.",
        "There is not enough time to finish it.",
      ],
      [
        "Write one sentence that says what the last piece of evidence means for the whole work.",
        null,
      ],
    ],
    "A",
    "No point on the rubric is for a conclusion as such. One good sentence about the entire work can strengthen the line of reasoning.",
    "What is the most useful sentence that could be added?",
  ),
]);
