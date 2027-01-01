// Eighteenth Reading and Writing set: sentence boundaries, forms, transitions, and
// notes. The texts are original, on people and places not used in earlier sets.
import { notes, writingItems } from "../rw-kit.js";

const { boundary, form, transition, synthesis } = writingItems("tp-rw-s18");

export const items = [
  // ---------- Boundaries ----------
  boundary(
    "001",
    "easy",
    "The saguaro, a cactus of the Sonoran [_] slowly at first. After eight years, a young plant may be less than two inches tall, and it may live for 150 years.",
    "C",
    [
      ["Desert, grows", null],
      ["Desert; grows", "A semicolon needs a complete sentence on each side."],
      [
        "Desert grows",
        "The phrase that begins with “a cactus” has a comma before it and needs one after it.",
      ],
      ["Desert, and grows", "“And” would need another verb before it to join to."],
    ],
    "“A cactus of the Sonoran Desert” renames the saguaro. It can be taken out, so it needs a comma at each end.",
  ),
  boundary(
    "002",
    "easy",
    "In 1921, Bessie Coleman earned a pilot’s license in [_] no flying school in the United States would teach her. She learned French in order to apply.",
    "A",
    [
      ["France, at the time,", "This joins two complete sentences with only commas."],
      ["France. At the time,", null],
      [
        "France at the time",
        "With no mark, “in France at the time no flying school” runs two sentences together.",
      ],
      [
        "France at the time;",
        "The phrase “at the time” belongs to the second sentence rather than to the first.",
      ],
    ],
    "“Coleman earned a pilot’s license” and “no flying school would teach her” are both complete sentences. A period can separate them.",
  ),
  boundary(
    "003",
    "medium",
    "Lake Baikal, in southern Siberia, is the deepest lake in the [_] holds about a fifth of the liquid fresh water on Earth’s surface. Some of its fish live nowhere else.",
    "A",
    [
      [
        "world, it",
        "“Lake Baikal is” and “it holds” each begin a complete sentence, and a comma alone cannot join them.",
      ],
      ["world it", "With no mark, a reader takes “the world it holds” as one phrase."],
      [
        "world, and, it",
        "A comma after “and” cuts it off from the sentence that it introduces.",
      ],
      ["world, and it", null],
    ],
    "Two complete sentences can be joined by a comma and a word such as “and.”",
  ),
  boundary(
    "004",
    "medium",
    "Sequoyah could not read English, but he understood what writing could do. By 1821, he had finished a set of symbols for his own [_] one for each syllable in Cherokee.",
    "B",
    [
      ["language:", null],
      [
        "language;",
        "What follows is not a complete sentence, so a semicolon does not fit.",
      ],
      [
        "language. There",
        "This leaves the words “There one for each syllable,” which have no verb.",
      ],
      ["language", "Without a mark, “language one for each” runs together."],
    ],
    "A colon can follow a complete sentence and introduce an explanation. “One for each syllable” explains the set of symbols.",
  ),
  boundary(
    "005",
    "medium",
    "Because a cuttlefish can change the color of its skin in less than a [_] biologists were surprised to find that most cuttlefish are probably color-blind.",
    "B",
    [
      ["second. Many", "The first part begins with “because” and cannot stand alone."],
      [
        "second; many",
        "A semicolon needs a complete sentence before it, and “because” makes this one incomplete.",
      ],
      ["second, many", null],
      [
        "second many",
        "An opening part that begins with “because” is followed by a comma.",
      ],
    ],
    "“Because a cuttlefish can change” is a dependent clause. A comma separates it from the main clause that follows.",
  ),
  boundary(
    "006",
    "hard",
    "Three things make the platypus [_] a mammal, it lays eggs; the male has a poisonous spur on each back leg; and it hunts underwater with its eyes closed.",
    "A",
    [
      ["unusual, though", "The list that follows needs a mark that can introduce it."],
      [
        "unusual; although",
        "What follows the semicolon is part of the list and does not stand alone here.",
      ],
      ["unusual, although", "A comma does not introduce a list that uses semicolons."],
      ["unusual: although", null],
    ],
    "The first part is a complete sentence and promises three things. A colon introduces them, and semicolons separate them.",
  ),
  boundary(
    "007",
    "hard",
    "The painter Alma Thomas taught art at a school in Washington, [_] and had her first show at a major New York museum in 1972, when she was 80.",
    "A",
    [
      [
        "D.C.; for 35 years,",
        "The words before and after belong to one sentence with two verbs, “taught” and “had.”",
      ],
      ["D.C., for 35 years", null],
      ["D.C. For 35 years", "This leaves the words after it without a subject."],
      [
        "D.C., for 35 years:",
        "The words before the colon and after it share one subject, so they should not be cut apart.",
      ],
    ],
    "The subject “Thomas” has two verbs, “taught” and “had.” No comma, colon, or semicolon is needed before “and had.”",
  ),
  boundary(
    "008",
    "hard",
    "Mangrove trees stand in salt water that would kill most [_] their roots keep out much of the salt, and some kinds push the rest out through their leaves.",
    "B",
    [
      [
        "plants, however",
        "“However” with only commas cannot join two complete sentences.",
      ],
      [
        "plants,",
        "“Mangrove trees stand” and “their roots keep” each begin a complete sentence, and a comma alone cannot join them.",
      ],
      ["plants;", null],
      ["plants, but,", "There is no reason for a comma after “but.”"],
    ],
    "Both parts are complete sentences, and the second explains the first. A semicolon can join them.",
  ),

  // ---------- Form, structure, and sense ----------
  form(
    "009",
    "easy",
    "The dots of the braille alphabet [_] in groups of up to six. A reader moves a finger across the page and feels the pattern of each letter.",
    "B",
    [
      ["is arranged", "This is singular, and the subject is “dots.”"],
      [
        "was arranged",
        "This is singular too, and the rest of the text is in the present.",
      ],
      ["are arranged", null],
      ["has been arranged", "This is singular, and the subject is plural."],
    ],
    "The subject is “dots,” which is plural. “Of the braille alphabet” comes between the subject and the verb.",
  ),
  form(
    "010",
    "easy",
    "A pangolin has no teeth. When it is frightened, it rolls into a ball and wraps [_] around the soft parts of the body, with the hard scales on the outside.",
    "B",
    [
      ["its tail", null],
      ["it’s tail", "This means “it is.”"],
      ["their tail", "This is plural, and the text is about one pangolin."],
      ["its’ tail", "There is no such word."],
    ],
    "The tail belongs to one pangolin, so the possessive “its” is needed. It has no apostrophe.",
  ),
  form(
    "011",
    "medium",
    "Wangari Maathai founded the Green Belt Movement in Kenya in 1977. By the time she won the Nobel Peace Prize in 2004, the movement [_] tens of millions of trees.",
    "A",
    [
      [
        "has planted",
        "This connects the past with the present, but the sentence concerns a time before 2004.",
      ],
      ["plants", "The sentence concerns the past."],
      ["will plant", "This concerns the future."],
      ["had planted", null],
    ],
    "“By the time she won” names a moment in the past. What was finished before that moment takes “had.”",
  ),
  form(
    "012",
    "medium",
    "Carved from a single dark stone, [_] The figure is now in a museum in Cairo, where it stands alone in a small, dim room.",
    "C",
    [
      [
        "the sculptor gave the statue a calm face.",
        "This says that the sculptor was carved from stone.",
      ],
      ["the statue has a calm face.", null],
      [
        "a calm face was given to the statue.",
        "This says that the face, not the statue, was carved from a single stone.",
      ],
      [
        "visitors notice the statue’s calm face.",
        "This says that the visitors were carved from stone.",
      ],
    ],
    "The opening phrase describes whatever comes right after the comma. Only the statue was carved from a single stone.",
  ),
  form(
    "013",
    "medium",
    "The museum’s collection of old typewriters, some of which still work, [_] to the public on the first Sunday of each month. Visitors may type a letter on any of them.",
    "D",
    [
      ["are open", "This is plural, and the subject is “collection.”"],
      ["were open", "This is plural, and “each month” calls for the present."],
      ["is open", null],
      ["have been open", "This is plural, and the subject is singular."],
    ],
    "The subject is “collection,” which is singular. “Typewriters” and “some of which still work” come between the subject and the verb.",
  ),
  form(
    "014",
    "hard",
    "Neither the captain nor the sailors [_] that the island had moved on the chart. Two maps, drawn a century apart, placed it in different seas.",
    "A",
    [
      [
        "was aware",
        "When subjects are joined by “nor,” the verb agrees with the nearer one, “sailors.”",
      ],
      ["were aware", null],
      ["is aware", "This is singular, and the text concerns the past."],
      ["has been aware", "This is singular, and the nearer subject is plural."],
    ],
    "With “neither … nor,” the verb agrees with the subject closer to it. “Sailors” is plural, so the verb is “were.”",
  ),
  form(
    "015",
    "hard",
    "Ibn Battuta left Morocco in 1325, meaning to be gone for a year or two. He traveled for nearly thirty years, [_] in dozens of lands before he came home for good and told his story to a scribe.",
    "C",
    [
      ["stopped", "After the comma, this would need “and” before it."],
      ["he stopped", "This would join two complete sentences with only a comma."],
      ["had stopped", "This leaves a second verb with nothing to join it to the first."],
      ["stopping", null],
    ],
    "The main verb is “traveled.” “Stopping” adds a detail about the travels without starting a new sentence.",
  ),
  form(
    "016",
    "hard",
    "The judges liked the bridge design from the students in Ohio more than [_]. It used less steel and could carry a heavier load, though it cost a little more.",
    "C",
    [
      ["the students in Utah", "This compares a design with a group of students."],
      ["that of the students in Utah", null],
      [
        "those of the students in Utah",
        "“Those” is plural, and it should stand for one design.",
      ],
      ["Utah", "This compares a design with a state."],
    ],
    "A comparison should set like things side by side. “That” stands for “the design,” so the two designs are compared.",
  ),

  // ---------- Transitions ----------
  transition(
    "017",
    "easy",
    "Venus takes about 225 Earth days to go once around the Sun. It takes about 243 Earth days to spin once around. [_] a day on Venus, measured by its spin, is longer than a year.",
    "C",
    [
      ["In other words,", null],
      [
        "For example,",
        "The sentence restates what the numbers mean and is not an example of them.",
      ],
      ["However,", "Nothing here goes against the sentences before it."],
      [
        "Meanwhile,",
        "The sentence is not about something else that occurs at the same time.",
      ],
    ],
    "The last sentence says what the two numbers mean, in simpler words.",
  ),
  transition(
    "018",
    "easy",
    "The inventor of Velcro got the idea from the seeds that stuck to his dog’s fur. [_] many other inventions have been modeled on plants and animals. The nose of one fast train is shaped like the beak of a kingfisher.",
    "A",
    [
      ["Instead,", "The other inventions do not take the place of Velcro."],
      ["Similarly,", null],
      ["As a result,", "Velcro did not cause the other inventions."],
      ["In contrast,", "The other inventions are like Velcro in this way."],
    ],
    "Velcro was modeled on nature, and so were many other inventions.",
  ),
  transition(
    "019",
    "medium",
    "A stretch of rain forest holds an enormous number of plants, so farmers once assumed that the soil beneath it was rich. [_] most of the nutrients are in the plants, and the soil is often poor.",
    "D",
    [
      ["Likewise,", "This would introduce something that agrees with the farmers."],
      ["For this reason,", "What the farmers assumed did not cause the soil to be poor."],
      ["In fact,", null],
      ["Finally,", "The sentence does not come at the end of a series."],
    ],
    "The farmers assumed one thing, and the truth is something else. “In fact” corrects a mistaken idea.",
  ),
  transition(
    "020",
    "medium",
    "To make ink from oak galls, a scribe first crushed the galls and soaked them in water. [_] iron salts were added, which turned the pale liquid black.",
    "B",
    [
      ["Next,", null],
      ["For instance,", "Adding iron is a new step rather than an example of soaking."],
      ["Nevertheless,", "The second step does not go against the first."],
      ["In short,", "The sentence does not sum up what came before."],
    ],
    "The word “first” tells you that this is a process. The next step needs a word that shows order.",
  ),
  transition(
    "021",
    "medium",
    "Some lichens grow less than a millimeter each year. Because the rate is steady, a scientist can measure a patch and estimate how long the rock has been bare. [_] lichens can serve as a kind of clock.",
    "C",
    [
      ["Still,", "The last sentence does not go against the others."],
      ["Thus,", null],
      ["Otherwise,", "This would introduce what happens if the rate were not steady."],
      ["Next,", "The last sentence is a conclusion rather than a later step."],
    ],
    "The steady rate is the reason that lichens can be used in this way. The last sentence is the conclusion.",
  ),
  transition(
    "022",
    "hard",
    "Johannes Vermeer was admired in his own city, but he painted slowly, and only about 35 of his works are known. [_] when he died in 1675, few people outside Delft had heard of him.",
    "A",
    [
      [
        "Nonetheless,",
        "That few had heard of him fits with the small number of paintings and does not go against it.",
      ],
      ["By comparison,", "Nothing is being compared."],
      [
        "Specifically,",
        "The sentence is a result rather than a detail of the one before.",
      ],
      ["Consequently,", null],
    ],
    "With so few paintings to be seen, it is not surprising that he was little known elsewhere. The second sentence gives a result.",
  ),
  transition(
    "023",
    "hard",
    "The tail feathers of a male peacock are heavy, easy to see, and slow to grow. They would seem to be nothing but a burden. [_] females tend to choose the males with the most impressive tails, so the feathers may be worth the cost.",
    "D",
    [
      ["Accordingly,", "The choice of the females is not a result of the burden."],
      [
        "In addition,",
        "The sentence gives a benefit, while the ones before it give costs.",
      ],
      ["Then again,", null],
      ["Subsequently,", "The sentence is not about something that happened later."],
    ],
    "The first sentences give the case against the tail. The last one gives something on the other side.",
  ),
  transition(
    "024",
    "hard",
    "Steelpans were first made in Trinidad from used oil drums. A maker hammers the bottom of a drum into a bowl and then shapes small areas that ring at different notes. [_] a single pan can play a full melody, which an ordinary drum cannot do.",
    "B",
    [
      ["As such,", null],
      ["On the contrary,", "The sentence agrees with the ones before it."],
      ["At the same time,", "The sentence gives a result rather than another event."],
      ["In the first place,", "The sentence does not begin a list of reasons."],
    ],
    "Because it has areas that ring at different notes, the pan can play a melody. The last sentence follows from the one before.",
  ),

  // ---------- Notes ----------
  synthesis(
    "025",
    "easy",
    "introduce Tu Youyou to an audience that has never heard of her",
    notes(
      "Tu Youyou is a Chinese scientist who was born in 1930.",
      "In the 1970s, she and her team found a treatment for malaria in a plant called sweet wormwood.",
      "An ancient Chinese text had recommended the plant for fevers.",
      "She shared a Nobel Prize in 2015.",
    ),
    "B",
    [
      [
        "Sweet wormwood had been recommended for fevers in an ancient Chinese text.",
        "This does not mention Tu.",
      ],
      [
        "Tu Youyou shared the prize in 2015.",
        "Someone who has never heard of her would not know which prize or why.",
      ],
      [
        "Tu Youyou, a Chinese scientist, shared a Nobel Prize in 2015 for work on a treatment for malaria.",
        null,
      ],
      [
        "In the 1970s, a team found a treatment for malaria in a plant.",
        "This omits her name.",
      ],
    ],
    "People who do not know her need to be told who she is and what she did.",
  ),
  synthesis(
    "026",
    "medium",
    "make a comparison between the two trees by age",
    notes(
      "Bristlecone pines grow in dry mountains in the western United States.",
      "One living bristlecone pine is more than 4,800 years old.",
      "Coast redwoods grow in the fog along the coast of California.",
      "The oldest known coast redwoods are more than 2,200 years old.",
      "Coast redwoods are the tallest trees in the world.",
    ),
    "D",
    [
      [
        "Bristlecone pines grow in dry mountains, while coast redwoods grow in coastal fog.",
        "This compares where they live.",
      ],
      [
        "Coast redwoods can live for more than 2,200 years, and they are the tallest trees in the world.",
        "This gives the age of only one of the trees.",
      ],
      [
        "The oldest bristlecone pine is more than twice as old as the oldest known coast redwoods.",
        null,
      ],
      [
        "Both bristlecone pines and coast redwoods can live for a very long time.",
        "This names something that they share and gives no comparison of their ages.",
      ],
    ],
    "A comparison by age needs the ages of both. 4,800 is more than twice 2,200.",
  ),
  synthesis(
    "027",
    "medium",
    "explain how the ocean floor was mapped, without naming the date",
    notes(
      "Before the 1900s, sailors measured the depth of the sea by lowering a rope with a weight.",
      "Each measurement could take hours.",
      "By the 1950s, ships were using sonar.",
      "Sonar sends a sound down and measures how long it takes for the echo to return.",
      "Mapmakers joined many of these readings to draw mountains and valleys on the sea floor.",
    ),
    "A",
    [
      [
        "By the 1950s, ships could send a sound to the sea floor and wait for its echo.",
        "This names a date, which the student wants to omit.",
      ],
      [
        "Lowering a rope with a weight could take hours, so sailors measured few places.",
        "This describes an older method rather than how the floor was mapped.",
      ],
      [
        "The sea floor has mountains and valleys, just as the land does.",
        "This says what was found rather than how it was mapped.",
      ],
      [
        "Ships timed the echo of a sound to find the depth, and mapmakers joined many of these readings.",
        null,
      ],
    ],
    "The answer gives the method in two steps and mentions no date.",
  ),
  synthesis(
    "028",
    "medium",
    "emphasize how unusual the statues are for their size",
    notes(
      "The moai are stone statues on Easter Island in the Pacific Ocean.",
      "There are about 900 of them.",
      "Most were carved between about 1200 and 1600.",
      "On average, a statue is about 13 feet tall and weighs about 14 tons.",
      "The island is only about 15 miles long.",
    ),
    "A",
    [
      [
        "About 900 stone statues stand on Easter Island, which is about 15 miles long.",
        "This concerns how many there are rather than their size.",
      ],
      [
        "On an island only about 15 miles long, people carved statues that weigh about 14 tons on average.",
        null,
      ],
      [
        "Most of the statues on Easter Island were carved between about 1200 and 1600.",
        "This concerns when they were made.",
      ],
      [
        "The statues, which are called moai, are made of stone and stand near the Pacific Ocean.",
        "This gives no measurement at all.",
      ],
    ],
    "Setting the small island beside the weight of the statues makes their size stand out.",
  ),
  synthesis(
    "029",
    "hard",
    "use the example of the Gee’s Bend ferry to support a general claim about transportation",
    notes(
      "Gee’s Bend, Alabama, lies in a loop of a river.",
      "In 1962, the ferry across the river was stopped.",
      "People then had to drive about an hour to reach the county seat, where they could register to vote.",
      "Ferry service began again in 2006.",
      "Gee’s Bend is also known for its quilts.",
    ),
    "A",
    [
      [
        "In 1962, the ferry at Gee’s Bend was stopped, and it did not run again until 2006.",
        "This gives the example but makes no general claim.",
      ],
      [
        "Transportation matters to small towns, and some of them are also known for their crafts.",
        "This makes a claim but does not use the ferry.",
      ],
      [
        "How easily people can travel affects their rights: when the ferry at Gee’s Bend stopped, registering to vote took a drive of about an hour.",
        null,
      ],
      [
        "Gee’s Bend, which lies in a loop of a river, is known both for its ferry and for its quilts.",
        "This describes the place and supports no claim.",
      ],
    ],
    "The answer has both parts that the student wants: a general claim, and the ferry as evidence for it.",
  ),
  synthesis(
    "030",
    "hard",
    "present a reason to doubt an earlier explanation",
    notes(
      "Stones in a dry lake in Death Valley leave long trails behind them, as if they had been pushed.",
      "Some people thought that strong winds slid the stones over wet mud.",
      "In 2013, researchers watched the stones move.",
      "Thin sheets of ice had formed on a shallow pond around the stones.",
      "Light winds of about 10 miles per hour pushed the ice, which pushed the stones.",
    ),
    "A",
    [
      [
        "Some people thought that strong winds moved the stones of Death Valley over wet mud.",
        "This gives the earlier explanation and no reason to doubt it.",
      ],
      [
        "Although strong winds had been given the credit, researchers saw the stones move in light winds, pushed by thin ice.",
        null,
      ],
      [
        "The stones in a dry lake in Death Valley leave long trails, as if they had been pushed.",
        "This describes the puzzle rather than an explanation.",
      ],
      [
        "In 2013, researchers watched the stones of a dry lake in Death Valley.",
        "This does not say what they saw.",
      ],
    ],
    "The earlier idea needed strong winds. The researchers saw the stones move without them.",
  ),
];
