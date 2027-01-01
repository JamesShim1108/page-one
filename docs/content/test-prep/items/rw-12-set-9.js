// Ninth Reading and Writing set: easier questions, and the skills with the fewest
// questions. Passages are public domain (see ../passages.js). The other texts and notes
// are original, and their facts are well-established general knowledge.
import {
  COMPLETES,
  FUNCTION,
  MAIN_IDEA,
  STRUCTURE,
  meaning,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s9");
const { boundary, form, transition, synthesis } = writingItems("tp-rw-s9");

export const items = [
  // ---------- Two texts ----------
  item(
    "001",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-dubois-josie", "tp-p-washington-paradise"] },
    "Based on the texts, what do Josie (Text 1) and the young Washington (Text 2) have in common?",
    "B",
    [
      ["Both want very much to go to school.", null],
      [
        "Both have been taught to read by a friend.",
        "Neither text says that anyone taught them, and Washington had “no schooling whatever.”",
      ],
      [
        "Both hope to become teachers one day.",
        "In Text 1, it is Du Bois who wants to teach, and neither Josie nor Washington says this.",
      ],
      [
        "Both have been told that they may not learn.",
        "Washington went only as far as the door, but Josie’s trouble is that there is no teacher.",
      ],
    ],
    "Josie “longed to learn,” and to Washington, studying in a schoolhouse seemed “about the same as getting into paradise.”",
  ),
  item(
    "002",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-thoreau-margin", "tp-p-jerome-idling"] },
    "Based on the texts, how would Jerome (Text 2) most likely respond to Thoreau’s morning in the doorway (Text 1)?",
    "C",
    [
      [
        "By agreeing that rest is worth more than any work of the hands",
        "Thoreau says this, but Jerome says that rest is no fun without work.",
      ],
      [
        "By saying that such a morning is a pleasure only if there is work to be done",
        null,
      ],
      [
        "By objecting that nobody should ever sit and do nothing",
        "Jerome enjoys idling and only says what makes it enjoyable.",
      ],
      [
        "By claiming that daydreams help a person to work harder later",
        "Neither text says that idle time improves work.",
      ],
    ],
    "Jerome writes that nobody can enjoy idling thoroughly “unless one has plenty of work to do.” Thoreau’s pleasure does not depend on any work.",
  ),
  item(
    "003",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-emerson-crowd", "tp-p-bacon-crowd"] },
    "Based on the texts, how do the two authors differ in how they present being alone in a crowd?",
    "D",
    [
      [
        "Emerson thinks that it is rare, and Bacon thinks that it never happens.",
        "Bacon says that people do not see “how far” solitude extends, so he thinks that it is common.",
      ],
      ["Emerson presents it as a strength, and Bacon presents it as a misfortune.", null],
      [
        "Emerson blames the crowd for it, and Bacon blames the person who is alone.",
        "Emerson does not blame the crowd, because he says that a great person can stay independent in it.",
      ],
      [
        "Emerson fears it, and Bacon thinks that a wise person should seek it.",
        "This reverses the two: Emerson praises independence, and Bacon calls such solitude “miserable.”",
      ],
    ],
    "To Emerson, a great person keeps “the independence of solitude” in a crowd. To Bacon, a crowd without friends is a “wilderness.”",
  ),

  // ---------- Inferences ----------
  item(
    "004",
    "inferences",
    "easy",
    "washington-happiest",
    COMPLETES,
    "A",
    [
      [
        "the students who study the hardest.",
        "The text concerns the teachers and what they do for other people.",
      ],
      ["those who do the most for others.", null],
      ["people who have never had to work.", "The teachers are happy “in working.”"],
      [
        "those who are paid well for their work.",
        "Money is never mentioned, and what impressed Washington was “unselfishness.”",
      ],
    ],
    "Washington was surprised that the teachers could be “so happy in working for others.” The lesson that he draws joins the two ideas: happiness and helping.",
  ),
  item(
    "005",
    "inferences",
    "easy",
    "twain-cutoff",
    COMPLETES,
    "C",
    [
      [
        "with a much larger farm than he had owned the day before.",
        "The text says that the land has changed sides rather than that it has grown.",
      ],
      [
        "without a house, because the river has washed it away.",
        "He finds “himself and his land” on the other side, so the land is still there.",
      ],
      [
        "far from any town in the State of Mississippi.",
        "Distance from a town is unrelated to “boundary lines and jurisdictions.”",
      ],
      ["within the boundaries and subject to the laws of the State of Louisiana!", null],
    ],
    "The example must show how a cut-off “plays havoc with boundary lines and jurisdictions.” The river is the border, so when it moves, the man is in another state.",
  ),
  item(
    "006",
    "inferences",
    "medium",
    "forster-sister",
    COMPLETES,
    "B",
    [
      ["she used the voiceless language of sympathy.", null],
      [
        "she asked her aunt to write to Helen for her.",
        "Margaret thinks that she must go herself, and nothing suggests a letter.",
      ],
      [
        "she decided that Helen’s news was not important.",
        "She calls it a “crisis” in Helen’s life.",
      ],
      [
        "she told everyone in the house how she felt.",
        "This is what a person in love would do, and the word “but” sets up a contrast with it.",
      ],
    ],
    "Affections, such as love for a sister, are “more reticent” than passions, which means that they are quieter. Therefore, she says nothing out loud.",
  ),
  item(
    "007",
    "inferences",
    "easy",
    "twain-delta",
    COMPLETES,
    "D",
    [
      [
        "will be under water again in two hundred years.",
        "Two hundred years is how long the land has been watched, and in that time it has grown.",
      ],
      ["was built by the river.", null],
      [
        "has the best soil for farms.",
        "The text concerns how the land formed rather than its use.",
      ],
      [
        "is older than the hills at Baton Rouge.",
        "The river’s mouth “used to be” by the hills, so the land beyond them came later.",
      ],
    ],
    "Mud “gradually extends the land.” If the mouth was once at Baton Rouge, then the land beyond it must have been made from the mud.",
  ),

  // ---------- Structure, main ideas, and words ----------
  item(
    "008",
    "text-structure",
    "easy",
    "twain-narrower",
    STRUCTURE,
    "B",
    [
      [
        "It states something unusual about the river and then supports it with measurements.",
        null,
      ],
      [
        "It describes a common belief about the river and then proves that it is false.",
        "Twain says that the river is unlike others, but not that anyone was wrong about it.",
      ],
      [
        "It compares two rivers and then explains which one is wider.",
        "The Ohio is named only to mark a place on the Mississippi.",
      ],
      [
        "It tells the story of a trip on the river from beginning to end.",
        "The text goes down the river in order, but nobody travels in it.",
      ],
    ],
    "The first sentence says that the river “grows narrower” toward its mouth. The second gives the widths that show it: a mile, and then a little over half a mile.",
  ),
  item(
    "009",
    "text-structure",
    "easy",
    {
      passageId: "tp-p-cather-enigma",
      underline:
        "It was like a horse that no one knows how to break to harness, that runs wild and kicks things to pieces.",
    },
    FUNCTION,
    "C",
    [
      [
        "It explains why Bergson decided to raise animals.",
        "The horse is only a comparison, and the text concerns land.",
      ],
      [
        "It gives an example of how skilled the neighbors were.",
        "The neighbors knew “even less about farming” than he did.",
      ],
      [
        "It shows that Bergson had stopped wanting any land.",
        "He still believes that land is desirable, and his trouble is with this land.",
      ],
      ["It uses a comparison to show how hard the land was to tame.", null],
    ],
    "The sentence before calls the land “an enigma,” or a puzzle. The wild horse makes that idea easy to picture.",
  ),
  item(
    "010",
    "central-ideas",
    "hard",
    "chesterton-inconvenience",
    MAIN_IDEA,
    "A",
    [
      [
        "People should prepare for floods, because they can become dangerous.",
        "The text says that the floods caused “nothing beyond inconvenience.”",
      ],
      [
        "Events such as floods are more exciting in books than in life.",
        "Chesterton finds the real flood “romantic” and does not mention books.",
      ],
      [
        "Whether an event is a nuisance or an adventure depends on how we look at it.",
        null,
      ],
      [
        "The people who enjoy a flood are the ones who have lost the least in it.",
        "The text does not compare what different people lost.",
      ],
    ],
    "The two short sentences at the end turn one thing into the other. Only the words “rightly considered” and “wrongly considered” change, so the difference is in the person who is looking.",
  ),
  item(
    "011",
    "words-in-context",
    "medium",
    "franklin-governor",
    meaning("expectations"),
    "D",
    [
      [
        "requirements",
        "A requirement asks for something, but the governor was trying to please people.",
      ],
      ["promises", null],
      ["gifts", "He had “little to give.”"],
      [
        "predictions",
        "He was not guessing at the future but telling people what he would do for them.",
      ],
    ],
    "The governor could not give real help, so he gave people something to hope for. For Franklin, that was letters that never came.",
  ),

  // ---------- Boundaries ----------
  boundary(
    "012",
    "easy",
    "An octopus has blue blood, eight arms, and three hearts. Two of the hearts pump blood through the [_] pumps it to the rest of the body.",
    "D",
    [
      ["gills. The third", null],
      [
        "gills the third",
        "Two complete sentences run together with no punctuation between them.",
      ],
      [
        "gills. And the third,",
        "The comma after “third” separates the subject from its verb, “pumps.”",
      ],
      ["gills, the third", "A comma alone cannot join two complete sentences."],
    ],
    "“Two of the hearts pump blood through the gills” and “The third pumps it to the rest of the body” are both complete sentences, so a period can separate them.",
  ),
  boundary(
    "013",
    "easy",
    "Marie Tharp, a geologist who drew some of the first detailed maps of the ocean [_] worked from numbers that others had collected. For years, women were not allowed on the research ships.",
    "A",
    [
      [
        "floor",
        "The phrase that begins “a geologist” is opened by a comma, so it must be closed by one.",
      ],
      ["floor;", "A semicolon would cut the subject off from its verb, “worked.”"],
      ["floor,", null],
      ["floor—", "The phrase was opened by a comma, so a dash cannot close it."],
    ],
    "“A geologist who drew some of the first detailed maps of the ocean floor” is extra information. A pair of commas sets it off, and the sentence still works without it.",
  ),
  boundary(
    "014",
    "medium",
    "In 1508, the pope asked Michelangelo to paint the ceiling of the Sistine Chapel. Michelangelo was not eager to do it. He thought of himself as a [_] he had already carved the statue of David.",
    "C",
    [
      [
        "sculptor. Although",
        "“Although he had already carved the statue of David” is not a complete sentence.",
      ],
      ["sculptor:", null],
      ["sculptor,", "A comma alone cannot join two complete sentences."],
      ["sculptor", "With no punctuation, the two complete sentences run together."],
    ],
    "A colon can follow a complete sentence and introduce an explanation of it. The David shows why he thought of himself as a sculptor.",
  ),
  boundary(
    "015",
    "hard",
    "The physicist Chien-Shiung Wu tested an idea that most of her colleagues took for [_] nature does not prefer left to right—and showed that it was wrong.",
    "B",
    [
      ["granted—that", null],
      ["granted, that", "The phrase ends with a dash, so it must begin with one."],
      [
        "granted; that",
        "A semicolon needs a complete sentence on each side, and it cannot pair with the dash.",
      ],
      [
        "granted that",
        "Nothing marks the start of the extra information, although a dash marks its end.",
      ],
    ],
    "“That nature does not prefer left to right” names the idea. It is set off by a pair of dashes, and the second dash is already in the sentence.",
  ),

  // ---------- Form, structure, and sense ----------
  form(
    "016",
    "easy",
    "The bones of a baby’s skull [_] not fully joined at birth. The soft gaps between them make birth easier and leave room for the brain to grow in the first years of life.",
    "A",
    [
      [
        "is",
        "The subject is “bones,” which is plural, and “skull” is only the closest noun.",
      ],
      ["was", "This is singular, and the subject is “bones.”"],
      ["are", null],
      ["has been", "This is singular, and the subject is “bones.”"],
    ],
    "Cross out “of a baby’s skull.” What remains is “the bones are not fully joined.”",
  ),
  form(
    "017",
    "easy",
    "Ants that find food lay down trails of scent on the way back to the nest. The rest of the colony can then follow [_] to the same place, adding more scent along the way.",
    "D",
    [
      ["them", null],
      ["one", "“One” would mean any single trail, but the ants laid down several."],
      ["this", "This is singular, but the noun that it would refer to is “trails.”"],
      [
        "it",
        "This would refer to “scent” or “food,” but what the colony follows is the “trails.”",
      ],
    ],
    "The colony follows the “trails of scent.” The main noun is “trails,” which is plural, so the pronoun is “them.”",
  ),
  form(
    "018",
    "medium",
    "The wreck lay in shallow water near the harbor, and anyone with a boat could have reached it. Hoping to keep the place a secret, [_]",
    "B",
    [
      ["the divers who found it told no one for a year.", null],
      [
        "the wreck was not mentioned by the divers for a year.",
        "This says that the wreck was hoping to keep a secret.",
      ],
      [
        "a year passed before the divers told anyone.",
        "This says that a year was hoping to keep a secret.",
      ],
      [
        "there was no word from the divers for a year.",
        "“There” cannot hope for anything, so the opening phrase has nobody to describe.",
      ],
    ],
    "An opening phrase describes the noun that comes right after it. The divers are the ones who hoped to keep the secret.",
  ),
  form(
    "019",
    "medium",
    "The main mirror of the James Webb Space Telescope, whose folded sides [_] into place after launch, is more than 21 feet wide. No rocket could have carried it without the folds.",
    "C",
    [
      ["swinging", "“Whose folded sides” needs a verb that can stand alone."],
      ["swung", null],
      [
        "having swung",
        "This cannot be the main verb of the clause that begins with “whose.”",
      ],
      ["to swing", "An infinitive cannot be the main verb of a clause."],
    ],
    "The clause “whose folded sides swung into place” needs its own complete verb. “Is” belongs to “the main mirror.”",
  ),
  form(
    "020",
    "hard",
    "For years, scholars believed that the two women wrote apart. But both [_] notebooks have survived, and they show that the women planned their novels at the same table.",
    "A",
    [
      [
        "sister’s",
        "This is the form for one sister, but “the two women” shows that there were two.",
      ],
      ["sisters", "The notebooks belong to the sisters, so an apostrophe is needed."],
      ["sisters’", null],
      ["sisters’s", "A plural that ends in “s” takes only an apostrophe."],
    ],
    "There are two sisters, and the notebooks belong to them. Write the plural, “sisters,” and then add an apostrophe.",
  ),

  // ---------- Transitions ----------
  transition(
    "021",
    "easy",
    "An owl can turn its head about three quarters of the way around. [_] its eyes can hardly move in their sockets at all.",
    "D",
    [
      [
        "For example,",
        "Eyes that hardly move are not an example of a head that turns far.",
      ],
      [
        "Similarly,",
        "The two facts are opposites, and this word joins things that are alike.",
      ],
      ["By contrast,", null],
      [
        "As a result,",
        "The turning head does not cause the still eyes but compensates for them.",
      ],
    ],
    "The first sentence is about great movement, and the second is about almost none.",
  ),
  transition(
    "022",
    "easy",
    "When the library was built in 1880, it had no electric lights. [_] its architect gave the reading room tall windows on three sides and a roof of glass.",
    "B",
    [
      ["For this reason,", null],
      [
        "Even so,",
        "This would mean that the windows are surprising, but they are a sensible answer to the problem.",
      ],
      ["For example,", "The windows are not an example of having no lights."],
      [
        "In other words,",
        "The second sentence adds a new fact and does not restate the first.",
      ],
    ],
    "The lack of lights is the cause, and the windows and glass roof are the effect.",
  ),
  transition(
    "023",
    "medium",
    "In 1928, Alexander Fleming noticed that a mold called penicillin killed bacteria, but he could not purify enough of it to treat patients. [_] Howard Florey and Ernst Chain led a team that found a way to do so.",
    "A",
    [
      [
        "As a result,",
        "Fleming’s failure did not cause the team’s success, which came years afterward.",
      ],
      ["Previously,", "The team worked after Fleming rather than before him."],
      [
        "In other words,",
        "The second sentence is a new event rather than a restatement.",
      ],
      ["About a decade later,", null],
    ],
    "The two sentences are steps in time: a discovery, and then the solution to the problem that it left.",
  ),
  transition(
    "024",
    "hard",
    "A recipe from 1750 asks for a piece of butter “the size of an egg.” To a cook today, such directions may seem careless. [_] they were practical: few kitchens had scales, but every cook knew the size of an egg.",
    "C",
    [
      [
        "Similarly,",
        "“Practical” is the opposite of “careless” rather than something like it.",
      ],
      ["In fact,", null],
      [
        "Consequently,",
        "Seeming careless today did not cause the directions to be practical in 1750.",
      ],
      [
        "For instance,",
        "The last sentence corrects the one before it and does not give an example of it.",
      ],
    ],
    "The words “may seem” prepare for a correction. “In fact” introduces what is true after what only seems to be.",
  ),

  // ---------- Rhetorical synthesis ----------
  synthesis(
    "025",
    "easy",
    "contrast the ears of the two foxes",
    notes(
      "The Arctic fox lives in the far north.",
      "It has short, rounded ears, which lose little heat.",
      "Its coat is white in winter and brown in summer.",
      "The fennec fox lives in the Sahara and other deserts.",
      "It has very long ears, which release heat.",
    ),
    "B",
    [
      [
        "The Arctic fox has short ears that lose little heat, while the fennec fox has long ears that release it.",
        null,
      ],
      [
        "The Arctic fox lives in the far north, while the fennec fox lives in the Sahara and other deserts.",
        "This contrasts where the foxes live rather than their ears.",
      ],
      [
        "The Arctic fox has short, rounded ears and a coat that is white in winter and brown in summer.",
        "This describes only one of the two foxes.",
      ],
      [
        "Like the Arctic fox, the fennec fox has ears that suit the place where it lives.",
        "This gives a likeness, and the goal is a contrast.",
      ],
    ],
    "The goal has two parts: ears, and a contrast. This choice names the ears of both foxes and joins them with “while.”",
  ),
  synthesis(
    "026",
    "medium",
    "introduce the Rosetta Stone to an audience that has never heard of it",
    notes(
      "The Rosetta Stone is a slab of dark stone that was found in Egypt in 1799.",
      "It was carved in 196 BCE.",
      "It gives the same text in three kinds of writing: hieroglyphs, Demotic, and ancient Greek.",
      "Scholars in 1799 could read ancient Greek but not hieroglyphs.",
      "In 1822, Jean-François Champollion explained how hieroglyphs work.",
    ),
    "D",
    [
      [
        "Champollion explained hieroglyphs in 1822, which was 23 years after the Rosetta Stone was found.",
        "This does not say what the stone is.",
      ],
      [
        "Unlike hieroglyphs, the ancient Greek on the Rosetta Stone could be read by scholars in 1799.",
        "This assumes that the audience already knows about the stone.",
      ],
      [
        "The Rosetta Stone, a slab carved in Egypt in 196 BCE, gives one text in three kinds of writing, which helped scholars to read hieroglyphs.",
        null,
      ],
      [
        "The Rosetta Stone was carved in 196 BCE, was found in 1799, and was still being studied in 1822.",
        "This gives dates and does not say what the stone is or why it matters.",
      ],
    ],
    "People who have never heard of it need to know what it is and why it matters. This choice tells them both.",
  ),
  synthesis(
    "027",
    "hard",
    "make a generalization about how seeds travel and support it with an example",
    notes(
      "The seeds of a plant often grow better if they land far from the parent.",
      "Maple seeds have thin wings and spin in the wind.",
      "Burdock seeds are held in burrs with small hooks that catch on fur.",
      "Coconuts can float in the sea for weeks.",
      "Jays bury acorns to eat later and forget some of them.",
    ),
    "A",
    [
      [
        "Maple seeds spin in the wind, burdock seeds catch on fur, and coconuts can float in the sea for weeks.",
        "This lists three examples with no general statement.",
      ],
      [
        "Many seeds are built for the way that they travel: burdock seeds, for instance, have hooks that catch on fur.",
        null,
      ],
      [
        "Because seeds often grow better if they land far from the parent, it helps a plant to have seeds that travel.",
        "This makes a general statement about why seeds travel, and it gives no example.",
      ],
      [
        "Acorns, which do not have wings or hooks, travel only when jays bury them and forget where they are.",
        "This is about one type of seed, and “only” goes beyond the notes.",
      ],
    ],
    "The part before the colon is true of many seeds, and the part after it gives one case that shows it.",
  ),
];
