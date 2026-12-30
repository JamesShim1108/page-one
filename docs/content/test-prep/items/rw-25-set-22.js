// Twenty-second Reading and Writing set. The reading questions are on public-domain
// passages from Dickens, Darwin, Pinchot, Muir, George Eliot, Wharton, Cather, London,
// Mansfield, and others (see ../passages.js). The questions on data, grammar,
// transitions, and notes have original texts.
import {
  COMPLETES,
  MAIN_IDEA,
  PRECISE,
  PURPOSE,
  STRUCTURE,
  meaning,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s22");
const { build, boundary, form, transition, synthesis } = writingItems("tp-rw-s22");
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
    "muir-don",
    PRECISE,
    "A",
    [
      [
        "fresh summer grass",
        "Good grass would be a reason to go higher, but the travelers cannot go.",
      ],
      ["heavy winter snow", null],
      [
        "the ashes of a fire",
        "Ashes would not be “still” there from an earlier season, and no fire is mentioned.",
      ],
      [
        "noisy flocks of sheep",
        "A pasture can be crowded with sheep but not “buried in” them.",
      ],
    ],
    "The travelers “cannot now go” higher, although the pastures there are said to be better. “Still buried” points to something remaining from an earlier season that will be gone later.",
  ),
  item(
    "002",
    "words-in-context",
    "easy",
    "wharton-days",
    meaning("dragged"),
    "A",
    [
      [
        "Pulled something along the ground",
        "This is a common meaning, but days do not pull anything.",
      ],
      ["Searched under water", "People can drag a lake, but the text concerns time."],
      ["Passed slowly", null],
      [
        "Brought bad weather",
        "“Heavily” describes how the time felt rather than the sky.",
      ],
    ],
    "He is waiting for news, and ordinary life tastes “like cinders.” The days seem long to him.",
  ),
  item(
    "003",
    "words-in-context",
    "hard",
    "ball-milky",
    meaning("severally"),
    "B",
    [
      ["One at a time", null],
      ["In large numbers", "In large numbers they can be seen, as a glowing band."],
      ["With great harshness", "This is the meaning of “severely.”"],
      [
        "Over several nights",
        "The text compares one star with many stars and not one night with many.",
      ],
    ],
    "The sentence sets “individual stars,” which are too small to see, against their “incredible number,” which together make the glow.",
  ),

  // ---------- Central ideas and details ----------
  item(
    "004",
    "central-ideas",
    "easy",
    "cather-grandfather",
    "According to the text, what is true about the grandfather?",
    "D",
    [
      ["Some of his features make him seem younger than he is.", null],
      ["He has been ill and is only now getting well.", "The text mentions no illness."],
      [
        "He looks exactly as he did when he was a young man.",
        "His hair and beard used to be red, and only his eyebrows are still coppery.",
      ],
      [
        "He is proud of his appearance and takes great care of it.",
        "The narrator describes how he looks rather than how he feels about it.",
      ],
    ],
    "His eyes are “not at all like those of an old man,” and his teeth are white and sound.",
  ),
  item(
    "005",
    "central-ideas",
    "medium",
    "roots-collector",
    MAIN_IDEA,
    "B",
    [
      [
        "Roots that have been cleaned and dried can be sold at any time of the year.",
        "The text says that the roots should be collected at the proper season.",
      ],
      [
        "The most difficult task for a collector is to find the right plant.",
        "Finding the right plant is one of several things to be certain of, and none is called the hardest.",
      ],
      [
        "Collectors make little money because the market for roots is poor.",
        "The text tells how to “insure a good market.”",
      ],
      [
        "Collectors who want to sell their roots must clean and dry them as well as choose them carefully.",
        null,
      ],
    ],
    "The first sentence names what collectors overlook, the cleaning and drying. The second adds it to the right plant and the right season.",
  ),
  item(
    "006",
    "central-ideas",
    "hard",
    "eliot-casket",
    "According to the text, what is true about the necklace of purple amethysts?",
    "A",
    [
      [
        "It is the only beautiful piece in the casket.",
        "“A few of the ornaments” are beautiful, and a pearl cross is named as well.",
      ],
      ["It looks good on Celia, and she knows it.", null],
      [
        "It is too tight for Celia to wear comfortably.",
        "It fits almost as closely as a bracelet, but the text says that this suits her.",
      ],
      [
        "It is the piece that Dorothea wants to keep for herself.",
        "Dorothea puts it on her sister at once.",
      ],
    ],
    "The necklace “suited” Celia’s head and neck, and “she could see that it did” in the mirror. A pier-glass is a tall mirror.",
  ),

  // ---------- Text structure and purpose ----------
  item(
    "007",
    "text-structure",
    "easy",
    "mansfield-swim",
    PURPOSE,
    "C",
    [
      [
        "To explain how Stanley learned to swim",
        "He can swim already, and nothing is said about how he learned.",
      ],
      [
        "To describe the beauty of the sea in the morning",
        "The text says almost nothing about how the sea looks.",
      ],
      [
        "To show that Stanley and Jonathan are close friends",
        "Jonathan calls him “friend,” but Stanley curses him.",
      ],
      ["To show how a short meeting has spoiled Stanley’s mood", null],
    ],
    "Stanley thinks that the other man has “ruined” his swim, and he leaves the water feeling “cheated.”",
  ),
  item(
    "008",
    "text-structure",
    "medium",
    "jerome-hardup",
    PURPOSE,
    "D",
    [
      ["To amuse readers by turning a general remark into a request for a loan", null],
      [
        "To explain to readers how money can safely be sent by mail",
        "The sealed envelope is a part of the joke rather than the point of the text.",
      ],
      [
        "To argue that rich people are never short of money",
        "He says that some are hard up “for a thousand pounds.”",
      ],
      [
        "To persuade readers that borrowing money is always a mistake",
        "He asks to borrow some himself.",
      ],
    ],
    "He starts with “degrees in being hard up” and soon asks “any lady or gentleman among my readers” for five pounds, with careful instructions.",
  ),
  item(
    "009",
    "text-structure",
    "medium",
    "dickens-day",
    STRUCTURE,
    "B",
    [
      [
        "It lists the events of one day and then says which was the most important.",
        "No event of the day is named.",
      ],
      [
        "It tells about one person’s life and then doubts that the story is true.",
        "The narrator is certain that the day changed him.",
      ],
      [
        "It speaks of the narrator’s own life and then asks readers to think about theirs.",
        null,
      ],
      [
        "It asks a question about memory and then gives several answers to it.",
        "There is no question in the text.",
      ],
    ],
    "The first sentence is about the narrator. Then he says that it is “the same with any life” and tells “you who read this” to pause and think.",
  ),

  // ---------- Two texts ----------
  item(
    "010",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-london-lead", "tp-p-london-dave"] },
    "The two texts are from the same novel. Based on the texts, what do Buck in Text 1 and Dave in Text 2 have in common?",
    "A",
    [
      [
        "Each one attacks another dog to show that he is stronger.",
        "Buck springs at Sol-leks, but Dave only bites through the straps.",
      ],
      ["Each one takes a place that the drivers have not given him.", null],
      ["Each one is too weak to pull the sled.", "This is true only of Dave."],
      ["Each one tries to escape from the team.", "Both dogs want to be in the team."],
    ],
    "The driver wants Sol-leks to lead, but Buck stands “in his place.” Dave has been taken out of the team, but he stands “in his proper place” in front of the sled.",
  ),
  item(
    "011",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-worms-fish", "tp-p-ball-stone"] },
    "Based on the texts, on which point would Darwin (Text 1) and Ball (Text 2) most likely agree?",
    "C",
    [
      [
        "The strongest forces in nature are found in living things.",
        "Ball writes about gravity, which acts on stones.",
      ],
      [
        "Most scientists explain nature in a way that is too simple.",
        "Darwin criticizes one mistake, and Ball does not criticize scientists.",
      ],
      [
        "Nature can be understood only with the help of experiments.",
        "Neither text describes an experiment or says that one is needed.",
      ],
      [
        "People can overlook the importance of something that goes on all the time.",
        null,
      ],
    ],
    "Darwin complains that people fail to add up the effects of a “continually recurrent cause.” Ball says that no one thinks a falling stone “worthy of remark,” although the force behind it matters “throughout the universe.”",
  ),
  item(
    "012",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-pinchot-first", "tp-p-pinchot-coal"] },
    "Both texts are from the same book. Based on the texts, to which use of coal would the author most likely object?",
    "B",
    [
      [
        "A mine leaves half of its coal in the ground where no one can reach it later.",
        null,
      ],
      [
        "A town burns coal to heat its homes, although less will be left for later.",
        "Text 1 defends the right of people now to the “fullest necessary use” of resources.",
      ],
      [
        "A country uses its coal to build industries that are useful today.",
        "Text 1 says that conservation “stands for development.”",
      ],
      [
        "A factory burns less coal than it used to and makes the same amount of goods.",
        "This saves a mineral fuel, which is the opposite of waste.",
      ],
    ],
    "The author accepts use that people need now. What he attacks in Text 2 is waste, because fuel that is “once used or wasted” can “never be replaced.”",
  ),

  // ---------- Inferences ----------
  item(
    "013",
    "inferences",
    "easy",
    "faraday-shadow",
    COMPLETES,
    "D",
    [
      [
        "the coldest part",
        "The sentence concerns light and dark, and the text does not address a cold part of the flame.",
      ],
      ["the brightest part", null],
      ["the smallest part", "Size is not mentioned."],
      [
        "the part nearest the wick",
        "Nothing would be curious about that, and the text does not say where this part is.",
      ],
    ],
    "“Curiously enough” and “in reality” prepare a surprise. The surprise is that the darkest part of the shadow comes from the opposite type of place in the flame.",
  ),
  item(
    "014",
    "inferences",
    "medium",
    "quakes-plates",
    COMPLETES,
    "A",
    [
      [
        "about as common",
        "“Although” calls for a contrast, and the next sentence gives fewer than 10 percent.",
      ],
      [
        "much weaker",
        "The text compares how often earthquakes happen rather than how strong they are.",
      ],
      ["much more common", null],
      [
        "no longer possible",
        "The next sentence implies that more than 90 percent of earthquakes happen there.",
      ],
    ],
    "Fewer than 10 percent of earthquakes occur inside plates. Therefore, more than 90 percent occur at the boundaries.",
  ),

  // ---------- Data ----------
  build(
    "015",
    "rw-command-of-evidence",
    "easy",
    "Which choice most effectively uses data from the table to complete the statement?",
    "A city counted the people who crossed four of its bridges on foot one Saturday. It plans to add benches to any bridge that more than 2,000 people crossed. According to the table, the city will add benches to [_]",
    "B",
    [
      ["Mill Bridge and Harbor Bridge.", null],
      ["Harbor Bridge only.", "Mill Bridge also had more than 2,000 people."],
      [
        "Mill Bridge, Harbor Bridge, and Oak Bridge.",
        "Oak Bridge had only 1,940 people.",
      ],
      [
        "Oak Bridge and Station Bridge.",
        "These are the two bridges that had fewer than 2,000 people.",
      ],
    ],
    "Only two numbers in the table are greater than 2,000: 2,310 for Mill Bridge and 3,125 for Harbor Bridge.",
    {
      completes: true,
      ...table(
        "People who crossed on foot",
        ["Bridge", "People"],
        [
          ["Mill Bridge", "2,310"],
          ["Harbor Bridge", "3,125"],
          ["Oak Bridge", "1,940"],
          ["Station Bridge", "860"],
        ],
      ),
    },
  ),
  build(
    "016",
    "rw-command-of-evidence",
    "medium",
    "Which choice most effectively uses data from the table to support the researchers’ hypothesis?",
    "Some birds bury seeds in autumn and dig them up in winter. Researchers hypothesized that the birds find their seeds by remembering landmarks near each place, such as stones and logs, and not by smelling the seeds. They watched the birds search in three situations and counted how often they dug in the right place.",
    "C",
    [
      [
        "When nothing was changed, the birds dug in the right place 82 percent of the time.",
        "This shows that they search well but not how they do it.",
      ],
      [
        "The right place was found 12 percent of the time when the landmarks were moved, but 80 percent of the time when the smell of the seeds was hidden.",
        null,
      ],
      [
        "When the smell of the seeds was hidden, the birds dug in the right place 12 percent of the time.",
        "This is the number for the moved landmarks, and it would support the idea that they use smell.",
      ],
      [
        "The birds dug in the right place more often when nothing was changed than in either of the other situations.",
        "This is true, but it does not separate the landmarks from the smell.",
      ],
    ],
    "The hypothesis says that landmarks matter and that smell does not. Moving the landmarks misled the birds, and hiding the smell made almost no difference.",
    table(
      "How often the birds dug in the right place",
      ["Situation", "Right place"],
      [
        ["Nothing changed", "82%"],
        ["Landmarks moved", "12%"],
        ["Smell of the seeds hidden", "80%"],
      ],
    ),
  ),
  build(
    "017",
    "rw-command-of-evidence",
    "hard",
    "Which choice best describes data from the table that support the teacher’s conclusion?",
    "A teacher had two groups of students learn the same 40 words. One group read the list four times. The other read it once and then tried three times to recall it from memory. After five minutes, the readers did slightly better. But the teacher concluded that trying to recall the words leads to learning that lasts longer.",
    "D",
    [
      [
        "After one week, the group that recalled the words remembered 26 of them, and the group that read them remembered 16.",
        null,
      ],
      [
        "After five minutes, the group that read the words remembered 33 of them, and the group that recalled them remembered 30.",
        "This concerns learning immediately, and it favors the other group.",
      ],
      [
        "After one week, both groups remembered fewer words than they had after five minutes.",
        "This is true, but it does not show which group’s learning lasted longer.",
      ],
      [
        "The group that read the words forgot 17 of them within one week.",
        "Without the number for the other group, this supports no comparison.",
      ],
    ],
    "A claim about learning that lasts needs the later test and both groups. After a week, the first group had kept 26 words and the second only 16.",
    table(
      "Words remembered out of 40",
      ["Group", "After 5 minutes", "After 1 week"],
      [
        ["Read four times", "33", "16"],
        ["Read once, recalled three times", "30", "26"],
      ],
    ),
  ),

  // ---------- Boundaries ----------
  boundary(
    "018",
    "easy",
    "Rain fell all morning, and the soccer field turned to [_] the coach moved practice into the gym. The players did not mind, because they could work on their passing there.",
    "A",
    [
      ["mud, the coach", "This joins two complete sentences with only a comma."],
      ["mud. The coach", null],
      ["mud the coach", "Nothing marks the end of the first sentence."],
      [
        "mud, and, the coach",
        "A comma does not belong between “and” and the subject here.",
      ],
    ],
    "“The soccer field turned to mud” and “The coach moved practice” are complete. A period separates them.",
  ),
  boundary(
    "019",
    "easy",
    "Sofia wanted to surprise her [_] so she baked the cake at a friend’s house. She carried it home in a hatbox, and no one guessed what was inside.",
    "C",
    [
      [
        "grandmother",
        "A comma belongs before “so” when it joins two complete sentences.",
      ],
      [
        "grandmother;",
        "A semicolon already separates the sentences, so it is not used with “so.”",
      ],
      [
        "grandmother:",
        "A colon must introduce something that explains the first part, and “so” already joins the two sentences.",
      ],
      ["grandmother,", null],
    ],
    "“Sofia wanted to surprise her grandmother” and “she baked the cake” are complete sentences. A comma with “so” joins them.",
  ),
  boundary(
    "020",
    "medium",
    "Octopuses have three [_] two of them pump blood through the gills, and the third sends it to the rest of the body. When the animal swims, the third one stops beating, so swimming tires it quickly.",
    "D",
    [
      ["hearts:", null],
      [
        "hearts,",
        "A comma alone is too weak to join the sentence about three hearts with the one that explains it.",
      ],
      ["hearts", "Two complete sentences run together without a mark."],
      [
        "hearts, while:",
        "A colon should follow a complete sentence, and “while” leaves this one unfinished.",
      ],
    ],
    "The first part is a complete sentence, and the second explains it by saying what each heart does. A colon introduces an explanation.",
  ),
  boundary(
    "021",
    "hard",
    "The museum’s newest room holds letters by three writers who knew each [_] Ama Ata Aidoo, who wrote plays; Efua Sutherland, who founded a theater; and Ayi Kwei Armah, who wrote novels. All three worked in Ghana.",
    "B",
    [
      [
        "other;",
        "The semicolons in the list separate its parts, and another one here would look like a part of the list.",
      ],
      ["other", "A mark is needed before a list that follows a complete sentence."],
      ["other:", null],
      ["other, including:", "A colon should not come right after “including.”"],
    ],
    "A complete sentence comes first, and the list tells who the three writers are. A colon introduces it. The semicolons are needed inside the list because its parts have commas.",
  ),

  // ---------- Form, structure, and sense ----------
  form(
    "022",
    "easy",
    "The box of old photographs [_] on the top shelf of the closet for as long as anyone can remember. Last week, the children finally took it down.",
    "B",
    [
      ["have sat", "The subject is “box,” rather than “photographs.”"],
      ["are sitting", "“Are” is plural, and the subject is “box.”"],
      ["has sat", null],
      ["sitting", "“Sitting” alone cannot be the main verb."],
    ],
    "Cross out “of old photographs.” The subject is “box,” which is singular, and the action goes on over a long time.",
  ),
  form(
    "023",
    "easy",
    "My brother and I share a room, and our aunt always sends the two of [_] one birthday present. This year it was a telescope.",
    "D",
    [
      ["us", null],
      ["we", "“We” is for the subject of a verb, and here the word follows “of.”"],
      ["our", "“Our” must come before a noun."],
      [
        "ourselves",
        "This is for people who do something to themselves, but the aunt sends the present.",
      ],
    ],
    "After a preposition such as “of,” use the object form: “of us.”",
  ),
  form(
    "024",
    "medium",
    "In the early 1900s, the botanist George Washington Carver studied how crops change the soil. He [_] farmers to plant peanuts and sweet potatoes in fields where cotton had used up the nitrogen. Many of them followed his advice.",
    "A",
    [
      ["urges", "The other verbs are in the past, and the text concerns the past."],
      ["urged", null],
      [
        "has urged",
        "This form connects the past with the present, and his work ended long ago.",
      ],
      ["will urge", "The advice was given long ago."],
    ],
    "“Studied” and “followed” are in the past, and so is his advice.",
  ),
  form(
    "025",
    "hard",
    "The orchestra has more than eighty players. Before every concert, each of them must arrive an hour early, [_] and be seated before the doors open.",
    "C",
    [
      ["tunes an instrument,", "After “must,” a verb has no “s” at the end."],
      ["tune an instrument,", null],
      [
        "to tune an instrument,",
        "The other verbs in the list, “arrive” and “be seated,” have no “to.”",
      ],
      ["tuning an instrument,", "The other verbs in the list do not end in “-ing.”"],
    ],
    "The list has three parts that follow “must”: arrive, tune, and be seated. All three need the same form.",
  ),

  // ---------- Transitions ----------
  transition(
    "026",
    "easy",
    "Honey contains very little water, and it is slightly acidic. Bacteria cannot grow in it. [_] a sealed jar of honey can be kept for many years.",
    "D",
    [
      [
        "However,",
        "The long life of honey fits with what comes before and does not go against it.",
      ],
      ["As a result,", null],
      ["For instance,", "Keeping honey for years is not an example of bacteria."],
      ["Similarly,", "No second food is compared with honey."],
    ],
    "Bacteria are what spoil food. Since they cannot grow in honey, it keeps, and “as a result” shows this.",
  ),
  transition(
    "027",
    "medium",
    "A new road usually makes trips shorter for the first few months. Drivers who used to avoid the trip then begin to make it. [_] the road is often as crowded as the old one was.",
    "A",
    [
      [
        "For example,",
        "The crowded road is the end of the story rather than an example of it.",
      ],
      [
        "In other words,",
        "The last sentence tells what happens next and does not repeat what came before.",
      ],
      ["Before long,", null],
      [
        "In contrast,",
        "The crowding follows from the new drivers and does not go against them.",
      ],
    ],
    "The text moves through time: “the first few months,” “then,” and a later stage. “Before long” continues the order.",
  ),
  transition(
    "028",
    "medium",
    "Paper was once made mainly from old rags. In the 1800s, mills learned to make it from wood, which was cheap and plentiful. [_] the price of paper fell, and newspapers could sell for a penny.",
    "B",
    [
      ["Consequently,", null],
      [
        "Nonetheless,",
        "A lower price is simply what you would expect from a cheaper material.",
      ],
      ["Likewise,", "The price is not a second case of the same thing."],
      ["Instead,", "The fall in price does not take the place of anything in the text."],
    ],
    "Cheap wood caused the price to fall. “Consequently” marks a result.",
  ),
  transition(
    "029",
    "hard",
    "Biologists once thought that all life depends on sunlight, directly or indirectly. In 1977 they found clams and tube worms crowded around hot springs on the dark floor of the Pacific. The bacteria that feed these animals get their energy from chemicals in the water. [_] there are living communities that sunlight does not feed.",
    "C",
    [
      [
        "Even so,",
        "The conclusion agrees with the find and does not hold in spite of it.",
      ],
      [
        "Meanwhile,",
        "The last sentence does not name something else that happened at the same time.",
      ],
      [
        "Furthermore,",
        "The last sentence sums up what the find shows and does not add a new fact.",
      ],
      ["Clearly, then,", null],
    ],
    "The facts about the springs lead to a general conclusion that overturns the old idea. “Clearly, then” introduces it.",
  ),

  // ---------- Notes ----------
  synthesis(
    "030",
    "easy",
    "state where the plant grows",
    notes(
      "The welwitschia is a desert plant.",
      "It grows only in the Namib Desert of Angola and Namibia.",
      "It has just two leaves, which never stop growing.",
      "Some of the plants are more than 1,000 years old.",
    ),
    "A",
    [
      [
        "The welwitschia is a desert plant that can live for more than 1,000 years.",
        "It says that the plant lives in a desert but not which one.",
      ],
      [
        "The welwitschia has two leaves that go on growing for as long as it lives.",
        "This concerns its leaves.",
      ],
      ["The welwitschia grows only in the Namib Desert of Angola and Namibia.", null],
      [
        "Some plants in Angola and Namibia are more than 1,000 years old.",
        "This does not name the plant or its desert.",
      ],
    ],
    "The goal asks for a place. Only one choice names the desert and the two countries.",
  ),
  synthesis(
    "031",
    "medium",
    "emphasize a similarity between the two instruments",
    notes(
      "The koto is a string instrument from Japan.",
      "It usually has 13 strings.",
      "The guzheng is a string instrument from China.",
      "It usually has 21 strings.",
      "Players of both move small bridges under the strings to change the pitch.",
    ),
    "C",
    [
      [
        "The guzheng usually has 21 strings, eight more than the koto has.",
        "This is a difference.",
      ],
      [
        "Players of both the koto and the guzheng tune the strings by moving small bridges.",
        null,
      ],
      [
        "The koto comes from Japan, and the guzheng comes from China.",
        "This tells where they come from, and the places are different.",
      ],
      [
        "Players of the koto move small bridges under its 13 strings.",
        "This omits the guzheng.",
      ],
    ],
    "A similarity has to be true of both. Both have movable bridges that change the pitch.",
  ),
  synthesis(
    "032",
    "medium",
    "explain why the experiment was repeated",
    notes(
      "In 2011, a team in Italy timed tiny particles called neutrinos.",
      "The particles seemed to travel slightly faster than light.",
      "This would go against a basic law of physics.",
      "The team found that a cable in its clock system was loose.",
      "New measurements in 2012 showed that the particles did not go faster than light.",
    ),
    "D",
    [
      [
        "In 2011, a team in Italy timed neutrinos that seemed to travel faster than light.",
        "This gives the first result rather than the reason for a second try.",
      ],
      [
        "The first result went against a basic law of physics, and a cable in the clock system turned out to be loose, so the team measured again.",
        null,
      ],
      [
        "Neutrinos are tiny particles that do not travel faster than light.",
        "This gives a conclusion and does not mention an experiment.",
      ],
      [
        "In 2012, the team’s new measurements agreed with what physicists had expected.",
        "This tells how it ended but not why the team did it again.",
      ],
    ],
    "A reason answers “why.” The surprising result and the loose cable are what made new measurements necessary.",
  ),
  synthesis(
    "033",
    "hard",
    "present the weaver’s work to an audience that already knows her name",
    notes(
      "Anni Albers was a weaver who was born in Berlin in 1899.",
      "She studied at a school of art and design called the Bauhaus.",
      "She wove wall hangings from bold stripes and blocks of color.",
      "She mixed unusual materials, such as cellophane, with cotton and silk.",
      "In 1949 she had a show at the Museum of Modern Art in New York.",
    ),
    "B",
    [
      [
        "Anni Albers wove bold stripes and blocks of color into wall hangings, and she mixed materials such as cellophane with cotton and silk.",
        null,
      ],
      [
        "Anni Albers, a weaver who was born in Berlin in 1899, had a show at the Museum of Modern Art in 1949.",
        "This introduces her as if she were unknown and does not describe her weaving.",
      ],
      [
        "Anni Albers was a weaver who studied at the Bauhaus, a school of art and design.",
        "The audience knows who she is, and this tells nothing about her work.",
      ],
      [
        "In 1949, a museum in New York showed the work of a weaver who had been born in Berlin.",
        "This hides her name and does not describe the work.",
      ],
    ],
    "The audience knows who she is, so there is no need to say that she was “a weaver.” The goal is her work: what it looks like and what it is made of.",
  ),
];
