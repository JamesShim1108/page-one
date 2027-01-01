import { bank as build, question } from "../../../kit.js";

export const bank = build("3.7", [
  question(
    "two-kinds",
    1,
    "easy",
    "Which is a universalizing religion?",
    [
      ["Hinduism", "It is an ethnic religion."],
      ["Judaism", "It is an ethnic religion."],
      ["Islam", null],
      ["Shinto", "It is tied to Japan."],
    ],
    "A",
    "It is open to all people and seeks converts.",
    "Which one is found among many peoples on several continents?",
  ),
  question(
    "hearths",
    1,
    "easy",
    "Where did Buddhism begin?",
    [
      ["South Asia", null],
      ["Arabia", "This is the hearth of Islam."],
      ["Japan", "Buddhism reached Japan later."],
      ["Greece", "No major world religion of today began there."],
    ],
    "C",
    "It began on the Ganges plain, though few people in India follow it now.",
    "It has the same home region as Hinduism.",
  ),
  question(
    "language-tree",
    1,
    "easy",
    "What is a language family?",
    [
      ["A group of people who speak at home", "This is a household."],
      [
        "Languages spoken in one country",
        "One country may have languages from many families.",
      ],
      ["The words that are used for relatives", "This is part of a vocabulary."],
      ["Languages that come from one older language", null],
    ],
    "B",
    "Hindi and English both belong to Indo-European.",
    "Languages can have ancestors, as people do.",
  ),
  question(
    "two-kinds",
    1,
    "medium",
    "How do ethnic religions usually reach new regions?",
    [
      ["Missionaries preach to strangers.", "Most ethnic religions do not send them."],
      ["Members migrate and bring the faith along.", null],
      [
        "Rulers order other nations to join.",
        "This would be a way to spread a universalizing religion.",
      ],
      [
        "Radio programs invite listeners to convert.",
        "Ethnic religions seldom seek converts.",
      ],
    ],
    "A",
    "This is relocation diffusion.",
    "If they do not seek converts, who carries the religion?",
  ),
  question(
    "language-tree",
    2,
    "medium",
    "English and Hindi share similar words for “mother,” “three,” and “name.” What best explains this?",
    [
      ["Both languages come from the same distant ancestor.", null],
      [
        "English speakers invented Hindi.",
        "Hindi is far older than British rule in India.",
      ],
      ["All languages use the same words for these things.", "Many do not."],
      [
        "The words were borrowed through the internet.",
        "The likeness is thousands of years old.",
      ],
    ],
    "C",
    "They are in different branches of the Indo-European family.",
    "Basic words are seldom borrowed.",
  ),
  question(
    "hearths",
    1,
    "medium",
    "Which pair correctly matches a religion with a way that it spread?",
    [
      [
        "Judaism, by missionaries sent to every continent",
        "It spread mainly through the diaspora.",
      ],
      ["Hinduism, by Arab traders on the coast of Africa", "Those traders spread Islam."],
      ["Buddhism, along the Silk Road into East Asia", null],
      [
        "Islam, by Spanish priests in South America",
        "Those priests spread Christianity.",
      ],
    ],
    "D",
    "Merchants and monks carried it from India through Central Asia to China.",
    "Which route links South Asia with East Asia?",
  ),
  question(
    "two-kinds",
    2,
    "hard",
    "Two maps show religions A and B. A covers parts of every continent. B is dense in one country, with small groups in cities abroad. Which of the following conclusions is best?",
    [
      [
        "A is older than B, because it has had more time to spread.",
        "Age does not decide this. Hinduism is older than Islam.",
      ],
      [
        "B has fewer members than A, because its map is smaller.",
        "A dense country can hold a billion people.",
      ],
      [
        "A is ethnic and has spread by trade, and B is universalizing.",
        "The labels are reversed.",
      ],
      ["A is probably universalizing, and B is probably ethnic.", null],
    ],
    "B",
    "The wide spread of A fits a religion that seeks converts. The small groups of B abroad fit migrants.",
    "What would carry B to a few distant cities?",
  ),
  question(
    "language-tree",
    1,
    "hard",
    "French has given English thousands of words. Why do linguists still place English in the Germanic branch?",
    [
      [
        "French words are too few to matter in daily speech.",
        "There are a great many of them.",
      ],
      ["Its grammar and basic words are Germanic.", null],
      ["French is a Germanic language as well.", "It is a Romance language."],
      [
        "England is closer to Germany than it is to France.",
        "It is closer to France, and distance does not decide a branch.",
      ],
    ],
    "A",
    "Words such as “house,” “bread,” and “is” are Germanic. Borrowed words do not change where a language came from.",
    "Is a family defined by ancestors or by borrowing?",
  ),
]);
