import { bank as build, question, quote } from "../../../kit.js";

const declaration = quote(
  "… Governments are instituted among Men, deriving their just powers from the consent of the governed …",
  "Declaration of Independence, 1776",
);
const gettysburg = quote(
  "… that government of the people, by the people, for the people, shall not perish from the earth.",
  "Abraham Lincoln, Gettysburg Address, 1863",
);

export const bank = build("1.1", [
  question(
    "four-ideals",
    1,
    "easy",
    "Which ideal says that people are born with certain rights that government does not give them?",
    [
      ["Popular sovereignty", "This concerns where a government’s power comes from."],
      ["Limited government", "This concerns what a government may do."],
      ["Social contract", "This concerns an agreement to form a government."],
      ["Natural rights", null],
    ],
    "C",
    "Natural rights exist before any government does.",
    "The social contract comes later, when people form a government to protect their rights.",
  ),
  question(
    "four-ideals",
    4,
    "easy",
    "Which ideal does the quotation express most directly?",
    [
      ["Popular sovereignty", null],
      [
        "Natural rights",
        "The words are about where government gets power rather than about rights from birth.",
      ],
      ["Separation of powers", "The words do not mention branches."],
      ["Federalism", "The words do not mention states and a national government."],
    ],
    "B",
    "“Consent of the governed” means that power comes from the people.",
    "The same document states natural rights elsewhere. Read these exact words.",
    declaration,
  ),
  question(
    "limiting-power",
    1,
    "easy",
    "Which device limits government by dividing power between the national government and the states?",
    [
      ["Checks and balances", "This works among the three branches."],
      ["Republicanism", "This concerns electing representatives."],
      ["Federalism", null],
      ["Judicial review", "This is a power of the courts."],
    ],
    "A",
    "Federalism divides power between two levels of government.",
    "Separation of powers and checks and balances work among branches at one level.",
  ),
  question(
    "three-documents",
    4,
    "medium",
    "How does the quotation connect to the Declaration of Independence?",
    [
      [
        "It rejects the idea that all people are created equal.",
        "Lincoln opens the speech by repeating that idea.",
      ],
      ["It renews the claim that government’s power comes from the people.", null],
      [
        "It argues that states may leave the Union when they choose.",
        "Lincoln was arguing for the Union to survive.",
      ],
      [
        "It calls for power to be moved from the people to the president.",
        "The words put the people at the center.",
      ],
    ],
    "D",
    "“Of the people, by the people, for the people” restates popular sovereignty.",
    "Consider the word that is repeated three times.",
    gettysburg,
  ),
  question(
    "three-documents",
    1,
    "medium",
    "Which of the following statements correctly compares the Declaration of Independence and the Constitution?",
    [
      [
        "The Declaration created three branches, and the Constitution justified independence.",
        "This reverses the two documents.",
      ],
      [
        "Both documents created governments, but only the Declaration has been amended.",
        "The Declaration created no government, and the Constitution is the one with amendments.",
      ],
      [
        "Both documents are laws that courts can enforce against the states.",
        "The Declaration is not law.",
      ],
      [
        "The Declaration justified independence, and the Constitution set up a government.",
        null,
      ],
    ],
    "A",
    "The Declaration gives reasons and ideals. The Constitution gives a structure.",
    "Determine what each one does: explain, or build.",
  ),
  question(
    "four-ideals",
    1,
    "medium",
    "A town’s residents agree to pay taxes and follow building rules. In return, the town provides fire protection and safe streets. Which ideal does this illustrate?",
    [
      ["Social contract", null],
      [
        "Natural rights",
        "Fire protection is a service rather than a right that people are born with.",
      ],
      ["Judicial review", "No court is involved."],
      ["Bicameralism", "This is a legislature with two houses."],
    ],
    "B",
    "People accept some limits, and government protects them in return.",
    "Identify a trade. The social contract always has two sides.",
  ),
  question(
    "limiting-power",
    1,
    "hard",
    "A president orders a new tax without any action by Congress, and a court blocks it. Which pair of ideas best explains the court’s action?",
    [
      [
        "Popular sovereignty and federalism",
        "No state is involved, and the voters did not act.",
      ],
      ["Limited government and separation of powers", null],
      [
        "Natural rights and republicanism",
        "The issue is which branch may tax, not rights or elections.",
      ],
      [
        "Social contract and direct democracy",
        "The people did not vote on the tax themselves.",
      ],
    ],
    "A",
    "Only Congress has the power to tax, so the president went past the limits on that office.",
    "Determine who holds the power to tax, and what happens when another branch uses it.",
  ),
  question(
    "three-documents",
    5,
    "hard",
    "A student claims, “The Constitution was meant to limit government.” Which evidence best supports the claim?",
    [
      [
        "The Declaration of Independence lists complaints against the king.",
        "This concerns Britain and is from another document.",
      ],
      [
        "The Constitution begins with the words “We the People.”",
        "These words show who holds power more than how it is limited.",
      ],
      [
        "The Constitution lets Congress override a veto and lets the Senate reject appointees.",
        null,
      ],
      [
        "The Gettysburg Address honors soldiers who died in the Civil War.",
        "This does not show what the Constitution was meant to do.",
      ],
    ],
    "B",
    "Both powers are checks on the president, and checks are a way to limit power.",
    "Good evidence comes from the right document and shows a limit at work.",
  ),
]);
