// Twelfth Reading and Writing set: more modern science and history from booklets by U.S.
// government agencies (see ../passages.js), and a group of writing questions. The other
// texts and notes are original, and their facts are well-established general knowledge.
import {
  COMPLETES,
  MAIN_IDEA,
  meaning,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s12");
const { boundary, form, transition, synthesis } = writingItems("tp-rw-s12");

export const items = [
  // ---------- Two texts ----------
  item(
    "001",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-nps-raleigh-houses", "tp-p-nps-trenches"] },
    "Based on the texts, what difficulty did people studying both Fort Raleigh (Text 1) and Jamestown (Text 2) face?",
    "D",
    [
      [
        "They did not have enough workers to dig.",
        "Neither text says anything about the number of workers.",
      ],
      ["They could not tell where the houses had stood.", null],
      [
        "They found that later forts had covered the houses.",
        "Neither text describes a later fort.",
      ],
      [
        "They found maps that did not agree with one another.",
        "Text 2 says that no accurate map is known to survive, and Text 1 mentions no maps.",
      ],
    ],
    "In Text 1, the house sites “have never been found.” In Text 2, there was no accurate map, so diggers had to cast “a network of exploratory trenches.”",
  ),
  item(
    "002",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-usgs-gradient", "tp-p-usgs-boulders"] },
    "Based on the texts, what do both authors suggest about a stream that flows down a steep slope?",
    "A",
    [
      [
        "It is likely to form a broad valley with a flat bottom.",
        "Text 1 links flat valleys with gentle slopes.",
      ],
      [
        "It carries more water than a stream on level ground.",
        "Both texts discuss speed and slope rather than the amount of water.",
      ],
      ["It has more power to wear away or move rock.", null],
      [
        "It is usually too muddy to see through.",
        "Only Text 2 mentions mud, and the mud is far from the mountain.",
      ],
    ],
    "Text 1 says that fast water on steep slopes has “carved deep V-shaped gorges.” Text 2 says that a stream loses “carrying power” where the slope decreases.",
  ),

  // ---------- Words in context ----------
  item(
    "003",
    "words-in-context",
    "easy",
    "nps-gold-rush",
    meaning("besieged"),
    "C",
    [
      ["surrounded", null],
      ["defeated", "Nothing suggests that the women lost a struggle."],
      [
        "attacked",
        "The word can mean this in a war, but these were men who wished to marry.",
      ],
      ["ignored", "The women got a great deal of attention."],
    ],
    "There were few young women and many unmarried men. The women had suitors on every side.",
  ),
  item(
    "004",
    "words-in-context",
    "medium",
    "nps-guidebooks",
    meaning("rough"),
    "A",
    [
      [
        "uncomfortable",
        "This is one meaning of the word, but an index cannot be uncomfortable.",
      ],
      ["violent", "This is one meaning of the word, but nothing violent is described."],
      [
        "unpleasant",
        "The text says that the guidebooks were “usually adequate” in this respect.",
      ],
      ["approximate", null],
    ],
    "The books gave travelers a general idea of the “whereabouts” of landmarks. They were useful but not exact.",
  ),
  item(
    "005",
    "words-in-context",
    "medium",
    "usgs-plug",
    meaning("telltale"),
    "D",
    [
      [
        "enormous",
        "The plug is what is left after erosion, and its size is not the point.",
      ],
      ["revealing", null],
      ["fragile", "The plug is hard enough to last when the cone is gone."],
      ["mysterious", "The remnant answers a question and does not raise one."],
    ],
    "The plug and dikes are “all that remains” of the volcano. They show anyone who sees them that a volcano once stood there.",
  ),

  // ---------- Central ideas and details ----------
  item(
    "006",
    "central-ideas",
    "easy",
    "usgs-stromboli",
    "According to the text, why has Stromboli been called “the lighthouse of the Mediterranean”?",
    "B",
    [
      ["Its glow can be seen by sailors at night.", null],
      [
        "A lighthouse was built on it in Roman times.",
        "Roman times are when its eruptions are said to have begun.",
      ],
      [
        "It warns sailors of storms by erupting.",
        "The eruption is “nearly continuous,” so it gives no warning.",
      ],
      ["It is the tallest mountain near the sea.", "The text does not give its height."],
    ],
    "“At night, sailors in the Mediterranean can see the glow” of the molten material. The nickname follows from this.",
  ),
  item(
    "007",
    "central-ideas",
    "easy",
    "nps-planters",
    "Based on the text, how was the expedition of 1587 different from the one of 1585?",
    "C",
    [
      [
        "It was larger and better armed.",
        "The text says that its government was “less military,” and it does not compare numbers.",
      ],
      [
        "It was led by Raleigh himself.",
        "Raleigh organized it, and a governor and 12 assistants were to direct it.",
      ],
      ["It was the first to reach Virginia.", "The expedition of 1585 came before it."],
      ["It was more like a real town.", null],
    ],
    "It “included women and children,” the men were called “planters,” and it was less military. All of these suggest people who meant to stay.",
  ),
  item(
    "008",
    "central-ideas",
    "medium",
    "nps-carpenters",
    MAIN_IDEA,
    "B",
    [
      [
        "Settlers built in the English style and adapted it to a land rich in wood.",
        null,
      ],
      [
        "Settlers gave up the English style because Virginia had no stone.",
        "They built “in the same style as those they knew in England,” and stone is not mentioned.",
      ],
      [
        "Settlers were better carpenters than the people whom they had left behind.",
        "The text does not compare the two groups.",
      ],
      [
        "Settlers’ first shelters were so rude that none of them has survived.",
        "The text gives the shelters as examples of skilled work rather than of failure.",
      ],
    ],
    "The first sentence says that the style was English “insofar as local materials permitted.” The rest shows how “vast forests” shaped the work.",
  ),
  item(
    "009",
    "central-ideas",
    "medium",
    "nps-landmarks",
    "Based on the text, why did the landmarks along the Platte please the emigrants so much?",
    "A",
    [
      [
        "They were the first sign that the journey was almost over.",
        "The Rocky Mountains were still to come.",
      ],
      ["They were a welcome change from dull scenery.", null],
      [
        "They were larger than anything in the eastern United States.",
        "The text does not compare their size with that of anything in the East.",
      ],
      [
        "They were places where travelers could be sure to find food.",
        "The words “appetizers” and “climax” are figures of speech for sights.",
      ],
    ],
    "The emigrants had been “bored with the flatness” before, and they “would be too exhausted later.” The rocks came at the right moment.",
  ),
  item(
    "010",
    "central-ideas",
    "hard",
    "usgs-ice-mountain",
    "Based on the text, how did the ice over the Yellowstone Lake basin help itself to grow?",
    "D",
    [
      [
        "It flowed downhill and gathered smaller glaciers on its way.",
        "The text describes height and snow rather than the gathering of other glaciers.",
      ],
      ["It blocked rivers, whose water then froze onto it.", "No rivers are mentioned."],
      ["It rose so high that more snow fell and stayed.", null],
      [
        "It cooled the lake below it, which added ice from underneath.",
        "The text does not address ice forming from below.",
      ],
    ],
    "The ice “became so high that it caused more snow to fall upon itself,” and it was cold enough to keep that snow.",
  ),
  item(
    "011",
    "central-ideas",
    "hard",
    "nps-spoons",
    "Based on the text, what could archeologists reasonably say about a newly found spoon with an oval bowl and a flat, 4-sided handle?",
    "C",
    [
      ["It was probably made after 1650.", null],
      [
        "It was probably made between 1600 and 1625.",
        "This is the date of the spoon with a “rounded bowl.”",
      ],
      [
        "It was probably made of silver.",
        "Only 3 of the spoons were silver, and the text does not link the metal with the shape.",
      ],
      [
        "It probably belonged to “WC/E.”",
        "These initials are on a different type of spoon.",
      ],
    ],
    "Spoons “made after 1650 usually have oval bowls and flat, 4-sided handles.” The word “usually” is why the claim should say “probably.”",
  ),
  item(
    "012",
    "central-ideas",
    "medium",
    "usgs-present",
    MAIN_IDEA,
    "B",
    [
      [
        "Geologists prefer to study rocks that are forming today.",
        "They watch them in order to understand old ones.",
      ],
      [
        "Ancient rocks were formed in ways that no longer occur.",
        "The text says that the processes “seem to have been operating since the earth’s beginning.”",
      ],
      [
        "Lava and limestone form in much the same way.",
        "These are two separate examples.",
      ],
      ["Geologists use what they see now to explain how ancient rocks formed.", null],
    ],
    "The saying “the present is the key to the past” comes first. The lava and the limestone then show how the idea is used.",
  ),

  // ---------- Inferences ----------
  item(
    "013",
    "inferences",
    "medium",
    "usgs-mudpots",
    COMPLETES,
    "C",
    [
      [
        "drier in late summer and early fall than they are from winter through early summer.",
        null,
      ],
      [
        "hotter in winter than they are in summer.",
        "The text concerns water and does not mention heat.",
      ],
      [
        "wetter in late summer than at any other time of year.",
        "“Commonly” wetter weather is not said to come in summer, and this place depends on rain and snow.",
      ],
      [
        "the same in every season, because their water comes from deep underground.",
        "The first sentence says that they differ “from season to season.”",
      ],
    ],
    "The mud depends on “rain and snow that fall upon the surface.” After the snow has melted and the dry months have passed, there is less water in it.",
  ),

  // ---------- Craft and structure ----------
  item(
    "014",
    "text-structure",
    "easy",
    {
      passageId: "tp-p-usgs-snowfall",
      underline:
        "We frequently hear the question: “Why are there glaciers on Mount Rainier?”",
    },
    "Which choice best describes the function of the underlined sentence in the text as a whole?",
    "A",
    [
      [
        "It gives an opinion that the author rejects.",
        "It is a question, and the author answers it.",
      ],
      ["It introduces the topic that the text explains.", null],
      [
        "It shows that scientists disagree about glaciers.",
        "The question is asked by the public, and no disagreement follows.",
      ],
      [
        "It tells readers how many glaciers there are.",
        "The question asks why rather than how many.",
      ],
    ],
    "The rest of the text is the answer: more snow falls than melts, because of the height and the cold.",
  ),
  item(
    "015",
    "text-structure",
    "medium",
    {
      passageId: "tp-p-usgs-santa-cruz",
      underline:
        "The greatest destruction occurred in areas where roads and elevated structures were built on unstable ground underlain by loose, unconsolidated soils.",
    },
    "Which choice best describes the function of the underlined sentence in the text as a whole?",
    "B",
    [
      ["It offers a reason for a puzzling pattern.", null],
      [
        "It names one more city that suffered in the earthquake.",
        "It describes a type of ground rather than a city.",
      ],
      [
        "It argues that the earthquake was weaker than reported.",
        "The strength of the earthquake is not questioned.",
      ],
      [
        "It proposes a way to make future buildings safer.",
        "It says what happened and gives no advice.",
      ],
    ],
    "The mountains near the epicenter had little damage, and cities far away had a great deal. The last sentence explains why: the ground was loose.",
  ),
  item(
    "016",
    "text-structure",
    "hard",
    "usgs-osceola",
    "Which choice best describes the overall structure of the text?",
    "D",
    [
      [
        "It compares two mudflows and decides which was larger.",
        "Only the Osceola Mudflow is described.",
      ],
      [
        "It describes a volcano today and then predicts its future.",
        "The text concerns the past.",
      ],
      ["It says that one idea answers two questions and then lays out that idea.", null],
      [
        "It presents an old theory and then gives evidence against it.",
        "The author calls the explanation “our best.”",
      ],
    ],
    "The first sentence promises an explanation of the missing top that “also solves” where the mudflow came from. The other sentences tell the story step by step.",
  ),

  // ---------- Boundaries ----------
  boundary(
    "017",
    "easy",
    "The first pencils were made of plain [_] later makers mixed the graphite with clay, which let them control how dark the line would be.",
    "C",
    [
      ["graphite and,", "A comma does not belong after “and” here."],
      ["graphite;", null],
      [
        "graphite,",
        "Both parts are complete sentences, and a comma is too weak to join them.",
      ],
      [
        "graphite",
        "Nothing marks the place where one sentence ends and the next begins.",
      ],
    ],
    "“The first pencils were made of plain graphite” is complete, and so is what follows. A semicolon joins the two.",
  ),
  boundary(
    "018",
    "medium",
    "Three things are needed for a fire to [_] and oxygen. Take away any one of them, and the fire will go out, which is why a blanket can smother flames.",
    "A",
    [
      [
        "burn, fuel, heat,",
        "The list must be introduced by something stronger than a comma.",
      ],
      [
        "burn; fuel, heat,",
        "A semicolon needs a complete sentence after it, and this is a list.",
      ],
      ["burn: fuel, heat,", null],
      [
        "burn fuel, heat,",
        "This makes it sound as if the fire burns fuel, heat, and oxygen.",
      ],
    ],
    "“Three things are needed for a fire to burn” is a complete sentence. A colon can come after it and introduce the list.",
  ),

  // ---------- Form, structure, and sense ----------
  form(
    "019",
    "medium",
    "The herd of elephants that crosses the river each evening [_] its oldest female, who remembers where water can still be found in very dry years.",
    "D",
    [
      [
        "follow",
        "This would be right for “elephants,” but “elephants” is not the subject.",
      ],
      ["follows", null],
      ["are following", "This would need a plural subject, and “herd” is singular."],
      ["have followed", "The subject is one herd."],
    ],
    "The subject is “herd,” which is singular. “Of elephants” and “that crosses the river” only describe it.",
  ),
  form(
    "020",
    "hard",
    "Carved from a single block of marble and more than 16 feet tall, [_] in Florence in 1504, and crowds came to see it at once.",
    "B",
    [
      ["Michelangelo’s David was placed in a public square", null],
      [
        "Michelangelo placed David in a public square",
        "This says that Michelangelo was carved from marble.",
      ],
      [
        "a public square was where Michelangelo’s David stood",
        "This says that the square was carved from marble.",
      ],
      [
        "there stood in a public square Michelangelo’s David",
        "The opening words should be followed at once by what they describe.",
      ],
    ],
    "The statue is what was “carved from a single block.” So the statue has to come right after the comma.",
  ),

  // ---------- Transitions ----------
  transition(
    "021",
    "easy",
    "Sea otters eat sea urchins, and sea urchins eat kelp. [_] when otters disappear from a stretch of coast, the kelp there often disappears too.",
    "A",
    [
      [
        "Nevertheless,",
        "The second sentence follows from the first and is not surprising after it.",
      ],
      [
        "For example,",
        "The second sentence is what follows rather than a case of otters eating urchins.",
      ],
      [
        "Likewise,",
        "The second sentence is a result rather than a second case that is similar.",
      ],
      ["As a result,", null],
    ],
    "With no otters, there are more urchins, and more urchins eat more kelp. The first sentence gives the cause.",
  ),
  transition(
    "022",
    "medium",
    "Early sailors could find how far north or south they were by the height of the sun. [_] finding how far east or west they were took a clock that kept good time at sea, and nobody had one until the 1700s.",
    "C",
    [
      ["On the other hand,", null],
      [
        "In addition,",
        "The second task is not one more thing that was easy but a harder one.",
      ],
      [
        "For this reason,",
        "The ease of the first task did not cause the difficulty of the second.",
      ],
      ["In particular,", "The second sentence is not a detail of the first."],
    ],
    "One measurement was easy, and the other was hard. The transition has to mark the difference.",
  ),

  // ---------- Rhetorical synthesis ----------
  synthesis(
    "023",
    "medium",
    "explain how scientists learned the age of a tree without cutting it down",
    notes(
      "Bristlecone pines grow high in the mountains of the western United States.",
      "Some of them are more than 4,000 years old.",
      "Scientists use a thin, hollow drill to take a core from the trunk.",
      "The core is about as wide as a pencil, and the hole does not kill the tree.",
      "Each ring in the core stands for one year of growth.",
    ),
    "B",
    [
      [
        "Some bristlecone pines, which grow in the mountains of the western United States, are more than 4,000 years old.",
        "This gives the age rather than the method.",
      ],
      [
        "Taking a core that is as wide as a pencil does not kill a bristlecone pine.",
        "This tells part of the method and omits how the age is found.",
      ],
      [
        "Scientists drill a thin core from the trunk of a bristlecone pine and count its rings, one for each year.",
        null,
      ],
      [
        "Each ring in a bristlecone pine stands for one year, so a tree with many rings is very old.",
        "This does not say how the rings are seen in a living tree.",
      ],
    ],
    "The goal has two parts: how the age is found, and how the tree is spared. Drilling a thin core and counting the rings covers both.",
  ),
  synthesis(
    "024",
    "easy",
    "compare the sizes of the two moons of Mars",
    notes(
      "Mars has two moons, Phobos and Deimos.",
      "Both were discovered by Asaph Hall in 1877.",
      "Phobos is about 14 miles across.",
      "Deimos is about 8 miles across.",
      "Phobos circles Mars about three times a day.",
    ),
    "D",
    [
      [
        "Phobos, which is about 14 miles across, is larger than Deimos, which is about 8 miles across.",
        null,
      ],
      [
        "Phobos and Deimos, the two moons of Mars, were both discovered by Asaph Hall in 1877.",
        "This concerns their discovery.",
      ],
      [
        "Phobos is about 14 miles across and circles Mars about three times a day.",
        "This omits Deimos.",
      ],
      [
        "Mars has two moons, and both of them are very small.",
        "This does not say how the two compare with each other.",
      ],
    ],
    "A comparison of sizes needs the size of each moon and a word such as “larger.”",
  ),
  synthesis(
    "025",
    "hard",
    "use an example to challenge the idea that inventions come from a single person",
    notes(
      "Many people believe that Thomas Edison invented the light bulb by himself.",
      "Joseph Swan showed an electric lamp in England in the late 1870s.",
      "Edison’s laboratory in New Jersey had a large team of workers.",
      "The team tested thousands of materials for the thin thread in the bulb.",
      "Lewis Latimer patented a better way to make the threads in 1882.",
    ),
    "A",
    [
      [
        "Thomas Edison’s laboratory in New Jersey tested thousands of materials for the light bulb.",
        "This praises hard work and does not challenge the idea directly.",
      ],
      [
        "Many people believe that Thomas Edison invented the light bulb by himself.",
        "This states the idea and does not challenge it.",
      ],
      [
        "Lewis Latimer, who patented a better way to make threads for light bulbs in 1882, deserves to be better known.",
        "This makes a different point, about one other person.",
      ],
      [
        "The light bulb is often credited to Edison alone, but Swan, Latimer, and a large team in New Jersey all helped to develop it.",
        null,
      ],
    ],
    "The goal needs an example and a challenge. This choice names the common belief and then the people whom it leaves out.",
  ),
];
