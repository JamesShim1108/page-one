import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const ro = stimulus(excerpts.redRose);
const mk = stimulus(excerpts.manKilled);

export const bank = build("5.2", [
  question(
    "over",
    5,
    "easy",
    "What is hyperbole?",
    [
      [
        "a comparison that uses the word “like” or “as”",
        "A simile does this without exaggerating.",
      ],
      ["exaggeration that is not meant to be believed word for word", null],
      ["a word that sounds like the thing it names", "This is another device."],
      [
        "a statement that makes something seem smaller than it really is",
        "This is understatement, its opposite.",
      ],
    ],
    "A",
    "“I have told you a million times.” Nobody counts. The number shows how the speaker feels.",
    "Is the speaker lying, or showing you something?",
  ),
  question(
    "over",
    5,
    "easy",
    "How long does the speaker of “A Red, Red Rose” say that he will love?",
    [
      ["until the end of the month of June", "June is when the rose opens."],
      [
        "until the melody has been played to the end",
        "The melody describes his love now.",
      ],
      ["until he has walked ten thousand miles", "This is how far he would come back."],
      ["until the seas run dry and the rocks melt", null],
    ],
    "C",
    "“Till a' the seas gang dry” means “till all the seas go dry.” It is a way of saying “always.”",
    "When will the seas be dry?",
    ro,
  ),
  question(
    "under",
    5,
    "easy",
    "Which words does the soldier use to describe war at the end of the poem?",
    [
      ["“quaint and curious”", null],
      ["“right many a nipperkin”", "This is about drinks."],
      ["“clear enough”", "This is about his reason for shooting."],
      ["“face to face”", "This tells where the men stood."],
    ],
    "D",
    "These are words for an old teacup or a strange custom. They are far too small for what he has just told us.",
    "Look at the first line of the last stanza.",
    mk,
  ),
  question(
    "under",
    5,
    "medium",
    "What is the effect of calling war “quaint and curious”?",
    [
      [
        "It proves that the soldier thinks that war is a pleasant way to see the world.",
        "He has just told us that he killed a man for no reason that he can find.",
      ],
      [
        "It shows that he has read a great many books about the history of war.",
        "He speaks like a man who has not.",
      ],
      [
        "The words are so much too small that we feel the size of what he is not saying.",
        null,
      ],
      [
        "It shows that the war took place such a long time ago that he has forgotten it.",
        "He remembers it in detail.",
      ],
    ],
    "B",
    "This is understatement. He has come to the edge of something terrible, and he offers us a teacup.",
    "What word would you have expected here?",
    mk,
  ),
  question(
    "over",
    5,
    "medium",
    "The speaker compares his love first to a rose and then to seas and rocks. Why might he need the second kind of comparison?",
    [
      [
        "because roses do not grow near the sea or among the rocks",
        "Where roses grow is not the point.",
      ],
      [
        "because the woman has told him that she does not like flowers",
        "She does not speak in the poem.",
      ],
      [
        "because he wants to show how much he knows about nature",
        "The poem is about love and not about knowledge.",
      ],
      ["because a rose that is “newly sprung in June” will be gone by August", null],
    ],
    "A",
    "The rose gives us freshness and beauty, but it does not last. The exaggeration mends what the first comparison left weak.",
    "What is wrong with a rose, if you want to say “forever”?",
    ro,
  ),
  question(
    "word",
    5,
    "medium",
    "“I shot him dead because— / Because he was my foe, / Just so: my foe of course he was.” What do the repeated words suggest?",
    [
      [
        "that he wants the listener to learn an important rule by heart",
        "He is not teaching a rule.",
      ],
      [
        "that he is looking for a reason and does not quite believe the one he finds",
        null,
      ],
      ["that he is showing off how well he can shoot", "He takes no pride in it."],
      [
        "that he hated the other man and is still angry with him",
        "He would gladly have bought him a drink.",
      ],
    ],
    "A",
    "The first “because” hangs at the end of a line with nothing after it. When the answer comes, he has to say it twice.",
    "What happens after the first “because”?",
    mk,
  ),
  question(
    "word",
    5,
    "medium",
    "In a poem, a gardener says, “I have buried so many things here.” Which reading takes account of the word “buried” best?",
    [
      [
        "She is a poor gardener, since nothing that she plants will grow.",
        "The word does not tell us this.",
      ],
      [
        "She has hidden stolen money in the garden and has come to find it.",
        "Nothing points to money.",
      ],
      ["She has planted bulbs, and she may also be thinking of losses.", null],
      [
        "She has planted bulbs, and the word has no other meaning.",
        "This gives up the second meaning.",
      ],
    ],
    "D",
    "“Buried” belongs to gardens and to graves. A poet who chooses it probably wants both.",
    "Where else do people bury things?",
  ),
  question(
    "under",
    5,
    "medium",
    "The soldier uses the everyday words of a man in a bar: “nipperkin,” “traps,” “fellow.” How do these words affect the poem?",
    [
      ["They remind us that the two men would have got along.", null],
      [
        "They make the poem hard to follow, so that we lose interest in him.",
        "They make him easy to picture.",
      ],
      [
        "They show that he is not telling the truth about what happened.",
        "He is painfully honest.",
      ],
      [
        "They show that the poet looks down on ordinary soldiers.",
        "The poem is on the soldier’s side.",
      ],
    ],
    "B",
    "The bar is where he should have met this man. The language keeps the other story, the one that did not happen, in front of us.",
    "Where would you expect to hear these words?",
    mk,
  ),
  question(
    "word",
    5,
    "hard",
    "“That’s clear enough; although” is how a stanza ends. Why is “although” placed there?",
    [
      [
        "to show that the poet needed a word to rhyme with “foe”",
        "It does rhyme, but this is not all that it does.",
      ],
      ["to leave him standing on his doubt for a moment before he goes on", null],
      [
        "to show that the speaker has been interrupted by someone in the bar",
        "No one interrupts him.",
      ],
      [
        "to show that the speaker has remembered another reason to hate the man",
        "What comes next makes the man less hateful.",
      ],
    ],
    "A",
    "He says that the matter is clear, and the next word takes it back. The white space after “although” is the longest silence in the poem.",
    "What happens to “clear enough” when “although” arrives?",
    mk,
  ),
  question(
    "over",
    7,
    "hard",
    "Which sentence of commentary on “A Red, Red Rose” is the most useful?",
    [
      [
        "Burns uses hyperbole, which is an exaggeration that is not meant to be taken literally.",
        "This defines the term and says nothing about the poem.",
      ],
      [
        "Burns says that he will love her until the seas go dry, which is a very long time.",
        "This only explains the line.",
      ],
      [
        "Burns uses hyperbole, and so we can tell that the speaker is exaggerating his love.",
        "This would mean that he loves her less, which misses the point.",
      ],
      [
        "By promising to outlast the rocks, the speaker admits that love is usually shorter than a stone.",
        null,
      ],
    ],
    "A",
    "It asks why anyone would need to say such a thing. People promise “forever” when they know about “a while.”",
    "Which one tells you something about love, and not only about the word “hyperbole”?",
    ro,
  ),
]);
