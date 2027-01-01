import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const d = stimulus(excerpts.deadSnow);
const t = stimulus(excerpts.boatTower);

export const bank = build("7.5", [
  question(
    "motif",
    5,
    "easy",
    "What is a motif?",
    [
      ["the reason why a character in a story commits a crime", "This is a motive."],
      ["an image, an object, or an idea that keeps coming back", null],
      ["the lesson that a story teaches its readers at the end", "This is a moral."],
      ["the main character in a series of stories", "This is a protagonist."],
    ],
    "A",
    "One rainstorm is weather. If it rains every time somebody tells a lie, it is a motif.",
    "What keeps returning?",
  ),
  question(
    "motif",
    5,
    "easy",
    "Which word appears again and again in the passage from “The Dead”?",
    [
      ["“journey”", "He sets out on one, and the word is not repeated."],
      ["“lamplight”", "It belongs to the opening scene and does not come back."],
      ["“churchyard”", "It names one of the many places that the snow reaches."],
      ["“falling”", null],
    ],
    "C",
    "Snow is “falling” on the plain, the hills, the bog, and the waves. The word itself falls through the paragraph.",
    "Count the word that describes what the snow is doing.",
    d,
  ),
  question(
    "place",
    5,
    "easy",
    "Where does the snow fall in this passage?",
    [
      ["on the whole of Ireland, and in the end on the whole universe", null],
      [
        "only on the lonely churchyard where Michael Furey is buried",
        "This is one of many places.",
      ],
      [
        "only on the street outside the window of the hotel",
        "It begins there and goes much farther.",
      ],
      [
        "on every part of Ireland except the churchyard on the hill",
        "The churchyard is named.",
      ],
    ],
    "C",
    "The paragraph moves outward from a window to the lamplight, the plain, the river, and a grave, and then to “all the living and the dead.”",
    "Follow the place names, and then read the last sentence.",
    d,
  ),
  question(
    "motif",
    5,
    "medium",
    "“Falling faintly through the universe and faintly falling”: what does Joyce do with these words, and why?",
    [
      [
        "He makes a mistake by using the same two words twice.",
        "The repetition is made with great care.",
      ],
      [
        "He makes a joke about how slowly the snow is coming down.",
        "The tone is not comic.",
      ],
      [
        "He turns the phrase around, so that the sentence drifts and settles as the snow does.",
        null,
      ],
      [
        "He gives two different facts, one about snow and one about space.",
        "The two phrases mean the same.",
      ],
    ],
    "A",
    "The order is reversed, and the sounds are soft and alike. By the end, we are hardly reading for information.",
    "Read it aloud. What does your voice do?",
    d,
  ),
  question(
    "place",
    5,
    "medium",
    "The snow falls “upon all the living and the dead.” What idea does the snow help to express?",
    [
      [
        "that winter is the best season of the year for people who live in Ireland",
        "The passage makes no such judgment.",
      ],
      [
        "that people who have died are soon forgotten by everyone",
        "Michael Furey has not been forgotten.",
      ],
      [
        "that Gabriel will be delayed on his journey to the west",
        "He may be, but this is not what the image is about.",
      ],
      ["that the line between the living and the dead is not as firm as we think", null],
    ],
    "A",
    "Snow covers a road and a grave in the same way. It makes one country of them.",
    "What does snow do to the edges of things?",
    d,
  ),
  question(
    "choose",
    6,
    "medium",
    "The tower is compared to a giant with “its back to the plight of the ants.” Why is it important that the giant has turned its back?",
    [
      ["It shows that the giant is afraid of the ants.", "A giant has no reason to be."],
      ["It means that the men’s trouble is not even being watched.", null],
      [
        "It shows that the giant is asleep and will soon wake up.",
        "Nothing suggests sleep.",
      ],
      [
        "It shows that the giant is angry and is about to attack them.",
        "Then it would face them.",
      ],
    ],
    "A",
    "The trait that matters is not size. It is attention. A giant who looked at them would be frightening, and this one is worse.",
    "What does it mean when someone turns his back on you?",
    t,
  ),
  question(
    "choose",
    6,
    "medium",
    "A writer says of a banker, “He clicked shut.” What does this do?",
    [
      ["It gives a thing the qualities of a person.", "It goes the other way."],
      [
        "It tells us that the banker has closed the door of the bank at the end of the day.",
        "He himself is what shuts.",
      ],
      ["It gives a person the qualities of a thing, such as a lock or a purse.", null],
      ["It compares two things by using the word “like.”", "The word is not there."],
    ],
    "D",
    "This turns personification around. It indicates how the writer feels about the banker, and how he deals with other people.",
    "What clicks shut?",
  ),
  question(
    "choose",
    6,
    "medium",
    "Compare “Her voice was like a bell” with “Her voice was like a bell in an empty school.” What does the second one add?",
    [
      ["It adds a trait: a clear sound that nobody has come to hear.", null],
      [
        "It shows that she is a teacher in a small town.",
        "This takes the comparison literally.",
      ],
      [
        "It makes the simile too long to be of any use.",
        "The added words do all the work.",
      ],
      [
        "It adds nothing, because both of them compare her voice with a bell.",
        "The bell is not the same bell.",
      ],
    ],
    "D",
    "The first bell might be cheerful. The second is lonely. A simile depends on exactly which thing you pick.",
    "Who is listening to the second bell?",
  ),
  question(
    "place",
    5,
    "hard",
    "Many readers connect snow with death, and others with purity or peace. What is the best way to deal with this in an essay on the ending of “The Dead”?",
    [
      [
        "Choose death, because the title of the story is “The Dead.”",
        "The title is a clue rather than an answer.",
      ],
      [
        "Show how the passage keeps more than one in play, and say what they mean together.",
        null,
      ],
      [
        "Leave the snow out, because its meaning is not certain.",
        "The uncertainty is part of what makes it worth discussing.",
      ],
      [
        "List all of the meanings, so that the reader can choose one.",
        "A list is not an interpretation.",
      ],
    ],
    "A",
    "The snow is cold, and it is gentle. It lies on “crooked crosses,” and it falls “softly.” An essay can say what it is like for both to be true.",
    "Do the images ask you to choose?",
    d,
  ),
  question(
    "motif",
    7,
    "hard",
    "A student notices that windows appear five times in a story. What should the student do before writing about them?",
    [
      [
        "Count the doors as well, to see which are more common.",
        "A count will not give you a meaning.",
      ],
      [
        "Write one paragraph for each of the five windows.",
        "This makes a list rather than an argument.",
      ],
      [
        "Look up what windows symbolize, and use the first answer.",
        "This lets someone else read the story for you.",
      ],
      [
        "Ask who is standing at each window, what they want, and whether this changes.",
        null,
      ],
    ],
    "A",
    "A motif is interesting because it returns to a changed situation. The window is the same, and the person is not.",
    "What is different at the fifth window?",
  ),
]);
