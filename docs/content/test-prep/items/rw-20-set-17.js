// Seventeenth Reading and Writing set: words in context and text structure, from Muir,
// Addams, Huxley, Dewey, and Lincoln (see ../passages.js).
import {
  MAIN_IDEA,
  PRECISE,
  PURPOSE,
  STRUCTURE,
  meaning,
  passageItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s17");

export const items = [
  item(
    "001",
    "words-in-context",
    "easy",
    "muir-treetop",
    meaning("abate"),
    "C",
    [
      ["die down", null],
      [
        "move inland",
        "The text describes the storm’s sounds as they fade, not the direction of the storm.",
      ],
      ["grow stronger", "The next sentence says that the “storm-tones died away.”"],
      ["change color", "The color in the text comes from the setting sun."],
    ],
    "Right after the storm begins to “abate,” its sounds have “died away” and the forests are “hushed.” So the storm is becoming weaker.",
  ),
  item(
    "002",
    "words-in-context",
    "easy",
    "muir-argali",
    meaning("conjecture"),
    "B",
    [
      [
        "a voyage by sea",
        "The sheep are said to have crossed on ice, and “this conjecture” names an idea.",
      ],
      [
        "a proven law of nature",
        "The text says that the sheep “may have been” distributed this way, so nothing has been proved.",
      ],
      [
        "a careless error",
        "Muir says that the idea is “not so ill founded” as it seems.",
      ],
      ["an educated guess", null],
    ],
    "Cuvier reasons from where the sheep live to how they “may have” spread. This is a guess that is based on evidence.",
  ),
  item(
    "003",
    "words-in-context",
    "medium",
    "muir-ritter",
    PRECISE,
    "D",
    [
      ["familiar", "Muir is in a “wilderness” of spires that he finds “bewildering.”"],
      ["perilous", null],
      ["tedious", "One misstep would mean a fall to the glacier, so he is hardly bored."],
      [
        "solitary",
        "He has been alone from the start, so this could not be “gradually” changing.",
      ],
    ],
    "He has passed “dangerous spots,” and a “single misstep” would make him fall. His situation is becoming more dangerous.",
  ),
  item(
    "004",
    "words-in-context",
    "medium",
    "muir-silence",
    PRECISE,
    "A",
    [
      ["occasional", "The glaciers, lakes, and streams in the examples never stop."],
      ["imaginary", "He says that “we know” of the motion, and he gives real examples."],
      ["incessant", null],
      [
        "harmful",
        "The text shows the motion as natural, and nothing suggests that it does harm.",
      ],
    ],
    "“But” sets the word against “motionless” and “steadfastness.” The examples show movement that never stops.",
  ),
  item(
    "005",
    "words-in-context",
    "medium",
    "addams-inventor",
    PRECISE,
    "B",
    [
      ["ingenious", null],
      [
        "profitable",
        "The inventions were “not practicable,” and the woman lived on free samples.",
      ],
      ["ordinary", "“Although” calls for praise that balances the word “not.”"],
      [
        "dangerous",
        "“Although” leads us to expect a compliment rather than a second complaint.",
      ],
    ],
    "“Although” sets the experts’ view against the fact that the inventions could not be used. The word must be a compliment that is consistent with “suggestive.”",
  ),
  item(
    "006",
    "words-in-context",
    "medium",
    "addams-roses",
    meaning("uniform"),
    "C",
    [
      ["official", "The kindness comes from neighbors rather than from an office."],
      ["consistent", null],
      [
        "matching in dress",
        "This is a common meaning of the word, but kindness does not wear clothes.",
      ],
      [
        "surprising",
        "It would explain why they were “impressed,” but the word itself describes the kindness.",
      ],
    ],
    "The kindness is set against “some untoward experiences.” Apart from these few, it was the same from one person to the next.",
  ),
  item(
    "007",
    "words-in-context",
    "hard",
    "huxley-magnet",
    PRECISE,
    "D",
    [
      ["ancient", "The age of the information is never raised."],
      [
        "reliable",
        "“However” calls for a weakness that the “habit of priceless value” compensates for.",
      ],
      ["scanty", null],
      [
        "complete",
        "If the information were complete, the habit would have nothing to compensate for.",
      ],
    ],
    "“However” introduces a drawback: even if the boy has learned few facts, he has gained a habit of “priceless value.” The word must mean “small in amount.”",
  ),
  item(
    "008",
    "words-in-context",
    "hard",
    "huxley-revival",
    PRECISE,
    "B",
    [
      [
        "recent",
        "The two revivals occurred in the same period and had “the same agency.”",
      ],
      [
        "valuable",
        "This would repeat “momentous,” and the sentence sets the two words against each other.",
      ],
      ["difficult", "Nothing in the text compares how hard the two revivals were."],
      ["conspicuous", null],
    ],
    "The revival of science is “very commonly forgotten,” but it was just as important. Therefore, it was less noticeable, though “not less momentous.”",
  ),
  item(
    "009",
    "words-in-context",
    "easy",
    "huxley-languages",
    meaning("indispensable"),
    "C",
    [
      ["necessary", null],
      ["insulting", "The text praises the teaching of these languages."],
      [
        "entertaining",
        "Huxley’s reason is “full knowledge” of science rather than pleasure.",
      ],
      ["mysterious", "The languages are “made accessible,” so they are not hidden."],
    ],
    "Students who want “full knowledge in any department of science” must have these languages. Therefore, the languages are something that they cannot do without.",
  ),
  item(
    "010",
    "words-in-context",
    "medium",
    "huxley-candid",
    meaning("candid"),
    "A",
    [
      [
        "loyal",
        "He is loyal, but the word describes how he can say that his own side makes mistakes.",
      ],
      ["frank", null],
      ["silent", "He is speaking openly about a fault."],
      ["confused", "He states clearly what he thinks is wrong."],
    ],
    "He supports his “side,” and yet he says that it “sometimes spoils its cause.” A friend who tells you your faults is a frank one.",
  ),
  item(
    "011",
    "text-structure",
    "medium",
    "huxley-chess",
    STRUCTURE,
    "B",
    [
      [
        "It explains the rules of a game and then tells the story of a famous match.",
        "No real match is described, because the game stands for something else.",
      ],
      [
        "It describes two kinds of players and then asks the reader which one is wiser.",
        "Both kinds appear at the end, but the text asks the reader nothing.",
      ],
      [
        "It sets out a comparison part by part and then shows what follows for those who play well or badly.",
        null,
      ],
      [
        "It presents a common belief about nature and then gives evidence that the belief is false.",
        "Huxley does not argue against a belief here.",
      ],
    ],
    "First he says what the board, the pieces, the rules, and the hidden player stand for. Then he tells what happens to “the man who plays well” and to “one who plays ill.”",
  ),
  item(
    "012",
    "text-structure",
    "medium",
    "dewey-desks",
    PURPOSE,
    "D",
    [
      ["To use a small event to make a larger point about schools", null],
      [
        "To advise teachers on where to buy the best school furniture",
        "The search for desks fails, and Dewey names no store to use.",
      ],
      [
        "To argue that dealers know more about teaching than teachers do",
        "One dealer was “more intelligent than the rest,” but he is not compared with teachers.",
      ],
      [
        "To show that desks were once made with greater care than they are now",
        "The desks are criticized for their purpose rather than for how they are made.",
      ],
    ],
    "The dealer’s remark about desks “for listening” turns, in the last sentence, into “the story of the traditional education.”",
  ),
  item(
    "013",
    "central-ideas",
    "medium",
    "dewey-listening",
    MAIN_IDEA,
    "A",
    [
      [
        "Students learn more from books than they do from listening to a teacher.",
        "The text says that studying from a book “is only another kind of listening.”",
      ],
      [
        "The usual way of teaching leaves students to take in what others have prepared.",
        null,
      ],
      [
        "School boards and superintendents seldom agree with teachers about what children should learn.",
        "They are named together, and no disagreement is mentioned.",
      ],
      [
        "Children ought to be taught as much as possible in the shortest possible time.",
        "Dewey describes this as part of the attitude that he is criticizing.",
      ],
    ],
    "Listening means “passivity,” and the material is “ready-made” by the superintendent, the board, and the teacher. The child only takes it in.",
  ),
  item(
    "014",
    "text-structure",
    "hard",
    "lincoln-hooker",
    STRUCTURE,
    "C",
    [
      [
        "It lists several rumors about a general and then explains why none of them is true.",
        "Lincoln states what he himself thinks and denies nothing.",
      ],
      [
        "It describes a general’s victories and then warns him about the dangers of the next battle.",
        "No victories are mentioned, and neither is a coming battle.",
      ],
      [
        "It admits doubts about a general and then takes them back after considering his strengths.",
        "The strengths come first, and the sharpest criticism comes last.",
      ],
      [
        "It credits a general with several good qualities and then blames him for how he used one of them.",
        null,
      ],
    ],
    "Lincoln praises Hooker’s courage, skill, and confidence. He then grants that ambition can do good and says that Hooker’s ambition led him to do “a great wrong.”",
  ),
  item(
    "015",
    "text-structure",
    "easy",
    "muir-ouzel",
    PURPOSE,
    "D",
    [
      [
        "To compare the ouzel with other birds of the mountains",
        "No other bird is mentioned.",
      ],
      [
        "To explain why the ouzel is becoming hard to find",
        "Muir found one at every waterfall.",
      ],
      ["To show how faithfully the ouzel lives beside falling water", null],
      [
        "To describe how Muir taught himself to climb waterfalls",
        "Muir explores the range, but the text does not say how he climbs.",
      ],
    ],
    "“Not one was found without its Ouzel,” and at any fall or rapid “you will surely find” one.",
  ),
  item(
    "016",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-huxley-bookwork", "tp-p-thoreau-jackknife"] },
    "Based on the texts, both authors would most likely agree with which statement?",
    "B",
    [
      [
        "Students should give up reading books and learn a trade instead.",
        "Thoreau’s first boy reads “as much as would be necessary,” and Huxley objects only to learning from books “alone.”",
      ],
      [
        "Lectures are a better way to learn than books are.",
        "Thoreau favors the boy who made a knife over the one who “attended the lectures.”",
      ],
      [
        "Direct experience teaches students something that instruction alone does not.",
        null,
      ],
      [
        "Knowledge of science is more useful than knowledge of mathematics.",
        "Thoreau mentions mathematics as an exercise for the mind, and neither author ranks the two.",
      ],
    ],
    "Huxley says that a student who learns “from books alone” does not trust “the witness of his own eyes.” Thoreau suggests that the boy who makes his own knife will have “advanced the most.”",
  ),
];
