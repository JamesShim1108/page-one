import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const w = stimulus(excerpts.stoppingWoods);
const p = stimulus(excerpts.poisonTree);

export const bank = build("8.5", [
  question(
    "wide",
    7,
    "easy",
    "What usually earns the sophistication point on the exam?",
    [
      ["using long words and long sentences", "Readers see through this at once."],
      ["showing a complex understanding all the way through the essay", null],
      [
        "naming at least five literary devices and giving an example of each",
        "A list is not an argument.",
      ],
      ["writing more pages than other students do", "Length is not the test."],
    ],
    "A",
    "It cannot be earned with one fancy sentence at the end. It comes from thinking that has room for more than one side.",
    "Which one is about ideas?",
  ),
  question(
    "other",
    7,
    "easy",
    "What does it mean to consider an alternative interpretation?",
    [
      [
        "to change your thesis in the last paragraph, once you have thought about it more",
        "Your thesis can remain the same.",
      ],
      [
        "to say that every interpretation is equally right",
        "This gives up on having one.",
      ],
      [
        "to write two essays, one on each side of the question, and then hand in the better one",
        "There is no time for this.",
      ],
      [
        "to show that you know how else the poem could be read, and to say why yours matters",
        null,
      ],
    ],
    "A",
    "You make your reading stronger by letting another reading stand beside it.",
    "What would a thoughtful person who disagreed with you say?",
  ),
  question(
    "wide",
    7,
    "easy",
    "Which is the best way to place a poem in a “broader context”?",
    [
      ["to connect its idea with a wider human situation", null],
      [
        "to list some other poems that are also about snow",
        "A list does not explain anything.",
      ],
      ["to say that the poem is still popular today", "This is not about its meaning."],
      [
        "to give the dates of the poet’s birth and death",
        "These are facts with no idea attached.",
      ],
    ],
    "D",
    "It should take a sentence or two, and it should grow out of what you have already shown.",
    "Which one takes the meaning of the poem somewhere?",
  ),
  question(
    "other",
    7,
    "medium",
    "Some readers think that “Stopping by Woods” is about a pleasant rest on a winter evening. Others hear a wish for a much longer rest. Which sentence uses both in the best way?",
    [
      [
        "Some people think one thing about the ending of the poem, and other people think a quite different thing.",
        "This reports a disagreement and does nothing with it.",
      ],
      [
        "The second group is right, because the first group has not read the poem with enough care.",
        "This closes the question that the poem leaves open.",
      ],
      [
        "The poem lets us believe that he is only tired, and it lets us wonder, and the wondering is what makes the last line so hard to leave.",
        null,
      ],
      [
        "It does not matter what the poem is about, as long as the reader enjoys it.",
        "This gives up on interpretation.",
      ],
    ],
    "A",
    "It treats the two readings as part of the experience of the poem.",
    "Which one indicates what it is like to read the last line?",
    w,
  ),
  question(
    "wide",
    7,
    "medium",
    "Which sentence best widens an essay on “A Poison Tree”?",
    [
      [
        "In conclusion, anger is bad, and people should not be angry with one another.",
        "This turns the poem into a poster.",
      ],
      [
        "In conclusion, Blake was one of the most important English poets of his time or of any other.",
        "This concerns his fame.",
      ],
      [
        "In conclusion, the poem uses a tree as an extended metaphor for anger.",
        "This repeats what the essay has said.",
      ],
      [
        "We are used to praising people who keep their temper; Blake asks us to look at where they keep it.",
        null,
      ],
    ],
    "A",
    "It takes the idea of the poem, that hidden anger grows, and sets it against something that we usually believe.",
    "Which one makes you rethink an everyday phrase?",
    p,
  ),
  question(
    "analogy",
    7,
    "medium",
    "What makes an analogy useful in a literary essay?",
    [
      [
        "It shows the reader how much you know about other subjects.",
        "It should serve the poem rather than you.",
      ],
      [
        "It makes an idea in the poem easier to grasp, and then gets out of the way.",
        null,
      ],
      [
        "It comes from a subject that has nothing at all to do with the idea of the poem.",
        "Then it will not help.",
      ],
      [
        "It is long enough to fill an entire paragraph.",
        "Short ones are usually better.",
      ],
    ],
    "C",
    "For example: “The repeated line works like a hand that stays on the door after someone has said goodnight.”",
    "What is the analogy for?",
  ),
  question(
    "analogy",
    7,
    "medium",
    "Which analogy would best help a reader to understand the speaker’s situation in Frost’s poem?",
    [
      [
        "He is like a snowflake, because there is snow in the poem.",
        "This uses the scenery and explains nothing.",
      ],
      [
        "He is like a horse, because he has a horse with him and it is waiting, too.",
        "This, too, takes something that happens to be nearby.",
      ],
      [
        "He is like someone who has pulled over on the way home and has not yet turned the key.",
        null,
      ],
      [
        "He is like a king, because he can look at all of the woods without having to pay for them.",
        "He is thinking of what he owes.",
      ],
    ],
    "A",
    "It catches the feeling of a pause between two duties, with nobody watching.",
    "Which one gives you the feeling of the moment?",
    w,
  ),
  question(
    "other",
    7,
    "medium",
    "A student has argued that a poem is hopeful, but its last word is “ash.” What is the best course of action?",
    [
      ["Bring it in yourself, and ask what kind of hope can end on such a word.", null],
      [
        "Say that the poet chose the word only because it rhymes with another word.",
        "This is almost never enough.",
      ],
      [
        "Cross out your essay and argue that the poem is hopeless.",
        "There may be a better way.",
      ],
      [
        "Hope that your reader will not notice the last word of the poem.",
        "The last word is the first thing a reader will think of.",
      ],
    ],
    "D",
    "The detail that fits worst is often where the most interesting sentence is waiting.",
    "Who should be the one to mention it first?",
  ),
  question(
    "wide",
    7,
    "hard",
    "A student ends an essay on “A Poison Tree” with this sentence: “Blake’s poem is relevant today because of social media.” How could it be improved?",
    [
      [
        "Take it out, because old poems can never have anything to do with the present.",
        "They often do.",
      ],
      [
        "Say exactly what is alike: we smile in public, and we let a private anger grow where no one can answer it.",
        null,
      ],
      [
        "Add the names of three large social media companies in order to make the sentence more exact.",
        "Names do not make a connection.",
      ],
      [
        "Move it to the first paragraph, so that the reader will see it sooner.",
        "It would be just as thin there.",
      ],
    ],
    "C",
    "“Relevant” is a promise. The student must keep it by naming the thing that is the same.",
    "What in the poem looks like something that people do online?",
    p,
  ),
  question(
    "analogy",
    7,
    "hard",
    "Which sentence is most likely to belong to an essay that earns the sophistication point?",
    [
      [
        "The poem has a deeper meaning that goes far beyond the words on the page.",
        "This says that there is a meaning and does not give it.",
      ],
      [
        "The poet’s masterful use of diction and imagery creates a rich tapestry of emotions for the reader.",
        "The words are grand, and nothing is said.",
      ],
      [
        "The poem is very complex and can be interpreted in many different ways.",
        "This is true of nearly every poem.",
      ],
      [
        "The speaker keeps his promise, and the poem lets us feel what it costs him to be good.",
        null,
      ],
    ],
    "C",
    "It is plain, it is exact, and it holds two feelings together. Sophistication is in the thought.",
    "Which sentence could you argue with?",
  ),
]);
