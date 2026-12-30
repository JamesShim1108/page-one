import { bank as build, question, stimulus, table } from "../../../kit.js";

const seats = stimulus(
  table(
    "Three states (made up for practice)",
    ["State", "Population", "House seats", "Senate seats"],
    [
      ["Large", "30 million", "40", "2"],
      ["Middle", "6 million", "8", "2"],
      ["Small", "600,000", "1", "2"],
    ],
  ),
);

export const bank = build("2.1", [
  question(
    "two-houses",
    1,
    "easy",
    "How is the number of seats that each state has in the House decided?",
    [
      ["Every state has the same number.", "This describes the Senate."],
      ["By population", null],
      ["By the size of its land area", "Land is not counted."],
      ["By a vote of the state legislatures", "Seats follow the census."],
    ],
    "A",
    "States with more people have more representatives.",
    "One chamber stands for people, and the other stands for states.",
  ),
  question(
    "powers",
    1,
    "easy",
    "Which power belongs only to the Senate?",
    [
      ["Starting a bill to raise taxes", "This belongs to the House."],
      ["Declaring war on another country", "Both chambers must vote."],
      ["Bringing charges to impeach a judge", "This belongs to the House."],
      ["Confirming a member of the Cabinet", null],
    ],
    "C",
    "The Senate gives advice and consent on nominees.",
    "Consider who approves people, and who begins tax bills.",
  ),
  question(
    "two-houses",
    1,
    "easy",
    "Why is the Senate called a continuous body?",
    [
      ["Only about a third of its seats are up for election at a time.", null],
      [
        "Its members serve for life, so that it never changes.",
        "Senators serve six-year terms.",
      ],
      [
        "It meets every day of the year without a break.",
        "It takes breaks like the House.",
      ],
      [
        "Its debates may never be brought to an end.",
        "Debate can be ended with 60 votes.",
      ],
    ],
    "D",
    "Two thirds of the senators stay on after each election.",
    "Determine how many members could be new after one election.",
  ),
  question(
    "two-houses",
    3,
    "medium",
    "Which of the following conclusions do the data support?",
    [
      [
        "A voter in Large has more influence in the Senate than a voter in Small.",
        "Two senators for 30 million people means less for each person.",
      ],
      [
        "All three of the states have the same amount of influence in the House.",
        "They have 40, 8, and 1 seats.",
      ],
      ["A resident of Small has more senators per person than one of Large.", null],
      [
        "Middle has more seats in Congress as a whole than Large does.",
        "It has 10, and Large has 42.",
      ],
    ],
    "A",
    "Both states have two senators, but Small shares them among far fewer people.",
    "Divide the seats by the people.",
    seats,
  ),
  question(
    "two-houses",
    1,
    "medium",
    "Which feature of the House is most likely to make its members pay close attention to public opinion?",
    [
      ["Its members can be of any age.", "They must be at least 25."],
      ["Its members face election every two years.", null],
      ["Its members approve treaties.", "The Senate does."],
      ["Its members are chosen by the governors of the states.", "Voters choose them."],
    ],
    "A",
    "A representative who ignores voters will soon hear from them.",
    "Consider how often voters have a say.",
  ),
  question(
    "powers",
    1,
    "medium",
    "Congress sets up a national bank, although the Constitution does not mention one. On what does it rely?",
    [
      ["The power to declare war", "This has no direct link to a bank."],
      ["The Tenth Amendment", "This reserves powers to the states."],
      ["The power to impeach officials and judges", "This concerns removing officials."],
      ["The necessary and proper clause", null],
    ],
    "B",
    "A bank helps Congress to tax, borrow, and coin money. McCulloch v. Maryland (1819) upheld this idea.",
    "Determine which part of Article I gives powers that are not listed.",
  ),
  question(
    "powers",
    1,
    "hard",
    "The House impeaches a federal judge by a vote of 230 to 205. What happens next?",
    [
      ["The judge is removed from office at once.", "Impeachment is only a charge."],
      [
        "The Supreme Court decides if the judge is guilty.",
        "The Constitution gives the trial to the Senate.",
      ],
      ["The Senate holds a trial, and removal needs a two-thirds vote.", null],
      [
        "The president decides whether to sign the impeachment.",
        "The president has no role in it.",
      ],
    ],
    "A",
    "The House charges, and the Senate judges.",
    "Two steps, two chambers, two different votes.",
  ),
  question(
    "two-houses",
    5,
    "hard",
    "Which of the following claims about the design of Congress could best be supported by Federalist No. 51?",
    [
      [
        "Two chambers with different rules make it harder for one group to control lawmaking.",
        null,
      ],
      [
        "One chamber would be better, because laws could be passed with much less delay.",
        "Madison wanted the legislature divided.",
      ],
      [
        "The Senate should be able to pass laws without the agreement of the House.",
        "Both must agree.",
      ],
      [
        "Members of Congress should be chosen for life so that they are free from voters.",
        "He did not argue for this.",
      ],
    ],
    "B",
    "Madison argued that because the legislature is the strongest branch in a republic, it should be split into parts with little in common.",
    "Recall his main idea: divide power so that it checks itself.",
  ),
]);
