import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const w = stimulus(excerpts.wallpaperJohn);

export const bank = build("7.4", [
  question(
    "versions",
    4,
    "easy",
    "What does John believe about his wife?",
    [
      [
        "that she is very ill and may not live until the end of the summer",
        "He says that there is nothing the matter.",
      ],
      ["that there is nothing really the matter with her", null],
      [
        "that she ought to spend more time with her friends and her writing",
        "He has forbidden her to work.",
      ],
      [
        "that she has been hiding a secret from him for many years",
        "She has a secret, but he does not suspect it.",
      ],
    ],
    "A",
    "He “assures friends and relatives that there is really nothing the matter with one but temporary nervous depression.”",
    "What does he tell friends and relatives?",
    w,
  ),
  question(
    "versions",
    4,
    "easy",
    "What does the narrator herself think would do her good?",
    [
      ["complete rest, and as much air as she can get", "This is what John orders."],
      [
        "a longer journey, to a warm place beside the sea",
        "She does not mention the sea.",
      ],
      [
        "more tonics, and a stronger kind of medicine",
        "She speaks of these without much faith.",
      ],
      ["work that suits her, with some excitement and change", null],
    ],
    "A",
    "“Personally, I believe that congenial work, with excitement and change, would do me good.”",
    "Look for the sentences that begin with “Personally.”",
    w,
  ),
  question(
    "hidden",
    4,
    "easy",
    "Whom does the narrator tell that she disagrees with her doctors?",
    [
      ["nobody, except the paper on which she is writing", null],
      ["her brother, who is also a physician", "He “says the same thing” as John."],
      ["her husband, while the two of them are at dinner", "She hides it from him."],
      ["the friends who come to visit her every week", "No visitors are mentioned."],
    ],
    "B",
    "“I would not say it to a living soul, of course, but this is dead paper and a great relief to my mind.”",
    "What does she call the paper?",
    w,
  ),
  question(
    "hidden",
    4,
    "medium",
    "What can this narrator tell us that John could not?",
    [
      ["the correct medical name for her illness", "She does not claim to know it."],
      ["the price that was paid for the house", "She does not know this either."],
      ["what it is like to be told that she is not ill", null],
      [
        "the reason why the house has stood empty for so long",
        "She only wonders about it.",
      ],
    ],
    "D",
    "John could give us a chart. She gives us the inside of the room. A story told only by John would have no story in it.",
    "What does she know that he does not even know is there?",
    w,
  ),
  question(
    "versions",
    4,
    "medium",
    "“John laughs at me, of course, but one expects that in marriage.” How might a reader and the narrator understand this sentence differently?",
    [
      [
        "Both would think that John is a cruel man who hates his wife.",
        "Neither one has to think so.",
      ],
      [
        "Both would think that it is a good joke about married life.",
        "A reader may not find it funny.",
      ],
      [
        "The narrator is sad about it, and the reader is likely to be amused.",
        "It is closer to the other way around.",
      ],
      [
        "She passes over it as something normal, and the reader stops and wonders whether it should be.",
        null,
      ],
    ],
    "A",
    "“Of course” and “one expects” ask us not to notice. This is usually a reason to look again.",
    "What do the words “of course” try to do?",
    w,
  ),
  question(
    "doubt",
    4,
    "medium",
    "“But what is one to do?” She asks this question, or one like it, three times. What does the repetition show?",
    [
      ["that she has forgotten that she asked it before", "The repeating is the point."],
      ["that she sees the trap, and politely shuts it on herself each time", null],
      [
        "that she is about to run away from the house without telling John",
        "She makes no such plan.",
      ],
      [
        "that she expects the reader to write back with advice",
        "She calls it “dead paper.”",
      ],
    ],
    "A",
    "She uses “one” and not “I,” as if it were somebody else’s trouble. The question sounds calm. By the third time, it does not.",
    "Does she ever answer it?",
    w,
  ),
  question(
    "doubt",
    4,
    "medium",
    "The narrator says that John “is very careful and loving, and hardly lets me stir without special direction.” What is the effect of joining these two ideas with “and”?",
    [
      [
        "It proves that he does not love her at all.",
        "The sentence is not proof of this.",
      ],
      ["It shows that she has made a mistake in grammar.", "The grammar is correct."],
      ["It lets us hear that his care and his control have become the same thing.", null],
      [
        "It tells us that she wants him to be stricter with her.",
        "She feels “ungrateful,” and she does not ask for more.",
      ],
    ],
    "A",
    "She offers the second half as an example of the first. We may think that it is an example of something else.",
    "Would you have written “and,” or “but”?",
    w,
  ),
  question(
    "doubt",
    4,
    "medium",
    "In a novel, two sisters describe the same dinner. One says that nobody spoke. The other says that they talked for hours. What is the best way to read this?",
    [
      [
        "Each account tells us something about the dinner and something about the sister.",
        null,
      ],
      [
        "The author has made an error that should have been corrected.",
        "It is much more likely to be on purpose.",
      ],
      [
        "Neither of them can be trusted about this dinner or about anything else in the novel.",
        "This goes too far.",
      ],
      [
        "One of them must be lying, and we have to find out which.",
        "Neither of them has to be lying.",
      ],
    ],
    "D",
    "Perhaps one of them did all of the talking. The disagreement is not a problem to be solved. It is information.",
    "What kind of talk might one of them not count as talk?",
  ),
  question(
    "hidden",
    4,
    "hard",
    "John “scoffs openly at any talk of things not to be felt and seen and put down in figures.” Why is this detail important to our judgment of the two accounts?",
    [
      [
        "It shows that John is a good scientist, and so his account must be the right one.",
        "A scientist may miss what he does not look for.",
      ],
      ["It tells us beforehand what John will not be able to see.", null],
      [
        "It shows that the narrator is afraid of numbers and does not understand them.",
        "It is John, and not she, who puts his faith in numbers.",
      ],
      [
        "It shows that the house is really haunted, although John denies it.",
        "The passage leaves this open.",
      ],
    ],
    "A",
    "Her trouble cannot be “put down in figures.” A man who counts only what can be counted will report that there is nothing there.",
    "What sort of illness cannot be put down in figures?",
    w,
  ),
  question(
    "doubt",
    7,
    "hard",
    "Which sentence handles the question of reliability best?",
    [
      [
        "The narrator is unreliable, because she is ill, and so we cannot believe anything she says.",
        "This is John’s argument, and the story asks us to doubt it.",
      ],
      [
        "The narrator is reliable, because she is the main character and tells the story in her own words.",
        "Being the main character does not make her reliable.",
      ],
      [
        "We cannot know who is right, because the story was written more than a hundred years ago.",
        "The age of the story is not the reason.",
      ],
      [
        "She may not be a reliable witness to the wallpaper, but she is an excellent one to her marriage.",
        null,
      ],
    ],
    "A",
    "It asks what she can be trusted about, and gives two different answers.",
    "Which one says more than yes or no?",
    w,
  ),
]);
