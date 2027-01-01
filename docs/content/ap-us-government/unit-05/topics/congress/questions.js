import { bank as build, question, stimulus, table } from "../../../kit.js";

const seats = stimulus(
  table(
    "Change in House seats for the president’s party in midterms",
    ["Year", "President’s party", "Change"],
    [
      ["1994", "Democratic", "−54"],
      ["1998", "Democratic", "+5"],
      ["2002", "Republican", "+8"],
      ["2006", "Republican", "−30"],
      ["2010", "Democratic", "−63"],
      ["2014", "Democratic", "−13"],
      ["2018", "Republican", "−40"],
      ["2022", "Democratic", "−9"],
      ["2026", "Republican", "−45"],
    ],
  ),
);

export const bank = build("5.9", [
  question(
    "basics",
    1,
    "easy",
    "How often are all of the seats in the House up for election?",
    [
      ["Every two years", null],
      ["Every four years", "This is the president’s term."],
      ["Every six years", "This is a senator’s term."],
      ["Every ten years", "This is how often the census is taken."],
    ],
    "C",
    "House members have the shortest terms, which keeps them close to the voters.",
    "It is the shortest term in the national government.",
  ),
  question(
    "midterms",
    3,
    "easy",
    "Which of the following statements is supported by the table?",
    [
      [
        "The president’s party lost seats in every midterm shown.",
        "It gained in 1998 and 2002.",
      ],
      [
        "Republicans gain seats in midterms, whoever the president is.",
        "They lost seats in 2006, 2018, and 2026.",
      ],
      ["The president’s party lost seats in most of the midterms shown.", null],
      [
        "Losses have become larger in each and every midterm since 1994.",
        "They fluctuate.",
      ],
    ],
    "D",
    "It lost seats in seven of the nine.",
    "Count the minus signs.",
    seats,
  ),
  question(
    "incumbency",
    1,
    "medium",
    "A representative’s staff helps a veteran fix a mistake in his benefits. How does this work help the representative?",
    [
      ["It counts as a vote on a bill.", "It is unrelated to bills."],
      ["It raises the limit on campaign gifts.", "The limits are the same."],
      ["It makes the district larger.", "Districts are set after the census."],
      ["It builds goodwill among constituents.", null],
    ],
    "B",
    "This is casework, one of the advantages of an incumbent.",
    "What will the veteran remember in November?",
  ),
  question(
    "basics",
    1,
    "medium",
    "In a district where one party always wins by 40 points, which contest matters most to a member of that party?",
    [
      ["The general election", "The result is almost certain."],
      ["The party’s primary", null],
      ["The presidential election", "It does not fill the House seat."],
      ["The vote for the Speaker of the House", "This comes after members are elected."],
    ],
    "A",
    "Only a challenger from the same party has a real chance.",
    "Where could the member lose?",
  ),
  question(
    "midterms",
    1,
    "medium",
    "Several candidates for the House win narrowly in a year when their party’s popular nominee for president wins by a wide margin. What is this called?",
    [
      ["The coattail effect", null],
      ["The franking privilege", "This is free mail."],
      ["Gerrymandering", "This concerns drawing districts."],
      ["Retrospective voting", "This is judging a past record."],
    ],
    "D",
    "The person at the top of the ballot helps the others.",
    "They hold on to someone’s coat.",
  ),
  question(
    "incumbency",
    1,
    "medium",
    "Why are senators defeated somewhat more often than House members?",
    [
      ["Senators may not raise money for campaigns.", "They raise a great deal."],
      ["Senators face election more often.", "They face it less often, every six years."],
      ["Senate races cover whole states and draw stronger challengers.", null],
      [
        "Senate districts are redrawn every ten years.",
        "States have no Senate districts.",
      ],
    ],
    "B",
    "A state has a wider mix of voters than most House districts.",
    "Compare the size of what each one represents.",
  ),
  question(
    "midterms",
    3,
    "hard",
    "A student claims, “The president’s party loses seats in midterms only when a Democrat is president.” What does the table show?",
    [
      [
        "The claim is correct, because the largest loss came under a Democrat.",
        "The size of a loss does not prove “only.”",
      ],
      [
        "The claim is correct, because Republicans gained seats in 2002.",
        "This is one case, and three others go against it.",
      ],
      [
        "The claim cannot be tested with this table.",
        "The table gives the party and the change for each year.",
      ],
      [
        "The claim is incorrect, because Republican presidents’ party lost seats in 2006, 2018, and 2026.",
        null,
      ],
    ],
    "B",
    "One case against it is enough to disprove an “only” claim, and there are three.",
    "Identify losses under a Republican president.",
    seats,
  ),
  question(
    "midterms",
    1,
    "hard",
    "Which explanation best fits the pattern of midterm losses?",
    [
      [
        "The Constitution takes seats away from the president’s party.",
        "Only voters can take seats away.",
      ],
      ["Voters who are unhappy with the president have more reason to turn out.", null],
      ["Turnout is higher in midterms than in presidential years.", "It is lower."],
      [
        "The president’s party may not advertise in a midterm.",
        "No law stops it from doing so.",
      ],
    ],
    "A",
    "Some of the president’s own voters also stay home.",
    "Who is most eager to vote when the president is not on the ballot?",
  ),
]);
