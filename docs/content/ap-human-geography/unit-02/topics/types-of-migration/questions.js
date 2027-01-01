import { bank as build, question } from "../../../kit.js";

export const bank = build("2.11", [
  question(
    "forced",
    1,
    "easy",
    "What is the main difference between a refugee and an internally displaced person?",
    [
      [
        "A refugee moves for work, and an internally displaced person moves for safety.",
        "Both move for safety.",
      ],
      ["A refugee has crossed an international border.", null],
      [
        "A refugee has chosen to move, and an internally displaced person has not.",
        "Both were forced to move.",
      ],
      [
        "A refugee is always a child, and an internally displaced person is an adult.",
        "Either can be any age.",
      ],
    ],
    "A",
    "Both have fled danger. Only the refugee has left the country.",
    "“Internally” means inside the country.",
  ),
  question(
    "voluntary",
    1,
    "easy",
    "A woman moves to Houston because her brother and cousins already live there. What is this called?",
    [
      ["Step migration", "She did not move in stages."],
      ["Forced migration", "She chose to move."],
      ["Transhumance", "This concerns herders."],
      ["Chain migration", null],
    ],
    "A",
    "She follows family members who moved before her.",
    "Each person is a link that draws the next one.",
  ),
  question(
    "voluntary",
    1,
    "easy",
    "Which is an example of transhumance?",
    [
      ["Herders take goats to the mountains each summer.", null],
      ["A teacher moves to another city for a new job.", "This is internal migration."],
      ["Workers spend two years on a building site abroad.", "They are guest workers."],
      [
        "A family moves from a farm to a town, and then to a city.",
        "This is step migration.",
      ],
    ],
    "C",
    "They move with their animals as the seasons change.",
    "Identify animals and seasons.",
  ),
  question(
    "forced",
    1,
    "medium",
    "A man flees his country and asks another country for protection. His case has not been decided. What is he?",
    [
      ["An internally displaced person", "He has left his country."],
      ["A guest worker", "He did not come on a contract to work."],
      ["An asylum seeker", null],
      ["A step migrant", "Nothing suggests that he moved in stages."],
    ],
    "A",
    "He has asked for protection and is waiting for an answer.",
    "Consider where his case stands.",
  ),
  question(
    "voluntary",
    1,
    "medium",
    "In the 1960s, West Germany invited men from Turkey to work in its factories for a few years. Many stayed, and their families joined them. Which two terms fit?",
    [
      ["Forced migration, and then transhumance", "Neither fits."],
      [
        "Internal migration, and then step migration",
        "They crossed a border, and they did not move in stages.",
      ],
      [
        "Asylum seekers, and then internally displaced persons",
        "They came to work rather than to escape danger.",
      ],
      ["Guest workers, and then chain migration", null],
    ],
    "B",
    "They came for a set time to work. Later, relatives followed them.",
    "Name each part of the story separately.",
  ),
  question(
    "forced",
    5,
    "medium",
    "A war forces 5 million people from their homes. Of these, 3.5 million move to other parts of the same country. Which of the following statements is correct?",
    [
      ["All 5 million are refugees.", "Only those who crossed a border could be."],
      ["Most of them are internally displaced persons.", null],
      ["Most of them are voluntary migrants.", "They were forced to leave."],
      [
        "None of them can be called migrants.",
        "Forced migration is a type of migration.",
      ],
    ],
    "A",
    "3.5 million out of 5 million, or 70 percent, did not cross a border.",
    "Determine how many left the country.",
  ),
  question(
    "gray-area",
    1,
    "hard",
    "A drought destroys a region’s farms, and people move to another country. Why is it difficult for them to be recognized as refugees?",
    [
      [
        "The law protects only people who remain in their own country.",
        "Refugees are people who have left it.",
      ],
      [
        "They crossed a border, and refugees never cross a border.",
        "Refugees always have.",
      ],
      ["The usual legal meaning covers persecution and not a failed harvest.", null],
      [
        "They did not travel far enough from home to count as migrants.",
        "Distance does not decide it.",
      ],
    ],
    "D",
    "International law was written for people who are in danger because of things such as race, religion, or politics.",
    "Determine what the law requires, not how hard their situation is.",
  ),
  question(
    "voluntary",
    2,
    "hard",
    "A man moves from a village to a nearby town, then to a city, and later to the capital, all in one country. Which description is the most complete?",
    [
      ["Step, internal, and rural-to-urban migration", null],
      [
        "Chain, transnational, and rural-to-urban migration",
        "No one is said to have gone before him, and he crossed no border.",
      ],
      [
        "Step, forced, and transnational migration",
        "He was not forced, and he crossed no border.",
      ],
      [
        "Guest worker, internal, and seasonal migration",
        "He has no contract and does not go back and forth.",
      ],
    ],
    "B",
    "He moved in stages, remained in one country, and went from the countryside to cities.",
    "Test each word in the choice against the facts.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "gray-area",
    1,
    "medium",
    "A flood destroys a village, and its people move to a city in the same country. Which term fits them best?",
    [
      ["Asylum seekers", "Asylum seekers ask another country for protection."],
      ["Refugees", "Refugees cross an international border."],
      ["Internally displaced persons", null],
      [
        "Guest workers",
        "Guest workers move to another country for a limited time to work.",
      ],
    ],
    "B",
    "They were forced to move, and they did not leave their country.",
    "Ask whether anyone crossed a border.",
    { bookOnly: true },
  ),
]);
