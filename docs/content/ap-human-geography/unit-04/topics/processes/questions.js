import { bank as build, question, stimulus, table } from "../../../kit.js";

const years = stimulus(
  table(
    "When the 54 states of Africa became independent (approximate)",
    ["Period", "Number of states"],
    [
      ["Before 1950", "4"],
      ["1950–1959", "6"],
      ["1960–1969", "32"],
      ["1970–1979", "8"],
      ["1980 and after", "4"],
    ],
  ),
);

export const bank = build("4.2", [
  question(
    "sovereignty",
    1,
    "easy",
    "What is sovereignty?",
    [
      [
        "The right of a people to speak their own language in public",
        "This is a cultural right.",
      ],
      ["A state’s right to govern itself without outside control", null],
      ["The movement of power from a state to its regions", "This is devolution."],
      [
        "The belief that one’s nation is better than others",
        "This is an extreme form of nationalism.",
      ],
    ],
    "A",
    "A sovereign state makes its own laws and answers to no higher government.",
    "Who has the last word inside the borders?",
  ),
  question(
    "sovereignty",
    1,
    "easy",
    "What does self-determination mean?",
    [
      ["The right of a state to add land", "This would take land from others."],
      ["The right of a company to open offices in any country", "This concerns trade."],
      ["The duty of a colony to obey its ruler", "This is the reverse."],
      ["The right of a people to choose their own government", null],
    ],
    "C",
    "The idea helped to drive independence movements in the 1900s.",
    "“Self” is the people. What do they determine?",
  ),
  question(
    "empires",
    1,
    "easy",
    "At the Berlin Conference of 1884–1885, European powers agreed on rules for claiming land in Africa. Who was not invited?",
    [
      ["African leaders", null],
      ["Rulers of Portugal", "Portugal took part."],
      ["Rulers of Belgium", "Its king gained a huge territory."],
      ["France", "France took part."],
    ],
    "B",
    "Lines were later drawn across the continent with little regard for the people who lived there.",
    "Whose land was being discussed?",
  ),
  question(
    "empires",
    1,
    "medium",
    "How did colonial borders lead to conflict in many African states after independence?",
    [
      ["They made every state the same size.", "The states differ greatly in size."],
      [
        "They were removed as soon as the states became independent.",
        "Most of them were kept.",
      ],
      ["They put rival groups in one state and split others apart.", null],
      [
        "They followed the lines between ethnic groups too closely.",
        "They mostly ignored them.",
      ],
    ],
    "A",
    "Groups that had never shared a government had to share one, and some nations were divided among several states.",
    "What did the people who drew the lines know about those who lived there?",
  ),
  question(
    "after",
    1,
    "medium",
    "In 1991, the Soviet Union broke up into 15 independent states. Which process does this illustrate?",
    [
      [
        "Imperialism by a stronger neighbor",
        "This is a state extending its power over others.",
      ],
      ["Neocolonialism", "This is economic control from outside."],
      ["Supranationalism", "This is states joining together."],
      ["Devolution along national lines", null],
    ],
    "C",
    "Power moved from one central state to units that were mostly based on nations, such as Ukraine and Georgia.",
    "Did power become more central or less?",
  ),
  question(
    "after",
    3,
    "medium",
    "What does the table show about independence in Africa?",
    [
      ["Most African states became independent before 1950.", "Only 4 of the 54 did."],
      ["More than half of the states became independent in the 1960s.", null],
      ["No state has become independent since 1980.", "Four have."],
      [
        "The number of new states was the same in every period.",
        "The 1960s had far more than the others.",
      ],
    ],
    "D",
    "32 of 54 states is about 59 percent.",
    "Find the largest number, and compare it with the total.",
    years,
  ),
  question(
    "empires",
    1,
    "hard",
    "What is the difference between colonialism and imperialism?",
    [
      ["Colonialism is peaceful, and imperialism is not.", "Both have used force."],
      ["Imperialism ended before colonialism began.", "The two overlapped."],
      ["Colonialism involves settling or directly ruling a place.", null],
      [
        "Colonialism occurred only in the Americas.",
        "It occurred on several continents.",
      ],
    ],
    "A",
    "Imperialism is a wider term for extending power over others, by force, trade, or influence. Colonialism is one form, in which the power takes over the land itself.",
    "Which one is wider? Which one involves moving in?",
  ),
  question(
    "after",
    5,
    "hard",
    "A people in one region of a state vote to form their own country. The government says that the vote has no legal force. Which two ideas are in conflict?",
    [
      ["Self-determination and state sovereignty", null],
      [
        "Territoriality and cultural diffusion",
        "Diffusion concerns the spread of ideas and things.",
      ],
      [
        "Democracy and hereditary monarchy",
        "The information provided does not indicate how the state is ruled.",
      ],
      ["Colonialism and economic imperialism", "No outside power is involved."],
    ],
    "C",
    "The people claim a right to choose their own government. The state claims a right to control all of its territory.",
    "What does each side claim to have a right to?",
  ),
]);
