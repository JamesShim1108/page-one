// Twentieth Reading and Writing set. The reading questions are on public-domain
// passages from Darwin, Wharton, Muir, and Douglass (see ../passages.js). The questions
// on data, grammar, transitions, and notes have original texts.
import {
  COMPLETES,
  FUNCTION,
  MAIN_IDEA,
  PRECISE,
  PURPOSE,
  STRUCTURE,
  meaning,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s20");
const { build, boundary, form, transition, synthesis } = writingItems("tp-rw-s20");
const table = (title, columns, rows) => ({
  variant: "quantitative",
  table: { title, columns, rows, data: "illustrative" },
});

export const items = [
  // ---------- Words in context ----------
  item(
    "001",
    "words-in-context",
    "easy",
    "yosemite-cedar",
    PRECISE,
    "D",
    [
      [
        "crowded and sheltered",
        "The trees grow “in the wind,” and they never form a forest.",
      ],
      ["separate and independent", null],
      ["tender and delicate", "The tree is called “sturdy” and “storm-enduring.”"],
      ["bare and lifeless", "It keeps its “tough health” for two thousand years."],
    ],
    "The word “but” sets the blank against “anything like a forest.” These trees grow alone, each one holding on to the rock by itself.",
  ),
  item(
    "002",
    "words-in-context",
    "medium",
    "yosemite-keith",
    meaning("ripe"),
    "A",
    [
      [
        "Ready to be eaten",
        "This is the usual meaning, but the text concerns the colors of leaves.",
      ],
      [
        "Old and spoiled",
        "Muir is praising the valley, and the rocks “seemed to glow with life.”",
      ],
      [
        "Likely to change soon",
        "The text concerns how the leaves look on this visit rather than what will happen to them.",
      ],
      ["At their fullest and best", null],
    ],
    "The visit is in autumn, and the colors help to put the artist “under their spell.” They have reached their peak, as ripe fruit has.",
  ),
  item(
    "003",
    "words-in-context",
    "hard",
    "wharton-leisure",
    meaning("vagrancy"),
    "D",
    [
      ["Wandering", null],
      [
        "Poverty",
        "A vagrant may be poor, but here the word describes a pleasure of the mind.",
      ],
      ["Confusion", "Lily feels “leisure and safety,” and she enjoys herself."],
      [
        "Laziness",
        "She is not avoiding work, and “time to talk” suggests an active mind.",
      ],
    ],
    "She has “no definite object to be led up to,” so her thoughts can go wherever they like. A vagrant is a person who wanders from place to place.",
  ),
  item(
    "004",
    "words-in-context",
    "medium",
    "darwin-garden",
    PRECISE,
    "B",
    [
      ["endless points", null],
      [
        "few points",
        "The results of variation are “infinitely complex and diversified.”",
      ],
      ["harmful points", "Nothing in the text says that the differences do damage."],
      [
        "imaginary points",
        "Darwin asks readers to study real differences in real plants.",
      ],
    ],
    "The first sentence calls the results of variation “infinitely” diversified. The blank needs a word that fits with a very great number of differences.",
  ),

  // ---------- Central ideas ----------
  item(
    "005",
    "central-ideas",
    "easy",
    "yosemite-dogwood",
    MAIN_IDEA,
    "D",
    [
      [
        "The dogwood flowers best when it is covered with snow.",
        "It only “looks as if” it were covered with snow.",
      ],
      [
        "The dogwood grows only beside streams that flood in spring.",
        "The flood tells when the tree flowers rather than where it grows.",
      ],
      ["The dogwood is a splendid sight both in spring and in autumn.", null],
      [
        "The dogwood has larger flowers than any other tree in the valley.",
        "Muir gives a size, but he does not compare it with other trees.",
      ],
    ],
    "The text gives the tree’s white flowers in spring and then its bright crimson leaves in “Indian summer,” a warm part of autumn. Both are a “show.”",
  ),
  item(
    "006",
    "central-ideas",
    "medium",
    "yosemite-streams",
    MAIN_IDEA,
    "B",
    [
      [
        "The streams are quiet late in the summer, but their sound is still beautiful.",
        null,
      ],
      [
        "The streams are at their most beautiful during the spring thaw.",
        "The thaw comes first in the text, but Muir gives his praise to the low water of late summer.",
      ],
      [
        "The streams dry up by the end of the summer because little snow falls.",
        "They are at their “lowest ebb,” but they still run and fall.",
      ],
      [
        "The streams are louder in the forest than they are in the high Sierra.",
        "The two regions differ in when the thaw comes.",
      ],
    ],
    "After the thaw, the water sinks until it hardly sings “above a whisper.” The last sentence turns with “But”: the singing is “always ineffably fine in tone.”",
  ),
  item(
    "007",
    "central-ideas",
    "hard",
    "darwin-lines",
    MAIN_IDEA,
    "A",
    [
      [
        "Naturalists have agreed on where one species ends and another begins.",
        "The text says that no clear line “has as yet been drawn.”",
      ],
      [
        "The groups that naturalists name shade into one another, which hints that one can turn into another.",
        null,
      ],
      [
        "Individual differences are too small to be of interest to naturalists.",
        "Darwin treats them as the first step in the series.",
      ],
      [
        "Sub-species are more important to study than species are.",
        "He does not say that one group matters more than another.",
      ],
    ],
    "The differences “blend into each other,” from individuals up to species. Such a series suggests “an actual passage” from one to the next.",
  ),

  // ---------- Structure and purpose ----------
  item(
    "008",
    "text-structure",
    "easy",
    "yosemite-clouds",
    PURPOSE,
    "C",
    [
      [
        "To explain what causes clouds to form late in the autumn",
        "The text gives no cause for the clouds.",
      ],
      [
        "To warn travelers that it is dangerous to walk among the cliffs",
        "The clouds are gentle here, and no danger is named.",
      ],
      [
        "To complain that the trees have lost their bright colors",
        "The dim leaves only help to tell the time of year.",
      ],
      ["To compare the drifting clouds to living things", null],
    ],
    "Muir says that the clouds are “like living creatures looking for work.” He has them hover, caress, and wander.",
  ),
  item(
    "009",
    "text-structure",
    "medium",
    "wharton-spring",
    STRUCTURE,
    "C",
    [
      [
        "It lists several cities and then tells which one Selden likes best.",
        "New York, Paris, and the south are stages of a journey, and no one ranks them.",
      ],
      [
        "It describes a quarrel and then shows how it was settled.",
        "There is no quarrel in the text.",
      ],
      [
        "It describes Selden’s fondness for work and then the reasons for it.",
        "The text moves away from his work and toward his pleasure in travel.",
      ],
      [
        "It describes a dreary season that Selden tried to ignore and then the relief of leaving it.",
        null,
      ],
    ],
    "First there is the ugly winter, which Selden “told himself” did not matter. Then he goes away, and he begins to feel a “renewed zest.”",
  ),
  item(
    "010",
    "text-structure",
    "hard",
    {
      passageId: "tp-p-darwin-flyingfish",
      underline:
        "If this had been effected, who would have ever imagined that in an early transitional state they had been inhabitants of the open ocean, and had used their incipient organs of flight exclusively, as far as we know, to escape being devoured by other fish?",
    },
    FUNCTION,
    "A",
    [
      [
        "It admits that fish could never have developed wings that work.",
        "He has just called this “conceivable.”",
      ],
      [
        "It suggests that a finished animal may give no clue to how its parts were first used.",
        null,
      ],
      [
        "It gives evidence that birds are descended from flying fish.",
        "Birds are one of the groups that fly, and he does not say that they came from fish.",
      ],
      [
        "It describes an experiment that would show how fish learned to fly.",
        "He is imagining a case, and there is no experiment.",
      ],
    ],
    "Darwin imagines a flying fish that has become “perfectly winged.” Someone who saw it could not guess that its wings began as a way to escape from other fish.",
  ),

  // ---------- Two texts ----------
  item(
    "011",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-yosemite-beds", "tp-p-wharton-boarding"] },
    "Based on the texts, how does the man in Text 1 differ from Lily in Text 2?",
    "D",
    [
      ["He pays little attention to comfort, while she longs for it.", null],
      [
        "He has many servants, while she does everything for herself.",
        "He cooks for himself outdoors, and a servant brings her breakfast.",
      ],
      [
        "He sleeps badly, while she falls asleep with ease.",
        "Neither text says how well anyone sleeps.",
      ],
      [
        "He dislikes his own cooking, while she enjoys what she is served.",
        "Nothing shows that he dislikes it, and she refuses her breakfast.",
      ],
    ],
    "He “would lie down anywhere on any ground.” Lily is bothered by “small aggravations” and yearns for a “luxurious world.”",
  ),
  item(
    "012",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-yosemite-lamon", "tp-p-douglass-writing"] },
    "Based on the texts, what do the settler (Text 1) and Douglass (Text 2) have in common?",
    "C",
    [
      ["Each one meets with doubt from other people and goes ahead with his work.", null],
      [
        "Each one gives up a plan because of what other people say.",
        "The settler plants his garden, and Douglass writes out his story.",
      ],
      [
        "Each one writes a book to answer the people who doubt him.",
        "Only Douglass writes anything.",
      ],
      [
        "Each one is praised by his neighbors for being brave.",
        "The settler’s neighbors call him “foolish,” and Douglass mentions no praise.",
      ],
    ],
    "Neighbors tell the settler that he “would surely starve.” Some people “doubted” that Douglass had been enslaved, so he gave names, places, and dates that they could check.",
  ),
  item(
    "013",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-yosemite-sequoia", "tp-p-darwin-remains"] },
    "Muir (Text 1) finds no trace of old sequoias beyond the groves. Based on the texts, how would he most likely answer a reader who raised Darwin’s point (Text 2) as an objection?",
    "A",
    [
      [
        "He would say that he found many remains that other people had missed.",
        "His search failed “to reveal a single trace.”",
      ],
      [
        "He would say that only animals can be lost without leaving remains.",
        "Muir does not address animals.",
      ],
      [
        "He would say that the remains of sequoias last so long that some would have been found.",
        null,
      ],
      [
        "He would say that sequoias once grew over a much wider area.",
        "This is the common belief that he rejects.",
      ],
    ],
    "Darwin says that many living things leave no remains, so finding none may prove little. Muir has an answer ready: the “monuments” of a sequoia would last “more than ten thousand years.”",
  ),

  // ---------- Inferences ----------
  item(
    "014",
    "inferences",
    "easy",
    "douglass-steamers",
    COMPLETES,
    "B",
    [
      ["to escape from slavery", null],
      [
        "to settle in St. Michael’s",
        "He is being sent there, and the ships that he watches go the other way.",
      ],
      [
        "to become the captain of our sloop",
        "He watches the steamers, and the sloop is only what carries him.",
      ],
      ["to sell goods in Philadelphia", "Nothing in the text concerns trade."],
    ],
    "He is enslaved, and he studies the route of ships that go to Philadelphia, a city in a free state. Knowing their course could help him to get away.",
  ),
  item(
    "015",
    "inferences",
    "medium",
    "wharton-train",
    COMPLETES,
    "C",
    [
      [
        "as badly as she had always feared",
        "Her “eye brightened,” so her mood is getting better.",
      ],
      [
        "without her speaking to anyone on the train",
        "She is glad to have him “to herself in the train.”",
      ],
      [
        "before she could reach Bellomont",
        "Nothing suggests that the journey will be cut short.",
      ],
      ["more favourably than it had begun", null],
    ],
    "Meeting Mr. Gryce is “luck,” and it drives away “perturbing thoughts.” “After all” signals that things may turn out better than she had expected.",
  ),
  item(
    "016",
    "inferences",
    "medium",
    "wharton-gryce",
    COMPLETES,
    "D",
    [
      [
        "though he had never seen the collection",
        "He owns it, and he likes to read about it.",
      ],
      ["though it had been stolen from his uncle", "His uncle left it to him."],
      ["though it had been his own work", null],
      [
        "though it were worth nothing at all",
        "The collection was “already noted,” and he is proud of it.",
      ],
    ],
    "He did nothing to make the collection, yet he is proud of it. The next sentence says that he “came to regard it as such,” so the blank must name something that would earn such pride.",
  ),
  item(
    "017",
    "inferences",
    "hard",
    "darwin-eye",
    COMPLETES,
    "C",
    [
      ["conquer his imagination", null],
      [
        "yield to his first impression",
        "First impressions make the idea hard to accept, and Darwin wants the reader to accept it.",
      ],
      [
        "wait until every step is known",
        "The reader should go on “although” he does not know the steps.",
      ],
      [
        "reject the theory of descent",
        "The theory has just explained “large bodies of facts.”",
      ],
    ],
    "It is difficult to picture an eagle’s eye forming in small steps. Darwin says that a reader who has accepted the evidence “ought not to hesitate,” even if he cannot picture it.",
  ),

  // ---------- Data ----------
  build(
    "018",
    "rw-command-of-evidence",
    "easy",
    "Which choice most effectively uses data from the table to complete the statement?",
    "A student measured how long it took ice cubes of the same size to melt on four surfaces in one room. All four surfaces were at the same temperature, but some carried heat to the ice faster than others. For example, the ice on the metal tray [_]",
    "D",
    [
      ["melted in 14 minutes, while the ice on the wooden board took 71 minutes.", null],
      [
        "melted in 71 minutes, while the ice on the wooden board took 14 minutes.",
        "This gives each surface the time of the other.",
      ],
      [
        "was the same size as the ice on the wooden board.",
        "This is true, but it uses no data and does not show a difference.",
      ],
      [
        "melted in 14 minutes, while the ice on the plate melted in 38 minutes.",
        "The time for the plate is 45 minutes, and 38 is the time for the stone.",
      ],
    ],
    "The statement needs two surfaces that melted the ice at different speeds. Metal took 14 minutes and wood took 71.",
    {
      completes: true,
      ...table(
        "Time for an ice cube to melt",
        ["Surface", "Minutes"],
        [
          ["Metal tray", "14"],
          ["Stone tile", "38"],
          ["China plate", "45"],
          ["Wooden board", "71"],
        ],
      ),
    },
  ),
  build(
    "019",
    "rw-command-of-evidence",
    "medium",
    "Which choice most effectively uses data from the table to support the teacher’s conclusion?",
    "A teacher had three groups of students study the same list of 40 words for 30 minutes. One group read the list again and again. One group made and used flash cards. The third group did the same with flash cards, but in three sessions of 10 minutes on different days. The teacher concluded that how the time was divided mattered even when the method was the same.",
    "A",
    [
      [
        "The group that used cards on three days remembered 31 words a week later, more than either of the other groups.",
        "This is true, but it does not single out the two groups that used the same method.",
      ],
      [
        "The group that read the list remembered 11 words a week later, and the group that used cards in one session remembered 19.",
        "These two groups used different methods.",
      ],
      [
        "A week later, the group that used cards on three days remembered 31 words, and the group that used them in one session remembered 19.",
        null,
      ],
      [
        "On the same day, the group that used cards in one session remembered 34 words, and the group that read the list remembered 30.",
        "This compares two methods and does not address how the time was divided.",
      ],
    ],
    "The conclusion is about dividing the time while the method stays the same. Only the two groups with cards share a method.",
    table(
      "Words remembered out of 40",
      ["Group", "Same day", "A week later"],
      [
        ["Read again, one session", "30", "11"],
        ["Cards, one session", "34", "19"],
        ["Cards, three sessions", "33", "31"],
      ],
    ),
  ),
  build(
    "020",
    "rw-command-of-evidence",
    "hard",
    "Which choice best describes data in the table that weaken the mayor’s claim?",
    "In 2021, a city added bus lanes to Main Street but not to Hill Street, which is close by and just as busy. By 2023, buses on Main Street were running faster. The mayor claimed that the new lanes were the cause.",
    "D",
    [
      [
        "Buses on Main Street sped up from 9 to 12 miles per hour between 2021 and 2023.",
        "This is the change that the mayor wants to explain.",
      ],
      [
        "Buses on Hill Street sped up by the same amount, from 10 to 13 miles per hour, with no new lanes.",
        null,
      ],
      [
        "Buses were faster on Hill Street than on Main Street in 2021.",
        "A difference at the start does not tell what caused the change.",
      ],
      [
        "Buses on both streets were slower in 2021 than they were in 2023.",
        "This hints at the problem but does not show that the gains were equal.",
      ],
    ],
    "If the lanes were the cause, buses should have gained more on the street that got them. Hill Street gained just as much without lanes, so something else may have helped both.",
    table(
      "Average bus speed (miles per hour)",
      ["Street", "2021", "2023"],
      [
        ["Main Street (lanes added)", "9", "12"],
        ["Hill Street (no lanes)", "10", "13"],
      ],
    ),
  ),

  // ---------- Boundaries ----------
  boundary(
    "021",
    "easy",
    "The painter Alma Thomas taught art at a school in Washington, D.C., for 35 [_] she retired in 1960 and began to paint full time.",
    "A",
    [
      [
        "years,",
        "Both parts are complete sentences, and a comma is too weak to join them.",
      ],
      ["years", "With no mark, one sentence runs into the next."],
      ["years and,", "With “and,” the comma goes at the end of the first sentence."],
      ["years;", null],
    ],
    "“Thomas taught art” and “she retired” each have a subject and a verb. A semicolon can join two complete sentences.",
  ),
  boundary(
    "022",
    "medium",
    "Bamboo, one of the fastest-growing plants in the [_] nearly a meter in a single day. Its roots spread underground and feed many stems at once, so a whole grove may be a single plant.",
    "A",
    [
      [
        "world can grow",
        "The description opens with a comma after “Bamboo,” so it must close with one.",
      ],
      ["world, can grow", null],
      ["world; can grow", "A semicolon would cut the subject off from its verb."],
      ["world, and can grow", "“And” leaves “bamboo” without a verb of its own."],
    ],
    "“One of the fastest-growing plants in the world” is extra information about bamboo. It needs a comma on each side.",
  ),
  boundary(
    "023",
    "medium",
    "A violin maker chooses the wood with great care. The top is usually [_] which is light and carries sound well, and the back is usually maple.",
    "A",
    [
      [
        "spruce;",
        "“Which is light” is not a complete sentence, so a semicolon cannot come before it.",
      ],
      ["spruce,", null],
      [
        "spruce",
        "The words that begin with “which” are extra, and a comma has to set them off.",
      ],
      [
        "spruce:",
        "A colon introduces an explanation or a list and does not go before “which” here.",
      ],
    ],
    "“Which is light and carries sound well” adds a detail about spruce. Commas set it off on both sides.",
  ),
  boundary(
    "024",
    "hard",
    "When the crew of the ship Belgica was trapped in Antarctic ice in 1898, the doctor told the men to eat fresh penguin and seal [_] those who agreed soon recovered from scurvy, a disease caused by a lack of vitamin C.",
    "B",
    [
      ["meat, and", null],
      [
        "meat, those",
        "This would repeat “those,” and a comma cannot join two complete sentences.",
      ],
      ["meat and,", "The comma must come before “and,” where the first sentence ends."],
      ["meat", "Without a mark or a joining word, two sentences run together."],
    ],
    "“The doctor told the men” and “those who agreed soon recovered” are both complete. A comma with “and” joins them.",
  ),
  boundary(
    "025",
    "hard",
    "Three writers are often named as the founders of modern science [_] whose stories explored the sea and the sky; Mary Shelley, whose scientist makes a living being; and H. G. Wells, who imagined a machine that travels through time.",
    "D",
    [
      [
        "fiction, Jules Verne,",
        "A comma does not show that a list of three people is about to begin.",
      ],
      [
        "fiction; Jules Verne,",
        "What follows is a list rather than a complete sentence, so a semicolon does not fit.",
      ],
      ["fiction: Jules Verne,", null],
      [
        "fiction: Jules Verne;",
        "The words from “whose” to “sky” belong to Verne, and a semicolon cuts them off.",
      ],
    ],
    "The first part is a complete sentence that promises three names, so a colon introduces them. A comma after “Verne” sets off his description, as it does for the other two.",
  ),

  // ---------- Form, structure, and sense ----------
  form(
    "026",
    "easy",
    "Every spring, the students in the garden club plant tomatoes, beans, and squash. Then they give most of [_] harvest to a food bank in the next town.",
    "A",
    [
      ["there", "This word names a place or begins a sentence such as “there are.”"],
      ["they’re", "This is short for “they are.”"],
      ["their", null],
      ["its", "The word stands for “students,” which is plural."],
    ],
    "The harvest belongs to the students. “Their” shows that something belongs to more than one person.",
  ),
  form(
    "027",
    "medium",
    "Neither the captain nor the sailors [_] certain how far the storm had carried them until the clouds cleared and they could see the stars.",
    "A",
    [
      ["was", "The nearer subject is “sailors,” which is plural."],
      ["were", null],
      ["is", "The storm is in the past, and the nearer subject is plural."],
      ["being", "This leaves the sentence without a main verb."],
    ],
    "With “neither . . . nor,” the verb agrees with the nearer subject. That is “sailors,” and the event is in the past.",
  ),
  form(
    "028",
    "medium",
    "The museum’s new guide is meant to help visitors find paintings quickly, to explain each one in a few words, and [_] about what they see.",
    "A",
    [
      [
        "encouraging them to ask questions",
        "The other two parts begin with “to” and a verb.",
      ],
      ["to encourage them to ask questions", null],
      [
        "that they are encouraged to ask questions",
        "This is a clause, and it does not match the other two parts.",
      ],
      [
        "questions that they are encouraged to ask",
        "This is a noun with a description, and it does not match the list.",
      ],
    ],
    "The guide is meant to do three things: “to help,” “to explain,” and “to encourage.” Items in a list take the same form.",
  ),
  form(
    "029",
    "hard",
    "Partly carved out of the rock in Aswan but never finished, [_] No one has ever stood it upright, and tool marks still cover its sides.",
    "D",
    [
      [
        "visitors come from many countries to see the largest known obelisk of ancient Egypt.",
        "This says that the visitors were carved out of the rock.",
      ],
      [
        "a crack in the stone made the workers give up on the largest known obelisk.",
        "This says that a crack was carved out of the rock.",
      ],
      ["the largest known obelisk of ancient Egypt still lies in its quarry.", null],
      [
        "there is an obelisk from ancient Egypt that still lies in its quarry.",
        "The words right after the comma must name what was carved.",
      ],
    ],
    "The opening phrase describes something that was carved and not finished. So the obelisk must come directly after the comma.",
  ),

  // ---------- Transitions ----------
  transition(
    "030",
    "easy",
    "Sea otters eat sea urchins, and sea urchins eat kelp. Where otters are common, the urchins stay few, and tall forests of kelp can grow. [_] where otters have disappeared, urchins have eaten the kelp down to bare rock.",
    "C",
    [
      [
        "For instance,",
        "This is the opposite case rather than an example of the first one.",
      ],
      ["In contrast,", null],
      ["In addition,", "The sentence does not add a point of the same kind."],
      [
        "For this reason,",
        "Bare rock in one place is not a result of tall kelp in another.",
      ],
    ],
    "The text first tells what happens with otters and then what happens without them. The two results are opposites.",
  ),
  transition(
    "031",
    "medium",
    "The first pencils were sticks of graphite wrapped in string, because people had found a large amount of the mineral in England and could cut it into pieces. When France could no longer buy it during a war, Nicolas-Jacques Conté mixed powdered graphite with clay and baked it. [_] a shortage led to the kind of pencil that we use today.",
    "C",
    [
      ["Even so,", "The sentence sums up the story and does not go against it."],
      ["In this way,", null],
      ["For example,", "This is the point of the entire story and not one case of it."],
      ["Before that,", "The new pencil came after the shortage."],
    ],
    "The last sentence says what the events add up to. “In this way” points back to the steps that led there.",
  ),
  transition(
    "032",
    "medium",
    "Most birds have hollow bones, which keep them light enough to fly. Loons are different. [_] many of their bones are solid, and the extra weight helps them to dive as deep as 60 meters for fish.",
    "C",
    [
      [
        "Nonetheless,",
        "Solid bones are what makes loons different, so there is no turn here.",
      ],
      [
        "Eventually,",
        "The sentence concerns how loons are built rather than something that happened later.",
      ],
      ["Similarly,", "Loons are not like most birds in this way."],
      ["Specifically,", null],
    ],
    "“Loons are different” is general. The next sentence gives the exact way in which they differ.",
  ),
  transition(
    "033",
    "hard",
    "Some historians have argued that the printing press made scribes useless almost at once. The records of several cities tell a slower story. Wealthy buyers went on ordering books written by hand for decades, and printers hired scribes to add large colored letters to their pages. [_] the work of scribes did shrink in the end, and by the middle of the 1500s few of them could live by copying books.",
    "B",
    [
      [
        "Consequently,",
        "The orders for books by hand would not cause the work to shrink.",
      ],
      ["In other words,", "This is a new point rather than the same one again."],
      ["Granted,", null],
      [
        "Likewise,",
        "The sentence takes back a little of the argument and does not add a similar case.",
      ],
    ],
    "The text argues that scribes lasted longer than some people say. The last sentence admits what is true in the other view: their work did disappear in time.",
  ),

  // ---------- Notes ----------
  synthesis(
    "034",
    "easy",
    "say where and when the oldest known star map was made",
    notes(
      "The Dunhuang star map is the oldest known complete map of the night sky.",
      "It was made in China in the 600s.",
      "It shows more than 1,300 stars.",
      "It was found in a cave in 1900 along with thousands of other papers.",
      "It is now in the British Library in London.",
    ),
    "C",
    [
      [
        "The oldest known complete star map, the Dunhuang map, was made in China in the 600s.",
        null,
      ],
      [
        "The Dunhuang map shows more than 1,300 stars and is the oldest of its kind.",
        "This omits the place and the time.",
      ],
      [
        "The Dunhuang map was found in a cave in 1900 and is now in London.",
        "This tells where it was found and kept rather than where it was made.",
      ],
      [
        "Thousands of papers were found in a cave in 1900, and one of them was a map.",
        "This does not say which map it was or when it was made.",
      ],
    ],
    "The goal asks for a place and a time. The map was made in China in the 600s.",
  ),
  synthesis(
    "035",
    "medium",
    "explain an advantage of paper-based batteries",
    notes(
      "Engineers have built thin batteries on sheets of paper.",
      "The batteries are switched on by a drop of water.",
      "They break down in soil within about two weeks.",
      "Ordinary small batteries can leak harmful metals when they are thrown away.",
      "A paper battery gives about 1.2 volts.",
    ),
    "C",
    [
      [
        "Engineers have built thin batteries on sheets of paper, and a drop of water switches them on.",
        "This tells how they work and names no advantage.",
      ],
      [
        "Ordinary small batteries can leak harmful metals when they are thrown away.",
        "This concerns the other type of battery.",
      ],
      [
        "A paper battery, which gives about 1.2 volts, breaks down in soil.",
        "This hints at an advantage but does not say what it is better than or why it matters.",
      ],
      [
        "Unlike ordinary batteries, which can leak harmful metals, paper batteries break down in soil within about two weeks.",
        null,
      ],
    ],
    "An advantage has to be over something else. This choice sets paper batteries against ordinary ones and says why the difference matters.",
  ),
  synthesis(
    "036",
    "medium",
    "emphasize a similarity between the two animals",
    notes(
      "The axolotl is a salamander from lakes near Mexico City.",
      "It can grow back a lost leg in a few weeks.",
      "The sea star lives on the sea floor.",
      "It can grow back a lost arm in about a year.",
      "The axolotl keeps its gills for its whole life.",
    ),
    "A",
    [
      [
        "An axolotl grows back a leg in a few weeks, but a sea star needs about a year to grow an arm.",
        "This stresses how they differ.",
      ],
      [
        "The axolotl lives in lakes, and the sea star lives on the sea floor.",
        "This gives their homes, which are not the same.",
      ],
      [
        "The axolotl, a salamander, keeps its gills for its whole life.",
        "This concerns only one of the animals.",
      ],
      [
        "Both the axolotl and the sea star can grow back a limb that they have lost.",
        null,
      ],
    ],
    "“Both” introduces something that the two share: each can replace a lost limb.",
  ),
  synthesis(
    "037",
    "hard",
    "use a quotation to challenge the claim that the project failed",
    notes(
      "In 2015, a town planted 600 trees along its river.",
      "By 2020, only 210 of them were alive, and a newspaper called the project a failure.",
      "Lena Ortiz is a biologist who studied the river.",
      "Ortiz wrote, “Two hundred trees did what we hoped six hundred would do.”",
      "She found that the river bank had stopped washing away.",
    ),
    "B",
    [
      [
        "A newspaper called the project a failure because only 210 of the 600 trees were alive by 2020.",
        "This gives the claim and does not challenge it.",
      ],
      [
        "Biologist Lena Ortiz disagrees that the project failed, since the river bank has stopped washing away.",
        "This challenges the claim but uses no quotation.",
      ],
      [
        "Although most of the trees died, the bank stopped washing away: in biologist Lena Ortiz’s words, “Two hundred trees did what we hoped six hundred would do.”",
        null,
      ],
      [
        "Lena Ortiz, a biologist, wrote about “two hundred trees” that were planted by a town along its river.",
        "This has a quotation, but the town planted 600 trees, and nothing is challenged.",
      ],
    ],
    "The goal has two parts: a quotation and a challenge. The answer admits that most trees died and uses Ortiz’s words to show that the project still worked.",
  ),
];
