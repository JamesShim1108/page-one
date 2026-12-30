import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const war = stimulus(excerpts.lincolnWar);
const d = stimulus(excerpts.draftLamp);

export const bank = build("5.2", [
  question(
    "ties",
    5,
    "easy",
    "Which word does Lincoln use again and again in the first sentence of the passage, to hold its two halves together?",
    [
      ["“Bible”", "This comes later."],
      ["“war”", null],
      ["“triumph”", "This comes later as well."],
      ["“nation”", "It appears once."],
    ],
    "A",
    "“Both parties deprecated war, but one of them would make war . . . and the other would accept war . . . and the war came.”",
    "Count the words that appear three times or more.",
    war,
  ),
  question(
    "ties",
    5,
    "easy",
    "In “Both read the same Bible and pray to the same God,” what does “Both” refer to?",
    [
      ["The two armies’ generals", "No generals are mentioned."],
      ["The past and the future", "These are not people who can read."],
      ["The president and Congress", "They are not the two sides here."],
      ["The North and the South", null],
    ],
    "A",
    "“Both” and “each” keep the two sides in view through the entire passage.",
    "Go back to the first use of “both,” in “Both parties deprecated war.”",
    war,
  ),
  question(
    "levels",
    6,
    "easy",
    "Which of the following is most likely to make a paragraph feel broken?",
    [
      ["A new idea that has no link to the sentence before it", null],
      ["Repeating an important word", "This can hold a paragraph together."],
      [
        "Using “she” or “he” for a person who has just been named",
        "This is a normal link.",
      ],
      [
        "Two sentences that are built in the same way",
        "This can show that ideas belong together.",
      ],
    ],
    "B",
    "Coherence means that each sentence gives the reader a reason to go on to the next.",
    "Three of the choices are ways to connect. One is a gap.",
  ),
  question(
    "ties",
    5,
    "medium",
    "Lincoln writes, “one of them would make war rather than let the nation survive, and the other would accept war rather than let it perish.” What does the parallel structure accomplish?",
    [
      [
        "It shows that both sides wanted the war and were equally to blame for it.",
        "“Make” and “accept” are not the same.",
      ],
      [
        "It hides the fact that the speaker was the president of only one of the two.",
        "Nothing is hidden here.",
      ],
      [
        "It sets two like clauses side by side so that the small differences stand out.",
        null,
      ],
      [
        "It fills time so that the crowd can find its seats.",
        "This treats the form as empty.",
      ],
    ],
    "A",
    "The clauses match almost word for word. This makes the reader notice where they do not: “make” and “accept,” “survive” and “perish.”",
    "Write one clause under the other. Which words change?",
    war,
  ),
  question(
    "ties",
    5,
    "medium",
    "What is the effect of ending the first sentence with “and the war came”?",
    [
      ["It blames the war on the weather.", "Nothing in the passage does so."],
      ["It announces that the war is now over.", "He looks back on how it began."],
      [
        "It proves that nobody on either side had tried to avoid it.",
        "He says that both sides dreaded it.",
      ],
      ["It makes the war seem larger than the plans of either side.", null],
    ],
    "A",
    "After long clauses about what each side would do, the war itself becomes the subject, and it simply “came.”",
    "Determine who is acting in the last four words.",
    war,
  ),
  question(
    "levels",
    5,
    "medium",
    "How are the sentences that begin “Neither party expected” and “Neither anticipated” related?",
    [
      [
        "The second one contradicts the first.",
        "Both say that people were wrong about the war.",
      ],
      [
        "They make the same kind of point twice, about the size of the war and then about slavery.",
        null,
      ],
      [
        "The first gives a cause, the size of the war, and the second gives its effect, the end of slavery.",
        "Neither leads to the other.",
      ],
      ["They describe two different wars.", "There is only one war here."],
    ],
    "D",
    "The same opening word tells the listener that another example of the same mistake is on its way.",
    "Consider the first word of each sentence and at what follows it.",
    war,
  ),
  question(
    "levels",
    6,
    "medium",
    "Which sentence should be moved so that the draft is easier to follow?",
    [
      ["Sentence 1, to the end", "It introduces the subject."],
      ["Sentence 4, to a place right after sentence 1", null],
      [
        "Sentence 2, to the end, right after sentence 5",
        "It belongs with the sentence about the cost.",
      ],
      ["Sentence 5, to the beginning", "It depends on the sentences before it."],
    ],
    "A",
    "Sentence 4 explains why the streetlights matter to the writer’s neighbors. The reader needs to know this before the numbers.",
    "Determine which fact the reader would like to have first.",
    d,
  ),
  question(
    "ties",
    6,
    "medium",
    "In sentence 3, “it” is not clear. Which revision fixes the problem?",
    [
      ["The new lamps would save the town $9,000 a year.", null],
      [
        "This would save the town $9,000 a year.",
        "“This” could also mean several things.",
      ],
      ["It would save it $9,000 a year.", "Now there are two unclear words."],
      ["They would save the town $9,000 a year.", "“They” is no clearer."],
    ],
    "C",
    "“It” could mean the town, the company, or the old lamps. Naming the lamps settles the question.",
    "Say the sentence to someone who has not read sentence 2.",
    d,
  ),
  question(
    "ties",
    5,
    "hard",
    "Which words in the passage do the most to unite the two sides, even as they fight?",
    [
      [
        "“nation,” “conflict,” “duration”",
        "These name what was at stake, not the two sides.",
      ],
      ["“both,” “neither,” “each,” “the same”", null],
      ["“make,” “accept,” “expected”", "These are actions."],
      ["“easier,” “fundamental,” “astounding”", "These describe results."],
    ],
    "A",
    "The small words keep putting the North and the South into one sentence with one God, one Bible, and one mistake. This prepares the audience for the mercy that he asks for at the end of the speech.",
    "Look past the large words and at the small ones.",
    war,
  ),
  question(
    "levels",
    6,
    "hard",
    "The writer wants the last sentence to make the entire draft feel complete. Which is best?",
    [
      [
        "In conclusion, streetlights are important.",
        "This repeats a word and adds nothing.",
      ],
      ["There are also many problems with the sidewalks.", "This opens a new subject."],
      [
        "Every town in the country should think carefully about all of its many costs.",
        "This is too wide for the paragraph.",
      ],
      ["For $9,000 less a year, Mrs. Ortiz could walk home without a flashlight.", null],
    ],
    "A",
    "It brings back the person from the draft and the number from the evidence, and so the ends of the paragraph meet.",
    "Identify a sentence that picks up something that the reader has already met.",
    d,
  ),
]);
