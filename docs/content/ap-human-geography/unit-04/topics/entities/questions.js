import { bank as build, question, stimulus, table } from "../../../kit.js";

const places = stimulus(
  table(
    "Four places (made up for practice)",
    ["Place", "Government", "People"],
    [
      [
        "A",
        "Sovereign",
        "98% belong to one nation, and few of its members live elsewhere",
      ],
      ["B", "Sovereign", "Four large nations, none with more than 40%"],
      [
        "C",
        "Part of a larger country. Its council runs its schools and courts, but not its defense",
        "One nation",
      ],
      ["D", "None of its own", "One nation, spread over four countries"],
    ],
  ),
);

export const bank = build("4.1", [
  question(
    "two-words",
    1,
    "easy",
    "What is a nation, as geographers use the word?",
    [
      ["A country that has its own land, borders, and government", "This is a state."],
      ["A group of people who share a culture and an identity", null],
      [
        "A part of a country that makes some of its own laws",
        "This is an autonomous region.",
      ],
      [
        "An alliance of several countries for trade or defense",
        "This is a supranational organization.",
      ],
    ],
    "A",
    "A nation is a people. It may or may not have a state of its own.",
    "Is a nation made of people or of land?",
  ),
  question(
    "two-words",
    1,
    "easy",
    "Which of the following does a place need in order to be a state?",
    [
      [
        "One official language that everyone speaks",
        "Many states have several official languages.",
      ],
      ["A coast on the ocean", "Dozens of states have none."],
      ["Membership in a large military alliance", "Many states belong to none."],
      ["A government that controls its own territory", null],
    ],
    "B",
    "A state has land with borders, people who live there, and a sovereign government.",
    "What could a state not exist without?",
  ),
  question(
    "combinations",
    1,
    "easy",
    "The Kurds share a language and an identity. They live in parts of Turkey, Iraq, Iran, and Syria and have no state. What are they?",
    [
      ["A stateless nation", null],
      ["A multinational state", "This is a state with several nations in it."],
      [
        "An autonomous region",
        "Kurds in Iraq have one, but the term does not describe the entire people.",
      ],
      ["A nation-state", "They have no state of their own."],
    ],
    "C",
    "They are a nation, with no state in which they are the majority and hold power.",
    "Take the term apart. What do they have, and what do they lack?",
  ),
  question(
    "combinations",
    1,
    "medium",
    "Which is the best example of a multinational state?",
    [
      [
        "Iceland, where nearly everyone shares one language and culture",
        "This is close to a nation-state.",
      ],
      [
        "The Kurdish people, who live in four countries and govern none",
        "This is a nation without a state.",
      ],
      ["The United Kingdom, with English, Scottish, and Welsh people", null],
      [
        "The two Koreas, which share one people and one language",
        "This is one nation in more than one state.",
      ],
    ],
    "A",
    "A multinational state has more than one nation inside its borders.",
    "“Multi” describes the nations. How many states are there?",
  ),
  question(
    "combinations",
    1,
    "medium",
    "Most Koreans live in two states, North Korea and South Korea. Which term describes this?",
    [
      ["A multinational state", "Here, there are two states and one nation."],
      ["A stateless nation", "Koreans have two states."],
      ["A semiautonomous region", "Both are fully sovereign."],
      ["A multistate nation", null],
    ],
    "C",
    "One nation is spread over more than one state.",
    "Count the nations, and then count the states.",
  ),
  question(
    "combinations",
    4,
    "medium",
    "Which place in the table is closest to being a nation-state?",
    [
      ["Place B", "It has several large nations."],
      ["Place A", null],
      ["Place D", "Its people live in four states and have none of their own."],
      ["Place C", "It is not sovereign."],
    ],
    "D",
    "It is sovereign, and 98 percent of its people belong to one nation.",
    "Identify one nation and one state with nearly the same borders.",
    places,
  ),
  question(
    "in-between",
    2,
    "hard",
    "Which of the following conclusions does the table support about Place C?",
    [
      [
        "It is an independent state with its own army.",
        "The table says that it is part of another country.",
      ],
      ["It has no government of any kind.", "It has a council that makes some laws."],
      ["It governs some of its own affairs inside a larger state.", null],
      [
        "It is a nation spread over several states.",
        "The table describes one place in one country.",
      ],
    ],
    "A",
    "This is an autonomous or semiautonomous region. Some Native American reservations are examples.",
    "What can its council decide, and what can it not?",
    places,
  ),
  question(
    "combinations",
    5,
    "hard",
    "Why do many geographers say that there are very few true nation-states?",
    [
      ["Most states include people from several nations.", null],
      ["Most nations live on islands.", "This is unrelated to the term."],
      ["The United Nations does not allow them.", "It does not decide this."],
      [
        "Most states have no government.",
        "A state without a government would hardly be a state.",
      ],
    ],
    "C",
    "Migration, trade, and borders drawn by outsiders have mixed people together. Even Japan and Iceland have minorities.",
    "What would have to be true of everyone inside the borders?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "in-between",
    1,
    "medium",
    "Which place is the best example of a semiautonomous region?",
    [
      [
        "Japan, which makes its own laws and has its own army",
        "Japan is a sovereign state.",
      ],
      ["The Navajo Nation, which has its own government inside the United States", null],
      [
        "The European Union, a group that many states have joined to set shared rules",
        "This is an organization of states, not a region inside one state.",
      ],
      [
        "Antarctica, which has no permanent population",
        "No single state governs Antarctica, and it has no government of its own.",
      ],
    ],
    "A",
    "A semiautonomous region governs some of its own affairs, but a larger state limits its powers.",
    "Look for some self-government inside a larger state.",
    { bookOnly: true },
  ),
]);
