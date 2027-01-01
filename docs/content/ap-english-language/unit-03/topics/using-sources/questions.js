import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const trees = stimulus(excerpts.draftTrees);
const parks = stimulus(excerpts.parksPinchot, excerpts.parksMuir);

export const bank = build("3.3", [
  question(
    "credit",
    4,
    "easy",
    "A writer paraphrases an idea from Source C. What must the writer do?",
    [
      ["Nothing, because the words are yours", "The idea still belongs to the source."],
      [
        "Put quotation marks around it",
        "These are only for the exact words of a source.",
      ],
      ["Name Source C", null],
      [
        "Leave it out, because only quotations count as evidence",
        "A paraphrase is good evidence if it is credited.",
      ],
    ],
    "A",
    "Credit is due for ideas as well as for words.",
    "Whose idea is it?",
  ),
  question(
    "sandwich",
    4,
    "easy",
    "Which sentence introduces its source best?",
    [
      [
        "“The river is dying” (Source B).",
        "Nobody is named, and the quotation stands alone.",
      ],
      [
        "Dr. Lin, who has tested the water for 20 years, warns that “the river is dying” (Source B).",
        null,
      ],
      [
        "Source B is a source about the river, and it has a quotation, which is “the river is dying.”",
        "This uses many words and does not say who is speaking.",
      ],
      [
        "The river is dying, and everyone agrees.",
        "This gives no credit, and it claims too much.",
      ],
    ],
    "C",
    "It says who is speaking and why we should listen.",
    "After reading it, do you know whom to trust and why?",
  ),
  question(
    "conversation",
    4,
    "easy",
    "How should the paragraphs of a synthesis essay be organized?",
    [
      [
        "One paragraph for each source, in order",
        "This gives summaries and not an argument.",
      ],
      [
        "The easiest source first and the hardest last",
        "Difficulty has nothing to do with the argument.",
      ],
      ["Quotations first and opinions last", "Each paragraph needs both."],
      ["Around the writer’s own claims", null],
    ],
    "A",
    "The sources support your points, and so your points decide the order.",
    "Whose argument is it?",
  ),
  question(
    "sandwich",
    4,
    "medium",
    "What is the main problem with sentence 2 of the draft?",
    [
      ["The quotation is not introduced or explained.", null],
      ["The quotation does not give its source.", "It says “(Source A).”"],
      ["The quotation is not about trees.", "“Shaded” refers to the trees."],
      [
        "The quotation disagrees with the claim in sentence 1.",
        "It could support the claim if it were explained.",
      ],
    ],
    "B",
    "The reader does not know who found this or what it has to do with an investment.",
    "What comes just before and just after the quotation?",
    trees,
  ),
  question(
    "credit",
    4,
    "medium",
    "Which sentence of the draft most needs a source?",
    [
      ["Sentence 1", "This is the writer’s own claim."],
      ["Sentence 3", null],
      ["Sentence 5", "This is commentary, the writer’s own reasoning."],
      ["Sentence 6", "It already names Source C."],
    ],
    "C",
    "It says as a fact that people stay longer and spend more. A reader will ask how the writer knows.",
    "Which one states a fact that could be looked up?",
    trees,
  ),
  question(
    "conversation",
    4,
    "medium",
    "Which sentence, added after sentence 6, would best serve the argument?",
    [
      [
        "Source C is therefore wrong and should not be believed by anyone in the town.",
        "This dismisses the source without a reason.",
      ],
      [
        "Roots are the part of a tree that takes in water.",
        "This is true and does not help.",
      ],
      ["Fixing a sidewalk costs money, but the new sales bring in far more.", null],
      [
        "This shows that trees are a decoration after all.",
        "This gives up the claim in sentence 1.",
      ],
    ],
    "D",
    "It accepts the problem and shows that the claim still stands.",
    "Answer the objection, and come back to “investment.”",
    trees,
  ),
  question(
    "conversation",
    3,
    "medium",
    "On which point do Pinchot and Muir most clearly disagree?",
    [
      ["Whether the United States has natural resources", "Both take this for granted."],
      [
        "Whether future generations matter at all",
        "Pinchot puts them second, but he does not ignore them.",
      ],
      [
        "Whether a lake can be beautiful",
        "Muir rejects this lake, and Pinchot does not speak of lakes.",
      ],
      ["Whether land should be used by people living now", null],
    ],
    "B",
    "Pinchot wants “the fullest necessary use” for “this generation first.” For Muir, some places are too sacred to be put to use.",
    "Find the main verb of each argument: to use, or to protect?",
    parks,
  ),
  question(
    "conversation",
    3,
    "medium",
    "Muir quotes the supporters of the dam. What does this allow him to accomplish?",
    [
      ["Answer their claim about beauty directly", null],
      [
        "Show that he has come to agree with them",
        "His next sentence rejects what they say.",
      ],
      [
        "Prove that the water of the valley is clean",
        "Water quality is not discussed here.",
      ],
      ["Avoid giving any view of his own", "He gives his view with great force."],
    ],
    "D",
    "He states their best point, that a lake would add beauty, and then says that beauty is never made “by destroying.”",
    "Look at what comes right after the quotation.",
    parks,
  ),
  question(
    "conversation",
    4,
    "hard",
    "Which sentence best puts the two sources into conversation?",
    [
      [
        "Pinchot wrote a book in 1910, and Muir wrote one in 1912.",
        "The dates do not connect the ideas.",
      ],
      [
        "Pinchot is about conservation (Source B). Muir is about a dam (Source C).",
        "Two summaries side by side are not a conversation.",
      ],
      [
        "When Pinchot asks for “the fullest necessary use” of land (Source B), Muir would ask who decides what is necessary (Source C).",
        null,
      ],
      [
        "Pinchot and Muir both make good points, and it is hard to say who is right about this difficult subject (Sources B and C).",
        "This names no idea and takes no position.",
      ],
    ],
    "B",
    "One source answers a word in the other, and the writer shows where the dispute lies.",
    "In a conversation, one speaker responds to another.",
    parks,
  ),
  question(
    "credit",
    4,
    "hard",
    "A student writes, “Conservation is really about using resources for the people who are alive today.” Pinchot’s passage is Source B. What is the best judgment of this sentence?",
    [
      [
        "It is fine, because it has no words from Pinchot.",
        "The idea is his main claim.",
      ],
      ["It is Pinchot’s idea in new words, so it needs credit.", null],
      [
        "It is common knowledge, so it needs no credit.",
        "Pinchot himself says that people have misunderstood this.",
      ],
      [
        "It misreads Pinchot, who wants to save everything.",
        "He calls that view a “serious mistake.”",
      ],
    ],
    "A",
    "Without “Pinchot argues” or “(Source B),” the student seems to claim the idea.",
    "Compare it with Pinchot’s first and last sentences.",
    parks,
  ),
]);
