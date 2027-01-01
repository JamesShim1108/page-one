import { bank as build, question, stimulus, table } from "../../../kit.js";

const grants = stimulus(
  table(
    "National grants to one state, in millions of dollars (data made up for practice)",
    ["Year", "Categorical grants", "Block grants"],
    [
      ["1", "80", "20"],
      ["2", "70", "40"],
      ["3", "55", "60"],
      ["4", "45", "85"],
    ],
  ),
);

export const bank = build("1.7", [
  question(
    "kinds-of-power",
    1,
    "easy",
    "The Constitution does not mention driver’s licenses, so the states issue them. What type of power is this?",
    [
      ["Enumerated", "These powers are listed in the Constitution."],
      ["Reserved", null],
      ["Implied", "These powers belong to the national government."],
      ["Concurrent", "The national government does not issue driver’s licenses."],
    ],
    "D",
    "The Tenth Amendment leaves to the states the powers that are not given to the nation.",
    "“Not mentioned” points to the Tenth Amendment.",
  ),
  question(
    "money",
    1,
    "easy",
    "Which type of national aid gives a state the most freedom among these choices?",
    [
      ["A categorical grant", "This is for one narrow purpose and has rules."],
      ["An unfunded mandate", "This is a requirement with no money."],
      ["A block grant", null],
      ["A funded mandate", "This is still a requirement."],
    ],
    "A",
    "The state decides how to spend a block grant within a broad area.",
    "Count the strings. Fewer strings mean more freedom.",
  ),
  question(
    "kinds-of-power",
    1,
    "easy",
    "Which is a concurrent power?",
    [
      ["Collecting taxes", null],
      ["Declaring war", "Only Congress may declare war."],
      ["Coining money", "Only the national government may coin money."],
      ["Creating city governments", "This is a power of the states."],
    ],
    "C",
    "Both the national government and the states collect taxes.",
    "Concurrent means at the same time. Ask if both levels do it.",
  ),
  question(
    "money",
    3,
    "medium",
    "Which of the following conclusions do the data best support?",
    [
      [
        "The national government gave the state less money each year.",
        "The totals are 100, 110, 115, and 130.",
      ],
      [
        "The state asked for the change in the types of grants.",
        "The table does not say who wanted the change.",
      ],
      [
        "Categorical grants were larger than block grants in every year.",
        "Block grants were larger in years 3 and 4.",
      ],
      ["The state gained more freedom over how to spend national money.", null],
    ],
    "B",
    "Block grants grew from 20 to 85 while categorical grants fell, and block grants have fewer rules.",
    "Use what you know about each type of grant to explain the trend.",
    grants,
  ),
  question(
    "money",
    1,
    "medium",
    "Congress says that states must raise the drinking age to 21 or lose part of their highway money. Why did Congress use this method?",
    [
      [
        "The Constitution bans states from setting any drinking age.",
        "Setting a drinking age is something that states do.",
      ],
      [
        "Setting a drinking age is a power left to the states, so Congress used money to influence them.",
        null,
      ],
      [
        "The Tenth Amendment requires Congress to pay for every state law.",
        "It does not say this.",
      ],
      [
        "States had asked Congress to take over their highways.",
        "This is not why the condition was attached.",
      ],
    ],
    "C",
    "Conditions on aid let Congress shape policy where it does not command directly.",
    "Determine who holds the power, and what Congress can offer or take away.",
  ),
  question(
    "federalist-39",
    4,
    "medium",
    "What is Madison’s main point in Federalist No. 39?",
    [
      ["The new system is partly national and partly federal.", null],
      ["The new system gives all power to the states.", "He describes a mixture."],
      [
        "The new system ends the states as separate governments.",
        "This is what opponents feared, and he argues against it.",
      ],
      ["The new system is a pure democracy.", "He calls it a republic."],
    ],
    "C",
    "He calls it “a composition of both.”",
    "He is answering critics who said that the plan was completely national.",
  ),
  question(
    "kinds-of-power",
    1,
    "hard",
    "Congress has the listed power to raise and support armies. It passes a law that creates a military college. Which type of power best describes the law?",
    [
      [
        "Reserved, because colleges are usually run by states",
        "The purpose is to support the army, which is a national power.",
      ],
      [
        "Concurrent, because states also run colleges",
        "This college carries out a power that only the nation has.",
      ],
      [
        "Enumerated, because the Constitution lists military colleges",
        "The Constitution does not mention them.",
      ],
      ["Implied, because the college helps to carry out a listed power", null],
    ],
    "C",
    "The Necessary and Proper Clause lets Congress use means that are not listed to reach ends that are.",
    "Find the listed power first. Then ask if the law is a tool for using it.",
  ),
  question(
    "money",
    5,
    "hard",
    "A governor says, “This program is supposed to help us, but it takes away our choices.” Which program is the governor most likely describing?",
    [
      [
        "Revenue sharing that can be used for any purpose",
        "This leaves the choices with the state.",
      ],
      ["A block grant for community development", "This gives the state broad choice."],
      ["A categorical grant that pays only for one type of reading test", null],
      [
        "A state tax that pays for local parks",
        "This does not come from the national government.",
      ],
    ],
    "B",
    "The money helps, but the state must use it in one narrow way.",
    "The complaint has two parts: it is aid, and it has strings.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "federalist-39",
    4,
    "hard",
    "In Federalist No. 39, which part of the new government does Madison treat as national?",
    [
      [
        "The ratification of the Constitution, because each state votes by itself",
        "Madison calls this federal, because the states act separately.",
      ],
      [
        "The state governments, because they act on the people directly",
        "These are not part of the national government.",
      ],
      [
        "The Senate, because each state has equal votes",
        "Madison calls this part federal, because it represents the states as equals.",
      ],
      ["The House, because the people elect it by population", null],
    ],
    "C",
    "For Madison, “national” means that the government rests on the people directly. The House does.",
    "National: the people. Federal: the states as members.",
    { bookOnly: true },
  ),
]);
