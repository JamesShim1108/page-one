import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const fur = stimulus(excerpts.brillFur);
const counter = stimulus(excerpts.silkCounter);
const street = stimulus(excerpts.arabyStreet);

export const bank = build("1.5", [
  question(
    "claim",
    7,
    "easy",
    "Which sentence is a claim about a story and not a summary?",
    [
      ["The boy walks to the market with his aunt on Saturdays.", "This is an event."],
      ["The story is set in Dublin.", "This is a fact about the setting."],
      ["The boy never tells the girl that he loves her.", "This is part of the plot."],
      ["The boy enjoys his secret more than he wants the girl.", null],
    ],
    "C",
    "Another reader could disagree, so it must be defended.",
    "Identify an explanation rather than an event.",
  ),
  question(
    "evidence",
    7,
    "easy",
    "Which is the best way to use a quotation in a literary essay?",
    [
      ["Quote a few telling words, and then explain them.", null],
      [
        "Quote a whole paragraph so that nothing is missed.",
        "A long quotation leaves the reader to find the point.",
      ],
      [
        "Quote the first and the last line of the passage.",
        "Choose words for what they show rather than for where they are.",
      ],
      [
        "Quote several lines, and let them speak for themselves.",
        "The explanation is what earns the points.",
      ],
    ],
    "B",
    "Short quotations leave room for your own thinking.",
    "Determine where the writer’s own ideas would be.",
  ),
  question(
    "claim",
    7,
    "easy",
    "What is missing from this paragraph? “Miss Brill is lonely. She talks to her fur. She calls it ‘little rogue.’”",
    [
      ["A claim about Miss Brill", "The first sentence makes one."],
      ["A sentence that explains what the evidence shows", null],
      [
        "Evidence from the story, in quotation marks",
        "The words “little rogue” are evidence.",
      ],
      ["The title of the story’s collection", "This would not improve the argument."],
    ],
    "A",
    "It never says why talking to a fur is a sign of loneliness.",
    "Find the claim, then the evidence, and see what is left.",
  ),
  question(
    "evidence",
    7,
    "medium",
    "Which words from the passage best support the claim that Miss Brill treats the fur as if it were alive?",
    [
      [
        "“She had taken it out of its box that afternoon, shaken out the moth-powder”",
        "This is how anyone would treat stored clothing.",
      ],
      ["“given it a good brush”", "This is ordinary care."],
      ["“‘What has been happening to me?’ said the sad little eyes”", null],
      ["“by her left ear”", "This indicates where the fur sits."],
    ],
    "A",
    "In her mind, it speaks and has feelings.",
    "Match the words to the exact claim: alive, and not only cared for.",
    fur,
  ),
  question(
    "evidence",
    7,
    "medium",
    "A student claims that Mrs. Sommers is relieved to stop making decisions. Which words best support this?",
    [
      [
        "“something very soothing, very pleasant to touch”",
        "This shows pleasure rather than relief from deciding.",
      ],
      ["“holding them up to see them glisten”", "This shows her delight in the silk."],
      [
        "“the ultimate view of purchasing it”",
        "This concerns pretending to buy a tiara.",
      ],
      ["“freed her of responsibility”", null],
    ],
    "A",
    "“Freed” makes responsibility sound like a prison that she has left.",
    "Identify words about duty and freedom, not about touch.",
    counter,
  ),
  question(
    "evidence",
    5,
    "medium",
    "Which sentence gives the best commentary on the phrase “serpent-like”?",
    [
      [
        "The word “serpent-like” is a simile about the stockings.",
        "This names the device and does not address its effect.",
      ],
      [
        "A serpent suggests temptation, so the silk seems to lead her toward something forbidden.",
        null,
      ],
      [
        "Serpents are found in many parts of the world, and some of them, such as cobras, are deadly.",
        "This is a fact about snakes.",
      ],
      [
        "Mrs. Sommers is afraid of snakes, so she puts the stockings down at once.",
        "She goes on feeling them with both hands.",
      ],
    ],
    "A",
    "It says what the comparison brings to mind and how that shapes the scene.",
    "Commentary explains an effect. A label does not.",
    counter,
  ),
  question(
    "paragraph",
    7,
    "medium",
    "A paragraph about “Araby” begins, “The boy’s home offers him nothing that is alive.” Which sentence should come next?",
    [
      [
        "The house once belonged to a priest who died there, and its air is “musty.”",
        null,
      ],
      ["The boy later goes to a bazaar to buy a gift.", "This moves away from the home."],
      ["James Joyce was born in Dublin in 1882.", "This concerns the author’s life."],
      [
        "In conclusion, setting is very important in this story, as it is in most stories.",
        "This ends a paragraph that has not begun.",
      ],
    ],
    "C",
    "It gives specific evidence from the house for the claim just made.",
    "After a claim, the reader wants proof.",
    street,
  ),
  question(
    "claim",
    7,
    "hard",
    "Which thesis would best guide an essay on the first passage of “A Pair of Silk Stockings”?",
    [
      [
        "Chopin uses diction, imagery, and simile in the passage.",
        "This is a list with no interpretation.",
      ],
      [
        "Mrs. Sommers finds some silk stockings and decides to buy them.",
        "This is a summary.",
      ],
      ["Chopin presents the purchase as a rest from duty and not as a greedy act.", null],
      [
        "The passage shows that people should be more careful with the money that they have.",
        "This is a lesson that the passage does not teach.",
      ],
    ],
    "A",
    "It interprets the act, and another reader could argue against it.",
    "Determine which one could be defended, and is worth defending.",
    counter,
  ),
  question(
    "paragraph",
    7,
    "hard",
    "A student writes, “The houses ‘gazed at one another with brown imperturbable faces,’ which is personification.” Which revision improves it the most?",
    [
      [
        "Add that personification gives human qualities to things.",
        "This defines the term and still does not address the story.",
      ],
      [
        "Quote the rest of the paragraph after it as well, so that nothing is lost.",
        "More words will not explain these.",
      ],
      ["Say that Joyce is a skilled user of personification.", "Praise is not analysis."],
      ["Explain that the faces make the street seem to watch and to judge.", null],
    ],
    "A",
    "It says what the choice does, which is what a reader needs to know.",
    "Replace the label with an effect.",
    street,
  ),
]);
