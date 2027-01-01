import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const bm = stimulus(excerpts.birthmarkAsk);
const nk = stimulus(excerpts.necklaceAfter);

export const bank = build("4.5", [
  question(
    "leads",
    7,
    "easy",
    "What must a thesis in a literary essay do?",
    [
      [
        "name the author and the title, and nothing else",
        "These belong in the essay but are not a claim.",
      ],
      ["offer an interpretation that has to be defended", null],
      [
        "list three literary devices in alphabetical order",
        "A list is not an interpretation.",
      ],
      [
        "say whether the writer enjoyed the story",
        "This is an opinion about pleasure rather than about meaning.",
      ],
    ],
    "A",
    "If nobody could disagree with it, there is nothing for the rest of the essay to do.",
    "Could a careful reader say, “I am not sure about that”?",
  ),
  question(
    "line",
    7,
    "easy",
    "What is a line of reasoning?",
    [
      ["a sentence that has been copied from the story", "This is a quotation."],
      ["a line that is drawn under the title", "This is unrelated to reasoning."],
      [
        "a list of all of the events in the order in which they happened",
        "Events in order make a summary rather than an argument.",
      ],
      ["the order of claims that leads a reader to accept the thesis", null],
    ],
    "C",
    "Each paragraph makes one claim, and each claim makes the next one possible.",
    "Consider stepping stones across a stream.",
  ),
  question(
    "link",
    7,
    "easy",
    "What is the job of commentary?",
    [
      ["to say how the evidence supports the claim", null],
      ["to repeat the quotation in different words", "This is paraphrase."],
      [
        "to give the reader a rest between two quotations",
        "It has more to do than this.",
      ],
      ["to correct the grammar of the passage", "The passage does not need this."],
    ],
    "C",
    "Evidence shows something. Commentary says what it shows and why it matters to the thesis.",
    "After each quotation, ask, “So what?”",
  ),
  question(
    "leads",
    7,
    "medium",
    "Which is the strongest thesis for an essay on this passage?",
    [
      [
        "In this passage, Hawthorne uses dialogue, diction, and imagery to develop his characters.",
        "This lists tools and could fit any passage.",
      ],
      [
        "In this passage, a husband asks his wife about a mark on her cheek, and she begins to cry.",
        "This tells what happens.",
      ],
      [
        "In this passage, a husband’s compliment turns out to be a complaint, and his wife hears it before he does.",
        null,
      ],
      [
        "In this passage, Hawthorne shows that science is dangerous and should be stopped.",
        "Science is hardly mentioned here.",
      ],
    ],
    "A",
    "It says something that must be shown, and it already suggests an order: the compliment, the complaint, and the hearing of it.",
    "Which one indicates what the second paragraph will have to prove?",
    bm,
  ),
  question(
    "line",
    7,
    "medium",
    "A student will argue that Aylmer hides his disgust, even from himself. Which order of paragraphs makes the best line of reasoning?",
    [
      [
        "his job, his house, and his wife’s mother",
        "These are facts rather than steps in an argument.",
      ],
      [
        "three quotations about beauty, in order of length",
        "Length does not build an argument.",
      ],
      [
        "the first sentence of the passage, the last sentence, and then a sentence from somewhere in the middle",
        "This order concerns places on the page.",
      ],
      [
        "his polite question, his hesitation over a word, and the moment when he says “shocks”",
        null,
      ],
    ],
    "A",
    "The order moves from what is most hidden to what is most open, just as the thesis promises.",
    "Which list gets closer and closer to the thing he is hiding?",
    bm,
  ),
  question(
    "link",
    7,
    "medium",
    "“With frowsy hair, skirts askew and red hands, she talked loud while washing the floor.” Which commentary links this evidence to the thesis that hard work has given Mathilde a strength she never had?",
    [
      [
        "This quotation shows that Mathilde has frowsy hair, skirts askew, and red hands.",
        "This only repeats the evidence.",
      ],
      [
        "She once dreamed of whispering; now her voice fills the room, and nobody has given her permission.",
        null,
      ],
      [
        "This quotation is a very good example of the way in which the author describes things.",
        "This praises the author and explains nothing.",
      ],
      [
        "This shows that she ought to have been more careful with the necklace.",
        "This goes to another subject.",
      ],
    ],
    "A",
    "It takes one detail, the loud voice, and connects it with strength.",
    "Which one uses the word that the thesis needs?",
    nk,
  ),
  question(
    "leads",
    7,
    "medium",
    "Which thesis previews its line of reasoning without becoming a list?",
    [
      [
        "The author uses setting, character, symbolism, irony, and tone in the story.",
        "This is a list.",
      ],
      [
        "The story has a deep meaning, which I will explain in the paragraphs below.",
        "This promises a meaning and gives none.",
      ],
      [
        "The storm that traps the brothers at first keeps them apart and finally leaves them no one else to talk to.",
        null,
      ],
      [
        "The story is about a house, a storm, and two brothers.",
        "This lists the contents.",
      ],
    ],
    "D",
    "“At first” and “finally” indicate that the essay will move through time, from distance to speech.",
    "Which one allows you to guess the first and the last paragraph?",
  ),
  question(
    "line",
    7,
    "medium",
    "What is the best test of whether two body paragraphs belong in the same line of reasoning?",
    [
      ["You could not swap them without having to change something.", null],
      ["They quote from the same page of the story.", "Evidence may come from anywhere."],
      [
        "They both contain the word “furthermore.”",
        "A transition cannot make a connection that is not there.",
      ],
      ["They have about the same number of sentences.", "Length proves nothing."],
    ],
    "D",
    "If the order does not matter, the paragraphs are a list. If it does, the second one is standing on the first.",
    "What would happen if you traded their places?",
  ),
  question(
    "link",
    7,
    "hard",
    "A student’s thesis is that the ending makes Mathilde’s suffering seem pointless. While drafting, she notices that Mathilde is “very glad” that the debt is paid. What should she do?",
    [
      [
        "Leave the detail out, because it does not support her thesis.",
        "A reader will remember it.",
      ],
      ["Change the thesis so that it has room for both the waste and the pride.", null],
      [
        "Begin again with a new story, because this one does not fit.",
        "The detail makes this story more interesting.",
      ],
      [
        "Say that Mathilde is lying, because nobody could be glad after ten years.",
        "Nothing in the text supports this.",
      ],
    ],
    "A",
    "Evidence that does not fit is often the best thing in an essay. “Complexity” on the exam usually means a thesis with room for it.",
    "Can something be a waste and still be something to be proud of?",
    nk,
  ),
  question(
    "link",
    7,
    "hard",
    "Which sentence shows the best control of evidence?",
    [
      [
        "“The house is described as 'vacant,' 'bleak,' 'dull,' 'dark,' and 'soundless,' which are five examples of diction.”",
        "This counts the words and does not explain them.",
      ],
      [
        "“The author uses the quotation 'vacant eye-like windows’ to show the reader what the windows are like.”",
        "This says only that a description describes.",
      ],
      [
        "“In the story it says, 'I looked upon the scene before me—upon the mere house,' and so on.”",
        "The quotation does no work here.",
      ],
      [
        "“The windows are 'eye-like' but 'vacant,' so the narrator is being looked at by nobody.”",
        null,
      ],
    ],
    "A",
    "It uses two short quotations and thinks about the space between them.",
    "Which sentence has an idea in it that is not in the story’s own words?",
  ),
]);
