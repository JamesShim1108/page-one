import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.8", {
  summary:
    "From a primary in winter to 270 electoral votes in November, and the argument over whether it should work this way.",
  minutes: 9,
  learningGoals: [
    "5.8.A Explain how the different processes work in a United States presidential election.",
    "5.8.B Explain how the Electoral College affects democracy.",
  ],
  bigIdea:
    "A presidential election is 51 separate contests. What counts is where the votes are, and not only how many there are.",
  context:
    "Students miss this topic often. Keep two stages apart: first a party picks its nominee, and then the country picks a president.",
  sections: [
    section(
      "road",
      "The road to the White House",
      [
        order(
          "Put the stages in order",
          "Start with the first votes of the year.",
          [
            "States hold primaries and caucuses.",
            "Each party names its nominee at a national convention.",
            "The nominees debate and campaign.",
            "Voters cast ballots in November.",
            "Electors vote in December.",
            "Congress counts the electoral votes in January.",
          ],
          "The first two stages choose the nominees. The last three choose the president.",
        ),
        table(
          "Ways that states choose delegates to the convention",
          ["Method", "Who takes part"],
          [
            ["Closed primary", "Only voters registered with that party"],
            ["Open primary", "Any voter, who then chooses one party’s ballot"],
            ["Caucus", "People who come to a local meeting and discuss the candidates"],
          ],
        ),
        [
          "Who shows up?",
          "Turnout in primaries is low, and it is lower still in caucuses, which take an evening. Primary voters tend to have stronger views than voters in November. So candidates often move toward the middle after they win the nomination.",
        ],
      ],
      "Nominate first, and elect second.",
    ),
    section(
      "incumbent",
      "The incumbent’s advantage",
      [
        "An incumbent already holds the office. A president who runs again has a known name, a record, constant news coverage, a staff with experience, and usually no serious rival inside the party.",
        "It is an advantage and not a guarantee. Voters who are unhappy with the economy may blame the president. Think of retrospective voting.",
      ],
      "Known, covered, and experienced, but also blamed.",
    ),
    section(
      "electoral-college",
      "The Electoral College",
      [
        "Each state has as many electors as it has senators and representatives. Washington, D.C., has three. This makes 538 in all, and a candidate needs 270 to win. In 48 states, the candidate with the most votes gets every elector. Maine and Nebraska give some of theirs by congressional district.",
        image(
          "electoral-college",
          "Three made-up states. State 1 has 10 electors, and Blue wins it by 51 to 49. State 2 has 10 electors, and Blue wins it by 51 to 49. State 3 has 8 electors, and Gold wins it by 80 to 20. Totals: Blue has 20 electors, Gold has 8. Gold has more votes from the people.",
          "Gold has more votes in total. Blue has more electors, because it won two states by a little and lost one by a lot.",
          [
            "What happened to the extra votes that Gold won in State 3?",
            "They changed nothing. A state won by 80 to 20 gives the same number of electors as one won by 51 to 49.",
          ],
        ),
        "This is how a candidate can win the presidency and lose the popular vote. It has happened five times, most recently in 2000 and 2016.",
        [
          "If no one gets 270",
          "The House of Representatives chooses among the top three. Each state’s delegation has one vote, so Wyoming counts as much as California.",
        ],
      ],
      "538 electors, 270 to win, and winner-take-all in 48 states.",
    ),
    section(
      "debate",
      "Keep it or change it?",
      [
        sort(
          "Which side would say this?",
          "Sort the arguments.",
          ["Keep the Electoral College", "Change it"],
          [
            [
              "The person with the most votes should win.",
              1,
              "This favors a national popular vote.",
            ],
            [
              "Candidates must win support in many different states.",
              0,
              "This defends the role of the states.",
            ],
            [
              "Candidates spend nearly all of their time in a few swing states.",
              1,
              "It says that most voters are ignored.",
            ],
            [
              "It respects the states as part of a federal system.",
              0,
              "This is an argument from federalism.",
            ],
            [
              "A vote in a small state counts for more than a vote in a large one.",
              1,
              "It appeals to political equality.",
            ],
            [
              "A close national count could mean a recount in every state.",
              0,
              "State results keep a dispute in one place.",
            ],
          ],
        ),
        "To end the Electoral College would take a constitutional amendment. Some states have agreed to give their electors to the winner of the national popular vote, but only once enough states join to reach 270. They have not reached that number.",
      ],
      "Equality of votes on one side, and the role of the states on the other.",
    ),
  ],
  terms: {
    Incumbent: "A person who already holds the office.",
    "Open primary": "A primary in which any voter may take part.",
    "Closed primary": "A primary for voters registered with the party.",
    Caucus: "A local meeting at which party members choose among candidates.",
    "Electoral College": "The 538 electors who choose the president.",
    "Swing state": "A state that either party could win.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Where will they go?",
      body: "Two weeks remain. State A has 40 electors, and Blue leads by 25 points. State B has 16 electors, and the race is tied. State C has 3 electors, and Gold leads by 30.",
      transferQuestion:
        "Where should Blue spend its money? How would a national popular vote change the answer?",
      feedback:
        "In State B, because it is the only state whose electors are still in doubt. Under a national popular vote, each extra vote would count the same anywhere. Blue would then also try to raise turnout in State A, where it has many supporters.",
    },
  ],
  sourceIds: ["ced", "fiveable-5", "albert-5"],
});
