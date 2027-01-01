// Thirteenth Reading and Writing set: the plains, the sea, and old coins, from booklets by
// the U.S. Geological Survey and the Atomic Energy Commission (see ../passages.js). The
// writing questions use original texts and notes with well-established facts.
import {
  COMPLETES,
  MAIN_IDEA,
  PURPOSE,
  meaning,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s13");
const { boundary, form, transition, synthesis } = writingItems("tp-rw-s13");

export const items = [
  // ---------- Two texts ----------
  item(
    "001",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-aec-turbidity", "tp-p-aec-tsunami"] },
    "Based on the texts, what do the motions described in Text 1 and Text 2 have in common?",
    "A",
    [
      [
        "They are caused by earthquakes under the sea.",
        "Only Text 2 names earthquakes as a cause.",
      ],
      [
        "They spread mud over the deep sea floor.",
        "Only Text 1 describes mud and debris.",
      ],
      [
        "They grow taller as they come near a coast.",
        "This is true of the waves in Text 2 rather than of the landslides.",
      ],
      ["They are fast and can do great damage.", null],
    ],
    "The landslides move “a mile a minute” and “destroy everything in their paths.” The waves travel at 500 miles an hour and can destroy “harbor and coastal installations.”",
  ),
  item(
    "002",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-usgs-missouri-before", "tp-p-usgs-missouri-after"] },
    "Based on the texts, what best explains why the Missouri River no longer follows the course described in Text 1?",
    "D",
    [
      ["Ice blocked its path and turned it east.", null],
      [
        "Its water was used up by farms and cities.",
        "Neither text mentions farms or cities.",
      ],
      [
        "An earthquake raised the land in Montana.",
        "Neither text mentions an earthquake or rising land.",
      ],
      [
        "Its major tributaries stopped flowing into it.",
        "Text 1 names the tributaries but does not say that they stopped.",
      ],
    ],
    "Text 1 says that the river once flowed to Hudson Bay. Text 2 says that the ice front blocked such streams, “diverting them eastward.”",
  ),
  item(
    "003",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-usgs-young-land", "tp-p-usgs-old-surface"] },
    "Based on the texts, how does the surface of the High Plains (Text 2) compare with most of the landforms of the Great Plains (Text 1)?",
    "B",
    [
      [
        "It has been cut more deeply by streams.",
        "Text 2 says that streams have changed it very little.",
      ],
      [
        "It was formed by the same streams at the same time.",
        "Text 2 puts it before the last 2 million years, when most landforms were made.",
      ],
      ["It is older and has changed less.", null],
      [
        "It is younger, because wind is still covering it with sand.",
        "Wind has added sand, but the surface beneath is 5 million years old.",
      ],
    ],
    "Most landforms in Text 1 date from “the last 2 million years.” The surface in Text 2 is 5 million years old and “little modified by streams.”",
  ),
  item(
    "004",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-aec-turning-over", "tp-p-aec-greenland"] },
    "Based on the texts, how does the study described in Text 2 bear on the cycle described in Text 1?",
    "D",
    [
      [
        "It shows that oxygen does not reach the deep sea.",
        "The study measured strontium-90, and Text 1 says that oxygen is carried down slowly.",
      ],
      ["It fits with the idea that the cycle is slow.", null],
      [
        "It shows that tiny sea plants drive the cycle.",
        "The study did not deal with plants.",
      ],
      [
        "It suggests that the cycle takes only a year or two.",
        "The fast mixing was only in the top 800 meters, and little reached the deeper layer.",
      ],
    ],
    "Text 1 says that the cycle “may take hundreds of years.” In Text 2, deep water held much less fallout, a sign that surface water and deep water trade places slowly.",
  ),

  // ---------- Command of evidence ----------
  item(
    "005",
    "command-of-evidence",
    "easy",
    { variant: "textual", passageId: "tp-p-usgs-llano" },
    "Which finding, if true, would most directly support the suggestion about how the Llano Estacado got its name?",
    "C",
    [
      [
        "Many places in Texas and New Mexico have names that come from Spanish.",
        "This does not explain why the word for “staked” was chosen.",
      ],
      [
        "An old map shows several rivers and hills on the Llano Estacado.",
        "This would weaken the idea that the land has no landmarks.",
      ],
      [
        "Ranchers there used wooden stakes to hold up fences in the 1880s.",
        "These stakes came later and were unrelated to finding the way.",
      ],
      ["An early traveler’s diary tells of setting stakes to mark the way.", null],
    ],
    "The suggestion is that travelers “set lines of stakes” to find their way back. A diary that describes someone doing so is direct evidence.",
  ),
  item(
    "006",
    "command-of-evidence",
    "easy",
    { variant: "textual", passageId: "tp-p-usgs-spruce" },
    "Which finding, if true, would most directly support the author’s claim about forests in Kansas?",
    "B",
    [
      [
        "Kansas receives less rain today than the states to its east.",
        "This concerns today rather than the time of the glacier.",
      ],
      [
        "Spruce trees grow well in parts of Canada today.",
        "This tells where spruce grows now rather than where it once grew.",
      ],
      ["Spruce pollen was found in 13,000-year-old mud in Kansas.", null],
      [
        "Tools made by people 9,000 years ago were found under the grass in Kansas.",
        "Tools do not show what types of trees grew there.",
      ],
    ],
    "The claim is that spruce forest reached Kansas 12,000 to 14,000 years ago. Spruce pollen of that age in Kansas is what the claim predicts.",
  ),
  item(
    "007",
    "command-of-evidence",
    "medium",
    { variant: "textual", passageId: "tp-p-aec-crabs" },
    "Which finding, if true, would most directly support the author’s conclusion about adult crabs?",
    "C",
    [
      [
        "Traps set in deep water usually catch many more crabs in summer than in winter.",
        "This shows a change with the season but does not address male and female crabs.",
      ],
      [
        "Female crabs of this species are usually smaller than male crabs.",
        "A difference in size does not show that they live apart.",
      ],
      [
        "Young crabs of both sexes are found together near the shore.",
        "The author makes an exception for young crabs, so this does not test the conclusion.",
      ],
      ["In most months, males are caught at one depth, and females at another.", null],
    ],
    "The conclusion is that males and females “lead separate lives” for most of the year. Finding them at different depths in most months supports it.",
  ),
  item(
    "008",
    "command-of-evidence",
    "medium",
    { variant: "textual", passageId: "tp-p-aec-seafood" },
    "Which finding, if true, would most directly weaken the author’s claim about commercial fishermen?",
    "A",
    [
      [
        "Untreated seafood spoils in a few days, even under refrigeration.",
        "This would make the treatment more useful rather than less.",
      ],
      ["Few shoppers will buy seafood treated with radiation.", null],
      [
        "The treatment works better on shrimp than on some kinds of fish.",
        "Fishermen could still gain from the kinds that it works on.",
      ],
      [
        "Small accelerators have become cheaper to build and run.",
        "This would make the treatment easier to use.",
      ],
    ],
    "The claim is that the fishermen’s “markets would be much expanded.” If few people will buy the treated seafood, the markets will not grow.",
  ),

  // ---------- Inferences ----------
  item(
    "009",
    "inferences",
    "easy",
    "aec-coins",
    COMPLETES,
    "B",
    [
      [
        "find out who had given the coins to the museum.",
        "The metals in a coin do not show who owned it.",
      ],
      [
        "raise the price of the coins that were real.",
        "The text concerns telling coins apart rather than prices.",
      ],
      [
        "learn how forgers melted their gold.",
        "The analysis shows which metals are present rather than how they were melted.",
      ],
      ["decide if the doubtful pieces were real or fake.", null],
    ],
    "The forger’s mix of metals is not likely to match the real one. Therefore, finding out the mix would separate the real coins from the fakes.",
  ),
  item(
    "010",
    "inferences",
    "easy",
    "usgs-narrow-valley",
    COMPLETES,
    "B",
    [
      [
        "wide and flat, and its walls have worn away.",
        "The text says that it is “much narrower and has steeper walls.”",
      ],
      [
        "just like the valley of the north-flowing river.",
        "The first sentence says that the two are “markedly different.”",
      ],
      [
        "little modified, except by huge landslides that have affected both walls of the valley.",
        null,
      ],
      [
        "covered by ice for most of every year.",
        "The ice sheets are long gone, and the text does not address ice today.",
      ],
    ],
    "A young valley has had less time to change. This fits with walls that are still steep.",
  ),
  item(
    "011",
    "inferences",
    "medium",
    "aec-red-dye",
    COMPLETES,
    "C",
    [
      ["the greater ease with which it is detected.", null],
      [
        "the harm that it does to fish and plants.",
        "Harm would make it a worse tracer, and the text does not mention any.",
      ],
      [
        "the fact that it cannot be seen in small amounts.",
        "The first sentence says that very small amounts can be found.",
      ],
      [
        "the speed with which it sinks to the bottom.",
        "A tracer must move with the water, and sinking would spoil it.",
      ],
    ],
    "The text has just said that the dye can be found at “one-tenth part per billion.” Being easy to find is what makes a tracer good.",
  ),

  // ---------- Words in context ----------
  item(
    "012",
    "words-in-context",
    "easy",
    "aec-salmon",
    meaning("untold"),
    "A",
    [
      [
        "secret",
        "The word can mean this of a story, but here it describes numbers of fish.",
      ],
      ["equal", "Nothing in the text compares the numbers."],
      ["great", null],
      ["shrinking", "The text does not say that the numbers are going down."],
    ],
    "The fish “concentrate” in streams in these numbers. There are too many to count.",
  ),
  item(
    "013",
    "words-in-context",
    "medium",
    "usgs-skyline",
    meaning("etched"),
    "B",
    [
      ["clearly outlined", null],
      [
        "carved by acid",
        "This is how a metal plate is etched, but these lines are hills seen from far away.",
      ],
      [
        "slowly erased",
        "This is nearly the opposite, since the lines “stand” where the traveler can see them.",
      ],
      ["carefully painted", "Nobody made these lines, and the text describes real land."],
    ],
    "The traveler sees flat surfaces on the skyline. They stand out sharply “against the sky.”",
  ),

  // ---------- Structure and central ideas ----------
  item(
    "014",
    "text-structure",
    "easy",
    "aec-el-nino",
    PURPOSE,
    "A",
    [
      [
        "To explain why warm water rises in some years",
        "The text describes what happens and does not give the cause.",
      ],
      [
        "To argue that fishing on the coast should be limited by law",
        "The fisheries close because of the warm water, and no law is proposed.",
      ],
      [
        "To describe how the people of the coast prepare for heavy rains",
        "The rain is mentioned, but no one is shown preparing for it.",
      ],
      ["To show how a change in the sea can harm both wildlife and people", null],
    ],
    "The text lists the damage: dead fish and birds, closed fisheries, and heavy rain. Then it says what this shows about “dependence on the sea.”",
  ),
  item(
    "015",
    "text-structure",
    "medium",
    "usgs-rock-clock",
    PURPOSE,
    "D",
    [
      [
        "To compare the ages of several kinds of rock",
        "No rocks are compared, and no ages are given.",
      ],
      ["To explain how scientists can find the age of some rocks", null],
      [
        "To warn that some rocks are dangerous because they are radioactive",
        "Radioactive elements are described as a tool rather than as a danger.",
      ],
      [
        "To describe how melted rock becomes solid",
        "The text says that the rocks were “once molten” and does not explain the change.",
      ],
    ],
    "The text names an “atomic clock,” tells how it runs, and ends by saying that the age “can be calculated.”",
  ),
  item(
    "016",
    "central-ideas",
    "easy",
    "aec-drifting",
    "According to the text, what happens to waste from sea life as it sinks?",
    "A",
    [
      [
        "It is carried back to the surface by currents.",
        "The text says that it drifts downward, and it names no currents.",
      ],
      ["It trades material with the water around it.", null],
      [
        "It turns into rock before it reaches the bottom.",
        "It adds to the sediments at the bottom, and no rock is mentioned.",
      ],
      [
        "It is eaten by sea birds.",
        "Animals of the sea floor are mentioned, and birds are not.",
      ],
    ],
    "“As it sinks there is a constant exchange of matter between it and the surrounding water.”",
  ),
  item(
    "017",
    "central-ideas",
    "medium",
    "aec-desalting",
    MAIN_IDEA,
    "B",
    [
      [
        "Desalting plants should not be built near the ocean.",
        "The author calls for study and does not oppose the plants.",
      ],
      [
        "New desalting plants will release large amounts of hot, salty water.",
        "This is a detail, and it explains why more study is needed.",
      ],
      ["As desalting plants grow, their effects on the sea must be studied.", null],
      [
        "Desalting plants use heat to take the salt out of seawater.",
        "The water that they release is hot, but how they work is not explained.",
      ],
    ],
    "The first sentence says that new plants “will in itself require” more study of the ocean. The second gives the reason: the plants will send hot, salty water into it.",
  ),

  // ---------- Conventions ----------
  boundary(
    "018",
    "easy",
    "The wood frog spends the winter under leaves on the forest [_] body can freeze, and when spring comes, it thaws and hops away.",
    "D",
    [
      ["floor. Its", null],
      ["floor, its", "Two complete sentences cannot be joined by a comma alone."],
      ["floor its", "Nothing marks where the first sentence ends."],
      ["floor: and its", "A colon does not go before “and.”"],
    ],
    "What comes before the blank is a complete sentence, and so is what comes after. A period separates them.",
  ),
  boundary(
    "019",
    "hard",
    "The poet Phillis Wheatley, whose first book was printed in London in [_] had been brought to Boston as a child and enslaved there; she learned to read English within two years.",
    "A",
    [
      [
        "1773",
        "The phrase that begins with “whose” opens with a comma, and it must close with one.",
      ],
      ["1773,", null],
      [
        "1773;",
        "A semicolon would cut the subject, “Wheatley,” off from its verb, “had been brought.”",
      ],
      [
        "1773 and",
        "This would join two verbs, but “was printed” belongs to the book rather than to the poet.",
      ],
    ],
    "“Whose first book was printed in London in 1773” is extra information. It needs a comma on each side.",
  ),
  form(
    "020",
    "easy",
    "By the time the first explorers reached the South Pole in 1911, people [_] about what lay at the bottom of the world for hundreds of years.",
    "B",
    [
      ["had wondered", null],
      [
        "have wondered",
        "This tense reaches up to now, and the sentence concerns a time before 1911.",
      ],
      ["wonder", "The present tense does not fit with 1911."],
      ["will wonder", "The wondering came before the explorers arrived."],
    ],
    "The wondering came before another past event. “By the time” calls for the past perfect.",
  ),
  form(
    "021",
    "medium",
    "Each of the paintings in the caves at Lascaux [_] made by people who worked by the light of small lamps that burned animal fat.",
    "A",
    [
      ["were", "This agrees with “paintings,” which is not the subject."],
      ["have been", "This form is plural, and the subject is “each.”"],
      ["was", null],
      ["are being", "The painting was done many thousands of years ago."],
    ],
    "The subject is “each,” and it is always singular.",
  ),

  // ---------- Transitions ----------
  transition(
    "022",
    "easy",
    "The first computer programs were stored on paper cards with holes in them. A large program could fill a whole box of cards. [_] a program thousands of times as large fits on a chip smaller than a fingernail.",
    "C",
    [
      ["For example,", "A chip is not an example of a box of cards."],
      ["In other words,", "The last sentence says something new and does not repeat."],
      ["Therefore,", "The size of the box of cards did not cause chips to be small."],
      ["Today,", null],
    ],
    "The first sentences describe the past, and the last describes the present. A word about time marks the change.",
  ),
  transition(
    "023",
    "hard",
    "Many people believe that a goldfish forgets everything after a few seconds. [_] goldfish in one kind of experiment learn to press a lever for food, and they still know how weeks later.",
    "A",
    [
      ["Similarly,", "The experiment does not agree with the belief but contradicts it."],
      ["In fact,", null],
      ["As a result,", "The belief did not cause the fish to learn."],
      [
        "Afterward,",
        "The two sentences are about a belief and a test of it rather than about one event after another.",
      ],
    ],
    "The first sentence gives a common belief. The second gives evidence that it is wrong.",
  ),

  // ---------- Notes ----------
  synthesis(
    "024",
    "easy",
    "emphasize a similarity between the two instruments",
    notes(
      "The piano and the harpsichord are both keyboard instruments.",
      "Both make sound with strings inside a wooden case.",
      "In a harpsichord, the strings are plucked.",
      "In a piano, the strings are struck by small hammers.",
      "A piano can play loudly or softly, depending on how hard the keys are pressed.",
    ),
    "C",
    [
      [
        "Like the harpsichord, the piano is a keyboard instrument that makes sound with strings inside a wooden case.",
        null,
      ],
      [
        "The strings of a harpsichord are plucked, but the strings of a piano are struck by small hammers.",
        "This is a difference.",
      ],
      [
        "A piano can play loudly or softly, depending on how hard its keys are pressed.",
        "This concerns only one of the two.",
      ],
      [
        "Small hammers strike the strings of a piano, which is inside a wooden case.",
        "The harpsichord is missing.",
      ],
    ],
    "The goal is a similarity. Keyboards, strings, and wooden cases belong to both.",
  ),
  synthesis(
    "025",
    "hard",
    "use the example of the Mpemba study to show that a famous claim is still uncertain",
    notes(
      "Erasto Mpemba was a student in Tanzania in the 1960s.",
      "He noticed that hot ice cream mix seemed to freeze sooner than cold mix.",
      "He and the physicist Denis Osborne published a paper about it in 1969.",
      "Some later experiments found the same effect with hot water.",
      "A 2016 study found no clear evidence for the effect.",
    ),
    "D",
    [
      [
        "Erasto Mpemba, a student in Tanzania in the 1960s, noticed that hot ice cream mix seemed to freeze sooner than cold mix.",
        "This tells the story and gives no sign of doubt.",
      ],
      [
        "Although Mpemba and Osborne reported in 1969 that hot liquid could freeze sooner than cold, later experiments have disagreed about the effect.",
        null,
      ],
      [
        "In 1969, the physicist Denis Osborne published a paper with a student who had noticed something about ice cream.",
        "The claim itself is excluded.",
      ],
      [
        "Some later experiments found, as Mpemba had, that hot water can freeze sooner than cold water.",
        "This gives only the results on one side.",
      ],
    ],
    "To show that a claim is uncertain, a sentence has to give the claim and say that the evidence is divided.",
  ),
];
