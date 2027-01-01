import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const street = stimulus(excerpts.arabyStreet);
const market = stimulus(excerpts.arabyMarket);
const benches = stimulus(excerpts.brillBenches);
const end = stimulus(excerpts.brillEnd);

export const bank = build("1.2", [
  question(
    "time-and-place",
    2,
    "easy",
    "Which detail reveals the most about the customs of a setting?",
    [
      ["Rain had fallen since noon.", "This describes the weather."],
      ["The road ran beside a river.", "This describes the place."],
      ["No one sat until the grandfather had sat.", null],
      ["The clock in the hall was always ten minutes slow.", "This describes an object."],
    ],
    "A",
    "It shows a rule about age and respect that everyone follows.",
    "Identify something that people do because it is expected.",
  ),
  question(
    "read-details",
    2,
    "easy",
    "Which words from the passage best show that the house feels lifeless?",
    [
      ["“musty” and “useless”", null],
      [
        "“quiet” and “square”",
        "These are too neutral to show that the house is lifeless.",
      ],
      ["“boys” and “free”", "These suggest noise and energy outside."],
      ["“decent” and “lives”", "These describe what the houses are proud of."],
    ],
    "B",
    "One describes air that has not moved, and the other describes papers that nobody needs.",
    "Find words that would fit a closed box.",
    street,
  ),
  question(
    "setting-and-self",
    2,
    "easy",
    "Why does the narrator describe the market as “hostile to romance”?",
    [
      [
        "The people there have insulted the girl he loves.",
        "The curses are not about her.",
      ],
      [
        "The shops there do not sell any gifts for her.",
        "He does not look for a gift here.",
      ],
      ["His aunt has told him to stop thinking of her.", "His aunt says nothing."],
      ["It is loud, crowded, and rough.", null],
    ],
    "A",
    "Drunken men, curses, and barrels of pigs’ cheeks do not suit a love story.",
    "List what he sees and hears.",
    market,
  ),
  question(
    "read-details",
    5,
    "medium",
    "What is the effect of saying that the houses “gazed at one another with brown imperturbable faces”?",
    [
      [
        "It shows that the narrator is afraid of ghosts.",
        "The tone is dull rather than frightening.",
      ],
      ["It makes the street seem respectable, watchful, and dull.", null],
      [
        "It shows that the houses are all being painted.",
        "“Brown” is their usual color.",
      ],
      [
        "It makes the neighbors seem friendly and full of fun.",
        "“Imperturbable” faces do not laugh.",
      ],
    ],
    "D",
    "The houses act like neighbors who watch and are never moved by anything.",
    "Joyce gives the houses faces. Determine what expression is on them.",
    street,
  ),
  question(
    "setting-and-self",
    2,
    "medium",
    "Which idea does the setting suggest about the boy’s life?",
    [
      ["He is shut in, with few ways out.", null],
      ["He is spoiled and has too many toys.", "No toys are mentioned."],
      ["He is in danger from the neighbors.", "They are dull rather than threatening."],
      ["He is about to move to a better street.", "Nothing suggests a move."],
    ],
    "C",
    "The street is a dead end, one house is empty, and the air is “long enclosed.”",
    "Identify what “blind,” “detached,” and “enclosed” have in common.",
    street,
  ),
  question(
    "setting-and-self",
    2,
    "medium",
    "What does the contrast between the market and the “chalice” show?",
    [
      [
        "The boy is carrying a cup to church for his aunt.",
        "The cup is imagined. He is carrying parcels.",
      ],
      ["The market used to be a church long ago.", "Nothing suggests this."],
      ["The boy sees himself as the hero of a holy quest.", null],
      [
        "The boy is ashamed of having to carry parcels.",
        "He turns the errand into an adventure.",
      ],
    ],
    "D",
    "He is carrying groceries, and he imagines something sacred that he must guard from “foes.”",
    "Compare what is in his arms with what is in his mind.",
    market,
  ),
  question(
    "read-details",
    2,
    "medium",
    "What does Miss Brill’s comparison of the old people’s homes to “cupboards” suggest?",
    [
      ["The people build furniture for a living.", "This takes the image literally."],
      [
        "The people have a great deal to store.",
        "The image concerns them rather than their things.",
      ],
      [
        "The people are visiting from another country.",
        "She sees the same ones each Sunday.",
      ],
      ["The people seem shut away and forgotten.", null],
    ],
    "A",
    "A cupboard is small, dark, and closed, and it is a place for things that are not in use.",
    "Determine what is kept in a cupboard, and for how long.",
    benches,
  ),
  question(
    "setting-and-self",
    2,
    "hard",
    "Earlier in the story, Miss Brill thinks that the old people in the gardens must live in “cupboards.” What is the effect of calling her own room “like a cupboard” at the end?",
    [
      [
        "It shows that she has moved to a smaller home since the morning.",
        "It is the room that she has always had.",
      ],
      ["It shows that she is one of the people she had pitied.", null],
      [
        "It shows that she wants to invite the old people home.",
        "She is alone and hiding.",
      ],
      [
        "It shows that the narrator has made a mistake.",
        "The repeated word is deliberate.",
      ],
    ],
    "D",
    "The word returns, and this time it is about her. The distance that she kept from the others is gone.",
    "When a word comes back, ask what has changed since the first time.",
    end,
  ),
  question(
    "read-details",
    7,
    "hard",
    "Which sentence best analyzes the setting of the passage?",
    [
      [
        "The story takes place on North Richmond Street in Dublin.",
        "This is a fact with no interpretation.",
      ],
      [
        "Joyce uses a lot of imagery to describe the street and house.",
        "This names a tool and does not say what it does.",
      ],
      ["Images of closed spaces make the street feel like a trap for the boy.", null],
      [
        "The street sounds like a sad place, and I would not live there.",
        "This gives a personal reaction.",
      ],
    ],
    "B",
    "It names a pattern in the details and says what the pattern means for the character.",
    "Identify a pattern and an effect in the same sentence.",
    street,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "time-and-place",
    2,
    "medium",
    "A story says, “In that town, a widow did not speak first at dinner.” Which part of the setting does this sentence reveal?",
    [
      [
        "The time: when the dinner takes place",
        "The sentence gives no date, season, or hour.",
      ],
      [
        "The place: what the dining room looks like",
        "The sentence describes no room or object.",
      ],
      ["The society: what people there expect of a widow", null],
      [
        "The plot: what the widow does next",
        "The sentence states a custom. It does not tell an event.",
      ],
    ],
    "A",
    "Setting includes customs, such as who may speak and when.",
    "Ask whether the sentence describes a place, a time, or a rule that people live by.",
    { bookOnly: true },
  ),
]);
