import { bank as build, question, quote } from "../../../kit.js";

const hamilton = quote(
  "Decision, activity, secrecy, and despatch will generally characterize the proceedings of one man in a much more eminent degree than the proceedings of any greater number.",
  "Alexander Hamilton, Federalist No. 70 (1788)",
);

export const bank = build("2.6", [
  question(
    "federalist-70",
    4,
    "easy",
    "What is the main argument of Federalist No. 70?",
    [
      ["The nation should have one strong president.", null],
      [
        "The nation should have several presidents who share power.",
        "Hamilton argued against this.",
      ],
      [
        "The courts should be the most powerful branch.",
        "This is not the subject of No. 70.",
      ],
      [
        "The states should enforce national laws.",
        "Hamilton wanted a strong national executive.",
      ],
    ],
    "B",
    "He thought that one person could act with energy and be held responsible.",
    "Remember the key word: energy.",
  ),
  question(
    "push-back",
    1,
    "easy",
    "What does the Twenty-Second Amendment do?",
    [
      ["It lets the president veto part of a bill.", "No amendment does this."],
      ["It gives Congress the power to tax incomes.", "This is the Sixteenth Amendment."],
      ["It has voters choose their senators.", "This is the Seventeenth Amendment."],
      ["It limits presidents to two elected terms.", null],
    ],
    "C",
    "It was added after Franklin Roosevelt had won four elections.",
    "Consider which president’s career led to it.",
  ),
  question(
    "two-views",
    1,
    "easy",
    "Which of the following statements fits a limited view of presidential power?",
    [
      [
        "A president may do anything that the Constitution does not forbid.",
        "This is the expansive view.",
      ],
      [
        "A president may ignore a law in a crisis.",
        "This is an extreme form of the expansive view.",
      ],
      ["A president may do only what the Constitution or a law allows.", null],
      [
        "A president may decide which powers the office should have.",
        "This gives the president great freedom.",
      ],
    ],
    "A",
    "The power must be given before it can be used.",
    "One view asks where it is allowed. The other asks where it is forbidden.",
  ),
  question(
    "federalist-70",
    4,
    "medium",
    "In the quotation, “despatch” means speed. How does the passage support a single executive?",
    [
      [
        "It says that groups are more honest than one person is.",
        "Honesty is not mentioned.",
      ],
      ["It says that one person can act faster and more secretly than a group.", null],
      [
        "It says that one person is less likely to make a mistake.",
        "He writes of speed and secrecy rather than of being right.",
      ],
      [
        "It says that the people would prefer to have a king instead of a president.",
        "He argued that a president is not a king.",
      ],
    ],
    "C",
    "“Decision, activity, secrecy, and despatch” are found more in “one man” than in “any greater number.”",
    "List the four qualities, and ask who has more of them.",
    hamilton,
  ),
  question(
    "federalist-70",
    4,
    "medium",
    "Which situation would Hamilton most likely use to support the point in the quotation?",
    [
      ["The nation is attacked and must respond within hours.", null],
      [
        "Congress is debating how to pay for new schools.",
        "This does not call for speed or secrecy.",
      ],
      [
        "The states disagree about a line on a map.",
        "This is a matter for courts or Congress.",
      ],
      [
        "Voters are choosing members of the House.",
        "This is unrelated to the executive.",
      ],
    ],
    "B",
    "Defense needs quick and secret decisions.",
    "Where would “secrecy and despatch” matter most?",
    hamilton,
  ),
  question(
    "two-views",
    1,
    "medium",
    "Which pattern best describes the growth of presidential power?",
    [
      [
        "It has grown at the same steady rate each year since 1789.",
        "It has grown in bursts.",
      ],
      [
        "It has shrunk each time that the nation has gone to war.",
        "Wars have usually expanded it.",
      ],
      [
        "It has never been challenged by Congress or by the courts.",
        "Both have pushed back.",
      ],
      ["It has often grown during wars and other emergencies.", null],
    ],
    "A",
    "The Civil War, the Great Depression, and the attacks of 2001 all led to wider claims of power.",
    "Consider the presidents who are linked with a crisis.",
  ),
  question(
    "push-back",
    1,
    "hard",
    "In 1952, the Supreme Court ruled that President Truman could not take over steel mills without a law. Which idea does this illustrate?",
    [
      ["The Court may command the armed forces in a war.", "It has no such power."],
      ["The president may never act on the economy.", "The ruling did not go this far."],
      ["Judicial review can limit a president’s claims of power.", null],
      [
        "Congress must approve each decision of the Supreme Court.",
        "The Court’s decisions need no approval.",
      ],
    ],
    "B",
    "The Court decided that need alone did not give the president the power.",
    "Name the branch that acted and the tool that it used.",
  ),
  question(
    "push-back",
    5,
    "hard",
    "Which line of reasoning best uses both Federalist No. 70 and Federalist No. 51?",
    [
      [
        "No. 70 and No. 51 both say that the president should have no checks at all.",
        "Neither says this.",
      ],
      [
        "The president needs energy to act, and the other branches need the means to resist.",
        null,
      ],
      [
        "No. 70 calls for a weak president, and No. 51 calls for a strong one.",
        "No. 70 calls for a strong one, and No. 51 concerns checks.",
      ],
      [
        "No. 51 was written to prove that No. 70 was mistaken about the executive.",
        "Both supported the Constitution.",
      ],
    ],
    "C",
    "Hamilton explains why the office should be strong, and Madison explains how strength is kept in bounds.",
    "Identify a sentence that makes the two fit together.",
  ),
]);
