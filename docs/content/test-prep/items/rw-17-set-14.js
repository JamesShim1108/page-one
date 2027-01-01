// Fourteenth Reading and Writing set: volcanoes and canyons, from booklets by the U.S.
// Geological Survey and the National Park Service (see ../passages.js), three questions on
// data, and a group of writing questions with original texts and notes.
import {
  COMPLETES,
  MAIN_IDEA,
  PURPOSE,
  meaning,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s14");
const { build, boundary, form, transition, synthesis } = writingItems("tp-rw-s14");
const COE = "rw-command-of-evidence";
const uses = (goal) =>
  `Which choice most effectively uses data from the table to ${goal}?`;
const table = (title, columns, rows) => ({
  variant: "quantitative",
  table: { title, columns, rows, data: "illustrative" },
});

export const items = [
  // ---------- Two texts ----------
  item(
    "001",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-usgs-kilauea-study", "tp-p-usgs-cascades"] },
    "Based on the texts, how do the volcanoes of the Cascade Range (Text 2) differ from Mauna Loa and Kilauea (Text 1)?",
    "B",
    [
      ["They erupt less often but with more violence.", null],
      [
        "They erupt more often and are easier to study.",
        "Text 2 says that they erupt “far less frequently.”",
      ],
      [
        "They are farther from places where people live.",
        "Text 2 says that they are close to “populated and cultivated areas.”",
      ],
      [
        "They have never been studied by scientists.",
        "Text 2 mentions “scientific studies” of one of them.",
      ],
    ],
    "Text 1 calls the eruptions in Hawaii “frequent but usually non-explosive.” Text 2 says that the Cascades erupt less often and are “violently explosive.”",
  ),
  item(
    "002",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-usgs-cliff-climate", "tp-p-nps-kayenta"] },
    "Based on the texts, how do the explanations for why people left their homes in Utah (Text 1) and in the Kayenta region (Text 2) differ?",
    "D",
    [
      ["Text 1 blames war, and Text 2 blames hunger.", "Neither text mentions war."],
      [
        "Text 1 describes a sudden departure, and Text 2 describes one that took many centuries.",
        "Text 2 says that the culture “deteriorated swiftly.”",
      ],
      [
        "Text 1 points to climate, and Text 2 points mainly to what the people did.",
        null,
      ],
      [
        "Text 1 says that the cause is certain, and Text 2 says that no cause can be known.",
        "Text 1 says that there is “evidence,” and Text 2 names probable causes.",
      ],
    ],
    "Text 1 speaks of “a change in climate” that brought floods. Text 2 names “poor agricultural practices” and “lack of sanitation.”",
  ),

  // ---------- Command of evidence ----------
  item(
    "003",
    "command-of-evidence",
    "medium",
    { variant: "textual", passageId: "tp-p-usgs-hawaii-magma" },
    "Which finding, if true, would most directly support the author’s explanation of why Hawaiian eruptions are usually not explosive?",
    "C",
    [
      [
        "Tourists prefer to visit volcanoes that are not explosive.",
        "This concerns visitors rather than magma.",
      ],
      [
        "The volcanoes of Hawaii are taller than most others when they are measured from the sea floor.",
        "Height is not part of the explanation.",
      ],
      [
        "Several volcanoes that erupt andesite are found near the edges of plates.",
        "This tells where they are rather than how they erupt.",
      ],
      ["Volcanoes elsewhere that erupt basalt are also usually not explosive.", null],
    ],
    "The explanation is that basalt is fluid and lets gas escape. If this is right, basalt should behave in the same way in other places.",
  ),
  item(
    "004",
    "command-of-evidence",
    "hard",
    { variant: "textual", passageId: "tp-p-usgs-meanders" },
    "Which finding, if true, would most directly support the author’s explanation of how the river’s curves were formed?",
    "B",
    [
      [
        "The Mississippi River has changed its course many times.",
        "This concerns a river that still flows through soft ground.",
      ],
      [
        "The walls of the canyons are made of rock that is hard to wear away.",
        "This is the puzzle that the author wants to explain.",
      ],
      [
        "Boats on the Green River have to travel slowly around its many curves.",
        "This describes the curves and does not explain them.",
      ],
      ["Patches of soft, younger rock remain on high ground nearby.", null],
    ],
    "The author thinks that the river curved in “softer, younger material” that has been worn away. Leftover patches of it above the canyons would show that it was once there.",
  ),
  build(
    "005",
    COE,
    "easy",
    uses("complete the statement"),
    "A teacher wanted to know how students at her school get to class on time. She compared students who set one alarm with those who set two. She found that setting a second alarm made little difference: [_]",
    "C",
    [
      [
        "91% of students with one alarm were on time, compared with 72% of those with none.",
        "These figures are right, but the statement concerns a second alarm.",
      ],
      [
        "92% of students with two alarms were on time, compared with 91% of those with one.",
        null,
      ],
      [
        "92% of students with two alarms were on time, compared with 72% of those with none.",
        "This omits the students with one alarm.",
      ],
      [
        "72% of students with two alarms were on time, compared with 91% of those with one.",
        "The figure for two alarms is 92%.",
      ],
    ],
    "The statement compares two alarms with one. The table gives 92% and 91%, which are almost the same.",
    {
      completes: true,
      ...table(
        "Students who were on time",
        ["Alarms set", "On time"],
        [
          ["None", "72%"],
          ["One", "91%"],
          ["Two", "92%"],
        ],
      ),
    },
  ),
  build(
    "006",
    COE,
    "medium",
    uses("complete the statement"),
    "Biologists put up nest boxes for owls in three kinds of places. They expected the most boxes to be used in deep forest, where owls are often heard. Instead, the owls seemed to prefer places where two habitats meet: [_]",
    "C",
    [
      [
        "owls used 34 of the 50 boxes at forest edges but only 12 of the 50 in deep forest.",
        null,
      ],
      [
        "owls used 12 of the 50 boxes in deep forest and 9 of the 50 in open fields.",
        "This omits the edges, where two habitats meet.",
      ],
      [
        "owls used 34 of the 50 boxes at forest edges, and the boxes there were checked twice a month.",
        "This gives no other place to compare with the edges.",
      ],
      [
        "owls used fewer than half of all the boxes that the biologists put up.",
        "This concerns the total and does not address habitats.",
      ],
    ],
    "“Where two habitats meet” is the forest edge. A preference shows only when the edge is compared with another place.",
    {
      completes: true,
      ...table(
        "Nest boxes used by owls (of 50 in each place)",
        ["Place", "Boxes used"],
        [
          ["Deep forest", "12"],
          ["Forest edge", "34"],
          ["Open field", "9"],
        ],
      ),
    },
  ),

  // ---------- Inferences ----------
  item(
    "007",
    "inferences",
    "easy",
    "usgs-rainier-ice",
    COMPLETES,
    "C",
    [
      [
        "make the summit much colder than it is now.",
        "Volcanic activity would bring heat.",
      ],
      ["yield enough water to trigger enormous lahars.", null],
      [
        "add new glaciers to the other Cascade volcanoes.",
        "Melting ice on one mountain does not make glaciers on others.",
      ],
      [
        "prove that the volcano will never erupt again.",
        "The text says that the mountain is “hazardous.”",
      ],
    ],
    "The mountain holds a huge amount of snow and ice. Even “a small part” of it would become a great deal of water. (A lahar is a mudflow from a volcano.)",
  ),
  item(
    "008",
    "inferences",
    "medium",
    "usgs-desert",
    COMPLETES,
    "C",
    [
      ["most of the rocks and land forms would have been hidden by vegetation.", null],
      [
        "the canyons would have been filled with sand by strong winds.",
        "The text compares a dry climate with a wet one and does not discuss wind.",
      ],
      [
        "the colors of the rocks would have been much brighter and easier to see.",
        "The sentence calls the wetter landscape “smoother” and “far different” from one with vivid, naked rocks.",
      ],
      [
        "the rivers would have stopped flowing before they reached the sea.",
        "A wetter climate would give the rivers more water.",
      ],
    ],
    "The desert “allows us to see virtually every foot” of the rock. With more rain, plants would grow, and they would cover it.",
  ),

  // ---------- Words in context ----------
  item(
    "009",
    "words-in-context",
    "easy",
    "usgs-plates",
    meaning("pliable"),
    "D",
    [
      ["heavy", "The text does not discuss weight here."],
      ["hollow", "Nothing suggests that the interior is empty."],
      ["flexible", null],
      ["extremely cold", "The text calls the interior “hot.”"],
    ],
    "The plates are “rigid,” and they move over something that is not. The interior gives way.",
  ),
  item(
    "010",
    "words-in-context",
    "easy",
    "usgs-rincon",
    meaning("antiquity"),
    "A",
    [
      [
        "beauty",
        "The facts that follow are about time and depth rather than about looks.",
      ],
      ["great age", null],
      ["value", "The text does not say what the rincon is worth."],
      ["danger", "Nothing in the text concerns safety."],
    ],
    "The text shows how long ago the cutoff was: the river has cut 350 feet since then, though another bend “has shown no visible deepening in 97 years.”",
  ),

  // ---------- Structure and central ideas ----------
  item(
    "011",
    "text-structure",
    "medium",
    "usgs-landslides",
    PURPOSE,
    "A",
    [
      [
        "To describe how the landslide at Mount St. Helens began",
        "The text concerns what the landslide taught rather than how it started.",
      ],
      [
        "To argue that landslides are more dangerous than lava flows",
        "Both are named as dangers, and neither is ranked.",
      ],
      [
        "To list the volcanoes where landslides will probably happen next",
        "The text gives numbers but no predictions for single volcanoes.",
      ],
      ["To show how one event changed what scientists look for", null],
    ],
    "The landslide helped geologists to recognize 200 others. As a result, “giant landslides are now included” when they judge danger.",
  ),
  item(
    "012",
    "text-structure",
    "easy",
    "usgs-unrest",
    PURPOSE,
    "B",
    [
      ["To point out a question that scientists have not yet answered", null],
      [
        "To warn that an eruption in Yellowstone will happen soon",
        "The text says that nobody knows what the unrest means.",
      ],
      [
        "To explain how a caldera is formed after an eruption",
        "The text names two calderas and does not say how they formed.",
      ],
      [
        "To compare the sizes of two calderas in the western United States",
        "No sizes are given.",
      ],
    ],
    "The unrest may be nothing, or it may be “the early warning sign.” The text calls this “an important but still unanswered question.”",
  ),
  item(
    "013",
    "central-ideas",
    "easy",
    "usgs-jetliner",
    "According to the text, what happened to the jetliner after it flew into the ash cloud?",
    "C",
    [
      [
        "It had to return to Japan.",
        "It was on its way to Japan, and it landed in Anchorage.",
      ],
      [
        "It flew above the cloud and was not harmed.",
        "It had more than $80 million in damage.",
      ],
      [
        "It crashed before the engines could be started again.",
        "The pilots started the engines, and it “landed safely.”",
      ],
      ["It lost engine power for a time but landed safely.", null],
    ],
    "The plane “lost power in all four engines” and fell 4,000 meters. Then the engines were restarted, and it landed.",
  ),
  item(
    "014",
    "central-ideas",
    "easy",
    "usgs-soil-ash",
    MAIN_IDEA,
    "D",
    [
      ["Volcanoes have given people many useful things.", null],
      [
        "Volcanic ash is the best fertilizer for forests.",
        "Ash helps soil, but the text does not call it the best.",
      ],
      [
        "Most of the world’s volcanoes are no longer active.",
        "The text does not say how many are active.",
      ],
      [
        "Gold and silver are found only near volcanoes.",
        "Volcanoes helped to form some deposits, and the text does not say “only.”",
      ],
    ],
    "The first sentence says that volcanism has produced “many valuable natural resources.” The rest gives three examples: rich soil, heat, and metals.",
  ),
  item(
    "015",
    "central-ideas",
    "medium",
    "usgs-powell",
    "According to the text, why are Powell’s trips remembered more than Newberry’s earlier visit?",
    "A",
    [
      [
        "Powell was the first geologist to see the canyons.",
        "The text says that he “was not the first.”",
      ],
      ["Powell was the first to describe a large region that had not been mapped.", null],
      [
        "Powell traveled with a larger group than Newberry did.",
        "The text does not compare the size of the groups.",
      ],
      [
        "Powell found that Newberry’s notes about the canyons were wrong.",
        "Nothing suggests that he corrected them.",
      ],
    ],
    "His trips brought to light “the first descriptions” of “the largest remaining uncharted wilderness in the United States.”",
  ),

  // ---------- Conventions ----------
  boundary(
    "016",
    "medium",
    "Honeybees tell one another where to find food by dancing. A bee that has found a field of flowers runs in a straight line inside the hive, shaking her [_] the angle of the line shows the other bees which way to fly.",
    "B",
    [
      ["body, and", null],
      [
        "body,",
        "“Runs” and “shows” each have their own subject, and a comma is too weak between them.",
      ],
      ["body and,", "The comma belongs before “and” rather than after it."],
      ["body", "Nothing marks where one sentence ends and the next begins."],
    ],
    "What comes before the blank is a complete sentence, and so is what comes after. A comma with “and” can join them.",
  ),
  boundary(
    "017",
    "hard",
    "Three explorers have a claim to be the first at the North [_] Frederick Cook, who said that he reached it in 1908; Robert Peary, who said the same of 1909; and Roald Amundsen, who flew over it in 1926.",
    "C",
    [
      ["Pole;", "A semicolon needs a complete sentence after it, and this is a list."],
      ["Pole:", null],
      [
        "Pole,",
        "A comma would run into the list, and the reader would not see where it starts.",
      ],
      ["Pole", "A list that follows a complete sentence must be introduced."],
    ],
    "“Three explorers have a claim to be the first at the North Pole” is a complete sentence. A colon introduces the list that explains it.",
  ),
  form(
    "018",
    "medium",
    "Neither the size of a chili pepper nor its bright colors [_] how hot it will be; the heat comes from a chemical that no one can see.",
    "A",
    [
      ["shows", "The verb agrees with the nearer noun, “colors,” which is plural."],
      ["is showing", "This form is singular, and the nearer noun is plural."],
      ["has shown", "This form is singular, and the nearer noun is plural."],
      ["show", null],
    ],
    "With “neither … nor,” the verb agrees with the nearer noun. “Colors” is plural, so the verb is “show.”",
  ),
  form(
    "019",
    "hard",
    "The oldest clock in the museum, like the two smaller ones that stand on either side of it, [_] by hand every morning for more than a century.",
    "B",
    [
      ["has been wound", null],
      ["have been wound", "This form is plural, and the subject is one clock."],
      [
        "are wound",
        "This is plural, and it does not fit with “for more than a century.”",
      ],
      ["were being wound", "This is plural, and it says that the action has ended."],
    ],
    "The subject is “the oldest clock,” which is singular. The words between the commas only compare it with others.",
  ),

  // ---------- Transitions ----------
  transition(
    "020",
    "easy",
    "Cheese was first made thousands of years ago, probably by accident. Milk that was carried in a bag made from an animal’s stomach turned into curds. [_] people learned to do this on purpose and to press the curds into blocks.",
    "C",
    [
      ["Over time,", null],
      ["In contrast,", "The last sentence continues the story and does not oppose it."],
      [
        "For instance,",
        "Learning to make cheese on purpose is not an example of milk turning by accident.",
      ],
      ["Even so,", "Nothing in the first sentences makes the last one surprising."],
    ],
    "The sentences tell a story in order: first an accident, and later a skill. The transition has to show time passing.",
  ),
  transition(
    "021",
    "medium",
    "A diamond and the graphite in a pencil are made of the same element, carbon. [_] one is among the hardest materials known, and the other is so soft that it rubs off on paper.",
    "B",
    [
      [
        "Accordingly,",
        "Being made of the same element is not a reason for them to be so different.",
      ],
      ["Similarly,", "The second sentence describes a difference."],
      ["Nevertheless,", null],
      [
        "Specifically,",
        "The second sentence does not give details of how they are the same.",
      ],
    ],
    "Two things made of one element might be expected to be alike. They are very different, so the transition has to mark a surprise.",
  ),

  // ---------- Notes ----------
  synthesis(
    "022",
    "medium",
    "present the main result of the study",
    notes(
      "Researchers studied how people judge the length of a wait.",
      "Volunteers waited in a room for ten minutes.",
      "Half of them could see a clock, and half could not.",
      "Those who could see a clock guessed that they had waited 13 minutes.",
      "Those who could not guessed that they had waited 9 minutes.",
    ),
    "D",
    [
      [
        "Volunteers in a study waited in a room for ten minutes, and half of them could see a clock.",
        "This describes the method rather than the result.",
      ],
      [
        "A ten-minute wait seemed longer to people who could see a clock than to people who could not.",
        null,
      ],
      [
        "Researchers wanted to know how people judge the length of time that they have waited.",
        "This gives the question rather than the answer.",
      ],
      [
        "People who could not see a clock guessed that they had waited for 9 minutes.",
        "This gives only half of the result.",
      ],
    ],
    "The result is a comparison of the two groups. A good sentence has to include both.",
  ),
  synthesis(
    "023",
    "easy",
    "introduce the artist Hokusai to readers who do not know him",
    notes(
      "Katsushika Hokusai was a Japanese artist.",
      "He lived from 1760 to 1849.",
      "He made prints, paintings, and books.",
      "His best-known print shows a huge wave with Mount Fuji behind it.",
      "He said that nothing he had drawn before the age of 70 was worth much.",
    ),
    "A",
    [
      [
        "Hokusai said that nothing he had drawn before the age of 70 was worth much.",
        "This does not say who he was.",
      ],
      [
        "Mount Fuji can be seen behind a huge wave in a well-known print.",
        "This concerns the print and does not name the artist.",
      ],
      [
        "Katsushika Hokusai (1760–1849) was a Japanese artist best known for a print of a huge wave.",
        null,
      ],
      [
        "Prints, paintings, and books were all made by Hokusai.",
        "This assumes that readers know who he is.",
      ],
    ],
    "Readers who do not know him need his name, who he was, when he lived, and why he is known.",
  ),
];
