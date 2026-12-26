import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const b = stimulus(excerpts.boatOpening);
const t = stimulus(excerpts.boatTower);

export const bank = build("7.3", [
  question(
    "pace",
    3,
    "easy",
    "What is pacing in a story?",
    [
      [
        "the number of pages in each of its chapters",
        "Length and pace are not the same.",
      ],
      ["how fast or slowly time seems to pass for the reader", null],
      [
        "the distance that the characters walk or ride each day",
        "This is a fact about the plot.",
      ],
      ["the year in which the events take place", "This is part of the setting."],
    ],
    "A",
    "Ten years can pass in a sentence, and one minute can fill five pages. The writer chooses.",
    "When does a minute feel long?",
  ),
  question(
    "pace",
    3,
    "easy",
    "What are the men in the boat looking at?",
    [
      [
        "the sky, in which a storm is gathering",
        "“None of them knew the colour of the sky.”",
      ],
      ["the shore, where a crowd is waiting for them", "No shore is in sight here."],
      ["one another, because they have begun to argue", "No argument is described."],
      ["the waves that are coming toward them", null],
    ],
    "A",
    "Their eyes “were fastened upon the waves.” They know the colors of the sea in detail, and they have not looked up.",
    "Read the first two sentences.",
    b,
  ),
  question(
    "people",
    2,
    "easy",
    "What does the first sentence tell us about the men?",
    [
      ["that they are too busy staying alive to look up", null],
      [
        "that they are sailing at night, without a lamp",
        "They can see the colors of the sea.",
      ],
      [
        "that they have never been out on the ocean before",
        "At least two of them are sailors.",
      ],
      ["that they are blind and must be led by others", "They see the waves very well."],
    ],
    "D",
    "It gives us a fact about the sky by telling us that nobody had noticed it. This is setting and character in nine words.",
    "Why would anyone not know the color of the sky?",
    b,
  ),
  question(
    "people",
    2,
    "medium",
    "“Many a man ought to have a bath-tub larger than the boat which here rode upon the sea.” What is the effect of this comparison?",
    [
      [
        "It shows that the men are glad to have a chance to wash.",
        "They are not thinking about washing.",
      ],
      [
        "It shows that the men have brought too many things with them.",
        "The passage does not say so.",
      ],
      [
        "It sets a safe and homely thing beside the ocean, so that the boat seems absurdly small.",
        null,
      ],
      [
        "It makes the reader feel that the men are not in any real danger.",
        "The joke makes the danger sharper.",
      ],
    ],
    "A",
    "The bathtub is funny for a second. Then we see the water on the wrong side of it.",
    "Where is the water in a bathtub? Where is it here?",
    b,
  ),
  question(
    "pace",
    3,
    "medium",
    "“A singular disadvantage of the sea lies in the fact that after successfully surmounting one wave you discover that there is another behind it.” How does this sentence affect the pace?",
    [
      [
        "It hurries the reader toward the moment, not far off, when the men will at last be rescued.",
        "No rescue is in view.",
      ],
      [
        "It stops the story so that the narrator can explain how waves are made.",
        "It is not a lesson.",
      ],
      [
        "It takes the reader back to a time before the men were in the boat.",
        "It stays in the present.",
      ],
      [
        "It makes time seem to repeat, since each success leads only to the same task again.",
        null,
      ],
    ],
    "A",
    "There is no progress on the sea, only the next wave. The dry, polite language makes it funnier and more exhausting.",
    "What do the men get as a reward for passing a wave?",
    b,
  ),
  question(
    "shift",
    2,
    "medium",
    "The men are now close to the shore, and the correspondent sees a tall wind-tower. What does he compare it to?",
    [
      [
        "a friend who has come to the beach to help them",
        "The tower has its back to them.",
      ],
      ["a giant who has turned his back on some ants", null],
      [
        "a clock that shows how little time they have left",
        "This is not in the passage.",
      ],
      ["a prison from which nobody has ever escaped", "This is not in the passage."],
    ],
    "C",
    "The men are the ants. The tower is the first thing made by people that they have seen up close, and it is not looking at them.",
    "Who are the ants?",
    t,
  ),
  question(
    "shift",
    2,
    "medium",
    "In the opening, the waves seemed “barbarously abrupt and tall,” as if they were enemies. By the end, nature seems “flatly indifferent.” How does this change the setting?",
    [
      [
        "The sea has become calm, and so the men are out of danger.",
        "They are about to go through the surf.",
      ],
      [
        "The men have left the sea and have come to a new place.",
        "They are still in the boat.",
      ],
      [
        "The same sea stops being an enemy and becomes something that does not know they are there.",
        null,
      ],
      [
        "The narrator has forgotten how he described the sea before.",
        "The change is on purpose.",
      ],
    ],
    "A",
    "An enemy at least cares about you. For the correspondent, it is harder to face a world that is not even against him.",
    "Which would you rather have, an enemy or nobody?",
    t,
  ),
  question(
    "people",
    2,
    "medium",
    "What does the detail of the “six inches of gunwale” that separated the cook from the ocean do?",
    [
      ["It measures how little there is between a man and his death.", null],
      [
        "It shows that the cook is the bravest of the four men.",
        "No such comparison is made.",
      ],
      [
        "It proves that the boat will certainly sink before the end.",
        "It suggests danger and proves nothing.",
      ],
      [
        "It gives the exact size of the boat, for readers who like facts.",
        "The number has a use beyond the fact.",
      ],
    ],
    "D",
    "Large words such as “danger” and “death” are not used. Six inches is enough.",
    "How long is six inches? What is on the other side of it?",
    b,
  ),
  question(
    "shift",
    2,
    "hard",
    "“She did not seem cruel to him then, nor beneficent, nor treacherous, nor wise. But she was indifferent, flatly indifferent.” Why does the sentence go through so many words before it reaches “indifferent”?",
    [
      [
        "The narrator cannot decide which of the words is the right one.",
        "He is quite definite.",
      ],
      [
        "It takes away, one by one, every way of making nature into a person who might answer.",
        null,
      ],
      [
        "The narrator wants to show how many words he knows for nature.",
        "This misses the feeling.",
      ],
      [
        "The narrator believes that nature is all of these things at once.",
        "He says that it is none of them.",
      ],
    ],
    "C",
    "Cruel, kind, false, and wise are all things that a person can be. When they are gone, there is no one there.",
    "What do “cruel” and “wise” have in common that “indifferent” does not?",
    t,
  ),
  question(
    "pace",
    7,
    "hard",
    "Which sentence connects setting, pace, and meaning best?",
    [
      [
        "Crane describes the setting in detail, which slows down the pace and creates suspense.",
        "These are general words that would fit many stories.",
      ],
      [
        "The story takes place on the ocean, and this is why the pace is slow and the mood is tense.",
        "An ocean does not have to be slow or tense.",
      ],
      [
        "The setting of the story is a small boat, and the pacing of the story is effective.",
        "This names two things and says nothing about them.",
      ],
      [
        "Because every wave is “just as important” as the last, the men can never finish anything, and staying alive becomes a kind of work.",
        null,
      ],
    ],
    "C",
    "It quotes three words, says what they do to time, and says what this means for the men.",
    "Which one has an idea that you could argue about?",
    b,
  ),
]);
