import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const col = stimulus(excerpts.newColossus);
const oz = stimulus(excerpts.ozymandias);

export const bank = build("5.5", [
  question(
    "refer",
    6,
    "easy",
    "What is an allusion?",
    [
      ["a false belief that a character holds", "This is a delusion or an illusion."],
      ["a reference to another work, person, place, or event", null],
      [
        "a hint, early in a story, about what will happen later in it",
        "This is foreshadowing.",
      ],
      [
        "a comparison that uses “like” or “as”",
        "A simile does this, and it may have no source at all.",
      ],
    ],
    "C",
    "An allusion lets a poet bring a whole story into the poem with two or three words.",
    "Consider calling someone “a real Romeo.”",
  ),
  question(
    "refer",
    6,
    "easy",
    "What does the “brazen giant of Greek fame” refer to?",
    [
      ["a king in one of the plays of Shakespeare", "The poem says “Greek.”"],
      [
        "a great ship that carried people across the ocean",
        "The giant has “conquering limbs.”",
      ],
      [
        "a soldier who came to America from Greece",
        "This is a statue rather than a person.",
      ],
      ["a huge ancient statue that stood near a harbor", null],
    ],
    "A",
    "It is the Colossus of Rhodes. The note tells you so, and the title of the poem calls the Statue of Liberty “The New Colossus.”",
    "What does the note beneath the poem say?",
    col,
  ),
  question(
    "contrast",
    6,
    "easy",
    "What name does the poem give to the statue?",
    [
      ["“Mother of Exiles”", null],
      ["“Queen of the Harbor”", "These words are not in the poem."],
      ["“Keeper of the Lamp”", "She lifts a lamp, but this is not her name."],
      ["“The Golden Door”", "This is what stands beside her."],
    ],
    "D",
    "An exile is a person who has had to leave home. The name makes the statue a parent rather than a ruler.",
    "Identify the words “and her name.”",
    col,
  ),
  question(
    "contrast",
    6,
    "medium",
    "Why does the poem begin with the word “Not”?",
    [
      ["because the speaker does not like the new statue", "She praises it."],
      ["because the old statue was never really built", "The old statue was real."],
      ["because it defines the new statue by the one that it refuses to be like", null],
      [
        "because the poem was written as an answer to a letter that the poet had received",
        "Nothing in the poem suggests this.",
      ],
    ],
    "B",
    "The old giant stood with “conquering limbs.” The new one is “a mighty woman with a torch.” We understand her better because we have seen what she is not.",
    "What do we picture first, and why does the poet want us to?",
    col,
  ),
  question(
    "contrast",
    6,
    "medium",
    "“Keep, ancient lands, your storied pomp!” What attitude toward the old world do these words express?",
    [
      [
        "envy, because America has no old palaces of its own",
        "The speaker does not want them.",
      ],
      ["respect, because the old stories are the best ones", "“Keep” is a refusal."],
      [
        "fear, because the ancient lands are planning an attack",
        "No attack is mentioned.",
      ],
      ["pride in wanting something other than grandeur", null],
    ],
    "A",
    "She is offered splendor and asks for “your tired, your poor” instead. The rejection is what makes the welcome sound so large.",
    "What does she ask for in place of the pomp?",
    col,
  ),
  question(
    "refer",
    6,
    "medium",
    "Ozymandias is a Greek name for the Egyptian king Ramses II. What does this allusion add for a reader who knows it?",
    [
      [
        "It proves that the poet had traveled through the deserts of Egypt.",
        "The poem itself says that the story comes from a traveler.",
      ],
      [
        "It makes the emptiness stranger, since this was one of the most powerful kings who ever lived.",
        null,
      ],
      [
        "It shows that the king was in fact much kinder than the poem suggests.",
        "The name does not show this.",
      ],
      [
        "It makes the poem a report of facts that have to be memorized.",
        "The poem does not depend on dates.",
      ],
    ],
    "A",
    "The boast was not foolish when it was made. He really did have works to look on. This is why the sand is so frightening.",
    "Would the poem be stronger or weaker if the king had been unimportant?",
    oz,
  ),
  question(
    "refer",
    6,
    "medium",
    "In a story, a girl opens a box that she has been told not to touch, and her family’s troubles begin. A reader thinks of Pandora. What should the reader do next?",
    [
      [
        "Stop reading, since the ending can now be guessed.",
        "The story may change the pattern.",
      ],
      [
        "Look for the name “Pandora,” since it must appear somewhere.",
        "An allusion does not have to name its source.",
      ],
      ["Ask how this girl is like Pandora and how she is different.", null],
      ["Write that the story was copied from a Greek myth.", "Borrowing is not copying."],
    ],
    "A",
    "An allusion sets two stories side by side. The likeness gets our attention, and the difference is usually where the meaning is.",
    "What did the writer keep, and what did the writer change?",
  ),
  question(
    "write",
    7,
    "medium",
    "Which is the best thesis for an essay on this poem?",
    [
      [
        "Lazarus borrows the size of the old statue and changes what the size is for: she keeps the giant and takes away the conquering.",
        null,
      ],
      [
        "“The New Colossus” was written to help raise money for the statue’s pedestal.",
        "This is a fact about history.",
      ],
      [
        "“The New Colossus” is a sonnet about the Statue of Liberty that contains an allusion and imagery.",
        "This lists what is in the poem.",
      ],
      [
        "“The New Colossus” shows that America has always welcomed everyone who has come to it.",
        "This is a claim about history, and the poem cannot prove it.",
      ],
    ],
    "C",
    "It names the comparison, and it says what has changed and what the change means. It also gives you two paragraphs.",
    "Which thesis is about what the poem does?",
    col,
  ),
  question(
    "write",
    7,
    "hard",
    "The exiles are called “tired,” “poor,” “huddled,” “wretched refuse,” and “homeless.” A student objects that these words are insulting. What would be the best use of this objection in an essay?",
    [
      [
        "Leave it out, because it goes against the usual view of the poem.",
        "A real difficulty can be the best part of an essay.",
      ],
      [
        "Say that they are the old world’s words for these people, and that the lamp is lifted for them all the same.",
        null,
      ],
      [
        "Say that the words had completely different meanings in 1883.",
        "This is not true of most of them.",
      ],
      [
        "Say that the poet was being cruel, and that nobody noticed it at the time.",
        "The rest of the poem does not support this.",
      ],
    ],
    "C",
    "“The wretched refuse of your teeming shore” is what the “ancient lands” have discarded. The statue takes the insult and turns it into an invitation.",
    "Whose view of these people is it?",
    col,
  ),
  question(
    "contrast",
    7,
    "hard",
    "Both “Ozymandias” and “The New Colossus” describe a giant statue. Which comparison of the two would lead furthest?",
    [
      [
        "Both of the statues are very large, and both of the poems are sonnets with fourteen lines.",
        "This is true and leads nowhere.",
      ],
      [
        "One of the statues is in Egypt, and the other one is in New York Harbor.",
        "Places alone do not make a comparison.",
      ],
      [
        "One of the poems is sad, and the other one is happy, which makes them very different.",
        "“Sad” and “happy” are too simple for either.",
      ],
      [
        "One statue commands people to look at it, and the other looks out for the people who are coming.",
        null,
      ],
    ],
    "B",
    "The verbs show it: “Look on my works” against “Give me” and “I lift.” The direction of the gaze has turned around.",
    "Who is doing the looking in each poem?",
    col,
  ),
]);
