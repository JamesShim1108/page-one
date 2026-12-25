// Second Reading and Writing set: Standard English Conventions, Expression of
// Ideas, and Command of Evidence with data. The spread of rules, logical
// relationships, and student goals follows recent released practice tests; every
// text, question, and choice is original. Facts in the texts are well-established
// general knowledge. Data tables and graphs are labeled illustrative.

const ids = ["A", "B", "C", "D"];
const CONVENTIONS =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";
const TRANSITION = "Which choice completes the text with the most logical transition?";
const goal = (aim) =>
  `The student wants to ${aim}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`;
const notes = (...lines) =>
  [
    "While researching a topic, a student has taken the following notes:",
    ...lines.map((line) => `• ${line}`),
  ].join("\n");

// options: [[text, why it misses, or null for the answer], ...]. In a completion
// item the text is stored whole and the build hides the answer's wording.
function build(
  id,
  skillId,
  difficulty,
  stem,
  text,
  near,
  options,
  explanation,
  extra = {},
) {
  const position = options.findIndex(([, why]) => why === null);
  const completes = stem === CONVENTIONS || stem === TRANSITION || extra.completes;
  const { completes: _completes, ...rest } = extra;
  return {
    schemaVersion: 1,
    id: `tp-rw-s2-${id}`,
    skillId,
    difficulty,
    format: "single-select",
    originalText: text.replace("[_]", options[position][0]),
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
    ...rest,
  };
}
const boundary = (id, level, ...rest) =>
  build(id, "rw-boundaries", level, CONVENTIONS, ...rest);
const form = (id, level, ...rest) =>
  build(id, "rw-form-structure-sense", level, CONVENTIONS, ...rest);
const transition = (id, level, ...rest) =>
  build(id, "rw-transitions", level, TRANSITION, ...rest);
const synthesis = (id, level, aim, ...rest) =>
  build(id, "rw-rhetorical-synthesis", level, goal(aim), ...rest);

