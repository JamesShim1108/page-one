// Twenty-first Reading and Writing set. The reading questions are on public-domain
// passages from James Weldon Johnson, Wells, Bates, and George Eliot (see
// ../passages.js). The questions on data, grammar, transitions, and notes have original
// texts.
import {
  COMPLETES,
  MAIN_IDEA,
  PRECISE,
  STRUCTURE,
  meaning,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s21");
const { build, boundary, form, transition, synthesis } = writingItems("tp-rw-s21");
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
    "bates-turtles",
    PRECISE,
    "B",
    [
      ["multitudes", null],
      ["footprints", "Footprints do not “tumble head first” into the water."],
      ["few", "A few turtles could not make the sand look black."],
      [
        "shadows",
        "The animals themselves are walking toward the river, and nothing is said about shadows.",
      ],
    ],
    "From a mile away, the turtles make the sand look black. Only a very great number of them could do that.",
  ),
  item(
    "002",
    "words-in-context",
    "medium",
    "johnson-school",
    meaning("stood"),
    "C",
    [
      [
        "Rose to his feet",
        "This is the usual meaning, but “in my studies” is not about his body.",
      ],
      ["Put up with", "He says that his school days were pleasant."],
      ["Stayed in one place", "The text is about how good a student he was."],
      ["Ranked", null],
    ],
    "He compares his studies with his behavior, in which he did “not always so well.” To stand well in something is to have a high place in it.",
  ),

  // ---------- Central ideas and details ----------
  item(
    "003",
    "central-ideas",
    "easy",
    "eliot-animals",
    "According to the text, why does the terrier bark?",
    "D",
    [
      [
        "It wants to frighten the donkey away.",
        "The bark does send the donkey off, but the text gives another reason for it.",
      ],
      ["It is glad that Eppie and her father have come home.", null],
      [
        "It is hungry and wants to be fed.",
        "Nothing in the text is about food for the dog.",
      ],
      [
        "It is afraid of the kitten under the loom.",
        "It rushes at the kitten and calls it a “feeble creature.”",
      ],
    ],
    "The text calls the bark “the sign of an excited welcome.”",
  ),
  item(
    "004",
    "central-ideas",
    "hard",
    "eliot-comfort",
    MAIN_IDEA,
    "A",
    [
      [
        "Kind words are worth more than gifts of food.",
        "The narrator says that food can be given without a “flavour of our own egoism” and that words rarely can.",
      ],
      [
        "The people of Raveloe did not care that Silas had been robbed.",
        "The text says that there was “a fair proportion of kindness” among them.",
      ],
      ["Even people who mean well find it hard to speak without some selfishness.", null],
      [
        "People should say nothing at all to a neighbor who is in trouble.",
        "The narrator explains why comfort often fails and gives no such advice.",
      ],
    ],
    "Our “goodwill gets adulterated” before we speak, because language carries our own concerns with it. The villagers are kind, and their kindness still comes out clumsily.",
  ),

  // ---------- Text structure and purpose ----------
  item(
    "005",
    "text-structure",
    "easy",
    "eliot-wedding",
    STRUCTURE,
    "B",
    [
      ["It names a custom of the village and then gives reasons for it.", null],
      [
        "It describes a wedding and then tells what happened after it.",
        "The text is about the best time for a wedding, and no wedding takes place in it.",
      ],
      [
        "It compares the weddings of rich people with those of poor people.",
        "Nothing in the text is about money or rank.",
      ],
      [
        "It gives an opinion of the village and then shows that the opinion is wrong.",
        "The narrator agrees with the villagers and does not correct them.",
      ],
    ],
    "The first sentence says that one time of the year was held to be “especially suitable.” The rest explains why: the flowers, the milk, the free time, and the warm weather.",
  ),
  item(
    "006",
    "text-structure",
    "medium",
    "wells-audience",
    "Which choice best describes the overall structure of the text?",
    "C",
    [
      [
        "It lists the questions that the guests ask and then gives the host’s answers.",
        "No one asks a question or gives an answer.",
      ],
      [
        "It tells a story from the beginning and then explains what it means.",
        "The story is over when the text begins, and no one explains it.",
      ],
      [
        "It describes a quiet room and then tells how an argument starts.",
        "The room stays nearly silent to the end.",
      ],
      [
        "It moves from the man who has been speaking to the people who have been listening.",
        null,
      ],
    ],
    "At first the narrator watches the host with his pipe. Then he takes his eyes off the host’s face and looks “round at his audience,” one person after another.",
  ),

  // ---------- Two texts ----------
  item(
    "007",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-johnson-journey", "tp-p-johnson-factory"] },
    "The two texts are from the same novel. Based on the texts, how does the journey in Text 1 differ from the one in Text 2?",
    "A",
    [
      [
        "In Text 1 he travels to New York, and in Text 2 he travels away from it.",
        "In both texts he is on his way to New York.",
      ],
      [
        "In Text 1 he is a child who is taken along, and in Text 2 he chooses to go.",
        null,
      ],
      [
        "In Text 1 he looks for work, and in Text 2 he goes to school.",
        "In Text 1 he is a small boy, and in Text 2 he has just lost his job.",
      ],
      [
        "In Text 1 he travels alone, and in Text 2 he travels with his mother.",
        "In Text 1 his mother is with him, and she is not mentioned in Text 2.",
      ],
    ],
    "The boy of Text 1 kneels on the seat and falls asleep while his mother travels with him. The man of Text 2 feels “a desire like a fever” and decides for himself.",
  ),
  item(
    "008",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-wells-plight", "tp-p-wells-lamp"] },
    "Based on the texts, how do the details about the machine in Text 2 relate to the description of the man in Text 1?",
    "B",
    [
      [
        "They cast doubt on it, since the machine looks new and unused.",
        "The machine has stains on it, and one of its rails is bent.",
      ],
      [
        "They have nothing to do with it, since the machine never left the house.",
        "Grass and moss on the machine suggest that it has been outdoors.",
      ],
      [
        "They fit with it, since both the man and the machine look as if they have been through a rough journey.",
        null,
      ],
      [
        "They explain it, since the machine has hurt everyone who has used it.",
        "The texts mention only one man who used the machine.",
      ],
    ],
    "The man is dusty and smeared with green, and he limps. The machine has brown spots, “bits of grass and moss,” and a rail that is “bent awry.” Each one bears signs of hard use.",
  ),
  item(
    "009",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-bates-hummingbird", "tp-p-bates-macaw"] },
    "Based on the texts, how does the way that Bates writes about the hummingbird in Text 1 differ from the way that he writes about the macaw in Text 2?",
    "D",
    [
      [
        "Text 1 tells what one bird did on one day, and Text 2 describes what a kind of bird is like.",
        null,
      ],
      [
        "Text 1 is about a rare bird, and Text 2 is about a common one.",
        "It is the other way around: hummingbirds were “plentiful,” and the macaw is among the “rarest.”",
      ],
      [
        "Text 1 describes a bird that he has read about, and Text 2 describes one that he has seen.",
        "He saw both birds himself.",
      ],
      [
        "Text 1 praises a bird for its beauty, and Text 2 finds nothing to admire.",
        "Text 2 calls the macaw “splendid” and one of the “finest” parrots.",
      ],
    ],
    "In Text 1 he watches a single hummingbird as it washes itself. In Text 2 he gives the range, the size, the color, and the food of the hyacinthine macaw in general.",
  ),
  item(
    "010",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-eliot-guineas", "tp-p-johnson-graduation"] },
    "Both texts describe a person’s pleasure. Based on the texts, on what does the pleasure of the man in Text 1 depend, and not that of the narrator in Text 2?",
    "C",
    [
      [
        "On a special meal that other people have prepared",
        "He eats his own supper, and what he looks forward to is the sight of the coins.",
      ],
      ["On something that he owns and can enjoy with no one else present", null],
      [
        "On the praise of a crowd of parents and friends",
        "This is what pleases the narrator of Text 2.",
      ],
      [
        "On the hope that he will soon be rich",
        "He has his gold already, and he wants to look at it.",
      ],
    ],
    "Silas wants to see his guineas “on the table before him” as he eats by himself. The young man of Text 2 is pleased by the applause, the friends, and the congratulations, all of which come from other people.",
  ),

  // ---------- Inferences ----------
  item(
    "011",
    "inferences",
    "easy",
    "wells-wait",
    COMPLETES,
    "A",
    [
      [
        "he has written to me",
        "If he had written, the narrator would not fear that he must “wait a lifetime.”",
      ],
      ["he has sold the machine", "Nothing in the text is about a sale."],
      ["he has never returned", null],
      ["he has grown old at home", "The man “vanished,” so he is not at home."],
    ],
    "The narrator has waited for three years and is “beginning now to fear” that he will wait for his whole life. That fits with a man who has not come back.",
  ),
  item(
    "012",
    "inferences",
    "hard",
    "bates-tide",
    COMPLETES,
    "D",
    [
      [
        "the great depth of the water",
        "The next sentence speaks of “this uniformity of level,” which is about height and not depth.",
      ],
      ["the extreme flatness of the land", null],
      [
        "the strong winds of the coast",
        "Wind is not mentioned, and it would not explain broad, lake-like waters.",
      ],
      [
        "the steep slope of the river",
        "A steep river would stop the tide close to the sea.",
      ],
    ],
    "The tide can climb 530 miles inland only if the ground hardly rises. The next sentence calls this a “uniformity of level” and gives a second sign of it.",
  ),

  // ---------- Data ----------
  build(
    "013",
    "rw-command-of-evidence",
    "easy",
    "Which choice most effectively uses data from the table to complete the statement?",
    "A class recorded how loud four places in their school were at noon. They wanted to know where a student could best read in peace. The quietest place was [_]",
    "C",
    [
      ["the library, at 38 decibels.", null],
      ["the gym, at 81 decibels.", "This is the loudest place, not the quietest."],
      [
        "the art room, at 52 decibels.",
        "This is the second-quietest place, since the library is lower.",
      ],
      [
        "the library, at 52 decibels.",
        "The place is right, but 52 is the number for the art room.",
      ],
    ],
    "The lowest number in the table is 38 decibels, and it belongs to the library.",
    {
      completes: true,
      ...table(
        "Noise at noon",
        ["Place", "Decibels"],
        [
          ["Gym", "81"],
          ["Cafeteria", "76"],
          ["Art room", "52"],
          ["Library", "38"],
        ],
      ),
    },
  ),
  build(
    "014",
    "rw-command-of-evidence",
    "medium",
    "Which choice most effectively uses data from the table to support the farmer’s claim?",
    "A farmer grew the same kind of bean in two fields for three years. In one field she planted clover between the rows, and in the other she left the soil bare. The clover takes water that the beans could use, so in a wet year it makes little difference. The farmer claimed that in a dry year, however, the clover helped, because it kept the soil from drying out.",
    "A",
    [
      [
        "In the wet year of 2021, the field with clover gave 2.9 tons and the bare field gave 3.0 tons.",
        "This is a wet year, and the claim is about a dry one.",
      ],
      [
        "In the dry year of 2022, the field with clover gave 2.4 tons and the bare field gave 1.5 tons.",
        null,
      ],
      [
        "The bare field gave 3.0 tons in 2021 and only 1.5 tons in 2022.",
        "This shows that a dry year hurts the bare field but says nothing about clover.",
      ],
      [
        "The field with clover gave more beans in 2021 than it did in 2022.",
        "This compares two years in one field and does not show what the clover did.",
      ],
    ],
    "The claim needs a dry year and both fields. In 2022 the field with clover gave far more than the bare one.",
    table(
      "Beans harvested (tons)",
      ["Year", "Rain", "With clover", "Bare soil"],
      [
        ["2021", "Wet", "2.9", "3.0"],
        ["2022", "Dry", "2.4", "1.5"],
        ["2023", "Average", "2.8", "2.7"],
      ],
    ),
  ),
  build(
    "015",
    "rw-command-of-evidence",
    "hard",
    "Which choice best describes data from the table that weaken the company’s conclusion?",
    "A company gave a free fitness watch to every worker who asked for one. A year later, it compared the workers who had asked for a watch with those who had not. The first group walked more each day. The company concluded that wearing the watch had made people walk more.",
    "B",
    [
      [
        "Workers with a watch walked 9,100 steps a day at the end of the year, and the others walked 6,200.",
        "This is the difference that led to the conclusion.",
      ],
      [
        "Workers without a watch walked about as much at the end of the year as they had at the start.",
        "This fits the conclusion, since people with no watch did not change.",
      ],
      [
        "More workers asked for a watch than did not.",
        "The size of the groups does not tell what caused the difference.",
      ],
      [
        "Workers who asked for a watch already walked 8,900 steps a day before they got one.",
        null,
      ],
    ],
    "If the watch were the cause, the first group should have walked much less before it got the watches. But it already walked 8,900 steps, so people who like to walk may simply have been the ones who asked.",
    table(
      "Average steps per day",
      ["Group", "Workers", "Before", "After one year"],
      [
        ["Asked for a watch", "310", "8,900", "9,100"],
        ["Did not ask", "240", "6,100", "6,200"],
      ],
    ),
  ),

  // ---------- Boundaries ----------
  boundary(
    "016",
    "easy",
    "The river floods almost every [_] farmers along its banks plant their rice after the water goes down. The mud that it leaves behind feeds the young plants.",
    "C",
    [
      ["spring, so", null],
      ["spring so,", "The comma belongs before “so,” where the first sentence ends."],
      [
        "spring,",
        "The comma needs a word such as “so” after it to join these two sentences.",
      ],
      ["spring", "Without a mark or a joining word, the two sentences run together."],
    ],
    "“The river floods” and “farmers plant” are both complete. A comma with “so” joins them and shows cause and result.",
  ),
  boundary(
    "017",
    "easy",
    "When the bell rings at the end of the [_] put their chairs on the tables so that the floor can be swept. The last one to leave turns off the lights.",
    "A",
    [
      [
        "day. The students",
        "The part before the period begins with “When” and cannot stand alone.",
      ],
      ["day, the students", null],
      [
        "day; the students",
        "A semicolon needs a complete sentence on each side, and the first part is not one.",
      ],
      ["day the students,", "This puts the comma between the subject and its verb."],
    ],
    "“When the bell rings at the end of the day” sets the time and depends on the rest. A comma follows an opening part like this.",
  ),
  boundary(
    "018",
    "medium",
    "The poet Phillis Wheatley published her first book in London in [_] the first book of poems by an African American writer. She was about twenty years old at the time.",
    "D",
    [
      ["1773. It was", null],
      ["1773, it was", "This joins two complete sentences with only a comma."],
      ["1773 it was", "This runs two complete sentences together."],
      [
        "1773; being",
        "What follows the semicolon has no main verb, so it is not a complete sentence.",
      ],
    ],
    "“The poet published her first book” and “It was the first book of poems” are complete sentences. A period can separate them.",
  ),
  boundary(
    "019",
    "medium",
    "A baker who wants a crisp crust has several [_] a hot stone, a pan of steaming water, or a heavy pot with a lid. Each one keeps steam near the bread.",
    "B",
    [
      [
        "choices;",
        "What follows is a list and not a complete sentence, so a semicolon does not fit.",
      ],
      ["choices", "Something has to mark the start of the list."],
      ["choices:", null],
      ["choices, such as:", "A colon should not come right after “such as.”"],
    ],
    "The first part is a complete sentence that promises a list. A colon introduces it.",
  ),
  boundary(
    "020",
    "hard",
    "The engineer Mary Golda Ross, the first known Native American woman in her [_] worked on designs for spacecraft whose details stayed secret for years. She also urged young people to study mathematics.",
    "A",
    [
      [
        "field",
        "The words that begin with “the first” are extra, and they need a comma at the end as well.",
      ],
      ["field, she", "“She” would give the sentence a second subject."],
      ["field;", "A semicolon would cut the subject off from “worked.”"],
      ["field,", null],
    ],
    "The main sentence is “The engineer Mary Golda Ross worked on designs.” The description in the middle needs a comma on each side.",
  ),

  // ---------- Form, structure, and sense ----------
  form(
    "021",
    "easy",
    "Each of the paintings in the hall [_] a small card that tells who painted it and when. Visitors often read the card first and then step back to look.",
    "D",
    [
      ["have", "The subject is “each,” and not “paintings.”"],
      ["has", null],
      ["are having", "This form is plural and does not fit a fact that is always true."],
      ["having", "“Having” alone cannot be the main verb of a sentence."],
    ],
    "“Each” is singular. Cross out “of the paintings in the hall,” and you get “Each has a small card.”",
  ),
  form(
    "022",
    "medium",
    "By the time the rescue boat reached the island, the sailors [_] a shelter from driftwood and dried their clothes by a fire. They were cold and hungry, but no one was hurt.",
    "C",
    [
      ["had built", null],
      [
        "have built",
        "This form connects a past action with the present, but the whole story is in the past.",
      ],
      ["build", "The rest of the sentence is in the past."],
      ["will build", "The shelter was finished before the boat came."],
    ],
    "Two things happened in the past, and the shelter came first. “Had built” shows the earlier one.",
  ),
  form(
    "023",
    "medium",
    "The twins entered the contest separately, but the judges could not tell the two [_] drawings apart. In the end, both of them won a prize, and they shared the box of paints.",
    "B",
    [
      ["sisters", "The drawings belong to the sisters, so an apostrophe is needed."],
      ["sister’s", "This means that only one sister made the drawings."],
      ["sisters’", null],
      ["sisters’s", "A plural that ends in s takes only an apostrophe."],
    ],
    "There are two sisters, and the drawings are theirs. Write the plural, “sisters,” and add an apostrophe.",
  ),
  form(
    "024",
    "hard",
    "Known for her careful notes, [_] In one of them she drew the same crater on eleven different nights. Each drawing shows the shadows at a new angle.",
    "A",
    [
      [
        "the notebooks of the astronomer fill nine shelves in the library.",
        "This says that the notebooks were known for their notes and that they belong to “her.”",
      ],
      ["the astronomer filled nine shelves of notebooks.", null],
      [
        "nine shelves of notebooks were filled by the astronomer.",
        "This says that the shelves were known for “her” careful notes.",
      ],
      [
        "it took the astronomer nine shelves to hold her notebooks.",
        "The word right after the comma has to name the person who was known.",
      ],
    ],
    "The opening phrase describes a person. The astronomer has to come directly after the comma.",
  ),

  // ---------- Transitions ----------
  transition(
    "025",
    "easy",
    "Many people think that a goldfish forgets everything after a few seconds. [_] tests have shown that goldfish can remember which color of light means food for at least three months.",
    "B",
    [
      ["For example,", "The tests go against the belief and are not a case of it."],
      ["As a result,", "The belief did not cause the results of the tests."],
      ["In fact,", null],
      [
        "Meanwhile,",
        "The two statements are not about things that happen at the same time.",
      ],
    ],
    "The second sentence corrects the first with evidence. “In fact” introduces what is really true.",
  ),
  transition(
    "026",
    "medium",
    "A cast-iron pan takes longer to heat than a thin steel one. Once it is hot, [_] it stays hot, so a cold steak does not cool it down.",
    "D",
    [
      ["though,", null],
      ["for instance,", "The sentence is not an example of slow heating."],
      ["therefore,", "Staying hot does not follow from what the first sentence says."],
      ["likewise,", "Slow heating is a drawback, and staying hot is an advantage."],
    ],
    "The first sentence gives a drawback, and the second gives an advantage. “Though” marks the turn.",
  ),
  transition(
    "027",
    "medium",
    "The first telephone books listed only names. Callers asked an operator for the person whom they wanted, and the operator, who knew everyone in town, made the connection. In 1879 a doctor in Lowell, Massachusetts, worried that an outbreak of measles would make all four of the town’s operators sick at once. [_] he suggested that each customer be given a number that any substitute could use.",
    "C",
    [
      [
        "Nevertheless,",
        "His suggestion follows from his worry and does not go against it.",
      ],
      ["Similarly,", "The suggestion is not a second case of the same thing."],
      ["In other words,", "The suggestion is a new step and does not repeat the worry."],
      ["Accordingly,", null],
    ],
    "The doctor feared that no one would be left who knew all the names. His idea was a response to that fear, so a word of result fits.",
  ),
  transition(
    "028",
    "hard",
    "Critics of the plan to remove the old dam point out that the lake behind it draws visitors to the town. Those visitors do spend money there. [_] the repairs that the dam needs would cost more each year than the visitors bring in.",
    "A",
    [
      [
        "Moreover,",
        "The new point works against the critics and does not add to what they say.",
      ],
      ["That said,", null],
      [
        "Consequently,",
        "The visitors’ spending does not cause the repairs to cost more.",
      ],
      [
        "To illustrate,",
        "The cost of the repairs is not an example of what visitors spend.",
      ],
    ],
    "The text first grants that the critics are partly right. Then it gives a fact that outweighs their point.",
  ),

  // ---------- Notes ----------
  synthesis(
    "029",
    "easy",
    "tell what a sundial needs in order to work",
    notes(
      "A sundial is one of the oldest tools for telling time.",
      "Its upright part is called a gnomon.",
      "The gnomon casts a shadow that points to the hour.",
      "It cannot show the time at night or under thick clouds.",
      "Some sundials from Egypt are more than 3,000 years old.",
    ),
    "B",
    [
      [
        "Sundials are among the oldest tools for telling time, and some from Egypt are more than 3,000 years old.",
        "This is about their age and not about how they work.",
      ],
      [
        "The upright part of a sundial, which is called a gnomon, points to the hour.",
        "It is the shadow that points to the hour, and this leaves out the light.",
      ],
      [
        "At night, people in Egypt had to find other ways to tell the time.",
        "The notes do not say what people did at night.",
      ],
      [
        "A sundial needs sunlight, because its upright part shows the hour by casting a shadow.",
        null,
      ],
    ],
    "The goal asks for what makes it work. Without sunlight there is no shadow, which is why it fails at night and under clouds.",
  ),
  synthesis(
    "030",
    "medium",
    "contrast the two bridges’ designs",
    notes(
      "The Eads Bridge in St. Louis opened in 1874.",
      "It holds up its road with steel arches.",
      "The Brooklyn Bridge in New York opened in 1883.",
      "It hangs its road from steel cables.",
      "Both bridges are still in use.",
    ),
    "D",
    [
      [
        "The Eads Bridge rests on steel arches, while the Brooklyn Bridge hangs from steel cables.",
        null,
      ],
      [
        "The Eads Bridge opened in 1874, nine years before the Brooklyn Bridge.",
        "This contrasts their dates and not their designs.",
      ],
      [
        "Both the Eads Bridge and the Brooklyn Bridge are made of steel and are still in use.",
        "This tells what they share.",
      ],
      [
        "The Brooklyn Bridge, which opened in 1883, hangs its road from steel cables.",
        "This describes only one of the bridges.",
      ],
    ],
    "A contrast of designs needs how each bridge is held up. One uses arches, and the other uses cables.",
  ),
  synthesis(
    "031",
    "medium",
    "introduce the scientist Eunice Foote to readers who have never heard of her",
    notes(
      "Eunice Foote was an American scientist.",
      "In 1856 she reported an experiment with glass cylinders of different gases in sunlight.",
      "The cylinder with carbon dioxide became the warmest.",
      "She wrote that air with more of this gas would give Earth a warmer climate.",
      "John Tyndall reported related results in 1859.",
    ),
    "A",
    [
      [
        "Foote’s cylinder with carbon dioxide became warmer than the others did.",
        "This gives a detail as if readers already knew who she was.",
      ],
      [
        "Eunice Foote, an American scientist, showed in 1856 that carbon dioxide traps heat in sunlight and saw what that could mean for the climate.",
        null,
      ],
      [
        "John Tyndall reported his results in 1859, three years after a related experiment.",
        "This introduces a different scientist and does not name Foote.",
      ],
      [
        "Glass cylinders of gases were used in 1856 to learn how sunlight warms the air.",
        "This leaves out Foote altogether.",
      ],
    ],
    "An introduction says who the person was and why she matters. This choice gives her name, her work, its date, and its importance.",
  ),
  synthesis(
    "032",
    "hard",
    "make a generalization about the four plants that a gardener could use",
    notes(
      "Lavender comes from dry hills near the Mediterranean and needs little water.",
      "Agave comes from deserts in Mexico and needs little water.",
      "Ferns come from shady forests and need moist soil.",
      "Water lilies grow in ponds.",
      "All four can be bought at most garden stores.",
    ),
    "C",
    [
      [
        "Lavender and agave need little water, because they come from dry places.",
        "This is about two of the plants, and the goal is a statement about all four.",
      ],
      [
        "All four plants can be bought at most garden stores.",
        "This covers all four but tells nothing about how to grow them.",
      ],
      [
        "Lavender, agave, ferns, and water lilies come from hills, deserts, forests, and ponds.",
        "This lists where each one is from and draws no general rule.",
      ],
      [
        "How much water a plant needs tends to match the place that it comes from: dry hills or deserts mean little, and forests or ponds mean more.",
        null,
      ],
    ],
    "A generalization states a pattern that covers every case. All four plants need about as much water as their first homes gave them.",
  ),
];
