import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const k = stimulus(excerpts.kennedyAsk);

export const bank = build("7.2", [
  question(
    "clauses",
    7,
    "easy",
    "Which of the following is an independent clause, one that could stand alone as a sentence?",
    [
      ["“because the river had risen”", "“Because” leaves us waiting."],
      ["“the bridge was closed”", null],
      ["“although nobody had asked her”", "“Although” leaves us waiting."],
      ["“when the last train had gone”", "“When” leaves us waiting."],
    ],
    "A",
    "It has a subject and a verb, and nothing makes it lean on another clause.",
    "Say each one aloud and stop. Which one feels finished?",
  ),
  question(
    "clauses",
    7,
    "easy",
    "Two ideas are joined by “and” in one sentence, with a full clause on each side. What does this usually suggest?",
    [
      [
        "That the first idea caused the second and should be read more slowly",
        "“And” does not state a cause.",
      ],
      [
        "That the writer could not decide which of them was true",
        "Both are stated as true.",
      ],
      [
        "That the second idea is less important than the first",
        "This is what subordination does.",
      ],
      ["That the two ideas carry about the same weight", null],
    ],
    "A",
    "Coordination balances. Subordination ranks.",
    "Picture the two clauses on a scale.",
  ),
  question(
    "weight",
    7,
    "easy",
    "Which two groups does Kennedy address in the last two sentences of the passage?",
    [
      ["“My fellow Americans” and “my fellow citizens of the world”", null],
      [
        "Friends of the country and enemies of the country",
        "He does not divide them in this way here.",
      ],
      [
        "Soldiers who are serving abroad and families who are at home",
        "These are not named here.",
      ],
      [
        "People who voted for him and people who voted against him",
        "He speaks to all Americans.",
      ],
    ],
    "B",
    "He begins with the country and widens to the world, and he uses the same sentence shape for both.",
    "Consider the words just before each “ask not.”",
    k,
  ),
  question(
    "weight",
    7,
    "medium",
    "“Ask not what your country can do for you—ask what you can do for your country.” What happens to the words in the second half?",
    [
      [
        "They are replaced by longer words that mean the same thing.",
        "The words are the same.",
      ],
      ["They are put in alphabetical order.", "This is not the pattern."],
      ["“You” and “your country” change places.", null],
      [
        "They repeat the first half exactly, for emphasis.",
        "The order changes, and so does the meaning.",
      ],
    ],
    "A",
    "The country, which was giving, is now receiving. The sentence turns around, and it asks the listener to do the same.",
    "Who is the giver in each half?",
    k,
  ),
  question(
    "clauses",
    7,
    "medium",
    "Compare: (A) “Although the plan is costly, it will save lives.” (B) “Although the plan will save lives, it is costly.” How do they differ?",
    [
      [
        "Only A is a complete sentence, since it ends with the word “lives.”",
        "Both are complete.",
      ],
      [
        "A gives a reason for the plan, and B gives a definition of it.",
        "Neither one defines it.",
      ],
      [
        "They do not differ, because they contain the same two facts.",
        "The facts are the same, and the emphasis is not.",
      ],
      ["A leaves us thinking of the lives, and B leaves us thinking of the cost.", null],
    ],
    "C",
    "The independent clause carries the main point. Whatever stands after “although” has been set aside.",
    "Which of the two writers will vote for the plan?",
  ),
  question(
    "weight",
    7,
    "medium",
    "“I do not shrink from this responsibility—I welcome it.” Why is this stronger than “I welcome this responsibility”?",
    [
      [
        "It is longer, and longer sentences always sound more serious.",
        "Length alone does not do this.",
      ],
      ["It lets us imagine a weaker man first, and then sets him aside.", null],
      ["It admits that he has often been afraid in the past.", "He does not say so."],
      [
        "It shows that he had not wanted to become president at all.",
        "He says the opposite.",
      ],
    ],
    "A",
    "The first half raises the possibility of fear. The second half is short, and it answers at once.",
    "What picture does the word “shrink” put in your mind before he rejects it?",
    k,
  ),
  question(
    "order",
    8,
    "medium",
    "A writer wants to emphasize that the nurses were not paid. Which sentence best achieves this emphasis?",
    [
      [
        "The nurses, who were not paid, worked through the holiday and the storm.",
        "The fact is tucked into the middle.",
      ],
      [
        "Although the nurses were not paid, they worked through the holiday and the storm.",
        "The main clause concerns the work.",
      ],
      [
        "The nurses worked through the holiday and the storm, and they were not paid.",
        null,
      ],
      [
        "Working through the holiday, unpaid, and through the storm, the nurses went on.",
        "One small word in the middle is easy to miss.",
      ],
    ],
    "B",
    "The end of a sentence is the place that a reader remembers. A short final clause, standing by itself, makes the point ring.",
    "Read each one aloud. What is the last thing that you hear?",
  ),
  question(
    "order",
    8,
    "medium",
    "Which sentence best shows that the first fact is the cause and the second is the more important one?",
    [
      ["Because lead was found in the wells, the school was closed.", null],
      [
        "The school was closed, although lead was found in the wells.",
        "“Although” suggests that the lead was a reason to keep it open.",
      ],
      [
        "Lead was found in the wells because the school was closed.",
        "The cause and the effect have changed places.",
      ],
      [
        "The wells were tested in May, and the school was closed.",
        "“And” does not show a cause.",
      ],
    ],
    "D",
    "“Because” makes one clause serve the other. The main clause holds the event that matters most.",
    "Find the word that means “for this reason,” and look at what it is attached to.",
  ),
  question(
    "weight",
    7,
    "hard",
    "Kennedy says “not as a call to bear arms, though arms we need; not as a call to battle, though embattled we are.” What do the two clauses with “though” accomplish?",
    [
      [
        "They take back the main idea, so that his listeners will prepare for war.",
        "The main idea still stands.",
      ],
      [
        "They admit the danger without letting it become the main point of the call.",
        null,
      ],
      [
        "They show that he has not made up his mind about whether there is any danger.",
        "He says plainly that there is.",
      ],
      [
        "They fill out the sentence, so that it has the sound of an old song.",
        "The sound matters, but the clauses also carry meaning.",
      ],
    ],
    "A",
    "The dangers are real, so he names them. But he puts them in subordinate clauses, and the sentence moves on toward “tyranny, poverty, disease, and war itself.”",
    "What would his critics have said if he had left these clauses out?",
    k,
  ),
  question(
    "order",
    8,
    "hard",
    "A student’s draft has eight sentences in a row that begin with “The.” What is the best advice?",
    [
      [
        "Begin every second sentence with a word such as “however,” so that they sound different.",
        "This would add false relationships.",
      ],
      [
        "Join all eight into one long sentence, since long sentences are more mature.",
        "Length is not the problem.",
      ],
      [
        "Change nothing, since each of the sentences is grammatically correct by itself.",
        "Correct sentences can still be dull and unclear.",
      ],
      ["Decide which ideas matter most, and make the others lean on them.", null],
    ],
    "C",
    "Variety for its own sake is only decoration. When you rank the ideas, the shapes of the sentences change by themselves.",
    "What do eight sentences of the same shape say about the importance of the ideas?",
  ),
]);