export const items = [
  // ---------- Boundaries ----------
  boundary(
    "001",
    "easy",
    "Sea otters keep warm without the thick layer of blubber that seals and whales rely [_] their fur, the densest of any mammal, traps air against the skin and holds cold water out.",
    "B",
    [
      ["on; instead,", null],
      [
        "on, instead,",
        "A comma alone cannot join two complete sentences, so this is a comma splice.",
      ],
      ["on instead", "With no punctuation, the two complete sentences run together."],
      [
        "on, instead;",
        "This attaches “instead” to the wrong side and leaves it dangling before the semicolon.",
      ],
    ],
    "Both sides are complete sentences: “Sea otters keep warm…” and “their fur… traps air….” A semicolon can join them, and “instead” introduces the second one.",
  ),
  boundary(
    "002",
    "medium",
    "In 1977, oceanographers exploring a rift near the Galápagos Islands found something no one had [_] communities of tube worms, clams, and crabs living in total darkness around hot springs on the seafloor.",
    "A",
    [
      [
        "predicted;",
        "What follows is a list with no main verb, so a semicolon cannot introduce it.",
      ],
      [
        "predicted",
        "A mark is needed to separate “something no one had predicted” from the phrase that names it.",
      ],
      [
        "predicted. Communities",
        "This makes a fragment, because the second part has no main verb.",
      ],
      ["predicted:", null],
    ],
    "The first part is a complete sentence that raises a question: what did they find? A colon introduces the answer.",
  ),
  boundary(
    "003",
    "medium",
    "The architect Maya [_] was a 21-year-old college student when her design for the Vietnam Veterans Memorial was chosen from more than 1,400 entries in a public competition.",
    "C",
    [
      ["Lin:", "A colon cannot separate a subject from its verb."],
      ["Lin", null],
      [
        "Lin,",
        "One comma here splits the subject, “the architect Maya Lin,” from its verb, “was.”",
      ],
      ["Lin—", "A single dash here also splits the subject from its verb."],
    ],
    "“The architect Maya Lin” is the subject and “was” is its verb. Nothing should come between them.",
  ),
  boundary(
    "004",
    "hard",
    "Glass frogs, which live in the rain forests of Central and South America, hide their red blood cells while they [_] packing nearly 90 percent of the cells into the liver, the frogs become two to three times more transparent.",
    "D",
    [
      ["sleep by", "Without punctuation, two complete sentences run together."],
      [
        "sleep and by",
        "“And” with no comma does not correctly join two complete sentences.",
      ],
      ["sleep. By", null],
      [
        "sleep, by",
        "This is a comma splice, because “the frogs become…” is the main clause of a second sentence.",
      ],
    ],
    "“Glass frogs… hide their red blood cells while they sleep” is complete. “By packing…, the frogs become…” is a second complete sentence, so a period separates them.",
  ),
  boundary(
    "005",
    "medium",
    "Three materials make up most of a traditional Japanese [_] wood for the frame, washi paper for the sliding screens, and woven rush grass for the floor mats.",
    "C",
    [
      ["house:", null],
      [
        "house",
        "A mark is needed between the complete statement and the list it promises.",
      ],
      [
        "house;",
        "A semicolon needs a complete sentence after it, and the list is not one.",
      ],
      [
        "house, being",
        "This turns the list into a loose modifier and hides that it names the three materials.",
      ],
    ],
    "The words before the blank form a complete sentence that promises three materials. A colon introduces the list that names them.",
  ),
  boundary(
    "006",
    "hard",
    "The jazz pianist Mary Lou [_] who wrote and arranged music for Duke Ellington and Benny Goodman—also mentored younger players, including Thelonious Monk and Dizzy Gillespie, at her Harlem apartment.",
    "A",
    [
      [
        "Williams,",
        "The description closes with a dash, so it must open with a dash; a comma does not match.",
      ],
      [
        "Williams",
        "The added description needs a mark at both ends, not only at the close.",
      ],
      [
        "Williams:",
        "A colon would need a complete sentence before it, and “The jazz pianist Mary Lou Williams” is not one.",
      ],
      ["Williams—", null],
    ],
    "The words from “who wrote” to “Goodman” are extra information. They end with a dash, so a matching dash must open them.",
  ),
  boundary(
    "007",
    "medium",
    "When the volcano Krakatoa erupted in 1883, the sound was heard almost 3,000 miles away on the island of [_] officer there reported what he took to be the distant roar of heavy guns.",
    "B",
    [
      ["Rodrigues a police", "With no punctuation, two complete sentences run together."],
      ["Rodrigues, a police", "A comma alone cannot join these two complete sentences."],
      ["Rodrigues; a police", null],
      [
        "Rodrigues, a police,",
        "This still joins two sentences with a comma and adds a stray one inside the subject.",
      ],
    ],
    "“…the sound was heard almost 3,000 miles away…” and “a police officer there reported…” can each stand alone. The semicolon joins them correctly.",
  ),
  boundary(
    "008",
    "easy",
    "The first crossword puzzle appeared in a New York newspaper in 1913. Its creator, the journalist Arthur [_] called it a “word-cross” and arranged the squares in the shape of a diamond.",
    "D",
    [
      [
        "Wynne—",
        "The name opens with a comma after “creator,” so it must close with a comma, not a dash.",
      ],
      ["Wynne,", null],
      [
        "Wynne;",
        "A semicolon would cut the subject, “its creator,” off from its verb, “called.”",
      ],
      [
        "Wynne",
        "The name is extra information that opened with a comma, so it must close with one.",
      ],
    ],
    "“The journalist Arthur Wynne” renames “its creator.” Extra information in the middle of a sentence needs a matching pair of commas.",
  ),
  boundary(
    "009",
    "hard",
    "Engineers studying the kingfisher, a bird that dives into water with barely a splash, wondered whether its beak could solve a problem with Japan’s fastest [_] each time a train left a tunnel, the air it pushed ahead made a loud boom.",
    "C",
    [
      ["trains, each", "A comma cannot join two complete sentences."],
      ["trains each", "Without punctuation, the two sentences run together."],
      [
        "trains and each",
        "“And” with no comma does not correctly join two complete sentences, and it hides that the second explains the first.",
      ],
      ["trains: each", null],
    ],
    "The first sentence mentions a problem, and the second explains what it was. A colon can join two complete sentences when the second explains the first.",
  ),
  boundary(
    "010",
    "medium",
    "Saturn’s moon Titan has rivers, lakes, and rain, much as Earth [_] the liquid that falls from its clouds and fills its seas is not water but methane.",
    "A",
    [
      [
        "does,",
        "This is a comma splice: the words on both sides are complete sentences.",
      ],
      ["does, but", null],
      [
        "does but,",
        "The comma belongs before the conjunction that joins two sentences, not after it.",
      ],
      ["does", "With no mark or conjunction, two complete sentences run together."],
    ],
    "Two complete sentences can be joined by a comma plus a conjunction. “But” also fits the contrast between a familiar scene and an unfamiliar liquid.",
  ),

  // ---------- Form, Structure, and Sense ----------
  form(
    "011",
    "easy",
    "The collection of letters exchanged by the two mathematicians [_] how slowly their famous proof came together: whole pages are crossed out, and one letter simply says, “We were both wrong.”",
    "D",
    [
      ["capture", "“Capture” is plural, but the subject is the single “collection.”"],
      [
        "have shown",
        "“Have captured” is plural, but the subject is “collection,” not “letters.”",
      ],
      ["captures", null],
      [
        "are showing",
        "“Are capturing” matches “mathematicians,” which is only part of a describing phrase.",
      ],
    ],
    "Cross out the phrase between subject and verb: “The collection… captures.” The subject is singular.",
  ),
  form(
    "012",
    "medium",
    "Trained as a chemist, [_] She developed a treatment for leprosy that doctors used for more than twenty years, until sulfone drugs replaced it in the 1940s.",
    "B",
    [
      ["Alice Ball was only 23 when she made her most important discovery.", null],
      [
        "Alice Ball’s most important discovery came when she was only 23.",
        "The discovery was not trained as a chemist; the person must come right after the opening phrase.",
      ],
      [
        "the most important discovery of Alice Ball came when she was only 23.",
        "This places “discovery” next to the phrase, as if the discovery had been trained.",
      ],
      [
        "it was at only 23 that Alice Ball made her most important discovery.",
        "“It” has no training as a chemist, so the opening phrase describes nothing.",
      ],
    ],
    "An opening phrase describes the noun that comes right after the comma. The person trained as a chemist was Alice Ball, so her name must come next.",
  ),
  form(
    "013",
    "medium",
    "By the time Edmund Hillary and Tenzing Norgay reached the top of Mount Everest in 1953, at least seven British expeditions [_] to climb the mountain, beginning with a survey trip in 1921.",
    "A",
    [
      [
        "have tried",
        "“Have tried” connects to the present, but these attempts ended before 1953.",
      ],
      ["will have tried", "This points to the future, and the climb is in the past."],
      ["are trying", "This describes something happening now."],
      ["had tried", null],
    ],
    "The attempts came before another past event, reaching the top in 1953. The past perfect, “had tried,” shows the earlier of two past events.",
  ),
  form(
    "014",
    "easy",
    "Hummingbirds are the only birds that can fly backward. [_] wings rotate at the shoulder and trace a figure eight, which creates lift on both the forward stroke and the return.",
    "C",
    [
      ["They’re", "“They’re” means “they are,” which does not fit before “wings.”"],
      ["Their", null],
      ["Its", "“Its” is singular, but it refers to the plural “hummingbirds.”"],
      ["There", "“There” names a place and does not show possession."],
    ],
    "The wings belong to hummingbirds, a plural noun, so the plural possessive “their” is needed.",
  ),
  form(
    "015",
    "medium",
    "The library’s oldest map shows a coastline that no longer exists. Over four centuries, storms and rising water [_] the barrier islands, and the town marked on the map now lies under the bay.",
    "B",
    [
      [
        "reshaping",
        "“Reshaping” is not a complete verb, so the clause has no main verb.",
      ],
      [
        "has reshaped",
        "“Has” is singular, but the subject, “storms and rising water,” is plural.",
      ],
      ["have reshaped", null],
      ["to reshape", "An infinitive cannot be the main verb of the clause."],
    ],
    "The subject is “storms and rising water,” which is plural. The change began in the past and still shows, so “have reshaped” fits.",
  ),
  form(
    "016",
    "hard",
    "Among the instruments on display at the exhibit [_] a viola made in 1719, two ivory flutes, and a keyboard small enough to fit inside a traveling trunk.",
    "D",
    [
      ["are", null],
      [
        "has been",
        "This is singular, but three kinds of instruments make a plural subject.",
      ],
      ["being", "“Being” is not a complete verb, so the sentence would be a fragment."],
      [
        "is",
        "“Is” agrees only with “viola,” the first item, but the subject is the whole list.",
      ],
    ],
    "The subject comes after the verb: “a viola…, two ivory flutes, and a keyboard… are among the instruments.” A list joined by “and” is plural.",
  ),
  form(
    "017",
    "medium",
    "The new lens lets astronomers [_] light from galaxies so distant that the light began its trip before Earth had formed. Older instruments recorded these same patches of sky as empty.",
    "C",
    [
      ["captured", "“Lets” must be followed by a plain verb, not a past tense."],
      ["to capture", "The pattern is “lets someone do,” without “to.”"],
      [
        "capturing",
        "The pattern after “lets astronomers” takes the plain verb, not an “-ing” form.",
      ],
      ["capture", null],
    ],
    "After “lets” and its object, English uses the plain form of the verb: “lets astronomers capture.”",
  ),
  form(
    "018",
    "hard",
    "Each of the quilts made by the women of Gee’s Bend, Alabama, [_] its own logic. Strips of worn work clothes meet at odd angles, and a pattern may break off and begin again halfway down.",
    "A",
    [
      ["follow", "“Follow” agrees with “quilts” or “women,” but the subject is “each.”"],
      ["follows", null],
      ["are following", "This is plural, and “each” takes a singular verb."],
      [
        "have followed",
        "“Have” is plural, but “each” is singular, as “its own” confirms.",
      ],
    ],
    "The subject is “each,” which is singular. “Its own logic” is another sign that the sentence treats the quilts one at a time.",
  ),
  form(
    "019",
    "medium",
    "Bananas sold in most stores are genetically almost identical, which makes them easy to ship but also easy to lose: a fungus that harms one plant can harm them all. Researchers worry that the [_] lack of variety leaves it with no defense.",
    "B",
    [
      ["crop’s", null],
      [
        "crops",
        "Without an apostrophe this is a plural noun, but the lack of variety belongs to the crop.",
      ],
      [
        "crops’",
        "This means more than one crop, but “it” later in the sentence shows there is only one.",
      ],
      ["crops’s", "This is not a standard possessive form."],
    ],
    "One crop has the lack of variety, so the singular possessive “crop’s” is needed. The word “it” confirms that the noun is singular.",
  ),
  form(
    "020",
    "hard",
    "Written entirely in rhyming couplets and set to hip-hop beats, [_] By the end of the season, the show had sold out every seat for three months.",
    "C",
    [
      [
        "critics praised the play for making old history feel new.",
        "This says that the critics were written in couplets.",
      ],
      [
        "the praise of critics went to a play that made old history feel new.",
        "This says that the praise was set to hip-hop beats.",
      ],
      [
        "the play’s praise from critics was for making old history feel new.",
        "The noun after the comma is “praise,” not “play,” so the phrase describes the wrong thing.",
      ],
      ["the play was praised by critics for making old history feel new.", null],
    ],
    "What was written in couplets and set to beats? The play. It must be the first noun after the comma.",
  ),

  // ---------- Transitions ----------
  transition(
    "021",
    "easy",
    "Honey can last for centuries without spoiling. It holds so little water that bacteria and mold cannot grow in it. [_] archaeologists have found jars of honey in ancient tombs that still look much as they did when they were sealed.",
    "B",
    [
      [
        "Nevertheless,",
        "The jars are not a surprise after the first two sentences; they fit what came before.",
      ],
      [
        "In other words,",
        "The jars are new evidence, not a restatement of the same idea.",
      ],
      [
        "In contrast,",
        "The last sentence agrees with the first two instead of turning against them.",
      ],
      ["In fact,", null],
    ],
    "The last sentence gives striking evidence for the claim that honey lasts. “In fact” adds a stronger or more specific point in the same direction.",
  ),
  transition(
    "022",
    "medium",
    "Early maps of ocean currents came from an unlikely source. Whaling captains knew where the Gulf Stream ran because whales gathered along its edges. [_] when Benjamin Franklin wanted to chart the current, he asked his cousin, a Nantucket whaler, to sketch it.",
    "C",
    [
      ["Accordingly,", null],
      [
        "Regardless,",
        "This says that the whalers’ knowledge did not matter, but it is the reason Franklin asked.",
      ],
      [
        "Similarly,",
        "Franklin’s request is not a second, parallel case; it follows from the first point.",
      ],
      [
        "Previously,",
        "Nothing shows that the sketch came before whalers learned where the current ran.",
      ],
    ],
    "Whalers knew the current, so Franklin asked a whaler. “Accordingly” marks an action that follows from the reason just given.",
  ),
  transition(
    "023",
    "medium",
    "A cactus stores water in its thick stem and opens its pores only at night. The mesquite tree survives in the same desert by a different method. [_] it sends roots more than a hundred feet down to reach groundwater.",
    "D",
    [
      [
        "As a result,",
        "The deep roots are the method itself, not a result of having a different method.",
      ],
      [
        "Likewise,",
        "The passage says the tree’s method is different, so this contradicts it.",
      ],
      ["Specifically,", null],
      [
        "However,",
        "The contrast was already made by “a different method”; this sentence explains that method.",
      ],
    ],
    "The second sentence promises “a different method,” and the third says exactly what it is. “Specifically” moves from a general statement to its details.",
  ),
  transition(
    "024",
    "hard",
    "Some critics dismissed the photographer’s blurred street scenes as careless work. Her contact sheets suggest otherwise. She often shot the same corner dozens of times, adjusting the shutter speed by small steps until the motion looked right. [_] the blur was planned.",
    "A",
    [
      [
        "For example,",
        "The last sentence is a conclusion drawn from the evidence, not one more example.",
      ],
      [
        "Even so,",
        "This would mean the evidence points the other way, but it supports the claim.",
      ],
      [
        "Meanwhile,",
        "The passage is not describing two things that happen at the same time.",
      ],
      ["In short,", null],
    ],
    "The contact sheets and the many careful shots all lead to one point, and the last sentence states it briefly. “In short” introduces a summary.",
  ),
  transition(
    "025",
    "easy",
    "The city planned to tear down the old rail line because no train had used it in twenty years. Neighbors saw another possibility. [_] of removing the tracks, they argued, the city could plant them with grasses and open them as a park.",
    "C",
    [
      [
        "Because",
        "Removing the tracks is not the reason for the park; it is the plan being replaced.",
      ],
      ["Instead", null],
      [
        "As a result",
        "The park is an alternative to removing the tracks, not a consequence of it.",
      ],
      [
        "In spite",
        "The neighbors wanted to replace the plan, not go ahead while ignoring it.",
      ],
    ],
    "The neighbors offer one action in place of another. “Instead of” shows that swap.",
  ),
  transition(
    "026",
    "medium",
    "To test whether crows recognize faces, researchers wore the same mask each time they trapped birds on a university campus. They then stopped trapping. [_] whenever someone crossed campus in that mask, crows dove and scolded, even ones that had never been trapped.",
    "B",
    [
      ["Years later,", null],
      [
        "For this reason,",
        "Stopping the trapping would not cause crows to scold; if anything, it would calm them.",
      ],
      [
        "In the first place,",
        "This introduces the first item in a list of reasons, and there is no list.",
      ],
      [
        "To illustrate,",
        "The scolding is the result of the study, not an example of ending the trapping.",
      ],
    ],
    "The passage moves through time: trapping, then no trapping, then what happened long afterward. “Years later” marks that step and explains why the scolding is remarkable.",
  ),
  transition(
    "027",
    "hard",
    "Paper made from cotton rags can stay strong for hundreds of years. In the mid-1800s, mills switched to cheaper wood pulp treated with acid. The acid stays in the sheet and slowly breaks it down. [_] a novel printed in 1890 may crumble while a Bible printed in 1650 does not.",
    "B",
    [
      [
        "Similarly,",
        "The two books do not behave alike, and this sentence is not a parallel case.",
      ],
      [
        "Afterward,",
        "The point is not what happened next in time but what the acid leads to.",
      ],
      [
        "On the other hand,",
        "The sentence follows from the facts about acid instead of opposing them.",
      ],
      ["Hence,", null],
    ],
    "Rag paper lasts and acidic pulp paper decays. The odd fact about the two books is a consequence, and “hence” means “for that reason.”",
  ),
  transition(
    "028",
    "medium",
    "Most fireflies flash in patterns that differ from one species to the next, which helps them find partners. In a few places, such as the Great Smoky Mountains, thousands of males flash in unison. [_] they all go dark together for several seconds before starting again.",
    "A",
    [
      [
        "In contrast,",
        "Going dark together is part of the same behavior, not the opposite of it.",
      ],
      ["Then,", null],
      ["Otherwise,", "This would describe what happens if they did not flash in unison."],
      [
        "For instance,",
        "The dark pause is the next step in the pattern, not an example of flashing.",
      ],
    ],
    "The sentence tells what happens next in a repeating cycle: flash together, go dark together, start again. “Then” marks the sequence.",
  ),

  // ---------- Rhetorical Synthesis ----------
  synthesis(
    "029",
    "medium",
    "emphasize a similarity between the two bridges",
    notes(
      "The Brooklyn Bridge opened in 1883.",
      "It connects Manhattan and Brooklyn and has stone towers.",
      "The Golden Gate Bridge opened in 1937.",
      "It connects San Francisco and Marin County and has steel towers.",
      "Each was the longest suspension bridge in the world when it opened.",
    ),
    "D",
    [
      [
        "The Brooklyn Bridge opened in 1883, more than fifty years before the Golden Gate Bridge did.",
        "This stresses a difference in age.",
      ],
      [
        "When they opened, the Brooklyn Bridge and the Golden Gate Bridge were each the world’s longest suspension bridge.",
        null,
      ],
      [
        "Stone was used for the Brooklyn Bridge’s towers, while steel was used for the Golden Gate Bridge’s.",
        "This stresses a difference in materials.",
      ],
      [
        "The Golden Gate Bridge connects San Francisco and Marin County, and the Brooklyn Bridge connects Manhattan and Brooklyn.",
        "This tells where each bridge is without pointing out anything they share.",
      ],
    ],
    "A similarity is something true of both. Only this choice names a shared record: each was the longest of its kind when it opened.",
  ),
  synthesis(
    "030",
    "easy",
    "present the aim of the study",
    notes(
      "Researchers studied how city noise affects birds.",
      "They wanted to learn whether great tits in cities sing at a higher pitch than those in forests.",
      "They recorded songs in ten European cities and in nearby forests.",
      "City birds sang faster and at a higher pitch.",
    ),
    "C",
    [
      [
        "Researchers set out to learn whether great tits sing at a higher pitch in cities than in forests.",
        null,
      ],
      [
        "Great tits sang faster and at a higher pitch in cities than in nearby forests.",
        "This gives the result of the study, not what it aimed to find out.",
      ],
      [
        "Researchers recorded the songs of great tits in ten European cities and in nearby forests.",
        "This describes the method, not the aim.",
      ],
      [
        "Great tits live both in European cities and in the forests nearby.",
        "This is background about the birds and says nothing about the study.",
      ],
    ],
    "The aim is the question the researchers wanted to answer. “Set out to learn whether” states that question.",
  ),
  synthesis(
    "031",
    "hard",
    "use a specific example to support the claim that inventions can come from accidents",
    notes(
      "Many inventions began as accidents.",
      "In 1945, the engineer Percy Spencer was working with a magnetron, a part used in radar.",
      "A candy bar in his pocket melted as he stood near it.",
      "He then tested the magnetron on popcorn kernels.",
      "His work led to the microwave oven.",
    ),
    "A",
    [
      [
        "Percy Spencer, an engineer, worked in 1945 with magnetrons, which were used in radar.",
        "This gives an example of his work but no accident and no invention.",
      ],
      [
        "Many inventions, including some that are now common in kitchens, began as accidents.",
        "This repeats the claim without giving a specific example.",
      ],
      [
        "The microwave oven grew out of Percy Spencer’s work with magnetrons and popcorn kernels in the 1940s.",
        "This names an invention but makes the discovery sound planned.",
      ],
      [
        "Accidents can lead to inventions: the microwave oven came about after a magnetron melted a candy bar in Percy Spencer’s pocket.",
        null,
      ],
    ],
    "The goal needs two things: the claim about accidents and a specific case. This choice states the claim and then gives the melted candy bar and the oven it led to.",
  ),
  synthesis(
    "032",
    "medium",
    "introduce the Inca road system to an audience that already knows about the Inca Empire",
    notes(
      "The Inca Empire ruled much of western South America in the 1400s and early 1500s.",
      "Its road system is called the Qhapaq Ñan.",
      "It covered about 25,000 miles.",
      "Runners called chasquis carried messages along it in relays.",
    ),
    "B",
    [
      [
        "The Qhapaq Ñan, a road system of about 25,000 miles, let relay runners called chasquis carry messages across the Inca Empire.",
        null,
      ],
      [
        "The Inca Empire, which ruled much of western South America in the 1400s and early 1500s, had a road system.",
        "This spends most of its words on the empire, which the audience already knows.",
      ],
      [
        "Runners called chasquis worked in relays to carry messages during the 1400s and early 1500s.",
        "This describes the runners but never mentions the roads.",
      ],
      [
        "In western South America, a road system once covered about 25,000 miles.",
        "This does not name the road system or connect it to the Inca.",
      ],
    ],
    "This audience needs an introduction to the roads, not to the empire. The best choice names the system, gives its size and use, and mentions the empire without explaining it.",
  ),
  synthesis(
    "033",
    "medium",
    "contrast the two kinds of telescope",
    notes(
      "A refracting telescope gathers light with a lens.",
      "Large lenses sag under their own weight, which limits their size.",
      "A reflecting telescope gathers light with a mirror.",
      "A mirror can be supported from behind, so it can be much larger.",
      "Galileo used a refracting telescope in 1609.",
    ),
    "C",
    [
      [
        "Galileo used a refracting telescope, which gathers light with a lens, in 1609.",
        "This mentions only one kind of telescope.",
      ],
      [
        "Refracting and reflecting telescopes are both tools that gather light.",
        "This points out what the two share instead of how they differ.",
      ],
      [
        "Because its mirror can be supported from behind, a reflecting telescope can be very large.",
        "This explains one kind well but never sets it against the other.",
      ],
      [
        "A refracting telescope’s lens sags if it is too large, whereas a reflecting telescope’s mirror can be supported from behind and made much larger.",
        null,
      ],
    ],
    "A contrast needs both kinds and a difference between them. “Whereas” sets the lens’s limit against the mirror’s advantage.",
  ),
  synthesis(
    "034",
    "hard",
    "emphasize the uncertainty in the researchers’ conclusion",
    notes(
      "In 1901, divers recovered a corroded bronze device from a shipwreck near the Greek island of Antikythera.",
      "Its gears tracked the positions of the Sun and Moon.",
      "Only about a third of the device survives.",
      "In 2021, researchers proposed a model of the missing front gears.",
      "The model fits the surviving pieces, but no one can confirm it without the lost parts.",
    ),
    "D",
    [
      [
        "Researchers in 2021 proposed a model of the gears missing from a bronze device found near Antikythera in 1901.",
        "“Proposed” hints that the model is new, but the sentence never says that it might be wrong or why.",
      ],
      [
        "The gears of a bronze device recovered near Antikythera in 1901 tracked the positions of the Sun and Moon.",
        "This gives a finding with no sign of doubt.",
      ],
      [
        "Although a 2021 model of the Antikythera device fits the surviving pieces, it cannot be confirmed, because about two-thirds of the device is lost.",
        null,
      ],
      [
        "A 2021 model of the Antikythera device’s missing gears fits the third of the device that survives.",
        "This stresses how well the model works, the opposite of the goal.",
      ],
    ],
    "Uncertainty is the point, so the sentence must say that the model cannot be confirmed and why. This is the only choice that does both.",
  ),
  synthesis(
    "035",
    "medium",
    "explain an advantage of the method",
    notes(
      "Scientists can count whales from boats or from satellite images.",
      "Boat surveys are slow and can disturb the animals.",
      "Satellite images can cover remote areas quickly.",
      "In the images, a small whale can be hard to tell from a wave.",
      "A 2019 study used satellite images to count whales.",
    ),
    "A",
    [
      [
        "In satellite images, which were used in a 2019 study, a small whale can be hard to tell from a wave.",
        "This gives a drawback of the images, not an advantage.",
      ],
      [
        "Satellite images let scientists count whales in remote areas quickly and without disturbing them.",
        null,
      ],
      [
        "Scientists count whales in two ways: from boats and from satellite images.",
        "This lists the methods without judging either one.",
      ],
      [
        "A 2019 study counted whales by using satellite images instead of boats.",
        "This says which method was used but not why it helps.",
      ],
    ],
    "An advantage is something the method does well. Covering remote areas quickly, without disturbing whales, is an advantage of satellite images.",
  ),

  // ---------- Command of Evidence: data ----------
  build(
    "036",
    "rw-command-of-evidence",
    "easy",
    "Which choice most effectively uses data from the graph to complete the statement?",
    "A student compared how long four materials kept water hot. She filled a jar wrapped in each material with water at the same temperature and measured how far the temperature fell in one hour. She concluded that wool was the best insulator of the four, noting that the water in the wool-wrapped jar [_]",
    "B",
    [
      ["cooled by 9°C, less than the water in any other jar.", null],
      [
        "cooled by 9°C, more than the water in any other jar.",
        "The number is right, but 9 is the smallest drop in the graph, not the largest.",
      ],
      [
        "cooled by 14°C, the same as the water in the cotton-wrapped jar.",
        "The graph shows 14°C for cotton only, and wool’s bar is lower.",
      ],
      [
        "cooled by 21°C, more than the water in the cotton-wrapped jar.",
        "The 21°C drop belongs to foil, and a larger drop would mean worse insulation.",
      ],
    ],
    "The best insulator loses the least heat. Wool’s bar is the shortest, at 9°C, so the statement must say that its water cooled less than the rest.",
    {
      completes: true,
      variant: "quantitative",
      figure: {
        type: "bars",
        title: "Drop in water temperature after one hour",
        alt: "Bar graph of temperature drop in degrees Celsius: wool 9, cotton 14, paper 17, foil 21.",
        y: { min: 0, max: 24, step: 4, label: "Drop (°C)" },
        categories: ["Wool", "Cotton", "Paper", "Foil"],
        series: [{ name: "Drop", values: [9, 14, 17, 21] }],
        note: "Illustrative data written for practice.",
      },
    },
  ),
  build(
    "037",
    "rw-command-of-evidence",
    "medium",
    "Which choice most effectively uses data from the table to support the ecologist’s claim?",
    "An ecologist counted the bee species visiting four community gardens. She claims that the number of kinds of flowers in a garden matters more to bee diversity than the garden’s size does.",
    "A",
    [
      [
        "Garden 1 is the largest garden, and it was visited by 9 bee species.",
        "This gives size and bees for one garden, but with no comparison it cannot show which factor matters more.",
      ],
      [
        "Garden 2 has the most kinds of flowers and the most bee species of the four.",
        "This links flowers to bees but leaves out size, so it cannot show that size matters less.",
      ],
      [
        "Gardens 3 and 4 are close in size and were visited by 12 and 8 bee species.",
        "This shows that bees vary when size is similar but never mentions flowers.",
      ],
      [
        "Garden 2 is less than half the size of Garden 1 but has more kinds of flowers and was visited by more bee species.",
        null,
      ],
    ],
    "The claim compares two factors, so the evidence must include both. Garden 2 is much smaller than Garden 1 yet has more flowers and more bees, which is what the claim predicts.",
    {
      variant: "quantitative",
      table: {
        title: "Bee visits to four gardens",
        columns: ["Garden", "Size (square meters)", "Kinds of flowers", "Bee species"],
        rows: [
          ["1", "900", "11", "9"],
          ["2", "400", "34", "21"],
          ["3", "620", "18", "12"],
          ["4", "600", "10", "8"],
        ],
        data: "illustrative",
      },
    },
  ),
  build(
    "038",
    "rw-command-of-evidence",
    "hard",
    "Which choice most effectively uses data from the graph to support the researchers’ conclusion?",
    "Researchers asked two groups to learn 40 words in a new language. One group reread the list, and the other quizzed themselves. Both groups were tested five minutes later and again after one week. The researchers concluded that rereading can seem to work well at first even though its benefit fades.",
    "C",
    [
      [
        "After one week, the quizzing group remembered 22 words, and the rereading group remembered 11.",
        "This shows that quizzing was better later but leaves out how rereading looked at first.",
      ],
      [
        "The quizzing group remembered 26 words after five minutes and 22 words after one week.",
        "This describes only the quizzing group, and the conclusion is about rereading.",
      ],
      [
        "After five minutes, the rereading group remembered 29 words, 3 more than the quizzing group did.",
        "This supports the first half of the conclusion but not the part about fading.",
      ],
      [
        "The rereading group remembered 29 words after five minutes, more than the other group, but only 11 after one week.",
        null,
      ],
    ],
    "The conclusion has two parts: rereading looks good at first, and then the benefit fades. Only this choice covers both, with 29 words early and 11 later.",
    {
      variant: "quantitative",
      figure: {
        type: "bars",
        title: "Words remembered out of 40",
        alt: "Bar graph of words remembered. After five minutes: rereading 29, quizzing 26. After one week: rereading 11, quizzing 22.",
        y: { min: 0, max: 32, step: 4, label: "Words" },
        categories: ["Five minutes", "One week"],
        series: [
          { name: "Rereading", values: [29, 11] },
          { name: "Quizzing", values: [26, 22] },
        ],
        note: "Illustrative data written for practice.",
      },
    },
  ),
  build(
    "039",
    "rw-command-of-evidence",
    "medium",
    "Which choice most effectively uses data from the table to complete the statement?",
    "A town library changed its hours to stay open until 9 p.m. on two weekdays. The director wanted to know whether the change brought in more people or only moved visits from the afternoon to the evening. She concluded that the change brought in more people, since after the new hours began, [_]",
    "A",
    [
      [
        "evening visits rose from 40 to 190 per week.",
        "This rise could come from the same people visiting later, which is the possibility she wanted to rule out.",
      ],
      [
        "afternoon visits fell only slightly while evening visits rose by 150 per week.",
        null,
      ],
      [
        "afternoon visits were still higher than evening visits.",
        "This compares two times of day and does not show that the total grew.",
      ],
      [
        "morning visits stayed at 210 per week, higher than evening visits.",
        "Morning visits did not change, so they say nothing about the effect of evening hours.",
      ],
    ],
    "If visits had only moved, afternoons would have dropped by about as much as evenings rose. Afternoons fell by 15 and evenings rose by 150, so the total grew.",
    {
      completes: true,
      variant: "quantitative",
      table: {
        title: "Average library visits per week",
        columns: ["Time of day", "Before", "After"],
        rows: [
          ["Morning", "210", "210"],
          ["Afternoon", "345", "330"],
          ["Evening", "40", "190"],
        ],
        data: "illustrative",
      },
    },
  ),
];
