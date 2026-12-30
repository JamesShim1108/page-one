// Eleventh Reading and Writing set: modern science and history. The passages are from
// booklets by U.S. government agencies (see ../passages.js), which read like the
// research summaries on the real test.
import {
  COMPLETES,
  MAIN_IDEA,
  PURPOSE,
  STRUCTURE,
  meaning,
  passageItems,
} from "../rw-kit.js";

const item = passageItems("tp-rw-s11");

export const items = [
  // ---------- Two texts ----------
  item(
    "001",
    "cross-text",
    "easy",
    { passageIds: ["tp-p-usgs-vulcano", "tp-p-usgs-caverns"] },
    "Based on the texts, what do both texts say about early explanations of natural events?",
    "B",
    [
      ["They have been replaced by scientific knowledge.", null],
      [
        "They came mainly from the religion of ancient Rome.",
        "Text 1 also describes Polynesia, and Text 2 does not mention religion.",
      ],
      [
        "They were closer to the truth than most people suppose.",
        "Text 1 says that eruptions “are not supernatural,” and Text 2 calls old ideas “fanciful.”",
      ],
      [
        "They led directly to the first scientific studies.",
        "Neither text says that the old ideas helped science to begin.",
      ],
    ],
    "Text 1 ends with what “we know” today. Text 2 says that old conclusions “seem fanciful today.”",
  ),
  item(
    "002",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-usgs-geyser-steam", "tp-p-usgs-geyser-regular"] },
    "Based on the texts, how would the author of Text 2 most likely explain the “remarkable regularity” described in Text 1?",
    "D",
    [
      [
        "By saying that all geysers in Yellowstone erupt on a schedule",
        "Text 2 says only that “several” of them do.",
      ],
      ["By pointing to an underground system that does not change", null],
      [
        "By noting that the park controls the timing for its visitors",
        "The mention of the “convenience of all Park visitors” is playful, because Text 2 says that nature is responsible.",
      ],
      [
        "By claiming that the amount of rain is the same every day",
        "Neither text says anything about daily rain.",
      ],
    ],
    "Text 2 concludes that Old Faithful has “a stable plumbing system.” This would account for the regular cycle in Text 1.",
  ),
  item(
    "003",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-ball-craters", "tp-p-usgs-impact"] },
    "Based on the texts, how would the author of Text 2 most likely respond to the explanation in Text 1?",
    "A",
    [
      [
        "By agreeing with it, because all craters on Earth were made in the same way",
        "Text 2 says that “not all craters are of volcanic origin.”",
      ],
      [
        "By rejecting it, because a volcano cannot leave signs of violent force",
        "Text 2 says that volcanoes and impacts both leave “the imprints of violent origin.”",
      ],
      ["By asking whether the rock shows signs of a force that came from above", null],
      [
        "By asking whether the volcano was larger than those that are found on Earth",
        "Text 2 is concerned with where the force came from rather than with size.",
      ],
    ],
    "Text 1 assumes that eruptions from below built the wall. Text 2 says that “strong forces acting from above” show that a crater was made by an impact.",
  ),

  // ---------- Central ideas and details ----------
  item(
    "004",
    "central-ideas",
    "easy",
    "usgs-lava",
    "According to the text, which kind of lava flows most easily?",
    "C",
    [
      ["Lava that is very hot and contains much gas and iron", null],
      ["Lava that is cool and contains little gas", "This kind “flows sluggishly.”"],
      ["Lava that is high in silicon and sodium", "This describes the thicker kind."],
      [
        "Lava that has turned dark gray or black",
        "The color changes as lava cools and hardens.",
      ],
    ],
    "“Very hot, gas-rich lava” with a great deal of iron and magnesium “is fluid and flows like hot tar.”",
  ),
  item(
    "005",
    "central-ideas",
    "easy",
    "nps-pottery",
    "According to the text, how did the people of the Verde Valley get decorated pottery?",
    "D",
    [
      [
        "They found it in the ruins of older towns.",
        "The text does not mention ruins as a source.",
      ],
      [
        "They hired painters from the north to teach them.",
        "The text says that they never developed painted pottery “of their own.”",
      ],
      ["They traded for it with people to the north.", null],
      [
        "They added designs to plain red and brown ware.",
        "The local ware was plain, and the decorated kind came from elsewhere.",
      ],
    ],
    "They got it “from the north by trade with the Flagstaff area and the Hopi country.”",
  ),
  item(
    "006",
    "central-ideas",
    "easy",
    "nps-walkout",
    MAIN_IDEA,
    "A",
    [
      [
        "Workers in 1852 lost their jobs when they refused to work longer days.",
        "They walked off the job, and it was the Navy that gave in.",
      ],
      [
        "Workers in 1852 won the right to a shorter day than they had before.",
        "They got back their old hours rather than shorter ones.",
      ],
      [
        "The Navy lengthened the working day because winter days are short.",
        "The rule made winter days longer for workers, but this is a detail rather than the main point.",
      ],
      ["A walkout in 1852 made the Navy give up a change in working hours.", null],
    ],
    "The workers found the change “unreasonable” and “walked off the job,” which forced the Navy to take the rule back.",
  ),
  item(
    "007",
    "central-ideas",
    "medium",
    "usgs-young",
    MAIN_IDEA,
    "B",
    [
      ["Yellowstone has many waterfalls because its landscape is young.", null],
      [
        "Yellowstone has more waterfalls than any other region of its size.",
        "The text explains the waterfalls and does not compare regions.",
      ],
      [
        "Volcanoes in Yellowstone have destroyed many of its older streams.",
        "The text says that streams have not had time to wear the land smooth.",
      ],
      [
        "Waterfalls in Yellowstone are growing higher as the land wears away.",
        "The text suggests that wear removes waterfalls over time.",
      ],
    ],
    "The cause comes in the first sentence: the land is “very young in terms of geologic time.” Streams “have not had enough time” to wear the falls away.",
  ),
  item(
    "008",
    "central-ideas",
    "medium",
    "usgs-stress",
    MAIN_IDEA,
    "D",
    [
      [
        "Earthquakes happen more often along old faults than along new ones.",
        "The text does not compare old faults with new ones.",
      ],
      [
        "The New Madrid earthquakes were the strongest in American history.",
        "The text uses them as examples and does not rank them.",
      ],
      ["One earthquake does not mean that a fault is safe from another.", null],
      [
        "Small earthquakes prevent large ones by letting out stress slowly.",
        "The text says that relief in one place “may increase stress” in another.",
      ],
    ],
    "After a quake, “there is no guarantee that all the stress has been relieved.” The two New Madrid examples show what can follow.",
  ),
  item(
    "009",
    "central-ideas",
    "medium",
    "usgs-mars",
    "Based on the text, how do volcanoes on Mars compare with those in Hawaii?",
    "D",
    [
      [
        "They have the same shape but are made of a different kind of lava.",
        "Both “appear to be built of fluid lavas.”",
      ],
      ["They are alike in form but far greater in size.", null],
      [
        "They are older and have been worn down by wind.",
        "The text does not address age or wind.",
      ],
      [
        "They are taller but not as wide.",
        "They are wider too: 350 miles across, compared with 74.",
      ],
    ],
    "The two “closely resemble each other in form,” and “the most obvious difference between the two is size.”",
  ),
  item(
    "010",
    "central-ideas",
    "hard",
    "usgs-odds",
    "Based on the text, which assumption do scientists make when they give a 50 percent probability in the example?",
    "A",
    [
      [
        "That large earthquakes in the region come at regular intervals",
        "If they were regular, the next one could be timed, and the text says that they “occurred randomly.”",
      ],
      [
        "That the region will have fewer earthquakes in the future",
        "The estimate depends on the past being a guide to the future.",
      ],
      [
        "That records from before the 200 years would show the same number",
        "The text uses only the 200 years of recorded history.",
      ],
      ["That the past earthquakes did not follow a pattern in time", null],
    ],
    "The estimate holds “if these shocks occurred randomly in time.” The word “if” marks the assumption.",
  ),
  item(
    "011",
    "central-ideas",
    "medium",
    "usgs-petroglyphs",
    "Based on the text, how can the subject of a petroglyph help to show when it was made?",
    "B",
    [
      ["A picture of a rider on a horse must be from after the Spaniards arrived.", null],
      [
        "A picture cut deep into the rock must be older than a shallow one.",
        "The text does not address how deep the pictures are.",
      ],
      [
        "A picture on dark rock must be older than one on light rock.",
        "The pictures are made by cutting through the dark layer.",
      ],
      [
        "A picture of a person must be by the Anasazi and not by the Ute.",
        "The Ute made pictures of people on horses.",
      ],
    ],
    "Horses came with the Spaniards “in the 1500’s,” so nobody in the region could have drawn riders before then.",
  ),
  item(
    "012",
    "central-ideas",
    "hard",
    "nps-ice-pit",
    "Based on the text, why do the authors believe that the circular pit was used to store ice?",
    "C",
    [
      [
        "Remains of a small brick building were found above it.",
        "The building is “missing,” and its form is “assumed.”",
      ],
      [
        "Records of the house nearby mention a place for ice.",
        "The text says only that the pit “may have served” a house.",
      ],
      [
        "Traces of straw and sod were found at the bottom of it.",
        "Thatch and sod are suggested for the roof, and none was found.",
      ],
      ["It resembles pits that were used for ice in England.", null],
    ],
    "The pit matches “in general character” the “known 17th-and 18th-century ice pits in England.” Everything about the roof is a guess that follows from this.",
  ),

  // ---------- Inferences ----------
  item(
    "013",
    "inferences",
    "medium",
    "usgs-submarine",
    COMPLETES,
    "A",
    [
      [
        "throw steam and rock high above the sea.",
        "This occurs in shallow water, and the sentence concerns deep water.",
      ],
      ["may not disturb the ocean surface.", null],
      [
        "turn the water around them into ice.",
        "Nothing in the text suggests that the water would freeze.",
      ],
      [
        "last much longer than those on land.",
        "The text does not compare how long eruptions last.",
      ],
    ],
    "The great weight of deep water “prevents the formation and explosive release of steam.” So there would be little to see from above.",
  ),
  item(
    "014",
    "inferences",
    "medium",
    "usgs-grains",
    COMPLETES,
    "D",
    [
      [
        "the lavas contained less water than granodiorite does.",
        "Water is not mentioned as a cause of the size of grains.",
      ],
      ["the lavas cooled too quickly for the mineral grains to grow appreciably.", null],
      [
        "the lavas were buried too deep for the grains to be seen.",
        "These lavas flowed “onto the ground surface.”",
      ],
      [
        "the lavas cooled slowly enough for each mineral to separate.",
        "Slow cooling gives large grains, as in granodiorite.",
      ],
    ],
    "Granodiorite has large grains because it cooled slowly. “In contrast” indicates that the reason for fine grains is the opposite.",
  ),
  item(
    "015",
    "inferences",
    "hard",
    "usgs-waterfall",
    COMPLETES,
    "B",
    [
      ["the less resistant rocks are worn away faster.", null],
      [
        "the more resistant rocks are worn away faster.",
        "“More resistant to erosion” means that they wear away more slowly.",
      ],
      [
        "the stream drops its sand where the bed is soft.",
        "The text explains the ledge by wear rather than by sand that is left behind.",
      ],
      [
        "the water above the ledge flows more slowly.",
        "The speed of the water is not part of the explanation.",
      ],
    ],
    "The rocks upstream resist wear, and those downstream do not. A ledge forms because one side goes down faster than the other.",
  ),

  // ---------- Craft and structure ----------
  item(
    "016",
    "words-in-context",
    "medium",
    "nps-caulkers",
    meaning("refractory"),
    "C",
    [
      ["stubborn", null],
      [
        "skillful",
        "They were skilled, but the word describes how they had behaved toward the commandant.",
      ],
      [
        "exhausted",
        "They were short of money and work, and the text does not call them tired.",
      ],
      ["dishonest", "They struck openly and did not deceive anyone."],
    ],
    "The caulkers had gone on strike and been fired. The word gives the yard’s view of workers who would not obey.",
  ),
  item(
    "017",
    "text-structure",
    "easy",
    "usda-software",
    PURPOSE,
    "A",
    [
      [
        "To argue that most farmers do not need a computer",
        "The text tells farmers how to buy one.",
      ],
      [
        "To explain how computer programs are written",
        "The text concerns choosing programs rather than writing them.",
      ],
      [
        "To compare the prices of several kinds of computers",
        "Prices are not mentioned.",
      ],
      ["To advise farmers to choose programs first", null],
    ],
    "Experts warn “against buying a computer first.” The steps come in order: needs, then programs, and “then find the hardware.”",
  ),
  item(
    "018",
    "text-structure",
    "medium",
    "usda-third",
    STRUCTURE,
    "D",
    [
      [
        "It describes a problem on farms and then offers three ways to solve it.",
        "The three things are stages in history rather than solutions.",
      ],
      ["It lists two earlier changes and then shows how a third is different.", null],
      [
        "It argues that a new tool is useful and then admits that it has a weakness.",
        "No weakness of the computer is mentioned.",
      ],
      [
        "It gives the history of the tractor and then predicts what will replace it.",
        "The computer adds a new type of power and does not replace the tractor.",
      ],
    ],
    "The horse and the tractor added physical power. “But the computer is a different kind of technological advance,” because it adds “power to manage.”",
  ),
  item(
    "019",
    "text-structure",
    "medium",
    {
      passageId: "tp-p-usgs-paricutin",
      underline:
        "This order of events--eruption, formation of cone and crater, lava flow--is a common sequence in the formation of cinder cones.",
    },
    "Which choice best describes the function of the underlined sentence in the text as a whole?",
    "B",
    [
      ["It shows that the example is typical.", null],
      [
        "It corrects a mistake in the account of the eruption.",
        "The sentence agrees with the account.",
      ],
      [
        "It explains why the farm was destroyed so quickly.",
        "The farm’s fate is not described.",
      ],
      [
        "It gives a reason to doubt that the cone was new.",
        "The cone started growing in 1943, and nothing questions this.",
      ],
    ],
    "The rest of the text tells the story of one volcano. The last sentence says that others form in the same order.",
  ),
  item(
    "020",
    "text-structure",
    "hard",
    "usgs-arches",
    PURPOSE,
    "B",
    [
      [
        "To praise the visitors who have found many of the arches",
        "Visitors see fewer than a third of the arches and are not said to find them.",
      ],
      [
        "To correct a pamphlet that counted the same arches twice",
        "The text does not say that anything was counted twice.",
      ],
      ["To explain why the number of arches is hard to state", null],
      [
        "To suggest that the park should be closed to protect the arches",
        "Closing the park is never mentioned.",
      ],
    ],
    "There is “no universal agreement” about what counts as an arch, and others may be “hidden away.” Both make an exact number hard to give.",
  ),

  // ---------- Command of evidence ----------
  item(
    "021",
    "command-of-evidence",
    "easy",
    { variant: "textual", passageId: "tp-p-nps-glass" },
    "Which finding, if true, would most directly support the authors’ suggestion about drinking glasses?",
    "A",
    [
      [
        "Large glass windows were found in several houses at Jamestown.",
        "This concerns windows rather than what the furnace made.",
      ],
      [
        "Drinking glasses from England were sold in the colony in the 1650s.",
        "Glasses from England would not show that any were made at Jamestown.",
      ],
      [
        "The furnace at Jamestown was used for a longer time than experts had believed.",
        "This tells how long glass was made rather than what kind.",
      ],
      ["The rim of a goblet was found among the waste at the furnace site.", null],
    ],
    "The fragments at the site were too small to identify. A piece that clearly came from a goblet would show that such things were made there.",
  ),
  item(
    "022",
    "command-of-evidence",
    "medium",
    { variant: "textual", passageId: "tp-p-usgs-ground" },
    "Which finding, if true, would most directly support the author’s claim about surface effects?",
    "D",
    [
      [
        "Two towns on granite felt an earthquake at slightly different times.",
        "Timing is not what the claim is about.",
      ],
      [
        "A town near an epicenter had more damage than a town that was far away.",
        "This supports the role of distance, and the claim concerns the ground.",
      ],
      [
        "Of two towns equally far from an epicenter, the one built on sand had more damage.",
        null,
      ],
      [
        "An earthquake of large magnitude caused damage in every town within 100 miles.",
        "This does not compare one type of ground with another.",
      ],
    ],
    "The claim is that “unstable ground (sand, clay . . .)” has stronger effects than firm ground at the same distance. This finding holds distance equal and changes the ground.",
  ),
  item(
    "023",
    "command-of-evidence",
    "medium",
    { variant: "textual", passageId: "tp-p-nps-furniture" },
    "Which finding, if true, would most directly weaken the authors’ belief about the furniture?",
    "B",
    [
      [
        "Skillfully decorated brass handles were often put on cheap furniture in the 1600s.",
        null,
      ],
      [
        "Some of the hinges and locks were made of iron and had no decoration.",
        "The belief concerns the decorated pieces.",
      ],
      [
        "Furniture in England at the time also had brass handles.",
        "This does not bear on the quality of the furniture at Jamestown.",
      ],
      [
        "Most of the wood from the furniture has rotted away.",
        "This explains why only hardware is left and does not weaken the belief.",
      ],
    ],
    "The authors reason that decorated hardware “once was attached to furniture of high quality.” If it was also used on cheap furniture, the reasoning fails.",
  ),
  item(
    "024",
    "command-of-evidence",
    "hard",
    { variant: "textual", passageId: "tp-p-usgs-plateau" },
    "Which finding, if true, would most directly weaken the author’s conclusion about the height of the plateau?",
    "C",
    [
      [
        "Fossils of the same animals have been found in warm lowlands elsewhere.",
        "This would support the link between the animals and low, warm land.",
      ],
      [
        "The plateau stands several thousand feet higher today than it did then.",
        "The conclusion concerns the past, and later rising does not affect it.",
      ],
      [
        "Some of the volcanoes rose far above the general level of the ground.",
        "The text already says that volcanoes were “still rising above the general level.”",
      ],
      ["The climate was so warm that such plants grew high up.", null],
    ],
    "The author reasons from warm-climate fossils to low ground. If the same plants could live high up at that time, the fossils would no longer show that the land was low.",
  ),
  item(
    "025",
    "command-of-evidence",
    "medium",
    { variant: "textual", passageId: "tp-p-nps-perishable" },
    "Which finding, if true, would most directly support the authors’ explanation of why so few industrial buildings have been recognized?",
    "A",
    [
      [
        "Letters from Jamestown complain that there were not enough craftsmen.",
        "This would suggest that there were few workshops in the first place.",
      ],
      [
        "At another site from the 1600s, a wooden workshop left only stains in the soil.",
        null,
      ],
      [
        "A brick workshop at Jamestown was used for more than one craft.",
        "This concerns a building that did leave traces.",
      ],
      [
        "Tools for working wood have been found all over Jamestown.",
        "Tools show that people worked with wood rather than what became of the buildings.",
      ],
    ],
    "The authors say that “perishable wooden structures” leave “the least evident traces.” A case in which this happened would support the explanation.",
  ),
];
