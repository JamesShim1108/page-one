import { bank as build, question, stimulus, table } from "../../../kit.js";

const adoption = stimulus(
  table(
    "Number of states with a certain bicycle-safety law (data made up for practice)",
    ["Year", "States with the law"],
    [
      ["2005", "1"],
      ["2010", "6"],
      ["2015", "17"],
      ["2020", "31"],
    ],
  ),
);

export const bank = build("1.9", [
  question(
    "many-doors",
    1,
    "easy",
    "What is an access point?",
    [
      ["A law that gives everyone the same rights", "This describes equal protection."],
      ["A place in government where people can try to influence policy", null],
      [
        "A grant that the states can spend on any purpose they choose",
        "This describes a block grant.",
      ],
      [
        "A power that belongs only to the national government and not to states",
        "This describes an exclusive power.",
      ],
    ],
    "A",
    "Courts, agencies, legislatures, and city councils are all access points.",
    "Think of it as a door that people can knock on.",
  ),
  question(
    "limits-on-washington",
    1,
    "easy",
    "States are sometimes called “laboratories of democracy.” What does this mean?",
    [
      ["States can try policies that other states may copy or avoid.", null],
      [
        "States must test each national law before it takes effect.",
        "National laws do not wait for a test by the states.",
      ],
      [
        "States run the science programs of the national government.",
        "The phrase is about policy and not about science.",
      ],
      [
        "States have the same policies, so that results can be compared.",
        "The value comes from differences among them.",
      ],
    ],
    "D",
    "Federalism lets 50 states try 50 different answers.",
    "A laboratory is a place for trying things out.",
  ),
  question(
    "many-doors",
    1,
    "easy",
    "A group loses a vote in Congress and then persuades a state to pass a similar law. Which principle makes this possible?",
    [
      ["Judicial review", "No court is involved."],
      ["Popular vote", "The group persuaded lawmakers and did not win an election."],
      ["Bicameralism", "This is about two houses in one legislature."],
      ["Federalism", null],
    ],
    "C",
    "States have their own power to make policy.",
    "The group moved from one level of government to another.",
  ),
  question(
    "limits-on-washington",
    3,
    "medium",
    "Which explanation best fits the trend in the table?",
    [
      [
        "Congress required every state to pass the law in 2005.",
        "Only one state had the law in 2005, and 19 still did not in 2020.",
      ],
      ["States learned from one another, and the law spread.", null],
      [
        "The Supreme Court struck down the law in most states.",
        "The number of states grew.",
      ],
      ["States that adopted the law later repealed it.", "The number never went down."],
    ],
    "A",
    "A slow rise from 1 to 31 fits a policy that spreads from state to state.",
    "A national requirement would show a sudden jump to 50.",
    adoption,
  ),
  question(
    "limits-on-washington",
    1,
    "medium",
    "Congress passes a health program that states must help to run. Some states carry it out quickly, and others move slowly. What does this show about federalism?",
    [
      ["Results of a national policy can differ from state to state.", null],
      [
        "Congress has no power to pass laws about health.",
        "Congress did pass the program.",
      ],
      [
        "States can cancel national laws that they do not like.",
        "Slowness is not a power to cancel.",
      ],
      [
        "The courts must approve each state’s plan.",
        "Nothing in the story involves a court.",
      ],
    ],
    "C",
    "When states carry out a national policy, their choices affect the results.",
    "Carrying out a law slowly and canceling it are different things.",
  ),
  question(
    "explain-it",
    1,
    "medium",
    "After a flood, national aid did not arrive until the governor asked for it. A student writes, “This is an example of federalism.” What would turn this into a full explanation?",
    [
      [
        "Adding the year in which the flood happened",
        "A date does not link the principle to the event.",
      ],
      ["Adding a definition of the word flood", "The reader does not need this."],
      ["Adding that divided power made the nation wait for the state", null],
      [
        "Adding that the governor belonged to a different party than the president",
        "This is not in the story and does not explain federalism.",
      ],
    ],
    "B",
    "An explanation names the principle and shows how it led to the delay.",
    "Naming a principle identifies it. Showing how it works explains it.",
  ),
  question(
    "many-doors",
    5,
    "hard",
    "Which evidence best supports the claim that divided power slows down national policy?",
    [
      [
        "A state builds a new highway with money that it raised itself.",
        "No national policy is slowed here.",
      ],
      [
        "Voters in one city elect a new mayor.",
        "This has nothing to do with national policy.",
      ],
      [
        "A president gives a speech that supports a bill.",
        "A speech does not show delay.",
      ],
      ["Opponents of a new rule challenge it in court for three years.", null],
    ],
    "C",
    "The courts are a second door, and opponents used it to delay the rule.",
    "Look for a second part of government that stands in the way of the first.",
  ),
  question(
    "many-doors",
    5,
    "hard",
    "Which statement gives the strongest counterargument to the claim that many access points are good for democracy?",
    [
      [
        "Access points let small groups have a voice in some places.",
        "This supports the claim.",
      ],
      [
        "Access points exist at both the national level and the state level, and in cities.",
        "This is a fact and not an argument against the claim.",
      ],
      [
        "Groups with more money can use every door, so they may gain more influence than others.",
        null,
      ],
      [
        "Access points were created by the Constitution’s division of power.",
        "This says where they come from and not whether they are good.",
      ],
    ],
    "A",
    "It gives a reason that many access points could make influence less equal.",
    "A counterargument has to push against the claim and give a reason.",
  ),
]);
