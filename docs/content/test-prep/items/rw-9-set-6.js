// Sixth Reading and Writing set: text structure, central ideas, inferences, and words in
// context. Passages are public domain (see ../passages.js). Questions are original.
import {
  COMPLETES,
  FUNCTION,
  MAIN_IDEA,
  PURPOSE,
  STRUCTURE,
  meaning,
  passageItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s6");

export const items = [
  item(
    "001",
    "text-structure",
    "easy",
    {
      passageId: "tp-p-darwin-crab",
      underline:
        "In turning down the edges, it actually punched many small holes quite through the tin!",
    },
    FUNCTION,
    "C",
    [
      ["It adds a detail that makes the crab’s strength more striking.", null],
      [
        "It explains why the captain wanted to capture the crab.",
        "The text says that the crab was confined to show its strength and gives no other motive.",
      ],
      [
        "It describes the damage that the crab did to its own pincers.",
        "The holes were in the tin and not in the pincers.",
      ],
      [
        "It suggests that the box was too weak to be a fair test.",
        "The text calls the box “strong” and says that the lid was wired shut.",
      ],
    ],
    "The story shows “the wonderful strength of the front pair of pincers.” The crab not only escaped but also pierced the metal, which adds to the effect.",
  ),
  item(
    "002",
    "central-ideas",
    "medium",
    "james-toy",
    MAIN_IDEA,
    "D",
    [
      [
        "Children cry when toys are taken from them, because they do not understand rules.",
        "Crying is one step in the example, and the text does not blame a lack of understanding.",
      ],
      [
        "Adults should give children toys only on special occasions.",
        "The toy is a present in this example, and the text gives no rule about when to give toys.",
      ],
      ["Experience can replace a child’s natural reaction with a new one.", null],
      [
        "Children learn to beg because they enjoy imitating adults.",
        "The child does imitate, but the new behavior takes hold because the child receives the toy.",
      ],
    ],
    "James describes a single “cycle of training.” The child first snatches, then begs and is rewarded, and so “the new reaction of ‘begging’” takes the place of snatching.",
  ),
  item(
    "003",
    "inferences",
    "medium",
    "darwin-stfe",
    COMPLETES,
    "A",
    [
      [
        "less noticeable than the travelers had been told.",
        "The text does not mention what the travelers had been told.",
      ],
      [
        "limited to the kinds of birds that lived there.",
        "Darwin also mentions people, trees, cacti, and other plants.",
      ],
      [
        "typical of places so close together.",
        "He is “surprised” by the change, so it cannot be typical.",
      ],
      ["much greater than I should have expected.", null],
    ],
    "The places are close, similar, and not divided by any natural boundary, so one would expect them to be alike. Darwin says that he was surprised by how different they were.",
  ),
  item(
    "004",
    "words-in-context",
    "hard",
    "james-genius",
    meaning("divination"),
    "B",
    [
      ["insightful guessing", null],
      [
        "religious prophecy",
        "The word can have this meaning, but here a teacher is working out what interests a pupil.",
      ],
      [
        "careful measurement",
        "The author calls this a matter of “genius” and sympathy, and not of measuring.",
      ],
      [
        "strict control",
        "The teacher finds out what the pupil’s mind is already engaged with and does not control it.",
      ],
    ],
    "The teacher senses, through sympathy, what a pupil’s mind “is likely to be already spontaneously engaged” with. This is a guess based on insight.",
  ),
  item(
    "005",
    "text-structure",
    "medium",
    "dubois-atlanta",
    STRUCTURE,
    "A",
    [
      [
        "It contrasts the city’s past with predictions about its future.",
        "The first sentence mentions the past and the future, but the text goes on to describe one morning.",
      ],
      ["It places the city on a map and then follows it as it wakes.", null],
      [
        "It lists the city’s problems and then suggests how to solve them.",
        "No problems or solutions are given.",
      ],
      [
        "It describes the author’s arrival and then his reasons for leaving.",
        "The author watches the city and does not say that he arrives or leaves.",
      ],
    ],
    "The first sentence says where the city lies. The second follows a morning, from “gray and still” to smoke, bells, and finally “the seething whirl of the city.”",
  ),
  item(
    "006",
    "central-ideas",
    "hard",
    "dubois-commissioner",
    "Based on the text, what does the meal reveal to the author?",
    "C",
    [
      [
        "That the commissioner did not intend to give him the job",
        "The commissioner has approved the certificate and asked about pay.",
      ],
      [
        "That he had misunderstood the invitation to dinner",
        "The commissioner told him to stay, and he did eat there.",
      ],
      [
        "That the commissioner preferred to discuss business alone",
        "They had already discussed the job before the meal.",
      ],
      ["That racial separation continued in spite of the friendly welcome", null],
    ],
    "The commissioner is welcoming, and the author thinks, “this is lucky.” But the white men “ate first, then I—alone,” which he describes as “the awful shadow of the Veil.”",
  ),
  item(
    "007",
    "text-structure",
    "easy",
    "james-attention",
    PURPOSE,
    "A",
    [
      [
        "To argue that difficult topics should be left out of school",
        "The author explains how to teach such topics and does not suggest leaving them out.",
      ],
      [
        "To describe why some pupils learn more slowly than others",
        "The text does not compare pupils.",
      ],
      ["To give teachers practical ways to keep pupils interested", null],
      [
        "To show that a lesson should stay on one point without changing",
        "The author says the opposite: the lesson should have “variety in unity.”",
      ],
    ],
    "The text is a series of suggestions: use examples, find an analogy, tell a story, and keep varying the subject so that the pupil’s mind does not wander.",
  ),

  item(
    "008",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-dubois-college", "tp-p-james-behavior"] },
    "Based on the texts, how do the two authors differ in how they present the aim of education?",
    "B",
    [
      [
        "Text 1 stresses understanding life, and Text 2 stresses how one reacts to it.",
        null,
      ],
      [
        "Text 1 focuses on preparing students for jobs, and Text 2 focuses on their moral character.",
        "Text 1 says that the goal is “not to earn meat,” and Text 2 does not mention morals.",
      ],
      [
        "Text 1 calls for replacing older subjects, and Text 2 defends the usual course of study.",
        "Text 1 says that “this course of study will not change,” and Text 2 does not discuss subjects.",
      ],
      [
        "Text 1 describes learning as lifelong, and Text 2 limits it to what happens in school.",
        "Text 2 says that people also learn “at home” and “in the training of affairs.”",
      ],
    ],
    "Text 1 says that the true college helps students “know the end and aim” of life. Text 2 says that the purpose of education is to make a person’s reactions “numerous and perfect.”",
  ),
  item(
    "009",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-darwin-pointers", "tp-p-fabre-inborn"] },
    "Based on the texts, with which statement would Darwin (Text 1) most likely agree and Fabre (Text 2) most likely disagree?",
    "D",
    [
      [
        "Some animals are good at catching their prey.",
        "Text 1 describes hunting behavior, and Text 2 calls its animals “scientific murderers,” so both accept this.",
      ],
      [
        "An animal’s behavior can be observed accurately.",
        "Both authors rely on observed behavior and treat it as evidence.",
      ],
      ["A habit can become inborn in later animals.", null],
      [
        "Pointers and setters inherit the way they crouch.",
        "Text 1 says that they do, but Text 2 discusses other animals and gives no opinion on dogs.",
      ],
    ],
    "Text 1 says that a habit “has become hereditary” in some dogs. In Text 2, Fabre looks at a different case and cannot see how a habit so exact “can have been acquired,” so he takes it to be inborn from the start.",
  ),
];
