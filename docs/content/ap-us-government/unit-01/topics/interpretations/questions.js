import { bank as build, question } from "../../../kit.js";

export const bank = build("1.8", [
  question(
    "mcculloch",
    2,
    "easy",
    "What did the Supreme Court decide in McCulloch v. Maryland (1819)?",
    [
      ["Congress could create a national bank, and Maryland could not tax it.", null],
      [
        "Congress could not create a national bank, because the Constitution does not list banks.",
        "The Court found an implied power.",
      ],
      [
        "Maryland could tax the bank, because states have reserved powers.",
        "The Court said that a state may not tax the national government’s bank.",
      ],
      [
        "Maryland could close the bank, but it could not tax it.",
        "States could not interfere with the bank at all.",
      ],
    ],
    "C",
    "The Court answered both questions in favor of the national government.",
    "There are two questions in the case. Get the answer to each.",
  ),
  question(
    "lopez",
    2,
    "easy",
    "Which clause was at the center of United States v. Lopez (1995)?",
    [
      ["The Supremacy Clause", "This clause was used in McCulloch."],
      ["The Necessary and Proper Clause", "This clause was used in McCulloch."],
      ["The Establishment Clause", "This clause concerns religion."],
      ["The Commerce Clause", null],
    ],
    "B",
    "Congress had claimed that guns near schools affected trade among the states.",
    "Lopez corresponds to Commerce. McCulloch goes with the other two.",
  ),
  question(
    "four-clauses",
    1,
    "easy",
    "A state law conflicts with a valid national law. Which clause says that the national law wins?",
    [
      ["The Commerce Clause", "This gives Congress power over trade."],
      ["The Supremacy Clause", null],
      ["The Equal Protection Clause", "This limits how states treat people."],
      ["The Tenth Amendment", "This reserves powers to the states."],
    ],
    "A",
    "It makes the Constitution and valid national laws the supreme law of the land.",
    "The word “conflicts” is your clue.",
  ),
  question(
    "mcculloch",
    2,
    "medium",
    "How did the Court in McCulloch explain that Congress could create a bank, though the Constitution does not mention one?",
    [
      [
        "A bank is a type of trade among the states.",
        "The Court did not rest its decision on the Commerce Clause.",
      ],
      ["The states had given Congress permission.", "Maryland opposed the bank."],
      ["A bank is a useful means of using listed powers.", null],
      ["The Bill of Rights gives Congress the power to form companies.", "It does not."],
    ],
    "A",
    "The Necessary and Proper Clause allows means that help Congress to use its listed powers.",
    "Identify the link from an unlisted means to a listed end.",
  ),
  question(
    "lopez",
    2,
    "medium",
    "Why did the Court strike down the law in Lopez?",
    [
      ["Having a gun near a school is not an economic activity.", null],
      [
        "The Second Amendment protects guns in every place.",
        "The case was decided on the Commerce Clause.",
      ],
      [
        "Congress may not make any laws that have to do with schools.",
        "The Court did not say this. The trouble was the power that Congress relied on.",
      ],
      [
        "The state of Texas had not agreed to the law.",
        "States do not have to agree to a national law.",
      ],
    ],
    "B",
    "The Court found that the law had gone past what the Commerce Clause allows.",
    "The question was where the power came from, not whether guns near schools are a good idea.",
  ),
  question(
    "lopez",
    2,
    "medium",
    "How do McCulloch and Lopez differ in their effect on federalism?",
    [
      ["Both expanded the power of the states.", "McCulloch expanded national power."],
      [
        "Both expanded the power of the national government.",
        "Lopez put a limit on national power.",
      ],
      [
        "McCulloch limited national power, and Lopez expanded it.",
        "This reverses the two.",
      ],
      ["McCulloch expanded national power, and Lopez limited it.", null],
    ],
    "C",
    "Implied powers grew in 1819, and the reach of the Commerce Clause was cut back in 1995.",
    "The balance does not move in one direction only.",
  ),
  question(
    "four-clauses",
    2,
    "hard",
    "In Gibbons v. Ogden (1824), New York had given one company the only right to run steamboats between New York and New Jersey. A national license allowed a rival to run on the same route. Which required case would best help to explain why New York lost?",
    [
      [
        "Lopez, because both cases put limits on what Congress may regulate",
        "In Gibbons, the Court read national power broadly.",
      ],
      ["McCulloch, because a state may not get in the way of valid national law", null],
      [
        "Lopez, because neither case had to do with trade",
        "Steamboats between two states are trade.",
      ],
      [
        "McCulloch, because both cases were about creating a bank",
        "Gibbons was about steamboats.",
      ],
    ],
    "A",
    "In both cases, national law was supreme over a state action that conflicted with it.",
    "Find the principle that they share. Here, it is supremacy.",
  ),
  question(
    "four-clauses",
    5,
    "hard",
    "Which of the following claims about federalism does the evidence from both McCulloch and Lopez support?",
    [
      [
        "The Tenth Amendment has no effect on national power.",
        "Lopez shows that some matters are left to the states.",
      ],
      [
        "The Constitution fixed the balance of power once and for all in 1789.",
        "The two cases moved it in different directions.",
      ],
      [
        "The balance of power depends partly on how the Court reads the Constitution.",
        null,
      ],
      [
        "The national government always wins against a state.",
        "The national law was struck down in Lopez.",
      ],
    ],
    "A",
    "The same document led to one decision that expanded national power and one that limited it.",
    "A good claim must fit both cases rather than just one.",
  ),
]);
