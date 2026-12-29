import { excerpts, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.2", {
  summary:
    "“Ask not what your country can do for you.” Take the most famous sentence of 1961 apart, and see what holds it up.",
  minutes: 9,
  learningGoals: [
    "7.B (STL-1) Explain how writers create, combine, and place independent and dependent clauses to show relationships between and among ideas.",
    "8.B (STL-1) Write sentences that clearly convey ideas and arguments.",
  ],
  bigIdea:
    "A sentence ranks its ideas. The main clause carries the point, and the end of the sentence carries the weight.",
  context:
    "You do not have to write like Kennedy on the exam. You do have to notice what his sentences do, and you have to write clear ones of your own.",
  sections: [
    section(
      "clauses",
      "Balance or rank",
      [
        table(
          "Two ways to join ideas",
          ["Joining", "Example", "What it says"],
          [
            [
              "Coordination: and, but, or, so",
              "The plan is costly, and it will save lives.",
              "The two facts are equal.",
            ],
            [
              "Subordination: although, because, when, if, who",
              "Although the plan is costly, it will save lives.",
              "The lives matter more.",
            ],
          ],
        ),
        "An independent clause can stand alone. A dependent clause cannot, because a word such as “although” or “because” makes it lean on something. When you put a fact in a dependent clause, you are telling the reader to set it to one side.",
        sort(
          "Which fact does the writer care about more?",
          "Each sentence contains the same two facts: the team lost, and the team improved.",
          ["The loss", "The improvement", "Neither one more"],
          [
            [
              "Although the team lost, it had improved.",
              1,
              "The loss is set aside in the “although” clause.",
            ],
            [
              "Although it had improved, the team lost.",
              0,
              "Now the improvement is set aside.",
            ],
            ["The team lost, and it had improved.", 2, "“And” holds them level."],
            [
              "The team, which lost, had improved.",
              1,
              "The loss is only extra information here.",
            ],
          ],
        ),
      ],
      "Put your main idea in the main clause.",
    ),
    section(
      "weight",
      "Kennedy’s turns",
      [
        excerpts.kennedyAsk,
        "The first sentence says no twice before it says yes: “not as a call to bear arms . . . not as a call to battle . . . but a call to bear the burden.” By the time we learn what the trumpet is for, we have been waiting for some time. Then comes a colon, and four enemies. The last of them is “war itself.” A speech that seemed about to call for war has called war an enemy.",
        "Now look at “ask not.” The second half uses the words of the first half, with “you” and “your country” in each other’s places. The sentence turns over like a coin. A listener who began it as someone to be served ends it as someone who serves.",
      ],
      "When a sentence repeats its words in a new order, ask who has changed places.",
    ),
    section(
      "order",
      "End on what matters",
      [
        "Readers remember the end of a sentence best. If the most important word is in the middle, move it.",
        order(
          "Move the weight to the end",
          "Put these sentences in order, from the one that hides the lead in the water to the one that makes it impossible to miss.",
          [
            "The town, where some lead had been found in the wells, held its fair in June as usual.",
            "Some lead had been found in the wells of the town that held its fair in June.",
            "In June, the town held its fair, although there was lead in the wells.",
            "In June, the town held its fair, and thousands of people drank the water. It was full of lead.",
          ],
          "The fact moves out of the middle, then into a clause of its own, and at last into a sentence of its own.",
        ),
      ],
      "The last words of a sentence are the best seats in the house.",
    ),
  ],
  terms: {
    Coordination: "Joining ideas as equals, with words such as “and” or “but.”",
    Subordination:
      "Making one idea depend on another, with words such as “although” or “because.”",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Beyond “varied syntax”",
      body: "“The author uses varied syntax to keep the reader interested” could be said of any writer who is not a machine.",
      transferQuestion:
        "What could you say about the sentence “I do not shrink from this responsibility—I welcome it”?",
      feedback:
        "For example: “Kennedy lets the word ‘shrink’ stand just long enough for us to picture a frightened man, and then three short words, ‘I welcome it,’ take that man’s place.” You have named the order, the length, and what the audience is led to see.",
    },
  ],
  sourceIds: ["fiveable-7"],
});
