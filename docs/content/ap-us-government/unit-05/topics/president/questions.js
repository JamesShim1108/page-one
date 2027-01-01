import { bank as build, question, stimulus, table } from "../../../kit.js";

const result = stimulus(
  table(
    "A presidential election in four states (made up for practice)",
    ["State", "Electors", "Votes: Reyes, Hall"],
    [
      ["North", "20", "Reyes 2.1 million, Hall 2.0 million"],
      ["South", "15", "Reyes 1.6 million, Hall 1.5 million"],
      ["East", "18", "Reyes 1.0 million, Hall 2.6 million"],
      ["West", "4", "Reyes 0.2 million, Hall 0.3 million"],
    ],
  ),
);

export const bank = build("5.8", [
  question(
    "road",
    1,
    "easy",
    "In which contest may only voters registered with a party take part?",
    [
      ["An open primary", "Any voter may take part in this one."],
      ["A general election", "It is open to all registered voters."],
      ["A national convention", "This is a meeting of delegates."],
      ["A closed primary", null],
    ],
    "A",
    "It is closed to people outside the party.",
    "Who is shut out?",
  ),
  question(
    "electoral-college",
    3,
    "easy",
    "If every state uses winner-take-all, who wins the most electoral votes?",
    [
      ["Hall, with 22", "This is the smaller total."],
      ["Reyes, with 35", null],
      ["Hall, with 38", "Hall wins East and West, which have 18 and 4."],
      ["Reyes, with 57", "This is the total for all four states."],
    ],
    "A",
    "Reyes wins North and South: 20 + 15 = 35.",
    "Find the winner of each state, and total the electors.",
    result,
  ),
  question(
    "electoral-college",
    3,
    "medium",
    "Which of the following statements about the election is correct?",
    [
      ["Hall won more votes from the people but fewer electors.", null],
      [
        "Reyes won both the popular vote and the most electors.",
        "Reyes has 4.9 million votes, and Hall has 6.4 million.",
      ],
      ["Hall won more states than Reyes.", "Each won two."],
      [
        "The House must choose the president because of a tie.",
        "There is no tie in electors.",
      ],
    ],
    "C",
    "Hall won East by a wide margin, and the extra votes earned no more electors.",
    "Add up each candidate’s popular vote.",
    result,
  ),
  question(
    "road",
    1,
    "medium",
    "Why do some candidates take stronger positions in the primaries than in the general election?",
    [
      [
        "The law requires a candidate to change positions after a convention.",
        "There is no such law.",
      ],
      [
        "Primary voters are less interested in politics than other voters.",
        "They tend to be more interested.",
      ],
      ["Primary voters tend to have stronger views than voters in November.", null],
      ["Electors choose the nominee.", "Electors vote after the general election."],
    ],
    "A",
    "In November, the candidate must reach a wider group.",
    "Who votes in each of the two contests?",
  ),
  question(
    "electoral-college",
    1,
    "medium",
    "What happens if no candidate receives 270 electoral votes?",
    [
      [
        "The candidate with the most popular votes becomes president.",
        "The Constitution does not use the national popular vote.",
      ],
      ["The Supreme Court chooses the president.", "The Court has no such role."],
      ["States hold a second election in January.", "There is no runoff."],
      ["The House chooses, with one vote for each state.", null],
    ],
    "B",
    "The Twelfth Amendment sets out this process, and the choice is among the top three.",
    "It goes to Congress. Which house, and how does it vote?",
  ),
  question(
    "debate",
    1,
    "medium",
    "How does winner-take-all affect where presidential candidates campaign?",
    [
      ["They spend equal time in every state.", "Most states receive few visits."],
      ["They focus on states where the race is close.", null],
      [
        "They visit only the states with the most people.",
        "Large states that are not close receive little attention.",
      ],
      [
        "They remain in the states that they are sure to win.",
        "Extra votes there earn no more electors.",
      ],
    ],
    "A",
    "A small change in votes can move all of a swing state’s electors.",
    "Where could one more visit change who receives the electors?",
  ),
  question(
    "debate",
    5,
    "hard",
    "Which argument against the Electoral College rests on political equality?",
    [
      [
        "It makes candidates build support in several regions.",
        "This is a defense of it.",
      ],
      [
        "It gives a voter in a small state more weight than a voter in a large one.",
        null,
      ],
      ["It keeps a recount inside one state.", "This is also a defense."],
      [
        "It lets each state choose its own way to pick electors, as a federal system should.",
        "This defends it on the ground of federalism.",
      ],
    ],
    "D",
    "Each state receives two electors for its senators, whatever its size.",
    "Equality means that each vote counts the same.",
  ),
  question(
    "incumbent",
    1,
    "hard",
    "A president runs for a second term during a recession. Which pair of effects is most likely?",
    [
      [
        "The president loses name recognition but gains blame for the economy.",
        "Name recognition remains.",
      ],
      [
        "The president must leave office before the campaign begins.",
        "Presidents remain in office while they run.",
      ],
      [
        "The president gains more electors because of holding the office.",
        "Electors depend on the size of the state.",
      ],
      [
        "The president gains from news coverage but loses votes from retrospective voters.",
        null,
      ],
    ],
    "A",
    "Holding the office brings attention, and it also brings responsibility for what has happened.",
    "Consider one advantage and one cost of holding the office.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "incumbent",
    1,
    "easy",
    "Which of these is an advantage that a president has when running for a second term?",
    [
      ["Constant news coverage and a known name", null],
      [
        "A larger share of the electoral votes at the start",
        "Electoral votes are won state by state for each candidate.",
      ],
      ["A rule that protects the president from debates", "No such rule exists."],
      [
        "Freedom from blame when the economy is weak",
        "Voters often blame the president for a weak economy.",
      ],
    ],
    "B",
    "An incumbent is known, covered, and experienced, and usually has no serious rival in the party.",
    "Think about what the office itself gives a candidate.",
    { bookOnly: true },
  ),
]);
