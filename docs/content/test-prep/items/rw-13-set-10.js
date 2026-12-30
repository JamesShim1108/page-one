// Tenth Reading and Writing set: easier two-text questions, reading, and conventions.
// Passages are public domain (see ../passages.js). The other texts and notes are
// original, and their facts are well-established general knowledge.
import {
  PURPOSE,
  MAIN_IDEA,
  meaning,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s10");
const { boundary, form, transition, synthesis } = writingItems("tp-rw-s10");

export const items = [
  // ---------- Two texts ----------
  item(
    "001",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-forster-baedeker", "tp-p-twain-genoa"] },
    "Based on the texts, which statement would Miss Lavish (Text 1) and Twain (Text 2) most likely both accept?",
    "A",
    [
      [
        "Guidebooks are more reliable than local guides.",
        "Miss Lavish thinks little of a guidebook, and Twain does not mention one.",
      ],
      [
        "Italy is best understood through its languages.",
        "Twain’s guide boasts of his English, but neither text says this about Italy.",
      ],
      [
        "Travelers should visit only the most famous places.",
        "Miss Lavish wants Lucy to look beyond “the surface of things.”",
      ],
      ["Relying on a guide can leave a traveler poorly informed.", null],
    ],
    "Miss Lavish says that the guidebook does “but touch the surface of things.” Twain’s guide shows him the wrong birthplace.",
  ),
  item(
    "002",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-franklin-cocker", "tp-p-washington-eighteen"] },
    "Based on the texts, what do Franklin (Text 1) and Washington (Text 2) have in common?",
    "D",
    [
      ["Both learned about numbers outside of school.", null],
      [
        "Both were ashamed of what they did not know.",
        "Franklin was “asham’d,” but Washington mentions no such feeling.",
      ],
      [
        "Both were taught to count by a member of the family.",
        "Washington’s stepfather had a number, but nobody is said to have taught him.",
      ],
      [
        "Both studied from a book of arithmetic.",
        "Franklin did, but Washington learned from a mark on barrels.",
      ],
    ],
    "Franklin went through an arithmetic book “by myself.” Washington came to know “18” by seeing it on barrels at work.",
  ),
  item(
    "003",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-darwin-plain", "tp-p-cather-grass"] },
    "Based on the texts, how does the view of a plain in Text 1 differ from the view in Text 2?",
    "C",
    [
      [
        "Darwin sees motion in the plain, and Cather’s narrator sees only stillness.",
        "It is Cather’s narrator who sees “so much motion.”",
      ],
      [
        "Darwin finds the plain dull, and Cather’s narrator finds it full of color and life.",
        null,
      ],
      [
        "Darwin compares the plain to the sea, and Cather’s narrator does not.",
        "Both of them compare the land to the sea.",
      ],
      [
        "Darwin is frightened by the plain, and Cather’s narrator is bored by it.",
        "Darwin is “disappointed,” and the narrator is anything but bored.",
      ],
    ],
    "Darwin’s plain is like the sea “without its beautiful colour.” Cather’s has “the colour of winestains” and seems “to be running.”",
  ),

  // ---------- Reading ----------
  item(
    "004",
    "central-ideas",
    "easy",
    "lewis-main-street",
    MAIN_IDEA,
    "B",
    [
      ["The town in the story is like towns in many parts of the country.", null],
      [
        "The town in the story is the only one with a street named Main Street.",
        "The text says that its Main Street is “the continuation of Main Streets everywhere.”",
      ],
      [
        "The town in the story has changed greatly over the years.",
        "The text compares places and does not address changes over time.",
      ],
      [
        "The town in the story is larger than those in Ohio or Montana.",
        "The text says that the towns are alike and does not mention size.",
      ],
    ],
    "The author says that the story “would be the same” in state after state. The town stands for many others.",
  ),
  item(
    "005",
    "central-ideas",
    "easy",
    "dickens-slice",
    "According to the text, why does Pip not eat his slice?",
    "C",
    [
      ["He has already eaten and is not hungry.", "Pip says, “I was hungry.”"],
      ["He wants to keep it for the man who threatened him.", null],
      [
        "He has been told by Mrs. Joe that he may not have it.",
        "He fears that her cupboard will be empty, but she has not taken the slice from him.",
      ],
      [
        "He thinks that the bread has been stolen.",
        "He expects to steal other food later, but the slice is his own.",
      ],
    ],
    "Pip feels that he “must have something in reserve for my dreadful acquaintance.” That is the escaped prisoner.",
  ),
  item(
    "006",
    "central-ideas",
    "medium",
    "austen-knightley",
    MAIN_IDEA,
    "A",
    [
      [
        "Emma is displeased when Mr. Knightley finds fault with her, so she asks her father to stop him.",
        "She would rather that her father not know about it at all.",
      ],
      [
        "Mr. Knightley tells Emma’s father about her faults, although she has asked him not to.",
        "The text says that he tells Emma herself, and that her father does not suspect it.",
      ],
      [
        "Emma’s father sees her faults more clearly than Mr. Knightley does.",
        "Her father believes that everybody thinks her perfect.",
      ],
      [
        "Mr. Knightley speaks openly to Emma about her faults, and she keeps this from her father.",
        null,
      ],
    ],
    "He is “the only one who ever told her of them.” She “would not have him really suspect,” and “him” is her father.",
  ),
  item(
    "007",
    "central-ideas",
    "hard",
    "eliot-sisters",
    "Based on the text, how does Celia compare with her sister, Dorothea?",
    "A",
    [
      [
        "She is as innocent as the neighbors believe, and Dorothea is not.",
        "The narrator says that Celia only looks innocent.",
      ],
      [
        "She is less well liked, because of Dorothea’s striking eyes.",
        "Opinion was “generally in favor of Celia.”",
      ],
      ["She knows more of the world, although she does not look it.", null],
      [
        "She is more religious, although she tries to hide it.",
        "It is Dorothea’s religion that is mentioned, and nothing is said to be hidden.",
      ],
    ],
    "Compared with Dorothea, “the innocent-looking Celia was knowing and worldly-wise.” The narrator’s point is that looks can mislead.",
  ),
  item(
    "008",
    "words-in-context",
    "easy",
    "jerome-cats",
    meaning("derogatory"),
    "B",
    [
      ["insulting", null],
      [
        "puzzling",
        "A cat that only failed to understand a remark would have no reason to leave.",
      ],
      [
        "flattering",
        "The remark is the opposite of the “compliment” that makes cats purr.",
      ],
      [
        "frightening",
        "The cat leaves because its vanity is hurt rather than because it is afraid.",
      ],
    ],
    "The word “while” sets the remark against “a neatly turned compliment.” So the remark must be the opposite of a compliment.",
  ),
  item(
    "009",
    "words-in-context",
    "medium",
    "joyce-street",
    meaning("imperturbable"),
    "A",
    [
      [
        "unfriendly",
        "“Quiet” and “decent” describe calm, and nothing in the text shows that the houses dislike each other.",
      ],
      [
        "curious",
        "The houses gaze, but faces that show curiosity would not fit such a quiet street.",
      ],
      [
        "damaged",
        "One house is empty, but the others are “conscious of decent lives within them.”",
      ],
      ["calm", null],
    ],
    "The houses are like respectable neighbors on a quiet street. Their “faces” show no feeling, as if nothing could disturb them.",
  ),
  item(
    "010",
    "text-structure",
    "medium",
    "washington-newspaper",
    PURPOSE,
    "C",
    [
      [
        "To describe the news that people in the town most wanted to hear",
        "The text never says what the news was.",
      ],
      ["To show how much the ability to read was admired", null],
      [
        "To explain how the writer himself learned to read",
        "He envies someone who can read and does not say how he learned.",
      ],
      [
        "To argue that newspapers were hard to find at the time",
        "A newspaper “was secured,” with no word about any difficulty.",
      ],
    ],
    "Crowds gathered to hear the young man, and Washington envied him. Both details show how highly people valued reading.",
  ),
  item(
    "011",
    "command-of-evidence",
    "medium",
    { variant: "textual", passageId: "tp-p-dubois-music" },
    "Which finding, if true, would most directly support Du Bois’s claim about where the music began?",
    "D",
    [
      [
        "Songs with very similar rhythms and melodies have long been sung in West Africa.",
        null,
      ],
      [
        "Collections of the songs were printed in the United States after the Civil War.",
        "This shows that the songs were written down rather than where they began.",
      ],
      [
        "Audiences in Europe admired the songs when choirs performed them there.",
        "Admiration in Europe tells nothing about the origin of the songs.",
      ],
      [
        "Many of the songs were changed as they passed from one singer to another.",
        "This supports the claim that the music changed rather than the claim about where it began.",
      ],
    ],
    "Du Bois says that the music came from Africa, “where its counterpart can still be heard.” Similar songs in West Africa would be that counterpart.",
  ),
  item(
    "012",
    "central-ideas",
    "easy",
    "mansfield-stanley",
    "Based on the text, how does Stanley think of his morning swim?",
    "D",
    [
      [
        "As something that he has to make himself do",
        "He wades out “exulting,” so he does not need to be forced.",
      ],
      [
        "As a chance to talk with his friends",
        "He is pleased that nobody else is in the water yet.",
      ],
      ["As a contest that he has won", null],
      [
        "As a new experience that he may not repeat",
        "He is first “as usual,” so he has done this many times.",
      ],
    ],
    "He is proud to be “first man in,” and he thinks that he has “beaten them all again.” These are the words of someone in a race.",
  ),

  // ---------- Boundaries ----------
  boundary(
    "013",
    "easy",
    "The axolotl, a salamander from the lakes near Mexico [_] grow back a leg that it has lost. Scientists study the animal in the hope of learning how this healing works.",
    "A",
    [
      [
        "City can",
        "The phrase that begins with “a salamander” has a comma before it and needs one after it.",
      ],
      ["City, can", null],
      ["City; can", "A semicolon must have a complete sentence on each side."],
      ["City: can", "A colon must follow a complete sentence."],
    ],
    "The words from “a salamander” to “City” rename the axolotl. They can be taken out, so they need a comma at each end.",
  ),
  boundary(
    "014",
    "medium",
    "The word “robot” was introduced in a 1920 play by Karel [_] comes from a Czech word for forced labor. In the play, the robots are workers that look like people.",
    "B",
    [
      ["Čapek; it", null],
      [
        "Čapek, it",
        "“It comes from a Czech word” is a complete sentence, so a comma is not strong enough before it.",
      ],
      ["Čapek it", "Two complete sentences run together with nothing between them."],
      ["Čapek, and, it", "There is no reason for a comma after “and.”"],
    ],
    "“The word ‘robot’ was introduced” and “it comes” are both complete sentences. A semicolon can join them.",
  ),
  boundary(
    "015",
    "hard",
    "What puzzled the engineers was not that the bridge moved, since all bridges [_] how far it moved in a light wind. Within a week, they had closed it to traffic.",
    "D",
    [
      [
        "do but",
        "The words “since all bridges do” interrupt the sentence, so they need a comma after them as well.",
      ],
      [
        "do; but",
        "What follows is not a complete sentence, so a semicolon cannot come before it.",
      ],
      ["do, but", null],
      ["do. But", "“How far it moved in a light wind” is not a complete sentence."],
    ],
    "Take out the interruption, and the sentence reads “was not that the bridge moved but how far it moved.” The interruption needs a comma on each side.",
  ),

  // ---------- Form, structure, and sense ----------
  form(
    "016",
    "easy",
    "Each of the seven bridges in the old city [_] its own keeper, who lives in a small stone house beside it. The oldest of these houses was built in 1702.",
    "C",
    [
      ["have", "This is plural, and the subject is “each.”"],
      [
        "are having",
        "This is plural and also describes something going on at the moment.",
      ],
      ["have had", "This is plural too, and the subject is singular."],
      ["has", null],
    ],
    "The subject is “each,” which is singular. “Of the seven bridges” comes between the subject and the verb.",
  ),
  form(
    "017",
    "medium",
    "By the time a ship reached Elephant Island in August 1916, the men of Ernest Shackleton’s crew [_] on its shore for more than four months. All of them were rescued.",
    "B",
    [
      ["had been waiting", null],
      [
        "have been waiting",
        "This connects the past with the present, and the wait ended in 1916.",
      ],
      ["are waiting", "The rest of the sentence concerns the past."],
      ["will have been waiting", "This concerns a time in the future."],
    ],
    "“By the time a ship reached” names a moment in the past. What came before that moment takes “had.”",
  ),
  form(
    "018",
    "hard",
    "Two cities that are close to each other can have very different weather. Because cool fog often comes in from the ocean, the average summer temperature in San Francisco is lower than [_]",
    "A",
    [
      [
        "Sacramento, which is farther inland.",
        "This compares a temperature with a city.",
      ],
      [
        "those in Sacramento, which is farther inland.",
        "“Those” is plural, and “temperature” is singular.",
      ],
      ["that in Sacramento, which is farther inland.", null],
      [
        "in Sacramento’s, which is farther inland.",
        "This omits the noun, so nothing in Sacramento is being compared.",
      ],
    ],
    "A temperature has to be compared with a temperature. “That” stands for “the average summer temperature.”",
  ),

  // ---------- Transitions ----------
  transition(
    "019",
    "easy",
    "Bamboo has hard, woody stems, and it can grow as tall as an oak. [_] it is not a tree at all but a kind of grass. Like other grasses, it can grow back after it has been cut.",
    "C",
    [
      ["Therefore,", "Being tall and woody would not cause bamboo to be a grass."],
      ["For example,", "Being a grass is not an example of being as tall as an oak."],
      [
        "Similarly,",
        "The second sentence goes against what the first one leads us to expect.",
      ],
      ["However,", null],
    ],
    "The first sentence makes bamboo sound like a tree. The second says that it is not one.",
  ),
  transition(
    "020",
    "easy",
    "In the 1600s, printers had no cheap way to print in color. [_] many buyers paid an artist to paint the black-and-white pictures in their books by hand.",
    "D",
    [
      ["As a result,", null],
      [
        "In contrast,",
        "Painting by hand is a response to the problem rather than its opposite.",
      ],
      [
        "In other words,",
        "The second sentence gives a new fact and does not repeat the first.",
      ],
      [
        "Even so,",
        "This would mean that hand painting is surprising, but it makes sense if printing in color is too costly.",
      ],
    ],
    "Color printing was not possible at a low price, so people found another way. The first sentence is the cause of the second.",
  ),
  transition(
    "021",
    "medium",
    "The Inca ran a large empire without a system of writing like ours. [_] officials kept records on quipus, sets of cords in which the kind of knot and its place stood for a number.",
    "A",
    [
      [
        "Nevertheless,",
        "Using cords does not go against having no such writing, because the cords took its place.",
      ],
      ["Instead,", null],
      ["Similarly,", "The two sentences are not about two things that are alike."],
      ["For this purpose,", "Having no writing is not a purpose."],
    ],
    "The first sentence says what the Inca did not use. The second says what they used in its place.",
  ),
  transition(
    "022",
    "hard",
    "The study followed only 40 families, all from one town, for a single year. [_] its results are close to those of several much larger studies, so they should not be dismissed.",
    "B",
    [
      ["Still,", null],
      [
        "Accordingly,",
        "A small size would not lead to results that match those of larger studies.",
      ],
      [
        "Likewise,",
        "The first sentence gives a weakness, and the second gives a strength.",
      ],
      ["That is,", "The second sentence does not explain the first in other words."],
    ],
    "The first sentence gives a reason for doubt, and the second gives a reason for trust. “Still” joins the two.",
  ),

  // ---------- Rhetorical synthesis ----------
  synthesis(
    "023",
    "easy",
    "emphasize a similarity between Ada Lovelace and Grace Hopper",
    notes(
      "Ada Lovelace was born in London in 1815.",
      "In 1843, she published a set of steps for a machine to follow.",
      "The machine, designed by Charles Babbage, was never finished.",
      "Grace Hopper was born in New York City in 1906.",
      "In the 1950s, she helped to create programs that turned words into instructions for computers.",
    ),
    "C",
    [
      [
        "Ada Lovelace was born in London in 1815, and Grace Hopper was born in New York City in 1906.",
        "This gives two facts that differ.",
      ],
      ["Both Ada Lovelace and Grace Hopper worked on instructions for machines.", null],
      [
        "Unlike Grace Hopper, Ada Lovelace wrote steps for a machine that was never finished.",
        "“Unlike” introduces a difference.",
      ],
      [
        "Grace Hopper helped to create programs that turned words into instructions for computers.",
        "This omits Lovelace.",
      ],
    ],
    "A similarity has to be true of both women, and “both” makes it clear.",
  ),
  synthesis(
    "024",
    "medium",
    "describe the method that Eratosthenes used",
    notes(
      "Eratosthenes was a Greek scholar who lived in Alexandria, Egypt.",
      "In about 240 BCE, he estimated the distance around Earth.",
      "At noon on the longest day of the year, the sun shone straight down a well in the city of Syene.",
      "At the same moment, a rod in Alexandria cast a shadow at an angle of about 7 degrees.",
      "He combined this angle with the distance between the two cities.",
      "His result was close to the modern figure.",
    ),
    "D",
    [
      [
        "Eratosthenes, a Greek scholar in Alexandria, estimated the distance around Earth in about 240 BCE.",
        "This says what he estimated rather than how.",
      ],
      [
        "More than 2,000 years ago, Eratosthenes made an estimate that was close to the modern figure.",
        "This concerns how good the result was.",
      ],
      [
        "To estimate the distance around Earth, Eratosthenes combined the angle of a shadow in Alexandria with the distance to Syene, where the sun was overhead.",
        null,
      ],
      [
        "On the longest day of the year, the sun shone straight down a well in Syene, a city some distance from Alexandria.",
        "This gives one fact that he used but not what he did with it.",
      ],
    ],
    "A method is a way of doing something. Only this choice says what he measured and how he put it together.",
  ),
  synthesis(
    "025",
    "hard",
    "show how the time needed to take a photograph changed during the 1800s",
    notes(
      "In the 1820s, Nicéphore Niépce made one of the first photographs from nature.",
      "It took at least several hours of light.",
      "In 1839, Louis Daguerre made his process public.",
      "His early pictures took several minutes each.",
      "In 1878, Eadweard Muybridge photographed a galloping horse.",
      "Each of his pictures took a small fraction of a second.",
    ),
    "A",
    [
      [
        "Daguerre’s early pictures took several minutes each, and he made his process public in 1839.",
        "This gives only one point in time, so it cannot show a change.",
      ],
      [
        "Niépce, Daguerre, and Muybridge all helped to develop photography during the 1800s.",
        "This names three people and does not address time.",
      ],
      [
        "Muybridge was able to photograph a galloping horse in 1878 because each picture took a small fraction of a second.",
        "This is about one year and why the pictures were possible.",
      ],
      [
        "A photograph that took hours in the 1820s took minutes by 1839 and only a fraction of a second by 1878.",
        null,
      ],
    ],
    "A change needs at least two points in time. This choice gives three, in order, and each has its own length.",
  ),
];
