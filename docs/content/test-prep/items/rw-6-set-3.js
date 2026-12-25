// Third Reading and Writing set: Craft and Structure and Information and Ideas,
// built on public-domain passages (see ../passages.js). Original questions; prompt
// forms follow the official descriptions.

const ids = ["A", "B", "C", "D"];
const PRECISE =
  "Which choice completes the text with the most logical and precise word or phrase?";
const COMPLETES = "Which choice most logically completes the text?";
const MAIN_IDEA = "Which choice best states the main idea of the text?";
const STRUCTURE = "Which choice best describes the overall structure of the text?";
const PURPOSE = "Which choice best states the main purpose of the text?";
const FUNCTION =
  "Which choice best describes the function of the underlined sentence in the text as a whole?";
const meaning = (word) =>
  `As used in the text, what does the word “${word}” most nearly mean?`;

// options: [[text, why it misses, or null for the answer], ...]
function item(id, skillId, difficulty, text, stem, near, options, explanation) {
  const position = options.findIndex(([, why]) => why === null);
  const completes = stem === PRECISE || stem === COMPLETES;
  return {
    schemaVersion: 1,
    id: `tp-rw-s3-${id}`,
    skillId: `rw-${skillId}`,
    difficulty,
    format: "single-select",
    ...(typeof text === "string" ? { passageId: `tp-p-${text}` } : text),
    ...(completes ? { blank: options[position][0] } : {}),
    stem,
    choices: options.map(([choice], index) => ({ id: ids[index], text: choice })),
    answer: ids[position],
    nearMiss: near,
    explanation,
    rationales: Object.fromEntries(
      options
        .map(([, why], index) => [ids[index], why])
        .filter(([, why]) => why !== null),
    ),
  };
}

