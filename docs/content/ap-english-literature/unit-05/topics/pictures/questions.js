import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const au = stimulus(excerpts.toAutumn);
const rs = stimulus(excerpts.redRose);

export const bank = build("5.3", [
  question(
    "sense",
    5,
    "easy",
    "What is imagery?",
    [
      ["a set of pictures that are printed beside a poem", "Imagery is made of words."],
      ["language that appeals to the senses", null],
      ["a lesson that the poet wants the reader to learn", "This is closer to a moral."],
      ["the pattern that is made by the ends of the lines", "This is rhyme."],
    ],
    "A",
    "Imagery can be seen, but it can also be heard, touched, smelled, or tasted.",
    "Which part of your body is reading?",
  ),
  question(
    "sense",
    5,
    "easy",
    "Which sense does the last stanza of “To Autumn” appeal to most?",
    [
      [
        "taste, because the fruit has been gathered at last",
        "The fruit is in the first stanza.",
      ],
      [
        "touch, because the wind lifts the hair of autumn",
        "This is in the second stanza.",
      ],
      [
        "smell, because the poppies have made everyone sleepy",
        "This is in the second stanza.",
      ],
      ["hearing, because the stanza is full of small songs", null],
    ],
    "C",
    "Gnats mourn, lambs bleat, crickets sing, the redbreast whistles, and swallows twitter. The question that begins the stanza is about songs.",
    "List the verbs in the last stanza.",
    au,
  ),
  question(
    "sense",
    5,
    "easy",
    "In the second stanza, autumn is described as",
    [
      ["a person who is resting among the harvest", null],
      [
        "a painter who is busy at work on a picture of a field",
        "No painting is mentioned.",
      ],
      ["a storm that is coming over the hills", "There is no storm in the stanza."],
      [
        "a bird that is about to fly to the south",
        "The swallows come in the third stanza.",
      ],
    ],
    "C",
    "We find autumn “sitting careless on a granary floor,” asleep on a furrow, crossing a brook, and watching a cider press.",
    "What does autumn have in this stanza that a season does not have?",
    au,
  ),
  question(
    "gather",
    5,
    "medium",
    "“To load and bless,” “to bend,” “fill,” “swell,” “plump,” “o’er-brimm’d”: what do these words from the first stanza have in common?",
    [
      [
        "They all describe how hard the farmers have to work.",
        "No farmers appear in this stanza.",
      ],
      ["They all suggest that winter has already come.", "The stanza is still warm."],
      ["They all suggest a fullness that can hardly hold any more.", null],
      [
        "They all describe sounds that can be heard in an orchard at night.",
        "The stanza is quiet.",
      ],
    ],
    "D",
    "One such word would be a detail. Six of them make a pattern: the stanza is as full as the fruit.",
    "What would happen if you added one more apple?",
    au,
  ),
  question(
    "gather",
    5,
    "medium",
    "How do the images change from the first stanza to the third?",
    [
      ["from country to town", "The poem remains in the country."],
      ["from sadness to joy", "The first stanza is the happiest one."],
      [
        "from this year back to the year before it",
        "The poem moves forward rather than backward.",
      ],
      ["from ripening to harvest to evening", null],
    ],
    "A",
    "The poem never says that time is passing. The images do. In each stanza it is later in the day and later in the year.",
    "What is the light like in the last stanza?",
    au,
  ),
  question(
    "gather",
    5,
    "medium",
    "The bees “think warm days will never cease.” What does the word “think” do?",
    [
      [
        "It shows that the poet has made a study of how insects behave.",
        "This is not a poem about insects.",
      ],
      ["It lets us know something that the bees do not.", null],
      [
        "It proves that the summer will in fact go on for another year.",
        "“Think” suggests that they are wrong.",
      ],
      [
        "It shows that the bees are planning to leave the garden soon.",
        "They have no such plan.",
      ],
    ],
    "A",
    "We hear the mistake in “never.” The first stanza is all warmth, and one small word lets in the cold.",
    "Are the bees right?",
    au,
  ),
  question(
    "literal",
    5,
    "medium",
    "“While barred clouds bloom the soft-dying day, / And touch the stubble-plains with rosy hue.” How do these images treat the end of the day?",
    [
      [
        "They make it frightening, since the word “dying” is used.",
        "“Soft” and “rosy” make it gentle.",
      ],
      [
        "They make it dull, since the plains have nothing on them but stubble.",
        "The light turns the stubble pink.",
      ],
      ["They let it die and flower at the same time.", null],
      [
        "They make it noisy, since the clouds are said to be blooming.",
        "Blooming makes no noise.",
      ],
    ],
    "A",
    "“Bloom” is a word for spring, and “dying” is a word for the end. Keats puts them side by side so that the ending has a beauty of its own.",
    "Which two words pull against each other?",
    au,
  ),
  question(
    "literal",
    5,
    "medium",
    "In a poem about a hospital, the only color that is named is the yellow of a daffodil in a paper cup. What is the best way to think about this image?",
    [
      ["It is a real flower, and it carries all of the life in the room.", null],
      [
        "It must be a symbol of cowardice, since yellow always is.",
        "Symbols do not work like a code.",
      ],
      [
        "It is a mistake, since hospitals have many other colors.",
        "The poet has chosen what to show.",
      ],
      [
        "It is literal, so it has no further meaning.",
        "A literal image can still mean a great deal.",
      ],
    ],
    "C",
    "An image can be a thing and more than a thing. The cup is paper, the room is colorless, and so the yellow has a great deal to do.",
    "What would the room be like without it?",
  ),
  question(
    "gather",
    5,
    "hard",
    "“Where are the songs of Spring? Ay, where are they? / Think not of them, thou hast thy music too.” How do these lines prepare us for the images that follow?",
    [
      [
        "They tell us that the rest of the poem will be about the spring.",
        "He says not to think of it.",
      ],
      [
        "They admit a loss, so that we listen to the thin music of autumn without comparing it.",
        null,
      ],
      [
        "They promise that the music of autumn will be louder than that of spring.",
        "It is thin and soft.",
      ],
      [
        "They show that the speaker has never liked the songs of spring.",
        "He seems to miss them.",
      ],
    ],
    "A",
    "The speaker feels the absence and then turns away from it on purpose. The gnats and crickets sound different once we have stopped waiting for a nightingale.",
    "Why would he bring up spring at all?",
    au,
  ),
  question(
    "literal",
    7,
    "hard",
    "Which of the following claims about “To Autumn” is best supported by its images?",
    [
      [
        "Keats wants readers to work harder on farms during the harvest.",
        "The figure of autumn is resting.",
      ],
      [
        "Keats uses many images of autumn, because the poem is about autumn.",
        "This explains nothing.",
      ],
      [
        "Keats believes that autumn is the only season that has any beauty.",
        "He speaks of the songs of spring.",
      ],
      [
        "Keats finds beauty in the ending of things without pretending that they are not ending.",
        null,
      ],
    ],
    "A",
    "The day is “soft-dying,” the lambs are “full-grown,” and the swallows are gathering to leave. Each image is lovely, and each one is on its way out.",
    "Which claim has room for both the beauty and the loss?",
    au,
  ),
]);
