import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const oz = stimulus(excerpts.ozymandias);
const sp = stimulus(excerpts.spider);

export const bank = build("5.1", [
  question(
    "open",
    3,
    "easy",
    "What is the difference between a closed form and an open form?",
    [
      [
        "A closed form tells a story, and an open form does not.",
        "Either kind can tell a story.",
      ],
      ["A closed form follows a set pattern, and an open form makes its own.", null],
      [
        "A closed form is always very old, and an open form is always modern.",
        "Dates do not decide the form.",
      ],
      [
        "A closed form is serious, and an open form is funny.",
        "Tone has nothing to do with it.",
      ],
    ],
    "A",
    "A sonnet has fourteen lines and a pattern that the poet did not invent. In an open form, the poet has to decide where everything goes.",
    "Think of a dance with set steps and a dance without them.",
  ),
  question(
    "closed",
    3,
    "easy",
    "Who speaks the words “Look on my works, ye Mighty, and despair!”?",
    [
      [
        "the traveler, who is warning people away from the desert",
        "The traveler only reports the words.",
      ],
      [
        "the speaker of the poem, who admires powerful kings",
        "The first speaker says very little.",
      ],
      [
        "the sculptor, who is proud of the statue that he has made",
        "The sculptor is mentioned but does not speak.",
      ],
      ["Ozymandias, through the words carved on the pedestal", null],
    ],
    "A",
    "We hear the king through the stone, through the traveler, and through the speaker. By the time his boast reaches us, it has come a very long way.",
    "Look at the line just before the quotation.",
    oz,
  ),
  question(
    "open",
    3,
    "easy",
    "How is Whitman’s poem divided?",
    [
      ["into a stanza about a spider and a stanza about a soul", null],
      ["into a question and an answer", "Neither stanza asks a question."],
      ["into a morning scene and an evening scene", "No time of day is given."],
      [
        "into the words of a father and the answer of his child",
        "There is only one speaker.",
      ],
    ],
    "B",
    "The blank line in the middle is a hinge. What we see the spider do, we then see the soul do.",
    "What is each stanza looking at?",
    sp,
  ),
  question(
    "closed",
    3,
    "medium",
    "A sonnet often builds up an idea and then turns. Where does this poem turn?",
    [
      [
        "at “Half sunk,” because the face is lying in the sand",
        "This is part of the first description.",
      ],
      [
        "at “The hand that mocked them,” because the sculptor comes in",
        "This continues the description of the face.",
      ],
      ["at “Nothing beside remains,” because the boast meets the empty sand", null],
      [
        "at “I met a traveller,” because the story starts at that moment and not before",
        "Nothing can turn before it has begun.",
      ],
    ],
    "A",
    "The king has just told us to look on his works. The next words tell us what there is to look at.",
    "Which short sentence changes how you hear the one before it?",
    oz,
  ),
  question(
    "closed",
    3,
    "medium",
    "Why does it matter that the king’s command comes just before the description of the sand?",
    [
      [
        "It shows that the king built his palace out of sand.",
        "The poem does not say this.",
      ],
      [
        "It shows that the traveler has mixed up the order in which he saw these things.",
        "He tells it in a very careful order.",
      ],
      [
        "It proves that nobody ever obeyed the king while he was alive.",
        "The “cold command” on his face suggests the opposite.",
      ],
      ["It lets the empty desert answer him without a word from the speaker.", null],
    ],
    "A",
    "If the poem said, “How foolish he was,” we would only be told. Instead, we look where he points.",
    "Who replies to Ozymandias?",
    oz,
  ),
  question(
    "open",
    3,
    "medium",
    "Whitman repeats “filament, filament, filament.” How does the shape of this line fit its meaning?",
    [
      [
        "The three words rhyme with the last words of the stanza.",
        "The line does not depend on rhyme.",
      ],
      ["The line keeps throwing out one more thread, as the spider does.", null],
      [
        "The three words slow the poem down so that it can come to an end.",
        "The poem has only begun.",
      ],
      [
        "The three words show that there are three different spiders.",
        "There is only one.",
      ],
    ],
    "A",
    "Nothing in a fixed pattern called for three. The poet has let the line run on because the spider does.",
    "What is the spider doing while you say the words?",
    sp,
  ),
  question(
    "combine",
    3,
    "medium",
    "Neither stanza of Whitman’s poem is a complete sentence with a neat ending. What does the second stanza seem to be waiting for?",
    [
      [
        "for the spider to come back and finish its web",
        "The second stanza is about the soul.",
      ],
      [
        "for the reader to give the speaker some good advice",
        "The speaker is talking to his soul.",
      ],
      ["for a connection that has not been made yet", null],
      [
        "for the ocean to become calm enough to be crossed",
        "The “oceans” are “of space.”",
      ],
    ],
    "A",
    "“Till the bridge you will need be form’d, till the ductile anchor hold, / Till the gossamer thread you fling catch somewhere.” Three times “till,” and the poem ends before the thread catches.",
    "What does the word “till” promise?",
    sp,
  ),
  question(
    "combine",
    3,
    "medium",
    "A poet writes thirteen lines of ten syllables and then a line of only two. What is the best question to ask?",
    [
      ["What do those two syllables say that deserved a line to themselves?", null],
      [
        "Is a line of two syllables allowed by the rules of grammar?",
        "Grammar does not set the length of lines.",
      ],
      [
        "What is the technical name for a line that has two syllables?",
        "The exam does not ask for such names.",
      ],
      [
        "Did the poet run out of time before finishing the last line?",
        "We should assume that the poet meant it.",
      ],
    ],
    "D",
    "A pattern makes a promise. When it is broken, look hard at the place where it breaks.",
    "Where do your eyes go when one thing in a row is different?",
  ),
  question(
    "closed",
    3,
    "hard",
    "“The lone and level sands stretch far away.” How does the ending of the poem use sound and position?",
    [
      [
        "It rhymes with the first line, so that the poem forms a perfect circle.",
        "The last word does not rhyme with “land.”",
      ],
      [
        "It ends on long, open sounds, so that the line seems to go on after the king has stopped.",
        null,
      ],
      [
        "It breaks off in the middle of a thought, as an unfinished statue would.",
        "The sentence is complete.",
      ],
      [
        "It ends with a loud, sharp word, so that the reader is shocked.",
        "“Away” is soft and long.",
      ],
    ],
    "A",
    "“Lone,” “level,” “sands stretch,” “far away”: the sounds repeat quietly, like the sand itself. The king has the loudest line, and the desert has the last one.",
    "Read the last line aloud slowly. Does it feel shut or open?",
    oz,
  ),
  question(
    "combine",
    7,
    "hard",
    "Which sentence uses the form of the poem as evidence?",
    [
      [
        "The poem is a sonnet, which means that it has fourteen lines.",
        "This is a fact about form and is not yet evidence for anything.",
      ],
      [
        "The poem has many different rhymes, and they make it pleasant to listen to.",
        "Pleasant sounds are not an interpretation.",
      ],
      [
        "The poem’s form is very effective and helps the reader to understand the theme.",
        "This says that the form works and does not say how.",
      ],
      [
        "Shelley fits a king who wanted to last forever into fourteen lines and gives the last three to the sand.",
        null,
      ],
    ],
    "A",
    "It says what the form is doing to the king. Form is evidence when you can say what it means.",
    "Which sentence would change if the poem were about someone else?",
    oz,
  ),
]);