export const items = [
  item(
    "001",
    "words-in-context",
    "easy",
    "galileo-moons",
    PRECISE,
    "C",
    [
      ["hidden", "Something hidden could not end up “beyond all question.”"],
      ["established", null],
      [
        "complicated",
        "“However” turns from Galileo’s doubt to certainty, but a complicated matter would still leave questions open.",
      ],
      ["invented", "The moons were real objects that he found, not something made up."],
    ],
    "At first Galileo “could hardly believe his eyes.” “However” signals a change, and “beyond all question” shows that the moons’ existence was proved. “Established” means shown to be true.",
  ),
  item(
    "002",
    "words-in-context",
    "medium",
    "james-nonplussed",
    meaning("nonplussed"),
    "A",
    [
      [
        "unimpressed",
        "Many people use the word this way today, but the contrast with someone who can “extricate himself” from new situations calls for confusion.",
      ],
      ["entertained", "Nothing suggests that new situations amuse this person."],
      [
        "protected",
        "An unfamiliar situation leaves this person less able to cope, not safer.",
      ],
      ["baffled", null],
    ],
    "James contrasts two people. The educated one can find a way out of unfamiliar situations, so the uneducated one must be stuck in them. “Nonplussed” means baffled, unsure how to act.",
  ),
  item(
    "003",
    "words-in-context",
    "medium",
    "ptolemy",
    PRECISE,
    "B",
    [
      ["erroneous", null],
      [
        "unfamiliar",
        "“As we now know” points to a correction made later, not to ideas that were new or strange.",
      ],
      [
        "cautious",
        "Nothing suggests that Ptolemy held back; his ideas “commanded universal assent.”",
      ],
      [
        "accurate",
        "“Even when” sets up something surprising, and accurate ideas would naturally match the facts.",
      ],
    ],
    "“As we now know” hints that later science corrected him. The surprise is that ideas that were wrong still seemed so true that everyone accepted them. “Erroneous” means mistaken.",
  ),
  item(
    "004",
    "words-in-context",
    "medium",
    "chopin-boys",
    meaning("prevailed"),
    "D",
    [
      [
        "called for help",
        "The boys were not apt to run for comfort, so asking for help goes against the description.",
      ],
      ["won out", null],
      ["gave way", "They “stood their ground,” which is the opposite of giving way."],
      [
        "existed widely",
        "“Prevail” can mean to be common, but here something prevails against opponents in a battle.",
      ],
    ],
    "The brothers fight “childish battles” and “stood their ground.” To prevail against the other children is to win.",
  ),
  item(
    "005",
    "words-in-context",
    "easy",
    "cather-hedge",
    PRECISE,
    "A",
    [
      [
        "unusual",
        "Unusual trees would stand out, but the narrator has trouble seeing them at all.",
      ],
      ["towering", "The trees are “low and bushy,” so they do not tower over anything."],
      ["insignificant", null],
      [
        "well protected",
        "The grass seems about to “run over” the trees, so it threatens them instead of protecting them.",
      ],
    ],
    "The narrator “had to look very hard” to see the hedge, and the grass seems ready to run over it. Next to so much grass, the trees look small and unimportant.",
  ),
  item(
    "006",
    "text-structure",
    "medium",
    "ball-rectangle",
    STRUCTURE,
    "C",
    [
      [
        "It asks readers to try an observation and then tells how a simple tool changes the result.",
        null,
      ],
      [
        "It describes a famous discovery and then names the tool that made it possible.",
        "No past discovery is mentioned; the text is about what the reader can see.",
      ],
      [
        "It gives directions for using a tool and then warns about a common mistake.",
        "It mentions the opera-glass but gives no directions for using it and no warning.",
      ],
      [
        "It explains why some stars are bright and then predicts which will fade.",
        "The text counts stars; it does not explain brightness or predict anything.",
      ],
    ],
    "First the reader is told to count the stars with the naked eye, perhaps a dozen. Then the opera-glass reveals a hundred. The text moves from an activity to a striking comparison.",
  ),
  item(
    "007",
    "text-structure",
    "medium",
    {
      passageId: "tp-p-galileo-sceptics",
      underline:
        "One sceptical philosopher is reported to have affirmed, that even if he saw the moons of Jupiter himself he would not believe in them, as their existence was contrary to the principles of common-sense!",
    },
    FUNCTION,
    "B",
    [
      [
        "It explains how the doubters were finally persuaded.",
        "The philosopher says that nothing could persuade him.",
      ],
      [
        "It offers a scientific reason to doubt Galileo’s claim.",
        "He appeals to “common-sense,” not to evidence, and the author presents this as foolish.",
      ],
      [
        "It shows that Galileo himself had begun to question his discovery.",
        "The sentence is about a philosopher who doubted Galileo, not about Galileo’s own views.",
      ],
      ["It gives an extreme example of the disbelief described earlier.", null],
    ],
    "The text says that a few people “refused to believe.” The underlined sentence gives the most extreme case: someone who would not believe even his own eyes.",
  ),
  item(
    "008",
    "text-structure",
    "hard",
    "cather-afternoons",
    PURPOSE,
    "D",
    [
      [
        "To explain how the light of autumn helped the crops ripen",
        "The cornfields and haystacks are described for their color, not for how they grew.",
      ],
      [
        "To describe a single afternoon that differed from all the others",
        "The narrator says that the afternoons “were the same.”",
      ],
      ["To convey how a daily sight kept its power to amaze the narrator", null],
      [
        "To suggest that the narrator had grown tired of a repeated scene",
        "“I never got used to them” means that the scene kept surprising him.",
      ],
    ],
    "The afternoons were alike, yet he “never got used to them.” The comparisons to a burning bush and a hero’s death show how strongly the light affected him every time.",
  ),
  item(
    "009",
    "text-structure",
    "hard",
    "melville-city",
    STRUCTURE,
    "A",
    [
      [
        "It presents a common belief about sailors and then argues against it.",
        "The people described are “all landsmen,” and no belief about sailors is argued against.",
      ],
      [
        "It invites the reader to picture a scene and then asks what the scene means.",
        null,
      ],
      [
        "It compares life in a city with life at sea and then favors the city.",
        "The text does not weigh two ways of life or praise the city.",
      ],
      [
        "It tells the story of one man’s walk and then reveals where he was going.",
        "The walk is an imagined one for the reader, and the attention is on the crowds.",
      ],
    ],
    "The narrator tells the reader to walk around the city and look at the crowds staring at the water. Then he asks why they are there: “How then is this?”",
  ),
  item(
    "010",
    "central-ideas",
    "medium",
    "kepler-tycho",
    MAIN_IDEA,
    "C",
    [
      [
        "Tycho’s observations mattered more to Kepler’s work than his new position did.",
        null,
      ],
      [
        "Tycho made the discoveries for which Kepler later became famous.",
        "Kepler made the discoveries himself by studying what Tycho had recorded.",
      ],
      [
        "Kepler was chosen as imperial mathematician because of discoveries he had already made.",
        "The order is reversed: the position came first, and the discoveries came afterward.",
      ],
      [
        "Kepler and Tycho disagreed about how to explain the observations.",
        "The text does not describe any disagreement.",
      ],
    ],
    "The appointment is mentioned first, “but a far more important point” was that Kepler could use Tycho’s observations, which led to his discoveries.",
  ),
  item(
    "011",
    "central-ideas",
    "hard",
    "darwin-kitten",
    "Based on the text, why does Darwin mention the kitten and the glass of water?",
    "D",
    [
      [
        "To show that kittens learn to avoid water by watching adult cats",
        "No adult cat appears, and nothing is said about learning by watching.",
      ],
      [
        "To show that cats came from a region with very little water",
        "The dry country of Egypt is offered as background, not as what the kitten proves.",
      ],
      ["To show that a sound alone can set off a habitual movement", null],
      [
        "To show that wet feet bother kittens more than older cats",
        "The kitten’s feet never got wet, and no comparison with older cats is made.",
      ],
    ],
    "The water was poured near the kitten’s head and never touched its feet, yet it shook them. Darwin calls this a habitual movement “falsely excited by an associated sound.”",
  ),
  item(
    "012",
    "central-ideas",
    "easy",
    "cather-eyes",
    "According to the text, what does Ántonia do when the narrator does not understand her?",
    "B",
    [
      [
        "She asks Yulka to translate for her.",
        "Yulka is playing with a grasshopper and takes no part in the exchange.",
      ],
      [
        "She gives up and goes back to resting in the grass.",
        "She does the opposite, getting up on her knees and trying harder.",
      ],
      [
        "She writes the word she wants on the ground.",
        "She uses only gestures; nothing is written.",
      ],
      ["She repeats her gestures with more energy.", null],
    ],
    "She points from the sky to eyes again and again, gets up on her knees, wrings her hands, and nods “violently.” Her gestures grow stronger as she keeps trying.",
  ),
  item(
    "013",
    "central-ideas",
    "medium",
    "fabre-locust",
    MAIN_IDEA,
    "A",
    [
      [
        "The Locust’s strong legs and spurs usually let it break out of the Spider’s web.",
        "This is what “one imagines,” but the text goes on to say “not at all.”",
      ],
      [
        "Despite its strength, a Locust that does not escape at once has no chance.",
        null,
      ],
      [
        "The Spider avoids the Locust because its kick can damage the web.",
        "The text says that the Locust’s strength “ought to” frighten the Spider, not that it does.",
      ],
      [
        "The Locust falls into webs more often than other insects do.",
        "It often falls in, but the text does not compare it with other insects.",
      ],
    ],
    "The text sets up an expectation, that so strong an insect should kick its way free, and then overturns it: without an immediate escape, “the Locust is lost.”",
  ),
  item(
    "014",
    "central-ideas",
    "medium",
    "dickinson-success",
    MAIN_IDEA,
    "C",
    [
      [
        "Winning a battle brings people less joy than winning at other things does.",
        "Battle is the poem’s example, and it is not compared with other kinds of success.",
      ],
      [
        "People who fail often stop caring about success.",
        "The defeated soldier hears the triumph clearly and with pain, so he still cares.",
      ],
      [
        "Success comes most often to those who want it badly.",
        "The poem says that need helps people understand success, not reach it.",
      ],
      ["Those who fail understand success better than those who achieve it.", null],
    ],
    "The first lines state the idea: success is “counted sweetest” by people who never succeed. The dying soldier, not the winners, understands victory most clearly.",
  ),
  item(
    "015",
    "command-of-evidence",
    "medium",
    {
      variant: "textual",
      originalText:
        "My Ántonia is a 1918 novel by Willa Cather. Early in the book, the narrator describes a wagon ride across the Nebraska prairie, a place that is new to him. In this scene, Cather presents the road as if it were a living creature with a will of its own.",
      quotesFrom: "tp-p-cather-road",
    },
    "Which quotation from My Ántonia most effectively illustrates the claim?",
    "D",
    [
      [
        "“there was only red grass like ours, and nothing else”",
        "This describes the land beyond the cornfield and does not mention the road.",
      ],
      [
        "“some of them were as big as little trees”",
        "This is about the size of the sunflowers.",
      ],
      ["“The road ran about like a wild thing, avoiding the deep draws”", null],
      [
        "“They made a gold ribbon across the prairie”",
        "This compares the sunflowers along the road to a ribbon, an object without life or will.",
      ],
    ],
    "The claim needs the road to act like something alive. In this quotation it “ran about like a wild thing” and avoided low places, as an animal choosing its path would.",
  ),
  item(
    "016",
    "command-of-evidence",
    "medium",
    { variant: "textual", passageId: "tp-p-fabre-zigzag" },
    "Which finding, if true, would most directly support the author’s conclusion about the zigzag?",
    "B",
    [
      [
        "Webs with a zigzag held together in strong wind more often than webs of the same size without one.",
        null,
      ],
      [
        "Spiders that had recently eaten added a zigzag more often than hungry spiders did.",
        "This concerns when the zigzag is added, not whether it makes the web firmer.",
      ],
      [
        "Webs with a zigzag caught about as many insects as webs of the same size without one.",
        "This is about catching food, and the author’s conclusion is about firmness.",
      ],
      [
        "Spiders of several species add a zigzag to their webs, though its shape differs from one species to another.",
        "This shows that the zigzag is common but not what it does.",
      ],
    ],
    "The author concludes that the zigzag gives “greater firmness to the web.” Comparing webs of the same size in wind tests firmness directly.",
  ),
  item(
    "017",
    "command-of-evidence",
    "hard",
    { variant: "textual", passageId: "tp-p-maeterlinck-winters" },
    "Which finding, if true, would most directly weaken the idea that the bees are responding to danger?",
    "A",
    [
      [
        "Hives that lost the most bees during a hard winter sent out the most new swarms in the spring.",
        "This fits the idea, since the hives in the most danger multiplied the most.",
      ],
      [
        "Hives kept safe and warm all winter sent out just as many swarms as hives that suffered.",
        null,
      ],
      [
        "Hives that swarmed only once usually had plenty of stored honey.",
        "This matches the claim that strong hives rarely swarm many times.",
      ],
      [
        "Hives that sent out many swarms were often weak by the end of summer.",
        "This tells what happens after swarming, not what sets it off.",
      ],
    ],
    "If danger prompts the extra swarms, hives that faced no danger should send out fewer. Finding just as many in protected hives would suggest that something else is the cause.",
  ),
  item(
    "018",
    "inferences",
    "hard",
    "copernicus-ship",
    COMPLETES,
    "B",
    [
      [
        "the light which we need in order to see them at a great distance.",
        "The text is about motion, and it never discusses the light of the stars.",
      ],
      [
        "the stillness which we should have attributed to the vessel and the shore.",
        "In the comparison, the vessel only appears to be still, so stillness is the illusion.",
      ],
      [
        "the smoothness of the water on which the vessel is moving.",
        "The smooth water belongs to the comparison and cannot be attributed to stars.",
      ],
      ["the displacement which was actually the consequence of our own motion.", null],
    ],
    "People on a smoothly moving ship think that the shore is moving. In the same way, people on a turning Earth would think that the stars are moving, when the motion is really their own.",
  ),
  item(
    "019",
    "inferences",
    "medium",
    "ball-swallow",
    COMPLETES,
    "C",
    [
      ["the planets from using all the heat which streams from the sun.", null],
      [
        "the rivers from holding all the water which falls from the sky.",
        "The comparison should return to the sun’s heat, and this adds a new subject instead.",
      ],
      [
        "the sun from losing all the heat which it once gave the planets.",
        "The text says how little the planets take, not whether the sun is cooling.",
      ],
      [
        "the swallows from drinking all the water which they need.",
        "The sentence is about how little is taken from the river, not whether the bird gets enough.",
      ],
    ],
    "The text argues that the planets catch only a tiny part of the sun’s heat. A swallow’s sip hardly touches the river, and likewise the planets hardly touch the sun’s supply.",
  ),
  item(
    "020",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-maeterlinck-mistakes", "tp-p-fabre-barricades"] },
    "Based on the texts, how would the author of Text 2 most likely respond to the claim that bees “reason,” as presented in Text 1?",
    "D",
    [
      [
        "By agreeing, since the Megachile knows when to stop building",
        "In Text 2, the bee keeps building after there is any reason to.",
      ],
      [
        "By arguing that only bees that make mistakes are able to reason",
        "Text 2 does not link mistakes to reasoning; that link is in Text 1.",
      ],
      [
        "By pointing out that some bees keep working after the work has lost its purpose",
        null,
      ],
      [
        "By claiming that bees reason about nests but not about eggs",
        "Text 2 calls the bee’s nest building unconscious, so it does not grant reasoning there.",
      ],
    ],
    "The author of Text 2 describes a bee that seals an empty nest because instinct drives her on. That is offered as proof of “the unconsciousness of the animal,” which goes against the claim that bees reason.",
  ),
  item(
    "021",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-whitman-astronomer", "tp-p-ball-venus"] },
    "Based on the texts, on which point would the speaker of Text 1 and the author of Text 2 most likely agree?",
    "A",
    [
      [
        "Charts and almanacs make the night sky more beautiful.",
        "The speaker of Text 1 grows “tired and sick” among the charts, and Text 2 calls an almanac’s detail “prosaic.”",
      ],
      ["The night sky can move people who are not studying it.", null],
      [
        "Astronomers should give fewer lectures to the public.",
        "The speaker leaves one lecture but does not say what astronomers should do, and Text 2 does not mention lectures.",
      ],
      [
        "Venus is the most beautiful object in the night sky.",
        "Only Text 2 discusses Venus.",
      ],
    ],
    "In Text 1, the speaker leaves the lecture and is moved by looking up “in perfect silence.” In Text 2, Venus charms “those who do not devote particular attention to the stars.” Both value the sky apart from study.",
  ),
];
