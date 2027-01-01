import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const din = stimulus(excerpts.necklaceDinner);
const aft = stimulus(excerpts.necklaceAfter);

export const bank = build("4.3", [
  question(
    "pattern",
    3,
    "easy",
    "A poor young person wishes for a splendid evening and gets it, for one night. Why might readers feel that they know what will come next?",
    [
      [
        "Because every author is required to follow the same plot",
        "No rule requires this.",
      ],
      ["Because they have met this pattern in many other stories", null],
      [
        "Because the story must have been taken from real life",
        "This is not what makes it familiar.",
      ],
      [
        "Because the first page of a story always tells how it ends",
        "Most first pages do not.",
      ],
    ],
    "D",
    "Some situations are so common that they create expectations. A writer can satisfy them or use them against us.",
    "Which old story with a ball and a midnight does this remind you of?",
  ),
  question(
    "contrast",
    3,
    "easy",
    "What does Mathilde do while her husband praises the soup?",
    [
      [
        "She thanks him and asks him about his day at work.",
        "She says nothing in this passage.",
      ],
      [
        "She gets up from the table and leaves the room.",
        "She stays, but her mind goes elsewhere.",
      ],
      [
        "She tells him that she would like to learn to cook better.",
        "Cooking is not on her mind.",
      ],
      ["She imagines a far grander dinner.", null],
    ],
    "A",
    "He says, “I don’t know anything better than that.” She is thinking of trout, silverware, and tapestry.",
    "Where is her body, and where is her mind?",
    din,
  ),
  question(
    "contrast",
    3,
    "easy",
    "Which detail shows most clearly that Mathilde has changed?",
    [
      ["She now talks loudly while washing the floor.", null],
      [
        "She still remembers the evening of the ball.",
        "This shows something that has remained the same.",
      ],
      ["Her husband still goes to work at the office.", "This concerns her husband."],
      ["She sits down near the window.", "Many people do this."],
    ],
    "B",
    "The woman who was tortured by shabby chairs has become “strong and hard and rough.”",
    "What would the Mathilde of the first passage never have done?",
    aft,
  ),
  question(
    "contrast",
    3,
    "medium",
    "What does the contrast between the husband and the wife at dinner show?",
    [
      [
        "That he is cruel, and that she is afraid of him",
        "He is cheerful, and nothing suggests fear.",
      ],
      [
        "That they have quarreled about money that day and are no longer speaking to each other",
        "No quarrel is described.",
      ],
      ["That the same dinner is enough for one of them and an insult to the other", null],
      ["That he is rich and has been hiding it from her", "He is a “little clerk.”"],
    ],
    "D",
    "The soup does not change. What changes is the person who is looking at it. The contrast shows that her poverty is partly a matter of what she expects.",
    "How can one bowl of soup be two different dinners?",
    din,
  ),
  question(
    "contrast",
    3,
    "medium",
    "Why are the descriptions of Mathilde’s dreams so much longer than the description of her home?",
    [
      [
        "Because the author did not know what a poor home looked like",
        "He describes its walls, chairs, and curtains.",
      ],
      [
        "Because long sentences are always used for unhappy characters",
        "There is no such rule.",
      ],
      [
        "Because the dreams are more important to the plot than the ball is",
        "The passage does not make this comparison.",
      ],
      ["Because she lives more in her dreams than in her home", null],
    ],
    "A",
    "The page is divided as her mind is: a little space for the shabby chairs, and a great deal for the “Oriental tapestry.”",
    "Where does she spend most of her time?",
    din,
  ),
  question(
    "pattern",
    3,
    "medium",
    "Most stories of this kind end with the ball or with a wedding. This one goes on for ten years of housework. What is the effect?",
    [
      [
        "It makes the reader forget that the ball ever took place.",
        "Mathilde herself has not forgotten it.",
      ],
      ["It makes us ask what the splendid evening cost.", null],
      [
        "It proves that the author had grown tired of the story.",
        "The ten years are described with care.",
      ],
      [
        "It turns the story into a guide for people who have debts.",
        "It gives no advice.",
      ],
    ],
    "D",
    "We expect a reward, and we are given a bill. The author has used the old pattern in order to break it.",
    "What does the familiar version omit?",
    aft,
  ),
  question(
    "function",
    3,
    "medium",
    "“But sometimes, when her husband was at the office, she sat down near the window and she thought of that gay evening of long ago.” What is the function of the word “But”?",
    [
      [
        "It corrects a mistake that the narrator made in the sentence before.",
        "There was no mistake.",
      ],
      [
        "It shows that her husband does not know that they are still in debt.",
        "The debts have been paid.",
      ],
      [
        "It sets the dream that is left in her against the hard woman whom others see.",
        null,
      ],
      [
        "It tells us that she has decided to leave her husband and her work.",
        "She sits and remembers, and makes no plan.",
      ],
    ],
    "A",
    "The outside has changed completely. The “But” allows us to see that something inside has not.",
    "What does the sentence add that the red hands do not show?",
    aft,
  ),
  question(
    "function",
    3,
    "medium",
    "“How small a thing is needed to make or ruin us!” Why does this sentence come after the description of the ten years and not before it?",
    [
      [
        "So that we have felt the weight of the ruin before we hear how small its cause was",
        null,
      ],
      [
        "So that we know, long before the last page, that the story will end happily for them both",
        "It does not promise a happy ending.",
      ],
      [
        "So that Mathilde can explain to her husband what she has learned",
        "She is alone with her thoughts.",
      ],
      [
        "So that the reader will skip the description and go on to the end",
        "The placing does the opposite.",
      ],
    ],
    "D",
    "The order matters. First come the buckets and the stairs, for a long paragraph. Then comes the “small thing,” which was one lost necklace.",
    "How would the sentence feel if you read it first?",
    aft,
  ),
  question(
    "pattern",
    3,
    "hard",
    "“She felt made for that.” How does this short sentence work after the long description of what Mathilde wants?",
    [
      [
        "It shows that the narrator agrees that she ought to have been rich.",
        "The narrator reports what she felt.",
      ],
      [
        "It gathers all of the wishes into one belief: that life has made a mistake about her.",
        null,
      ],
      [
        "It shows that she has stopped wanting the things that she has described.",
        "She wants them as much as ever.",
      ],
      [
        "It gives a list of the things that she plans to buy when she has money.",
        "There is no list here.",
      ],
    ],
    "C",
    "She does not only want these things. She thinks that they are hers and have been sent to the wrong address. The story will test this belief.",
    "What is the difference between “I want that” and “I was made for that”?",
    din,
  ),
  question(
    "function",
    7,
    "hard",
    "A student wants to write about the contrast between the first dinner and the ten years of work. Which of the following claims would lead to the best essay?",
    [
      [
        "There is a big contrast between Mathilde’s life at the beginning and her life at the end.",
        "This is true, but it does not address meaning.",
      ],
      [
        "Mathilde was unhappy at first, and then she became poorer, and then she met her friend.",
        "This is a summary of the plot.",
      ],
      [
        "The author uses contrast in order to make the differences between things clearer.",
        "This says what a contrast is.",
      ],
      [
        "The years of labor give Mathilde a real part to play, after a youth spent rehearsing for one that did not exist.",
        null,
      ],
    ],
    "A",
    "It says what the contrast means. A reader might disagree, and so there is something to prove.",
    "Which one would you have to defend?",
  ),
]);
