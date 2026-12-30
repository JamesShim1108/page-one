import { bank as build, question, stimulus, table } from "../../../kit.js";

const speakers = stimulus(
  table(
    "Children who speak a regional language (made up for practice)",
    ["Year", "Percent of children", "Event"],
    [
      ["1960", "38", "Television arrives"],
      ["1985", "14", "First schools teach in the language"],
      ["2005", "19", "Online lessons begin"],
      ["2025", "27", "—"],
    ],
  ),
);

export const bank = build("3.6", [
  question(
    "smaller-world",
    1,
    "easy",
    "What is time-space compression?",
    [
      [
        "The growth of large cities into the farmland that is all around them",
        "This is sprawl.",
      ],
      ["The way that faster messages make places seem closer together", null],
      ["The practice of drawing a large area on a small map", "This concerns map scale."],
      ["The loss of farmland to deserts", "This is desertification."],
    ],
    "C",
    "The distance is the same, but it takes less time to cross.",
    "What has been “compressed”: miles, or time?",
  ),
  question(
    "two-results",
    1,
    "easy",
    "Which is an example of cultural convergence?",
    [
      ["A town bans signs in foreign languages.", "This keeps cultures apart."],
      ["A mountain village keeps its own yearly calendar.", "This keeps it distinct."],
      ["A region teaches its old language again.", "This is divergence."],
      ["Teenagers on four continents wear the same shoes.", null],
    ],
    "C",
    "They have become more alike in what they wear.",
    "“Converge” means come together.",
  ),
  question(
    "languages",
    1,
    "easy",
    "What is a primary cause of the loss of small languages today?",
    [
      ["Schools and jobs use larger languages.", null],
      ["Small languages have no grammar.", "Every language has grammar."],
      ["Governments teach them too often.", "Teaching helps to keep them alive."],
      [
        "People speak less than they once did.",
        "They speak as much, but in other languages.",
      ],
    ],
    "C",
    "Parents may teach their children the language that seems most useful.",
    "What do parents want for their children?",
  ),
  question(
    "languages",
    3,
    "medium",
    "Which of the following statements do the data best support?",
    [
      ["Television arrived after online lessons.", "The table shows the reverse."],
      ["The language has now died out.", "In 2025, 27 percent of children speak it."],
      ["The language declined and then partly recovered.", null],
      [
        "More children speak the language now than in 1960.",
        "The share was 38 percent then and is 27 percent now.",
      ],
    ],
    "D",
    "It fell from 38 to 14 percent and rose to 27.",
    "Follow the numbers from top to bottom.",
    speakers,
  ),
  question(
    "two-results",
    1,
    "medium",
    "A government pays for films in the national language and limits foreign ones. What is it trying to do?",
    [
      ["Protect its culture from convergence", null],
      ["Speed up time-space compression", "This would let more foreign films in."],
      ["Spread its culture by relocation", "Nobody is moving."],
      ["Make its cities placeless", "It wants to keep what is different."],
    ],
    "D",
    "Limits on foreign films help local culture to stay distinct. France and South Korea have done this.",
    "What does it fear will happen without the limits?",
  ),
  question(
    "smaller-world",
    2,
    "medium",
    "In 1920, a new dance took a year to go from New York to rural Kansas. Now it takes a day. What has changed most?",
    [
      ["The distance between the two places", "It is the same."],
      ["The number of people in Kansas", "This does not explain the speed."],
      ["The friction of distance for ideas", null],
      ["The type of dance that people enjoy", "The question concerns speed."],
    ],
    "B",
    "Distance once slowed ideas down. The internet has nearly removed that effect.",
    "What used to slow it down?",
  ),
  question(
    "two-results",
    1,
    "hard",
    "Which of the following statements best explains how globalization can cause cultural divergence?",
    [
      [
        "Global shops sell the same goods, and so people everywhere want the same things.",
        "This is convergence.",
      ],
      [
        "Faster planes let more tourists visit the same famous places each year.",
        "This does not make cultures more distinct.",
      ],
      [
        "Large companies are run from only a few of the world’s cities.",
        "This concerns control rather than identity.",
      ],
      [
        "People who feel that their way of life is in danger work harder to keep it.",
        null,
      ],
    ],
    "B",
    "Outside pressure can make a local identity stronger, as with languages that are taught again.",
    "How might people react when everything begins to look the same?",
  ),
  question(
    "languages",
    1,
    "hard",
    "A linguist says, “The internet is both the greatest threat to small languages and their best hope.” Which evidence supports both halves?",
    [
      [
        "Most websites are in a few large languages, and small groups use video lessons to teach their own.",
        null,
      ],
      [
        "Most websites are in a few large languages, and the number of websites grows every year.",
        "The second part gives no hope to small languages.",
      ],
      [
        "Small groups use video lessons to teach their languages, and new words are added every year.",
        "Neither part shows a threat.",
      ],
      [
        "Many people own a phone, and many of the people who own one live in large cities.",
        "This does not deal with languages.",
      ],
    ],
    "B",
    "The first half shows the threat, and the second half shows the hope.",
    "Check each choice twice, once for each half.",
  ),
]);
