import { bank as build, question, stimulus, table } from "../../../kit.js";

const lines = stimulus(
  table(
    "Four boundaries (made up for practice)",
    ["Boundary", "History"],
    [
      ["1", "Set by a treaty along a river before the area was settled"],
      [
        "2",
        "Drawn along a line of longitude by an empire, through the lands of three peoples",
      ],
      [
        "3",
        "Moved many times over 600 years as two neighboring peoples grew and settled",
      ],
      [
        "4",
        "Once divided two kingdoms. They have been one country since 1870, but a wall remains",
      ],
    ],
  ),
);

export const bank = build("4.4", [
  question(
    "before-after",
    1,
    "easy",
    "Which kind of boundary was set before many people lived in the area?",
    [
      ["Subsequent", "This developed along with the people."],
      ["Antecedent", null],
      ["Superimposed", "This was placed on top of people who already lived there."],
      ["Relict", "This no longer works as a boundary."],
    ],
    "A",
    "“Ante-” means before. Much of the border between the United States and Canada is an example.",
    "Look at the first part of each word.",
  ),
  question(
    "imposed",
    1,
    "easy",
    "Which kind of boundary follows a straight line, such as a parallel of latitude?",
    [
      ["Consequent", "This follows a cultural division."],
      ["Relict", "This describes a boundary that is no longer in use."],
      ["Subsequent", "This develops along with settlement."],
      ["Geometric", null],
    ],
    "C",
    "The 49th parallel, between the United States and Canada, is an example.",
    "Which word do you know from mathematics class?",
  ),
  question(
    "imposed",
    1,
    "easy",
    "The Berlin Wall no longer divides the city, but pieces of it still stand. What kind of boundary is it now?",
    [
      ["Relict", null],
      ["Geometric", "It did not follow a line of latitude or longitude."],
      ["Consequent", "This is about cultural divisions."],
      ["Antecedent", "This is about when it was made."],
    ],
    "B",
    "A relict boundary has stopped working but can still be seen in the landscape.",
    "Think of the word “relic,” something left from the past.",
  ),
  question(
    "before-after",
    1,
    "medium",
    "A boundary is drawn between two religious groups to keep them apart. Which kind is it?",
    [
      ["Superimposed", "This ignores cultural divisions."],
      ["Antecedent", "This comes before the people."],
      ["Consequent", null],
      ["Relict", "This is no longer in use."],
    ],
    "A",
    "A consequent boundary is a kind of subsequent boundary that is drawn to fit cultural differences, such as religion or language.",
    "The line is a consequence of what?",
  ),
  question(
    "imposed",
    1,
    "medium",
    "Why are many boundaries in Africa called superimposed?",
    [
      [
        "They are higher than the land around them.",
        "The word does not refer to height.",
      ],
      ["They were agreed on by the people who lived there.", "They were not."],
      ["They follow rivers and mountains only.", "Many are straight lines."],
      ["Outside powers placed them on people who already lived there.", null],
    ],
    "C",
    "They were laid over existing cultures and kingdoms.",
    "Who drew the lines, and who lived there first?",
  ),
  question(
    "before-after",
    2,
    "medium",
    "Which boundary in the table is subsequent?",
    [
      ["Boundary 1", "It was set before people settled there."],
      ["Boundary 3", null],
      ["Boundary 4", "It is no longer in use."],
      ["Boundary 2", "It was forced on people by an outside power."],
    ],
    "D",
    "It changed over centuries as the two groups and their settlements grew.",
    "Which one developed together with the people?",
    lines,
  ),
  question(
    "imposed",
    2,
    "hard",
    "Which two terms could both be used for Boundary 2 in the table?",
    [
      ["Relict and consequent", "It is in use, and it ignores the cultures."],
      [
        "Antecedent and subsequent",
        "One of these comes before the people and the other develops along with them.",
      ],
      ["Superimposed and geometric", null],
      [
        "Consequent and antecedent",
        "People lived there already, and the line ignores them.",
      ],
    ],
    "A",
    "It was drawn by an outside power, and it follows a line of longitude. One term is about history, and the other is about shape.",
    "Look for one fact about who drew it and one about its shape.",
    lines,
  ),
  question(
    "before-after",
    1,
    "hard",
    "In 1947, British India was divided into India and Pakistan, mostly by whether an area had more Hindus or more Muslims. An outsider drew the line in about five weeks. Why might geographers disagree about how to classify it?",
    [
      ["It fits religious divisions, but outsiders imposed it.", null],
      ["It was drawn before anyone lived there.", "Hundreds of millions of people did."],
      [
        "It is no longer a boundary.",
        "It is one of the most heavily guarded in the world.",
      ],
      ["It followed a line of latitude.", "It did not."],
    ],
    "C",
    "It can be called consequent, since it was based on religion, and superimposed, since a colonial power drew it.",
    "What was the line based on? Who drew it?",
  ),
]);
