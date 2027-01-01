import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const sonnet = stimulus(excerpts.sonnet73);
const success = stimulus(excerpts.dickinsonSuccess);
const storm = stimulus(excerpts.frostStorm);

export const bank = build("2.2", [
  question(
    "sentences",
    3,
    "easy",
    "What is enjambment?",
    [
      ["A line that ends with a period", "This is an end-stopped line."],
      ["A pair of lines that rhyme", "This is a couplet."],
      ["A group of lines that is set apart by space", "This is a stanza."],
      ["A sentence that runs past a line’s end", null],
    ],
    "A",
    "The line stops, but the sentence does not.",
    "Consider the two rulers: the line and the sentence.",
  ),
  question(
    "sonnet",
    3,
    "easy",
    "How is this poem divided?",
    [
      ["Two groups of seven lines", "Consider where each new picture begins."],
      ["Three groups of four lines and a pair", null],
      ["Seven pairs of lines", "Only the last two lines stand as a pair."],
      ["One group of ten lines and one of four", "The first picture ends at line 4."],
    ],
    "A",
    "New pictures begin at lines 1, 5, and 9, and the couplet is lines 13 and 14.",
    "Identify “In me thou see’st.”",
    sonnet,
  ),
  question(
    "sentences",
    3,
    "easy",
    "On a first reading of a poem, how should a reader treat the end of a line that has no punctuation?",
    [
      ["Read on until the sentence ends", null],
      [
        "Stop, and take the line as a complete thought",
        "The thought may go on in the next line.",
      ],
      ["Go back to the beginning of the poem", "Finish the sentence first."],
      ["Look for a word that rhymes", "This can wait."],
    ],
    "B",
    "Follow the grammar first. Then go back to ask why the line was cut there.",
    "Where does the thought end?",
  ),
  question(
    "sonnet",
    3,
    "medium",
    "How do the three pictures change from the first quatrain to the third?",
    [
      ["They move from sad things to happy ones.", "All three are about endings."],
      [
        "They move from indoors to outdoors.",
        "The boughs and the twilight are outdoors.",
      ],
      ["They cover ever shorter times.", null],
      ["They move from the lover to the speaker.", "All three describe the speaker."],
    ],
    "B",
    "They go from a season to an evening to the last of a fire, so the end seems nearer each time.",
    "How long does each thing last?",
    sonnet,
  ),
  question(
    "sonnet",
    3,
    "medium",
    "What does the couplet do that the first twelve lines do not?",
    [
      ["It gives a fourth picture of old age.", "There is no picture in it."],
      [
        "It says that the speaker is not dying after all.",
        "The lover “must leave ere long.”",
      ],
      ["It repeats the first quatrain in other words.", "It says something new."],
      ["It tells what the lover feels on seeing this.", null],
    ],
    "C",
    "“This thou perceiv’st, which makes thy love more strong.” The poem turns from the speaker’s condition to its effect on someone else.",
    "Who is the subject of line 13?",
    sonnet,
  ),
  question(
    "sentences",
    3,
    "medium",
    "Line 5 has only two words, “The beast.” What is the most likely effect?",
    [
      [
        "It shows that the speaker has run out of things to say.",
        "The sentence goes on.",
      ],
      ["It makes us stop, and the wind becomes an animal.", null],
      [
        "It tells us that a real animal is at the window.",
        "It is the wind that whispers with a “stifled bark.”",
      ],
      [
        "It gives the poem a regular rhythm.",
        "Lines of different lengths break up the rhythm.",
      ],
    ],
    "A",
    "A very short line stands out. Set alone, “the beast” sounds like a name for the thing in the dark.",
    "What gets extra weight when a line is short?",
    storm,
  ),
  question(
    "function",
    3,
    "medium",
    "Which comment on the poem best explains the function of its structure?",
    [
      ["One sentence fills two stanzas, so the dying soldier comes last.", null],
      [
        "The poem has three stanzas, and each one has four short lines in it.",
        "This counts and does not explain.",
      ],
      [
        "The poem has rhymes at the ends of its second and fourth lines.",
        "This names a pattern and gives no effect.",
      ],
      [
        "The poet has chosen to write in quatrains, which many poets have used.",
        "This could be said of a great many poems.",
      ],
    ],
    "B",
    "The sentence begins with the winners and ends with the one who lost, so the last word on victory goes to him.",
    "Which comment says what we feel or understand because of the form?",
    success,
  ),
  question(
    "function",
    3,
    "hard",
    "The lines of the poem have many different lengths, from “The beast,” to “When the wind works against us in the dark.” How does this suit the speaker’s situation?",
    [
      ["It shows that he is calm and has a plan.", "He “owns a doubt.”"],
      [
        "It makes the poem sound like a child’s song.",
        "Songs usually have regular lines.",
      ],
      [
        "It proves that he has written the poem in a hurry.",
        "This is a guess about the writer rather than about the effect.",
      ],
      ["It feels unsteady, as he does while he listens to the storm.", null],
    ],
    "C",
    "Regular lines would sound safe. These swell and shrink like gusts, and like the thoughts of someone lying awake.",
    "What feeling would even lines create?",
    storm,
  ),
  question(
    "sentences",
    3,
    "hard",
    "Look at line 2: “When yellow leaves, or none, or few, do hang.” What is the effect of the order “none, or few”?",
    [
      [
        "It shows that the speaker has not looked at the tree with any care.",
        "He is precise about the birds and the boughs.",
      ],
      ["It sounds as if he finds that a little is left after all.", null],
      [
        "It makes the tree seem fuller at the end of the line than at the beginning.",
        "It goes from many to none to a few.",
      ],
      [
        "It tells us that the season is early spring.",
        "The leaves are yellow, and the birds have gone.",
      ],
    ],
    "D",
    "“Few” after “none” is a small correction. The speaker is not finished yet, and the line allows us to hear him notice it.",
    "What would you expect the order to be?",
    sonnet,
  ),
]);
