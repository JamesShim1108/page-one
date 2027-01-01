import { bank as build, question, stimulus, table } from "../../../kit.js";

const framing = stimulus(
  table(
    "Invented data for practice: 200 adults randomly assigned to read one of two descriptions of the same treatment",
    ["Description", "Percent who would choose the treatment"],
    [
      ["“90 of 100 patients survive”", "78%"],
      ["“10 of 100 patients die”", "52%"],
    ],
  ),
);

export const bank = build("2.2", [
  question(
    "solving-problems",
    1,
    "easy",
    "Dana lost her keys. She searches every room of her home in order, one drawer and shelf at a time, until she finds them. What is she using?",
    [
      ["A heuristic", "A shortcut would be to look first where she usually leaves them."],
      ["A prototype", "This is the best example of a concept."],
      ["An algorithm", null],
      ["A mental set", "This is reusing an old approach even when a better one exists."],
    ],
    "A",
    "A systematic search of every possible place is an algorithm. If the keys are in the home, it will find them.",
    "Every possibility in order is an algorithm. The most likely places first is a heuristic.",
  ),
  question(
    "concepts-and-schemas",
    1,
    "easy",
    "A child knows the word “ball” and calls the moon a ball. Which process is this?",
    [
      ["Assimilation", null],
      [
        "Accommodation",
        "The child would change or add a schema. Here the moon is placed in an old one.",
      ],
      ["Priming", "This is the effect of one stimulus on the response to the next."],
      ["Functional fixedness", "This is seeing an object only in its usual use."],
    ],
    "B",
    "The child fits something new into an existing schema for round things.",
    "The schema has not changed, so nothing has been accommodated yet.",
  ),
  question(
    "influences-on-judgment",
    1,
    "medium",
    "A family has three daughters. The parents are sure that the next baby will be a boy because “we’re due for one.” Which error is this?",
    [
      ["Sunk-cost fallacy", "This is continuing because of what has been spent."],
      ["Gambler’s fallacy", null],
      [
        "Availability heuristic",
        "They are not relying on a vivid example that comes to mind.",
      ],
      ["Functional fixedness", "This concerns seeing objects only in their usual use."],
    ],
    "C",
    "Each birth is a separate event, so three daughters do not make a son more likely.",
    "They are misreading a pattern of chance rather than judging by how easily an example comes to mind.",
  ),
  question(
    "solving-problems",
    1,
    "medium",
    "After seeing several news stories about bear attacks, Tomás decides that camping is far more dangerous than driving. Which concept best explains his judgment?",
    [
      [
        "Representativeness heuristic",
        "He is not matching anything with a stereotype or prototype.",
      ],
      ["Mental set", "He is not reusing an old strategy."],
      ["Framing", "The stories did not offer the same choice in different words."],
      ["Availability heuristic", null],
    ],
    "A",
    "Vivid stories come to mind easily, so he overestimates how often attacks happen.",
    "Easy to remember points to availability. Fits the type points to representativeness.",
  ),
  question(
    "influences-on-judgment",
    1,
    "medium",
    "Aisha has spent $300 on repairs for an old bicycle. It needs another $200 repair, and a better used one costs $150. She pays for the repair so that the $300 is not wasted. Which concept explains her decision?",
    [
      ["Gambler’s fallacy", "No chance events are involved."],
      ["Representativeness heuristic", "She is not judging by a stereotype."],
      ["Sunk-cost fallacy", null],
      ["Priming", "No earlier stimulus is changing how she responds to a later one."],
    ],
    "D",
    "The $300 is gone whatever she does. Letting it decide is the sunk-cost fallacy.",
    "Compare only the costs that are still ahead: $200 or $150.",
  ),
  question(
    "influences-on-judgment",
    3,
    "medium",
    "Which concept is best illustrated by the results in the table?",
    [
      ["Framing", null],
      [
        "Priming",
        "Both groups read about the same treatment. What changed was the wording of the facts.",
      ],
      ["Mental set", "No one was relying on a strategy that had worked before."],
      [
        "Divergent thinking",
        "The adults chose an option and did not generate many ideas.",
      ],
    ],
    "B",
    "The two descriptions give the same odds in different words, and the choices differ by 26 percentage points.",
    "Priming comes from an earlier, separate stimulus. Framing is in the wording of the choice itself.",
    framing,
  ),
  question(
    "influences-on-judgment",
    2,
    "hard",
    "In the study shown in the table, why was it important to assign adults to the two descriptions at random?",
    [
      [
        "So that the results could be applied to all adults in the country",
        "That depends on how the sample was selected, and random assignment does not provide it.",
      ],
      [
        "So that neither group would know that a treatment was being described",
        "Both groups read a description of the treatment.",
      ],
      [
        "So that both groups would give the same answers",
        "The researchers wanted to see whether the answers differed.",
      ],
      ["So that the groups were likely to be alike in other ways before they read", null],
    ],
    "A",
    "If the groups are alike to begin with, a difference in their choices can be credited to the wording.",
    "Random selection is about who the results apply to. Random assignment is about what caused them.",
    framing,
  ),
  question(
    "planning-and-creating",
    1,
    "medium",
    "Which task calls most for divergent thinking?",
    [
      [
        "Solving a long-division problem",
        "There is one correct answer, which calls for convergent thinking.",
      ],
      ["Listing as many uses for a paper clip as possible", null],
      [
        "Choosing the best answer on a multiple-choice test",
        "Narrowing choices to one is convergent thinking.",
      ],
      [
        "Following a recipe exactly as it is written",
        "This is a set procedure with one intended result.",
      ],
    ],
    "C",
    "Divergent thinking produces many possible answers to an open question.",
    "Many answers is divergent. One best answer is convergent.",
  ),
  question(
    "solving-problems",
    4,
    "hard",
    "Eli reads that a man is shy, tidy, and loves poetry. He concludes that the man is more likely to be a poetry professor than a truck driver. Which argument best explains why his conclusion may be incorrect?",
    [
      [
        "Shy people cannot become professors, so the description does not fit the job.",
        "This is another stereotype and is not true.",
      ],
      [
        "He relied on the most recent example of a professor that he had met.",
        "Nothing says that a recent example came to mind.",
      ],
      [
        "There are far more truck drivers than poetry professors, and he considered only the stereotype.",
        null,
      ],
      [
        "He should have used an algorithm, which always gives an answer faster than a heuristic does.",
        "Algorithms are usually slower, and the problem is the information that he ignored.",
      ],
    ],
    "B",
    "The representativeness heuristic leads people to judge by fit with a stereotype and to ignore how common each group is.",
    "The error is not a vivid memory. It is ignoring the numbers in favor of a good match.",
  ),
  question(
    "planning-and-creating",
    1,
    "hard",
    "Every day after school, Jun lists his assignments, arranges them in order, and resists checking his messages until he finishes the first one. Which ability do these behaviors illustrate most directly?",
    [
      ["Executive functions", null],
      ["Functional fixedness", "This is a barrier to creative use of objects."],
      ["Accommodation", "This is changing a schema to include new information."],
      ["The representativeness heuristic", "This is a shortcut for judging categories."],
    ],
    "C",
    "Planning, organizing, and holding back an impulse are executive functions.",
    "Identify goal-directed control. Nothing here involves changing a category.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "concepts-and-schemas",
    1,
    "medium",
    "Most people agree faster that an apple is a fruit than that an olive is a fruit. What best explains the difference?",
    [
      [
        "An apple is a schema, and an olive is a concept.",
        "Both are members of one concept.",
      ],
      [
        "An olive requires assimilation, and an apple requires accommodation.",
        "Those terms describe how new information changes a schema, not how typical an example is.",
      ],
      ["An apple is closer to the prototype of a fruit.", null],
      [
        "An olive does not belong to the concept of fruit.",
        "It does belong. It is only a less typical example.",
      ],
    ],
    "B",
    "A prototype is the best example of a concept. Items that are like it are recognized faster.",
    "Think of the first example that comes to mind.",
    { bookOnly: true },
  ),
]);
