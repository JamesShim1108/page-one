import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const fish = stimulus(excerpts.franklinFish);
const phones = stimulus(excerpts.draftPhones);

export const bank = build("3.2", [
  question(
    "common-breaks",
    5,
    "easy",
    "“I dropped my spoon, and then the lights went out. I must have broken something.” What is wrong with this reasoning?",
    [
      ["It gives only two choices.", "No choice is offered."],
      ["It treats what came first as the cause.", null],
      ["It attacks a person and not an idea.", "Nobody is attacked."],
      [
        "It repeats the claim as its own reason.",
        "The spoon is given as the reason, and it is a poor one.",
      ],
    ],
    "D",
    "The spoon fell before the lights went out, but nothing shows that it caused this.",
    "What links the two events apart from their order?",
  ),
  question(
    "common-breaks",
    5,
    "easy",
    "Which sentence is a false dilemma?",
    [
      ["Either we buy this, or the company will fail.", null],
      ["The store is open on both Saturday and Sunday.", "This is a statement of fact."],
      [
        "Some people like the plan, and others do not.",
        "This describes two groups and forces no choice.",
      ],
      ["If it rains, the game will be moved indoors.", "This is a plan with a reason."],
    ],
    "D",
    "There are surely other days, other software, and other ways to keep a company alive.",
    "Identify two choices with nothing allowed between them.",
  ),
  question(
    "common-breaks",
    5,
    "easy",
    "“This is the best song because no other song is better.” Which flaw does this show?",
    [
      ["Straw man", "No opposing view is described."],
      ["Post hoc", "No two events are linked."],
      ["Slippery slope", "Nothing is said to lead to disaster."],
      ["Circular reasoning", null],
    ],
    "A",
    "“No other song is better” means the same thing as “this is the best song.”",
    "Does the reason tell you anything new?",
  ),
  question(
    "a-convenient-reason",
    5,
    "medium",
    "What is the weakness in the argument “If you eat one another, I don’t see why we mayn’t eat you”?",
    [
      ["Fish do not really eat other fish.", "Franklin saw the smaller fish himself."],
      [
        "Franklin does not tell the reader what kind of fish it was.",
        "It was cod, and it would not matter.",
      ],
      ["What fish do does not decide what people should do.", null],
      [
        "It is based on something that he read in a book.",
        "The book was the source of the first argument, against eating fish.",
      ],
    ],
    "D",
    "The reason is about fish, but the conclusion is about human conduct. A step is missing between them.",
    "Try the same reasoning with another animal habit.",
    fish,
  ),
  question(
    "a-convenient-reason",
    5,
    "medium",
    "Which detail best shows that Franklin’s wish came before his reason?",
    [
      [
        "The fish “smelt admirably well” before he recalled what was in their stomachs.",
        null,
      ],
      [
        "He had followed the advice of “my master Tryon.”",
        "This explains the first position.",
      ],
      [
        "He returned “now and then occasionally to a vegetable diet.”",
        "This tells what he did later.",
      ],
      [
        "The crew had caught “a great many” fish while the ship lay still near the island.",
        "This is not in the passage, and it does not address his reasoning.",
      ],
    ],
    "B",
    "He is tempted by the smell first. The useful fact about smaller fish comes to mind afterward.",
    "Put the events in order.",
    fish,
  ),
  question(
    "a-convenient-reason",
    5,
    "medium",
    "What is the point of the last sentence?",
    [
      ["Reason always leads people to the truth.", "The story shows the reverse."],
      [
        "Animals have the power to reason.",
        "The “reasonable creature” is a human being.",
      ],
      [
        "People should never change their minds.",
        "He does not regret the change. He smiles at how it came about.",
      ],
      ["People find reasons for what they want.", null],
    ],
    "B",
    "“Convenient” is the joke. Reason served his appetite and did not guide it.",
    "Listen to the tone of “so convenient a thing.”",
    fish,
  ),
  question(
    "common-breaks",
    6,
    "medium",
    "Which sentence of the draft has a false dilemma?",
    [
      ["Sentence 2", "It reports two events."],
      ["Sentence 3", "It has a flaw, but the flaw concerns cause."],
      ["Sentence 4", null],
      ["Sentence 6", "This is a reasonable observation."],
    ],
    "B",
    "A school can care about learning and still find another way to deal with phones.",
    "Identify “either.”",
    phones,
  ),
  question(
    "fix-it",
    6,
    "medium",
    "Which fact would do the most to repair the reasoning in sentences 2 and 3?",
    [
      [
        "Lincoln High has more students than the writer’s school.",
        "Size does not show what raised the scores.",
      ],
      ["Scores stayed the same at similar schools that did not ban phones.", null],
      [
        "Lincoln High also hired nine new teachers that fall.",
        "This gives another possible cause and weakens the claim.",
      ],
      [
        "Many parents at Lincoln High were pleased with the new test scores.",
        "Being pleased does not show a cause.",
      ],
    ],
    "C",
    "If only the school with the ban improved, it is more likely that the ban made the difference.",
    "What would you compare Lincoln High with?",
    phones,
  ),
  question(
    "fix-it",
    6,
    "hard",
    "Which revision of sentence 5 best fits the evidence that the writer has?",
    [
      [
        "My cousin at Lincoln likes the ban, so it can win over at least some students.",
        null,
      ],
      [
        "My cousin at Lincoln likes the ban, which proves that it is popular.",
        "One person cannot show that something is popular.",
      ],
      [
        "Everyone at Lincoln likes the ban, as my cousin has told me many times.",
        "She can speak for herself rather than for everyone.",
      ],
      [
        "Students everywhere would like the ban if they were as sensible as my cousin.",
        "This insults anyone who disagrees.",
      ],
    ],
    "B",
    "One case can show that something is possible. It cannot show that it is general.",
    "Make the claim as small as the evidence.",
    phones,
  ),
  question(
    "common-breaks",
    5,
    "hard",
    "A mayor says, “My opponent wants to study the bridge before we repair it. She does not care if it falls down.” Which response best explains the flaw?",
    [
      [
        "The mayor uses a fallacy, and so the bridge must be safe.",
        "A bad argument does not prove the opposite.",
      ],
      [
        "The mayor should have given the age of the bridge.",
        "This might help, but it is not what is wrong with the reasoning.",
      ],
      [
        "The mayor gives too few examples of bridges that have fallen.",
        "He is not generalizing about bridges.",
      ],
      ["He attacks a view that she does not hold.", null],
    ],
    "C",
    "This is a straw man. The answer says exactly where the words of the opponent were changed.",
    "Compare what she said with what he says she thinks.",
  ),
]);
