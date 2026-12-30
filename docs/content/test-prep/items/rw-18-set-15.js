// Fifteenth Reading and Writing set: rivers, dinosaurs, early Jamestown, and energy, from
// booklets by U.S. government agencies (see ../passages.js), three questions on data, and
// a group of writing questions with original texts and notes.
import {
  COMPLETES,
  FUNCTION,
  MAIN_IDEA,
  PRECISE,
  PURPOSE,
  meaning,
  notes,
  passageItems,
  writingItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s15");
const { build, boundary, form, transition, synthesis } = writingItems("tp-rw-s15");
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
    { passageIds: ["tp-p-nps-seafood", "tp-p-nps-emigrant-food"] },
    "Based on the texts, how did the experience of the Jamestown settlers (Text 1) differ from that of the emigrants (Text 2)?",
    "C",
    [
      [
        "The settlers found plenty of wild food nearby, and the emigrants often did not.",
        null,
      ],
      [
        "The settlers brought all of their food with them, and the emigrants bought theirs on the way.",
        "Text 1 says that they ate the fish and shellfish around them.",
      ],
      [
        "The settlers refused to eat seafood, and the emigrants refused to eat buffalo.",
        "Text 1 calls seafood “an important source of food.”",
      ],
      [
        "The settlers feared the animals, and the emigrants made pets of them.",
        "Neither text says this.",
      ],
    ],
    "In Text 1, the waters “teemed with” fish. In Text 2, the wildlife was “frightened,” and hunters “often came back empty-handed.”",
  ),
  item(
    "002",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-usgs-mancos-sea", "tp-p-usgs-interior-seas"] },
    "Based on the texts, both authors would most likely agree with which statement?",
    "B",
    [
      [
        "Most of the rock in the middle of the continent came from volcanoes.",
        "Both texts describe sediment rather than lava.",
      ],
      [
        "The sea covered the interior only once, and for a short time.",
        "Text 1 says “a long time,” and Text 2 speaks of about half a billion years.",
      ],
      [
        "The oldest rocks in the region are the ones that formed on the sea floor.",
        "Text 2 says that they rest on “very old rocks.”",
      ],
      [
        "Material that settled in ancient seas became rock that is still there today.",
        null,
      ],
    ],
    "Text 1 describes silt and mud that “hardened into” shale. Text 2 describes sediments that are “now consolidated into rock.”",
  ),

  // ---------- Command of evidence ----------
  item(
    "003",
    "command-of-evidence",
    "easy",
    { variant: "textual", passageId: "tp-p-nps-tableware" },
    "Which finding, if true, would most directly support the authors’ claim about what many settlers used in the early years?",
    "D",
    [
      [
        "A silver spoon found at Jamestown was made in London.",
        "The claim concerns wooden, horn, and leather things.",
      ],
      ["A letter from 1609 describes a meal eaten from wooden bowls.", null],
      [
        "Trees at Jamestown were cut down to build houses.",
        "This shows that there was wood but not what it was used for at the table.",
      ],
      [
        "A list from 1660 names the pottery owned by one family.",
        "This concerns pottery, and the claim concerns the early years.",
      ],
    ],
    "The authors say that settlers “probably” used wood, but no such pieces have been found. A letter from the time would support them.",
  ),
  item(
    "004",
    "command-of-evidence",
    "hard",
    { variant: "textual", passageId: "tp-p-aec-tracks" },
    "Which finding, if true, would most directly support the physicists’ reasoning about what acid would do to a crystal?",
    "B",
    [
      [
        "The acid left narrow pits where fragments had passed and barely marked the rest.",
        null,
      ],
      [
        "The acid wore away every part of the crystal at the same speed.",
        "They expected the disturbed parts to dissolve faster.",
      ],
      [
        "The acid had no effect on crystals that contained uranium.",
        "They expected an effect, and uranium is what makes the tracks.",
      ],
      [
        "The acid made the undisturbed parts of the crystal harder.",
        "Their idea concerns the disturbed parts.",
      ],
    ],
    "They reasoned that a disturbed region “should be etched more easily and deeply” than the crystal around it.",
  ),
  build(
    "005",
    COE,
    "easy",
    uses("complete the statement"),
    "A baker tested how long bread stays soft when it is kept in different ways. She concluded that the refrigerator is the worst place for it: [_]",
    "A",
    [
      [
        "bread in a paper bag stayed soft for 3 days, and bread in a tin stayed soft for 5.",
        "These figures are right, but they omit the refrigerator.",
      ],
      [
        "bread in the refrigerator stayed soft for 5 days, longer than bread in a paper bag.",
        "The table gives 1 day for the refrigerator.",
      ],
      [
        "bread in the refrigerator stayed soft for only 1 day, less than in a paper bag or a tin.",
        null,
      ],
      [
        "bread in a tin stayed soft longer than bread that was kept in a paper bag.",
        "This is true, but it does not address the worst place.",
      ],
    ],
    "The statement needs the figure for the refrigerator and a comparison with the others. It was 1 day, against 3 and 5.",
    {
      completes: true,
      ...table(
        "How long bread stayed soft",
        ["Kept in", "Days"],
        [
          ["Paper bag", "3"],
          ["Metal tin", "5"],
          ["Refrigerator", "1"],
        ],
      ),
    },
  ),
  build(
    "006",
    COE,
    "hard",
    uses("support the student’s conclusion"),
    "A farmer claims that watering tomato plants more often always leads to a larger harvest. A student recorded the harvest from plants that were watered on 1, 3, 5, or 7 days each week, and she concluded that the farmer is wrong.",
    "C",
    [
      [
        "Plants watered 3 days a week gave more tomatoes than plants watered 1 day a week.",
        "This fits what the farmer says.",
      ],
      [
        "Plants watered 5 days a week gave the largest harvest, 8.1 kilograms.",
        "This does not show what happens with more water.",
      ],
      [
        "Plants watered 1 day a week gave the smallest harvest, 3.2 kilograms.",
        "This also fits what the farmer says, because these plants had the least water.",
      ],
      [
        "Plants watered 7 days a week gave 5.9 kilograms, less than plants watered 5 days a week.",
        null,
      ],
    ],
    "The farmer says “always.” One case in which more water gave a smaller harvest is enough to show that it is wrong.",
    {
      ...table(
        "Harvest per plant",
        ["Days watered each week", "Tomatoes (kilograms)"],
        [
          ["1", "3.2"],
          ["3", "6.4"],
          ["5", "8.1"],
          ["7", "5.9"],
        ],
      ),
    },
  ),

  // ---------- Inferences ----------
  item(
    "007",
    "inferences",
    "medium",
    "usgs-first-animals",
    COMPLETES,
    "A",
    [
      ["learned to live in the sea", "The text does not say where they lived."],
      ["grown as large as fish", "Size is not mentioned."],
      ["developed shells or skeletons", null],
      [
        "spread to other parts of the world",
        "This would not explain why no fossils were left.",
      ],
    ],
    "Hard parts last long enough to become fossils. The next sentence says that shellfish and fish appeared later, and those have hard parts.",
  ),
  item(
    "008",
    "inferences",
    "easy",
    "usgs-small-mammals",
    COMPLETES,
    "D",
    [
      ["they learned to swim", "Nothing in the text concerns water."],
      ["the formidable dinosaurs died out", null],
      ["they had lost their fur", "Fur is not mentioned."],
      ["the weather became much colder", "The text does not speak of the weather."],
    ],
    "The mammals were small and lived beside something that kept them from doing well. After that ended, they became “the ruling land animals.”",
  ),
  item(
    "009",
    "inferences",
    "medium",
    "aec-remote",
    COMPLETES,
    "B",
    [
      ["electricity is no longer needed", "Then nobody would need a generator there."],
      [
        "efficiency matters more than anything else",
        "By that measure, the steam plant would win.",
      ],
      ["many engineers live close by", "The generators work “unattended.”"],
      ["steam plants would be totally unacceptable", null],
    ],
    "The word “but” sets a strength against the low efficiency. The generators can be used where the more efficient plants cannot.",
  ),

  // ---------- Words in context ----------
  item(
    "010",
    "words-in-context",
    "medium",
    "aec-affinities",
    meaning("affinities"),
    "A",
    [
      ["similarities", "Two atoms can attract each other without being alike."],
      ["attractions", null],
      ["friendships", "This is a meaning for people, and the text concerns atoms."],
      ["weights", "The text concerns electrical forces rather than mass."],
    ],
    "The bond is “electrostatic,” a pull between charges. Some atoms pull more strongly than others.",
  ),
  item(
    "011",
    "words-in-context",
    "easy",
    "nps-candles",
    meaning("humbler"),
    "C",
    [
      ["simpler and poorer", null],
      ["older and larger", "The text concerns the early years, when no house was old."],
      [
        "more modest about success",
        "This is a meaning for people, and here the word describes houses.",
      ],
      ["farther from the river", "The text does not say where the houses stood."],
    ],
    "Rushlights and candlewood took the place of real candles in these houses. The people who lived there had less money.",
  ),
  item(
    "012",
    "words-in-context",
    "medium",
    "usgs-many-pasts",
    meaning("obliterated"),
    "C",
    [
      ["hidden", "Erosion wears mountains away and does not cover them."],
      ["completely destroyed", null],
      ["slowly raised", "The mountains were “pushed up” before this happened."],
      ["split in half", "The text does not say that anything was divided."],
    ],
    "Erosion is “slow but relentless.” After it, the mountains were gone, and the sea could return.",
  ),
  item(
    "013",
    "words-in-context",
    "hard",
    "aec-unexplored",
    PRECISE,
    "D",
    [
      ["flawless", "It is joined to “crude,” so it cannot be praise."],
      ["traditional", "The text concerns what is missing rather than custom."],
      ["fragmentary", null],
      [
        "controversial",
        "The text says that there are gaps rather than that people disagree.",
      ],
    ],
    "The text speaks of “unexplored” areas and thousands of open questions. Something that has only some of its pieces is fragmentary.",
  ),

  // ---------- Structure and central ideas ----------
  item(
    "014",
    "text-structure",
    "medium",
    "usgs-piracy",
    PURPOSE,
    "D",
    [
      [
        "To compare the lives of two famous pirates",
        "Blackbeard and Captain Kidd are mentioned only for fun.",
      ],
      [
        "To warn readers about floods along the Colorado River",
        "The event happened long before there were any people there.",
      ],
      ["To show how one river took over the water of another", null],
      [
        "To explain why shale is softer than most other rocks",
        "The text says that the shale is soft but not why.",
      ],
    ],
    "The text begins with a playful comparison, tells how the Colorado River was captured, and ends by naming the process “piracy.”",
  ),
  item(
    "015",
    "text-structure",
    "easy",
    {
      passageId: "tp-p-usgs-dinosaur-tracks",
      underline:
        "Had there been highways in Mesaverde time, this bipedal giant could have crossed them in two strides.",
    },
    FUNCTION,
    "B",
    [
      ["It helps readers picture the size of the animal.", null],
      [
        "It argues that the animal once lived near a road.",
        "The words “Had there been” show that there were no roads.",
      ],
      [
        "It explains how the tracks were kept in the rock.",
        "The text does not explain this.",
      ],
      [
        "It gives a reason to doubt the length of the stride.",
        "The sentence builds on the measurement and does not question it.",
      ],
    ],
    "A stride of more than 16 feet is difficult to imagine. A highway is something that every reader has seen.",
  ),
  item(
    "016",
    "text-structure",
    "medium",
    {
      passageId: "tp-p-aec-two-laws",
      underline:
        "The first two laws of thermodynamics have been paraphrased as (1) You can’t win; (2) You can’t even break even.",
    },
    FUNCTION,
    "A",
    [
      [
        "It offers a reason to reject the two laws.",
        "The author accepts the laws and is about to explain them further.",
      ],
      ["It gives an example of an engine that loses energy.", "No engine is described."],
      [
        "It introduces a third law that corrects the first two.",
        "It is about the same two laws.",
      ],
      ["It restates two formal ideas in a short and humorous way.", null],
    ],
    "“Paraphrased” means put into other words. The language of a game makes the two laws easy to remember.",
  ),
  item(
    "017",
    "text-structure",
    "medium",
    {
      passageId: "tp-p-aec-hourglass",
      underline:
        "In other words, the ¹⁴C cycle is like an hourglass in which the sand in the upper part is replenished as fast as it runs out through the hole in the waist.",
    },
    FUNCTION,
    "C",
    [
      [
        "It explains how scientists measured time before clocks.",
        "The hourglass is a comparison rather than a tool that was used.",
      ],
      ["It uses a familiar object to explain a balance between making and losing.", null],
      [
        "It shows that the amount of ¹⁴C above the earth has been falling steadily.",
        "The sand is replaced as fast as it is depleted, so the amount remains the same.",
      ],
      [
        "It describes what happened to ¹⁴C after the first atomic bomb.",
        "The text concerns the time before the bomb.",
      ],
    ],
    "Sand that is added as fast as it falls stands for ¹⁴C that is produced as fast as it decays.",
  ),
  item(
    "018",
    "central-ideas",
    "medium",
    "aec-relative-age",
    MAIN_IDEA,
    "B",
    [
      [
        "Fossils could show which rocks were older, but only radioactivity could show how old they were.",
        null,
      ],
      [
        "Fossils became useless to scientists after the discovery of radioactivity.",
        "The text praises what fossils made possible.",
      ],
      [
        "Rock layers on opposite sides of the world never have the same age.",
        "The text says that such layers were matched by age.",
      ],
      [
        "Scientists still have no way to learn the real age of a rock.",
        "Radioactivity “provided the necessary clocks.”",
      ],
    ],
    "The text sets “relative age,” which fossils gave, against “absolute age,” which had to wait for radioactivity.",
  ),
  item(
    "019",
    "central-ideas",
    "easy",
    "nps-horses",
    "According to the text, why is the census of 1625 surprising?",
    "D",
    [
      ["It counted more horses than people in the colony.", "It counted a single horse."],
      ["It was the first census ever taken in Virginia.", "The text does not say this."],
      ["It showed one horse, although dozens had been sent.", null],
      [
        "It showed 300 horses, although few people could ride.",
        "The figure of 300 is from 1649.",
      ],
    ],
    "At least 45 horses had been brought by 1620, and the census “recorded only 1 horse for the entire colony!”",
  ),
  item(
    "020",
    "central-ideas",
    "easy",
    "aec-fuel-cell",
    "According to the text, what is one advantage of the fuel cell for a short space mission?",
    "A",
    [
      [
        "It works best on missions that last for years.",
        "The text says “less than a few months.”",
      ],
      ["It can also supply water for the crew to drink.", null],
      ["It makes a sound that warns the crew of danger.", "The text calls it “quiet.”"],
      [
        "It needs no fuel of any kind.",
        "The text speaks of missions where “large fuel supplies are not needed.”",
      ],
    ],
    "The text says that one type of cell “can even provide potable water for a crew.” “Potable” means safe to drink.",
  ),

  // ---------- Conventions ----------
  boundary(
    "021",
    "easy",
    "The world’s largest flower can be three feet wide and weigh as much as a young [_] it blooms for less than a week and smells like rotting meat.",
    "B",
    [
      ["goat", "Nothing separates the two sentences."],
      ["goat,", "A comma cannot separate two sentences without a word such as “and.”"],
      ["goat;", null],
      ["goat and,", "The comma would have to come before “and.”"],
    ],
    "Both parts are complete sentences with closely related ideas, and a semicolon can join them.",
  ),
  boundary(
    "022",
    "hard",
    "The composer’s last [_] was found in a kitchen drawer in 1987, sixty years after she had told her publisher that it was lost.",
    "B",
    [
      ["symphony, a work for strings and one trumpet,", null],
      [
        "symphony, a work for strings and one trumpet",
        "The description needs a comma at both ends.",
      ],
      [
        "symphony a work for strings and one trumpet,",
        "The comma before the description is missing.",
      ],
      [
        "symphony; a work for strings and one trumpet,",
        "What follows the semicolon is not a complete sentence.",
      ],
    ],
    "“A work for strings and one trumpet” adds extra information about the symphony, so it is set off by a pair of commas.",
  ),
  form(
    "023",
    "medium",
    "The comet was expected to rise just before dawn and to fade as soon as the sky grew light. Hoping to see it in the few minutes between, [_]",
    "A",
    [
      [
        "the alarm was set for four o’clock by the students.",
        "The alarm was not the one hoping.",
      ],
      ["the students set an alarm for four o’clock.", null],
      [
        "four o’clock was the time that the students chose for the alarm.",
        "A time cannot hope to see anything.",
      ],
      [
        "the students’ alarm was set for four o’clock.",
        "The subject here is the alarm rather than the students.",
      ],
    ],
    "The opening words describe someone who was hoping. The students did that, so they have to be the subject.",
  ),
  form(
    "024",
    "medium",
    "A storm drove the small sailboat onto a reef in the first week of March. By the time a rescue boat reached the island, the three sailors [_] on coconuts and rainwater for eleven days.",
    "D",
    [
      ["survive", "The story is in the past."],
      ["will have survived", "This looks to the future."],
      ["had been surviving", null],
      ["have been surviving", "This would mean that they are still there now."],
    ],
    "One past action, surviving on coconuts, was going on before another, the arrival of the boat. “Had been surviving” shows this order.",
  ),

  // ---------- Transitions ----------
  transition(
    "025",
    "medium",
    "Most birds have hollow bones, which keep them light enough to fly. Penguins do not fly, and they spend much of their lives under water. [_] their bones are solid and heavy, which helps them to dive.",
    "D",
    [
      ["Fittingly,", null],
      [
        "Nevertheless,",
        "Heavy bones are what a diving bird could use, so there is no contradiction.",
      ],
      ["Meanwhile,", "The sentences are not about two things that happen at one time."],
      [
        "For example,",
        "The bones are a match for the way of life rather than an example of it.",
      ],
    ],
    "Penguins dive, and heavy bones help with diving. The transition has to show that the bones suit the way of life.",
  ),
  transition(
    "026",
    "easy",
    "The bridge was designed to carry 500 cars a day. [_] more than 9,000 cars cross it on an ordinary weekday, and the city has begun to plan a second one.",
    "B",
    [
      ["Similarly,", "The two numbers are very different."],
      ["Therefore,", "The design did not cause the heavy traffic."],
      ["In other words,", "The second sentence does not repeat the first."],
      ["Today, however,", null],
    ],
    "The second sentence sets the present against the plan. The transition has to mark both the time and the contrast.",
  ),

  // ---------- Notes ----------
  synthesis(
    "027",
    "medium",
    "emphasize a difference between the two kinds of bridges",
    notes(
      "A suspension bridge hangs from cables that pass over tall towers.",
      "The cables are fixed to the ground at both ends.",
      "A cable-stayed bridge also has towers and cables.",
      "Its cables run straight from the towers to the road.",
      "Both kinds can cross wide rivers.",
    ),
    "C",
    [
      [
        "Suspension bridges and cable-stayed bridges can both cross wide rivers, and both have towers.",
        "This gives two things that they share.",
      ],
      [
        "The cables of a suspension bridge pass over its towers to the ground, but those of a cable-stayed bridge run straight to the road.",
        null,
      ],
      [
        "A suspension bridge has cables that pass over tall towers and are fixed to the ground at both ends.",
        "This describes only one kind.",
      ],
      [
        "Tall towers and strong cables are used in several kinds of bridges, including cable-stayed ones.",
        "This does not say how the kinds differ.",
      ],
    ],
    "To show a difference, the sentence has to describe the same part, the cables, in both kinds.",
  ),
  synthesis(
    "028",
    "hard",
    "explain why the scientist chose zebrafish for her study",
    notes(
      "Dr. Amara Nwosu studies how hearts heal after an injury.",
      "She works with zebrafish, which are about as long as a finger joint.",
      "A zebrafish can grow back part of its heart in about two months.",
      "Its young are nearly transparent, so the heart can be seen beating.",
      "Human hearts form scars instead of growing back.",
    ),
    "B",
    [
      [
        "Dr. Amara Nwosu studies zebrafish, small animals that are about as long as a finger joint.",
        "Size is not given as her reason.",
      ],
      [
        "Unlike a zebrafish, a person who has a heart injury is left with a scar, which Dr. Nwosu studies.",
        "This compares the two and does not explain the choice.",
      ],
      [
        "Zebrafish let Dr. Nwosu watch an injured heart heal, because it grows back and the young are nearly transparent.",
        null,
      ],
      [
        "In about two months, part of a heart can grow back, and Dr. Nwosu would like to know more about how this happens.",
        "This does not mention the fish.",
      ],
    ],
    "A reason has to connect what she studies, healing hearts, with what the fish can do and what can be seen in them.",
  ),
];
