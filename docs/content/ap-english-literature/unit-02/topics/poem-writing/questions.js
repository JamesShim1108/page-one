import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const second = stimulus(excerpts.millaySecond);
const success = stimulus(excerpts.dickinsonSuccess);
const cherry = stimulus(excerpts.housmanCherry);

export const bank = build("2.6", [
  question(
    "claim",
    7,
    "easy",
    "Which sentence about a poem is a claim that needs to be defended?",
    [
      ["The poem was published in 1896.", "This is a fact."],
      ["The poem has twelve lines in three stanzas.", "This can be checked by counting."],
      ["The speaker visits some trees.", "This retells the lines."],
      ["The speaker treats beauty as a deadline.", null],
    ],
    "C",
    "A careful reader could doubt it, so you would have to show it with words from the poem.",
    "Which one could someone argue with?",
  ),
  question(
    "paragraph",
    7,
    "easy",
    "What should come immediately after a quotation in a paragraph of analysis?",
    [
      [
        "Another quotation that says the same thing",
        "Explain the first one before you add another.",
      ],
      ["An explanation of the quoted words", null],
      [
        "The definition of the device that is used",
        "Your reader knows what a simile is.",
      ],
      ["A summary of the rest of the poem", "This leads away from your point."],
    ],
    "A",
    "Evidence does not speak for itself. The explanation is where most of the points are.",
    "What does the reader still need to be told?",
  ),
  question(
    "commentary",
    7,
    "easy",
    "What is commentary?",
    [
      ["Your explanation of the evidence", null],
      [
        "Your opinion of whether the poem is good",
        "You are asked to analyze rather than to review.",
      ],
      ["The words that you quote from the poem", "This is evidence."],
      ["A summary of what the poem says", "This does not explain anything."],
    ],
    "D",
    "It answers the question “So what?”",
    "It is the part that only you can write.",
  ),
  question(
    "claim",
    7,
    "medium",
    "Which is the best thesis for an essay on this poem?",
    [
      [
        "Millay uses contrast, rhyme, and imagery in “Second Fig.”",
        "This lists devices and could be about many poems.",
      ],
      [
        "In “Second Fig,” there are ugly houses on a rock and a palace on sand.",
        "This is a summary.",
      ],
      ["Millay invites us to prefer a palace that is sure to fall.", null],
      [
        "Everyone should live an exciting life, because life is short.",
        "This is advice rather than a claim about the poem.",
      ],
    ],
    "A",
    "It names two things that pull against each other, and it can be proved from the words.",
    "Which one is about this poem and could be doubted?",
    second,
  ),
  question(
    "paragraph",
    7,
    "medium",
    "A student claims that the poem values longing over having. Which quotation is the best evidence?",
    [
      [
        "“Not one of all the purple host”",
        "This names the winners but does not yet say what they lack.",
      ],
      ["“Requires sorest need”", null],
      [
        "“On whose forbidden ear”",
        "This indicates that he may not share in the triumph. The link to understanding is less direct.",
      ],
      ["“Who took the flag to-day”", "This says only that they won."],
    ],
    "C",
    "It says that only someone in great need can understand the sweetness of a thing.",
    "Which quotation links need with understanding?",
    success,
  ),
  question(
    "commentary",
    7,
    "medium",
    "A student writes, “The speaker says that he has fifty springs left. This is a number.” Which revision has the best commentary?",
    [
      [
        "The speaker says that he has fifty springs left, and fifty is half of a hundred.",
        "This concerns arithmetic.",
      ],
      [
        "The speaker says that he has fifty springs left, which is an example of imagery.",
        "This names a device, and it is not a good label for a number.",
      ],
      [
        "The speaker says that he has fifty springs left, so he must be healthy.",
        "This is not what the poem is concerned with.",
      ],
      [
        "Fifty springs may seem plenty, but he calls them “little room,” as if beauty shrank time.",
        null,
      ],
    ],
    "C",
    "It sets the number against the speaker’s surprising reaction and explains the difference.",
    "Which one indicates something that you had not noticed?",
    cherry,
  ),
  question(
    "claim",
    7,
    "medium",
    "A prompt asks how a poet conveys the speaker’s “complex attitude” toward his hometown. Which plan fits the prompt best?",
    [
      ["Show that he resents the town and also loves it", null],
      [
        "Show that he dislikes the town, and give three reasons",
        "One feeling is not complex.",
      ],
      [
        "Show that the poem has imagery, diction, and tone",
        "These are tools rather than an attitude.",
      ],
      [
        "Show that the poet grew up in a small town too",
        "The question concerns the speaker.",
      ],
    ],
    "B",
    "“Complex” means that there is more than one feeling and that they pull against each other.",
    "Identify two feelings.",
  ),
  question(
    "paragraph",
    7,
    "hard",
    "Read this paragraph: “Dickinson uses a metaphor in the poem. She also uses alliteration. In addition, there is imagery of battle.” What is its main weakness?",
    [
      ["It does not quote enough long passages.", "Long quotations would not help."],
      ["It mentions too few devices.", "Adding more would make the problem worse."],
      ["It has no idea for the devices to support.", null],
      ["It fails to say when the poem was written.", "This is not needed."],
    ],
    "A",
    "A paragraph needs a claim. Each device should then be shown to help to prove it.",
    "After you read it, what do you know about the poem’s meaning?",
  ),
  question(
    "commentary",
    7,
    "hard",
    "Which sentence of commentary goes furthest with the words “agonized and clear” in the last line?",
    [
      [
        "The words “agonized and clear” are adjectives that describe the sound of the music.",
        "This is grammar.",
      ],
      [
        "The words “agonized and clear” show that the soldier is in a great deal of pain.",
        "This is true, but it uses only one of the two words.",
      ],
      [
        "The words “agonized and clear” end the poem on a sad and serious note.",
        "This is vague.",
      ],
      ["The words “agonized and clear” join pain to hearing well.", null],
    ],
    "B",
    "It explains why the two words stand together, and it connects them to the idea of the entire poem.",
    "Which one uses both words?",
    success,
  ),
]);
