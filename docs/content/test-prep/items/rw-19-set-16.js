// Sixteenth Reading and Writing set. Its first part is on the two thinnest skills,
// inferences and cross-text connections, with new passages on wolves, kangaroo rats,
// forest fires, Jupiter, and cells (see ../passages.js). Questions on data and writing
// questions with original texts follow.
import { COMPLETES, notes, passageItems, writingItems } from "../rw-kit.js";

const item = passageItems("tp-rw-s16");
const { build, boundary, form, transition, synthesis } = writingItems("tp-rw-s16");
const COE = "rw-command-of-evidence";
const uses = (goal) =>
  `Which choice most effectively uses data from the table to ${goal}?`;
const table = (title, columns, rows) => ({
  variant: "quantitative",
  table: { title, columns, rows, data: "illustrative" },
});

export const items = [
  // ---------- Inferences ----------
  item(
    "001",
    "inferences",
    "medium",
    "krat-census",
    COMPLETES,
    "B",
    [
      ["simply by counting the mounds", null],
      [
        "by counting the mounds and multiplying by the size of a family",
        "This would fit the first idea, that a family lives in each den, which the authors gave up.",
      ],
      [
        "only by trapping every animal in the area",
        "The text says that a census can “readily” be made.",
      ],
      [
        "by measuring the height of each mound",
        "Nothing links the height of a mound to the number of animals in it.",
      ],
    ],
    "The authors have decided that each mound holds “but a single animal.” One mound means one adult, so counting mounds counts adults.",
  ),
  item(
    "002",
    "inferences",
    "hard",
    "wolf-sharing",
    COMPLETES,
    "C",
    [
      [
        "they were weaker than the wolves that lived in packs",
        "They killed more deer for each wolf, which does not suggest weakness.",
      ],
      [
        "packs had stopped hunting deer by that time",
        "The pack had a lower rate rather than a rate of zero.",
      ],
      [
        "they had to share each one with several others",
        "Sharing is what a wolf in a pack must do.",
      ],
      ["they did not need to share them", null],
    ],
    "The pack’s rate per wolf was lower even though killing deer was easy for all. The difference is that a single wolf keeps the entire deer, so it kills more for each wolf counted.",
  ),
  item(
    "003",
    "inferences",
    "medium",
    "wolf-surplus",
    COMPLETES,
    "A",
    [
      [
        "wolves may need more of their energy for hunting than for traveling",
        "The text says that they needed less time for hunting.",
      ],
      [
        "deer may be able to travel farther than wolves",
        "Deep snow made deer easier to catch.",
      ],
      ["wolves may use more of their energy for traveling than for hunting", null],
      [
        "the supply of food may run out before the snow melts",
        "The text describes a surplus and does not say that it will end.",
      ],
    ],
    "Hunting took less time, food was plentiful, and the wolves were traveling farther. It follows that energy once spent on hunting went to travel.",
  ),
  item(
    "004",
    "inferences",
    "hard",
    "wolf-density",
    COMPLETES,
    "D",
    [
      [
        "the population density from 1967 to 1969 may have been higher than from 1948 to 1953",
        null,
      ],
      [
        "the packs seen from 1948 to 1953 were probably counted twice",
        "Counting twice would make the earlier number too high, and it was low.",
      ],
      [
        "wolves in the later study must have hunted alone more often than before",
        "Larger packs point the other way.",
      ],
      [
        "the trapping, snaring, and hunting of wolves had probably increased between the two studies",
        "The text says that there was a “reduction” in these.",
      ],
    ],
    "The average pack grew from 2.8 to 4.2 wolves. Larger packs suggest that more wolves lived in the area, and the authors say “may” because the evidence is indirect.",
  ),
  item(
    "005",
    "inferences",
    "easy",
    "io-volcanoes",
    COMPLETES,
    "C",
    [
      [
        "has not had a volcano for millions of years",
        "Volcanoes were seen on both visits.",
      ],
      ["is undergoing continuous volcanic activity", null],
      [
        "will soon have no active volcanoes left",
        "One had stopped, but six of the seven that were seen were still active.",
      ],
      [
        "is much larger than scientists had thought",
        "The text does not discuss its size.",
      ],
    ],
    "Six of seven volcanoes were still active four months later, and only one had stopped. This suggests activity that goes on all the time.",
  ),
  item(
    "006",
    "inferences",
    "medium",
    "europa-crust",
    COMPLETES,
    "B",
    [
      [
        "ancient and has not changed since it was formed",
        "An ancient surface would have had time to collect many craters.",
      ],
      [
        "older than the crusts of Ganymede and Callisto",
        "Europa has fewer craters than they do, which suggests that it is younger.",
      ],
      [
        "too bright to be photographed clearly from a passing spacecraft",
        "The text describes details that were seen on the surface.",
      ],
      ["young and probably warm a few kilometers below the surface", null],
    ],
    "Craters build up over time. Europa has very few, so its surface has not been there for long.",
  ),
  item(
    "007",
    "inferences",
    "medium",
    "glades-roads",
    COMPLETES,
    "C",
    [
      ["tended to replace the pines", null],
      [
        "were cut down by farmers along the new roads",
        "The text says that farmers put out fires, not that they cut these trees.",
      ],
      [
        "began to die out along with the pines",
        "Fire had held the hardwoods back, so fewer fires would help them.",
      ],
      [
        "became better able to survive a fire",
        "Fewer fires would not make the trees resist fire.",
      ],
    ],
    "Fire had kept the hardwoods from spreading. When roads and canals stopped the fires, nothing held them back, and they could take the place of the pines.",
  ),
  item(
    "008",
    "inferences",
    "medium",
    "dna-marking",
    COMPLETES,
    "A",
    [
      [
        "is one that has just finished dividing",
        "The text says that a cell makes DNA and then “must divide.”",
      ],
      [
        "can never be marked with an isotope",
        "The next sentence describes marking such cells.",
      ],
      ["is one that is soon destined to divide", null],
      [
        "has lost some of the DNA that it once had",
        "It is making DNA rather than losing it.",
      ],
    ],
    "If making new DNA means that a cell must divide, then a cell seen making DNA is about to divide.",
  ),
  item(
    "009",
    "inferences",
    "hard",
    "krat-drought",
    COMPLETES,
    "B",
    [
      [
        "the kangaroo rats leave the area in search of better land",
        "The sentence goes on to describe a factor that limits grazing.",
      ],
      [
        "the damage done by rodents becomes too small to measure",
        "It is small in good years, when there is more than enough grass.",
      ],
      [
        "ranchers no longer need to know how much grass there is",
        "In a drought, the amount of grass matters more.",
      ],
      [
        "the effects of rodent damage not only become apparent, but may be a critical factor",
        null,
      ],
    ],
    "In good years, extra grass hides what rodents take. The word “but” signals a contrast for dry years: when little grows, the same amount is a large share.",
  ),
  item(
    "010",
    "inferences",
    "easy",
    "rainier-lightning",
    COMPLETES,
    "D",
    [
      ["seems much less than it is", null],
      [
        "has grown worse in every year since it was",
        "The text compares places rather than years.",
      ],
      [
        "is just as easy to see as it is",
        "The reasons given are about how damp the forest is.",
      ],
      [
        "seems much greater than it is",
        "Cool, damp air and rain that puts out fires make the danger smaller.",
      ],
    ],
    "The text lists reasons why fires do not spread there: few trees catch fire, rain puts fires out, and the air is cool and damp. All of them mean less danger.",
  ),

  // ---------- Two texts ----------
  item(
    "011",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-rainier-burning", "tp-p-glades-hardwoods"] },
    "Based on the texts, both authors would most likely agree with which statement?",
    "C",
    [
      [
        "People should never be allowed to set fires in a forest.",
        "Text 1 describes the good that such fires did for the people who set them.",
      ],
      ["Regular fires can keep some plants from taking over the land.", null],
      [
        "Lightning causes more forest fires than people do.",
        "Only Text 2 mentions lightning, and it makes no comparison.",
      ],
      [
        "Forests grow best when they are protected from fires of every kind.",
        "Text 2 says that pines would be replaced without fire.",
      ],
    ],
    "In Text 1, fires “kept down the brush.” In Text 2, fires “prune back” the hardwoods that would crowd out the pines.",
  ),
  item(
    "012",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-darwin-gardener", "tp-p-krat-soil"] },
    "Based on the texts, how would the authors of Text 2 most likely respond to Darwin’s description of earthworms in Text 1?",
    "B",
    [
      ["By adding that another animal may also turn over the soil and improve it", null],
      [
        "By arguing that worms do not live long enough to affect the soil",
        "Text 2 does not address worms.",
      ],
      [
        "By objecting that only people can plow and cultivate land",
        "They say that kangaroo rats have plowed “the whole surface layer.”",
      ],
      [
        "By warning that animals that dig make the soil less fertile",
        "They say that the animals may increase fertility.",
      ],
    ],
    "Darwin compares worms with a gardener. The authors of Text 2 use the same type of image, “plowing and cultivating,” for the kangaroo rat.",
  ),
  item(
    "013",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-ball-red-spot", "tp-p-jupiter-storm"] },
    "Based on the texts, how does Text 2 help with the puzzle presented in Text 1?",
    "D",
    [
      [
        "It shows that Ball was wrong to say that the spots move at different speeds.",
        "Text 2 describes flows in different directions, which fits what Ball reported.",
      ],
      [
        "It offers a second example of a planet whose spots do not keep the same time.",
        "Both texts are about Jupiter.",
      ],
      [
        "It suggests a reason: the spot is a storm in moving gas and not a mark on a solid surface.",
        null,
      ],
      [
        "It proves that Jupiter is a solid body with features fixed to its surface.",
        "Text 2 describes an “atmospheric storm” and wind currents.",
      ],
    ],
    "Ball reasons that spots on a solid planet would all take the same time to go around, and they do not. Text 2 explains that the Red Spot is a storm among winds that blow in opposite directions.",
  ),
  item(
    "014",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-rainier-resin", "tp-p-glades-pine-fire"] },
    "Based on the texts, what is the most important difference between the firs in Text 1 and the pines in Text 2?",
    "A",
    [
      [
        "The firs grow in lowlands near the sea, and the pines grow high on a mountain.",
        "This turns the two places around.",
      ],
      [
        "The bark of the firs burns easily, and the bark of the pines protects them.",
        null,
      ],
      [
        "The firs are killed by insects, and the pines are killed by disease.",
        "Text 1 calls such explanations mistaken, and Text 2 mentions neither one.",
      ],
      [
        "The firs need fire in order to reproduce, and the pines do not.",
        "It is the pines that seem to be helped by fire.",
      ],
    ],
    "In Text 1, resin pockets in the bark “blaze fiercely.” In Text 2, “thick, corky bark insulates” the trunks.",
  ),

  // ---------- Data ----------
  build(
    "015",
    COE,
    "medium",
    uses("complete the statement"),
    "Students timed how long four paper towels took to soak up a spoonful of water, and then they weighed each towel to see how much it could hold in all. They found that the fastest towel is not always the one that holds the most: [_]",
    "B",
    [
      [
        "brand K was the fastest, at 4 seconds, but it held less water than brands L and N.",
        null,
      ],
      [
        "brand K was the fastest, at 4 seconds, and brand M was the slowest, at 15.",
        "The figures are right, but they compare only speed.",
      ],
      [
        "brand N held the most water, 52 grams, and it was also the fastest of the four towels.",
        "Brand N took 11 seconds, and brand K took 4.",
      ],
      [
        "brand L held 41 grams of water, more than brand M held.",
        "This is true, and it does not address speed.",
      ],
    ],
    "The claim links speed with the amount held. Brand K was the fastest, and yet two others held more than its 30 grams.",
    {
      completes: true,
      ...table(
        "Four paper towels",
        ["Brand", "Time (seconds)", "Water held (grams)"],
        [
          ["K", "4", "30"],
          ["L", "7", "41"],
          ["M", "15", "24"],
          ["N", "11", "52"],
        ],
      ),
    },
  ),
  build(
    "016",
    COE,
    "hard",
    uses("support the claim"),
    "A town made its buses free in 2021 and counted riders before and after. The mayor said that free fares brought in many new riders. A council member doubted this. She claimed that the number of riders had already been rising quickly and that the free fares did not change the trend.",
    "C",
    [
      [
        "There were more riders in 2023 than in any earlier year shown.",
        "This fits the mayor’s view as well as hers.",
      ],
      [
        "The number of riders rose by about 40,000 a year both before and after 2021.",
        null,
      ],
      [
        "The number of riders rose from 300,000 in 2021 to 380,000 in 2023, a gain of 80,000.",
        "This gives only the years with free fares, so it cannot show the earlier trend.",
      ],
      [
        "There were 220,000 riders in 2019, fewer than in 2021.",
        "This shows an earlier rise, but it does not compare it with the later one.",
      ],
    ],
    "She claims that the trend did not change. The rise was 40,000 in each year of the table, both before and after the change.",
    table(
      "Bus riders",
      ["Year", "Riders"],
      [
        ["2019", "220,000"],
        ["2020", "260,000"],
        ["2021", "300,000"],
        ["2022", "340,000"],
        ["2023", "380,000"],
      ],
    ),
  ),

  // ---------- Boundaries ----------
  boundary(
    "017",
    "medium",
    "The museum’s oldest map was drawn on calfskin in about 1300. It shows three things that no real traveler would have [_] a city with walls of gold, a river that flows uphill, and a race of people with no heads.",
    "D",
    [
      ["seen:", null],
      ["seen;", "What follows is a list rather than a complete sentence."],
      ["seen", "Something must mark the start of the list."],
      [
        "seen,",
        "With a comma, the city looks like one more item in a list that has already begun.",
      ],
    ],
    "The words before the blank are a complete sentence that promises a list. A colon introduces the list.",
  ),
  boundary(
    "018",
    "hard",
    "Beekeepers once believed that a hive was ruled by a king. In the 1670s, the Dutch naturalist Jan Swammerdam looked inside the “king” with a [_] what he found there, eggs, settled the question.",
    "A",
    [
      [
        "microscope,",
        "With only a comma here, two full sentences about the hive run together.",
      ],
      ["microscope", "Two complete sentences run together here."],
      ["microscope and,", "The comma belongs before “and” rather than after it."],
      ["microscope;", null],
    ],
    "“Swammerdam looked inside” and “what he found there settled the question” are both complete sentences. A semicolon can join them.",
  ),
  boundary(
    "019",
    "easy",
    "One of the oldest known pairs of snow [_] was carved from walrus ivory by a hunter in Alaska, who wore it to protect the eyes from light reflected by the snow.",
    "C",
    [
      ["goggles;", "The words after the blank are not a complete sentence."],
      ["goggles", null],
      ["goggles,", "A comma should not come between a subject and its verb."],
      ["goggles:", "Nothing here is being introduced."],
    ],
    "“One of the oldest known pairs of snow goggles” is the subject, and “was carved” is its verb. Nothing should separate them.",
  ),
  boundary(
    "020",
    "medium",
    "Unlike most frogs, which lay hundreds of eggs in ponds, the mountain chicken [_] lays its eggs in a burrow and feeds the tadpoles there for weeks.",
    "B",
    [
      [
        "frog, of the Caribbean,",
        "Its name does not need commas here, since the words tell which frog is meant.",
      ],
      [
        "frog of the Caribbean,",
        "This comma separates the subject from its verb, “lays.”",
      ],
      [
        "frog: of the Caribbean",
        "A colon cannot break up a noun and the words that describe it.",
      ],
      ["frog of the Caribbean", null],
    ],
    "“The mountain chicken frog of the Caribbean” is one subject, and the verb “lays” follows directly.",
  ),

  // ---------- Form, structure, and sense ----------
  form(
    "021",
    "medium",
    "The collection of letters that the two sisters wrote to each other during the war [_] in a library in Lisbon, where anyone may read it.",
    "B",
    [
      ["is now kept", null],
      [
        "are now kept",
        "The subject is “collection,” rather than “letters” or “sisters.”",
      ],
      ["were now kept", "The subject is singular, and “now” calls for the present."],
      ["have now been kept", "This is plural, and the subject is singular."],
    ],
    "The subject is “the collection,” which is singular. “Now” calls for the present tense.",
  ),
  form(
    "022",
    "hard",
    "Neither the violinist nor the two dancers [_] told that the concert had been moved to a smaller hall, and all three of them arrived late.",
    "A",
    [
      ["was", "The nearer subject, “dancers,” is plural."],
      ["were", null],
      ["is being", "The nearer subject is plural, and the news is in the past."],
      ["has been", "The nearer subject, “dancers,” needs a plural verb."],
    ],
    "With “neither . . . nor,” the verb agrees with the subject that is closer to it. “Dancers” is plural.",
  ),
  form(
    "023",
    "easy",
    "When a chameleon changes color, it is usually not trying to hide. [_] skin often becomes brighter when another male comes near, as a kind of warning.",
    "A",
    [
      ["It’s", "This is short for “it is.”"],
      ["Their", "The text speaks of one chameleon."],
      ["Its", null],
      ["Its’", "There is no such word."],
    ],
    "The skin belongs to one chameleon. “Its,” with no apostrophe, shows this.",
  ),

  // ---------- Transitions ----------
  transition(
    "024",
    "medium",
    "Most lakes lose water through a river that runs out of them. The Caspian Sea has no such outlet. [_] the only way for its water to leave is to evaporate, and its salt stays behind.",
    "D",
    [
      ["As a result,", null],
      [
        "In contrast,",
        "The contrast with other lakes has already been made in the second sentence.",
      ],
      ["For instance,", "What follows is not an example of having no outlet."],
      ["Even so,", "What follows does not go against the sentence before it."],
    ],
    "Because there is no outlet, evaporation is the only way out. The second idea follows from the first.",
  ),
  transition(
    "025",
    "easy",
    "A sundial works only when the sun is shining. A water clock, [_] can tell the time at night and on cloudy days, which made it useful to guards.",
    "B",
    [
      ["likewise,", "The two clocks are being set against each other."],
      [
        "therefore,",
        "The sundial’s limit is not the cause of what the water clock can do.",
      ],
      ["for example,", "A water clock is not an example of a sundial."],
      ["on the other hand,", null],
    ],
    "The first clock has a limit that the second one does not have, so the transition must show contrast.",
  ),
  transition(
    "026",
    "hard",
    "Critics complained that the novelist’s dialogue was too plain to be art. The plainness was hard won. [_] her notebooks show that she rewrote one short conversation at least nineteen times.",
    "A",
    [
      [
        "Nevertheless,",
        "The notebooks support the sentence before and do not go against it.",
      ],
      ["Similarly,", "The notebooks are not a second case beside the first."],
      ["Indeed,", null],
      ["Later,", "The sentence gives proof rather than a new event."],
    ],
    "The notebooks are proof that the plain style took hard work. “Indeed” adds a stronger or more exact point in support.",
  ),
  transition(
    "027",
    "medium",
    "The city’s new trees were planted for shade. They have done more than that. [_] they have cut the flooding on Elm Street by half, because their roots soak up rainwater.",
    "C",
    [
      ["Instead,", "The trees still give shade, so one use has not replaced the other."],
      ["In particular,", null],
      [
        "In the meantime,",
        "The sentences are not about two things happening while someone waits.",
      ],
      ["Otherwise,", "This would describe what happens if the trees were not there."],
    ],
    "The second sentence makes a general claim, that the trees do more. The third gives one specific case of it.",
  ),

  // ---------- Notes ----------
  synthesis(
    "028",
    "medium",
    "explain why the Vasa sank to an audience that has never heard of the ship",
    notes(
      "The Vasa was a Swedish warship.",
      "It sank in Stockholm harbor in 1628, minutes into its first voyage.",
      "Two decks of heavy bronze guns put too much of its weight above the water.",
      "Shipbuilders of the time had no way to calculate how stable a ship would be.",
      "The ship was raised in 1961 and is now in a museum.",
    ),
    "B",
    [
      [
        "The Vasa, a Swedish warship, sank in 1628 because its heavy guns put too much weight high above the water.",
        null,
      ],
      [
        "The Vasa sank in Stockholm harbor in 1628, only minutes into its first voyage.",
        "This says when and where it sank but not why.",
      ],
      [
        "Because of its two gun decks, the Vasa had the problem that is well known today.",
        "A reader who has never heard of the ship would not know what the problem was.",
      ],
      [
        "The Vasa, a Swedish warship that sank in 1628 on its first voyage, was raised in 1961 and can be seen in a museum.",
        "This introduces the ship but gives no reason for its loss.",
      ],
    ],
    "The sentence has to do two jobs. It says what the Vasa was, for people who do not know, and it gives the cause, which was the weight of the guns.",
  ),
  synthesis(
    "029",
    "hard",
    "make a generalization about how the plants in the notes save water",
    notes(
      "The leaves of the creosote bush are covered with a waxy layer.",
      "The palo verde tree drops its leaves in dry months.",
      "The ocotillo grows leaves after rain and loses them within weeks.",
      "The spines of a cactus are leaves that no longer lose water.",
      "All four plants live in the deserts of North America.",
    ),
    "C",
    [
      [
        "The palo verde tree and the ocotillo both lose their leaves when it is dry.",
        "This is about two of the four plants.",
      ],
      [
        "Many desert plants save water by limiting what is lost through their leaves.",
        null,
      ],
      [
        "The creosote bush, the palo verde, the ocotillo, and the cactus all live in the deserts of North America.",
        "This concerns where they live rather than saving water.",
      ],
      [
        "The creosote bush keeps its leaves all year, and a cactus has spines in place of leaves.",
        "These are two separate facts rather than a generalization.",
      ],
    ],
    "A generalization states what the examples have in common. Wax, dropped leaves, and spines all reduce the water lost through leaves.",
  ),
  synthesis(
    "030",
    "easy",
    "contrast the two kinds of clocks",
    notes(
      "A pendulum clock is driven by a falling weight and timed by a swinging rod.",
      "A pendulum clock of the 1700s might be wrong by ten seconds a day.",
      "A quartz clock is timed by a crystal that vibrates when electricity passes through it.",
      "An ordinary quartz clock is wrong by less than one second a day.",
      "The first quartz clock was built in 1927.",
    ),
    "D",
    [
      [
        "The first quartz clock was built in 1927, long after the first pendulum clocks.",
        "The notes do not say when the first pendulum clocks were built.",
      ],
      [
        "A quartz clock is timed by a crystal that vibrates when electricity passes through it.",
        "This describes only one kind.",
      ],
      [
        "A pendulum clock might be wrong by ten seconds a day, while a quartz clock is wrong by less than one.",
        null,
      ],
      [
        "Both pendulum clocks and quartz clocks need something that moves in a steady way.",
        "This is a likeness rather than a contrast.",
      ],
    ],
    "The words “while” and the two figures set one kind against the other.",
  ),
  synthesis(
    "031",
    "medium",
    "present the study’s method and its main finding",
    notes(
      "A team of biologists studied crows in a park.",
      "They put on rubber masks while they caught and tagged seven birds.",
      "Later they walked through the park, some with the same mask and some with other masks.",
      "The crows scolded and dove at people who wore the first mask.",
      "The crows ignored people who wore other masks.",
    ),
    "A",
    [
      [
        "Biologists who studied crows in a park found that the birds scolded some people and ignored others.",
        "The finding is here, but nothing says how the masks were used.",
      ],
      [
        "After catching crows while wearing one mask, biologists walked by in that mask and others, and the birds attacked only the first.",
        null,
      ],
      [
        "Biologists put on rubber masks, caught seven crows, tagged them, and later returned to the same park.",
        "This gives the method and omits what was found.",
      ],
      [
        "Crows are able to tell people apart, and they may remember a person who has harmed them.",
        "This states an idea about crows with no method.",
      ],
    ],
    "The goal has two parts. The answer says what the biologists did with the masks and how the crows acted.",
  ),
];
