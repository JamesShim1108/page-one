import { bank as build, question, stimulus, table } from "../../../kit.js";

const regions = stimulus(
  table(
    "Three regions of one country (made up for practice)",
    [
      "Region",
      "Main language",
      "Income, compared with the national average",
      "Vote for a regional party",
    ],
    [
      ["1", "National language", "101%", "3%"],
      ["2", "Its own", "138%", "46%"],
      ["3", "Its own", "97%", "8%"],
    ],
  ),
);

export const bank = build("4.8", [
  question(
    "define",
    1,
    "easy",
    "What is devolution?",
    [
      [
        "The joining of several states into one organization",
        "This is supranationalism.",
      ],
      ["The movement of power from a central government to regions", null],
      [
        "The growth of one state into the land of its neighbor by force",
        "This is expansion.",
      ],
      [
        "The loss of people from a region through migration to cities",
        "This changes population rather than power.",
      ],
    ],
    "A",
    "Regions gain more say over their own affairs. In extreme cases, the state breaks up.",
    "Does power move up or down?",
  ),
  question(
    "define",
    1,
    "easy",
    "What is irredentism?",
    [
      [
        "The belief that a state’s borders should be open to everyone who wants to move",
        "This concerns migration.",
      ],
      [
        "The use of violence to frighten people and reach a political goal",
        "This is terrorism.",
      ],
      [
        "The removal of an ethnic group from its land by force",
        "This is ethnic cleansing.",
      ],
      ["A claim to land across a border because one’s own people live there", null],
    ],
    "B",
    "Russia used the presence of Russian speakers as a reason for seizing Crimea from Ukraine in 2014.",
    "A state looks across the border and says, “Those are our people, so that is our land.”",
  ),
  question(
    "factors",
    1,
    "easy",
    "The Basques in Spain and France have a language that is not related to any other. Some want a state of their own. Which factor is this?",
    [
      ["Ethnic separatism", null],
      [
        "Physical geography",
        "Mountains play some part, but the question concerns culture.",
      ],
      ["Irredentism", "No state is claiming the land for its own people."],
      ["Economic problems", "The question concerns language and identity."],
    ],
    "C",
    "A group with its own identity wants to separate from a larger state.",
    "What sets this group apart from its neighbors?",
  ),
  question(
    "factors",
    1,
    "medium",
    "How can physical geography lead to devolution?",
    [
      ["It makes all regions equally rich.", "It often does the reverse."],
      [
        "It gives every region the same climate.",
        "Regions of a large state often differ.",
      ],
      ["It can cut regions off from the center.", null],
      [
        "It prevents people from having their own culture.",
        "Isolation often helps a culture to stay distinct.",
      ],
    ],
    "A",
    "People on distant islands or behind mountains may have little contact with the capital and feel that it does not speak for them.",
    "What would life be like on an island a thousand miles from the capital?",
  ),
  question(
    "factors",
    1,
    "medium",
    "Catalonia is one of the wealthiest regions of Spain, and many people there say that it pays more in taxes than it receives in return. Which factor does this illustrate?",
    [
      ["Acts of terrorism by separatists", "No violence is described."],
      ["Ethnic cleansing of a minority", "No one is being removed."],
      [
        "Physical isolation from the center",
        "Catalonia is well connected to the rest of Europe.",
      ],
      ["Economic differences between regions", null],
    ],
    "C",
    "A rich region may feel that it would do better alone. Catalonia also has its own language, so more than one factor is at work.",
    "What are people in the region complaining about?",
  ),
  question(
    "factors",
    2,
    "medium",
    "Which region in the table has the strongest pressure for devolution?",
    [
      ["Region 1", "It shares the language and income of the capital."],
      ["Region 2", null],
      ["All three are the same.", "They differ in every column."],
      [
        "Region 3",
        "It has a different language, but people there vote with the rest of the country.",
      ],
    ],
    "D",
    "It has its own language, an income far above the average, and strong support for a regional party.",
    "How many of the factors does each region have?",
    regions,
  ),
  question(
    "define",
    1,
    "hard",
    "What is the difference between ethnic separatism and ethnic cleansing?",
    [
      [
        "They are two names for the same thing.",
        "One is a wish to leave, and the other is a crime against a group.",
      ],
      [
        "Separatism is always violent, and cleansing is not.",
        "This reverses the relationship.",
      ],
      ["In one, a group wants to leave. In the other, it is forced out.", null],
      [
        "Both describe a state that joins a larger organization.",
        "This is supranationalism.",
      ],
    ],
    "A",
    "Separatists want their own government. In ethnic cleansing, people are driven from their homes or killed because of who they are.",
    "In each case, who makes the choice?",
  ),
  question(
    "factors",
    5,
    "hard",
    "A government gives a region its own parliament, hoping to end calls for independence. Why might this work, or fail?",
    [
      ["It may satisfy people, or it may give separatists a platform.", null],
      ["It must fail, because regions never accept a compromise.", "Some have."],
      ["It has no effect, because parliaments do not make laws.", "They do."],
      [
        "It must work, because devolution always ends separatism.",
        "It has not always done so.",
      ],
    ],
    "C",
    "Scotland received a parliament in 1999. Support for independence did not disappear, and a referendum was held in 2014, in which 55 percent voted to stay.",
    "Consider what a regional parliament gives to each side.",
  ),
]);
