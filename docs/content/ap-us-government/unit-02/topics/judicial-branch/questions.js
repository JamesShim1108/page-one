import { bank as build, question, quote } from "../../../kit.js";

const hamilton = quote(
  "The complete independence of the courts of justice is peculiarly essential in a limited Constitution.",
  "Alexander Hamilton, Federalist No. 78 (1788)",
);

export const bank = build("2.8", [
  question(
    "marbury",
    2,
    "easy",
    "Which power did the Supreme Court claim in Marbury v. Madison?",
    [
      ["The power to write new laws", "Congress writes laws."],
      ["The power to command federal marshals", "The executive branch enforces rulings."],
      ["The power to strike down laws that break the Constitution", null],
      [
        "The power to choose its own members",
        "The president names them, and the Senate confirms them.",
      ],
    ],
    "B",
    "This is judicial review.",
    "Remember what the Court did to an act of Congress.",
  ),
  question(
    "federalist-78",
    4,
    "easy",
    "In Federalist No. 78, what did Hamilton mean when he said that the judiciary has no influence over “the sword or the purse”?",
    [
      ["It controls neither the military nor public money.", null],
      [
        "Its judges may not own weapons or carry money.",
        "The words are figures of speech.",
      ],
      ["It may not hear cases about war or about taxes.", "It can hear both."],
      [
        "Its judges are paid less than soldiers are.",
        "Pay is not the point of the phrase.",
      ],
    ],
    "B",
    "The president commands the armed forces, and Congress controls spending.",
    "Match each word to the branch that holds it.",
  ),
  question(
    "courts",
    1,
    "easy",
    "Where do most federal cases begin?",
    [
      ["In the Supreme Court", "It hears very few cases first."],
      ["In a court of appeals", "These review decisions that have been made."],
      ["In a committee of the Senate", "Congress does not hold ordinary trials."],
      ["In a district court", null],
    ],
    "B",
    "District courts have original jurisdiction over most federal cases.",
    "Start at the bottom of the pyramid.",
  ),
  question(
    "federalist-78",
    4,
    "medium",
    "Which feature of the federal courts best protects the “independence” that Hamilton describes?",
    [
      [
        "Judges are elected by voters every six years.",
        "Federal judges are not elected.",
      ],
      ["Judges hold office for life during good behavior.", null],
      ["Judges must have worked as lawyers in Congress.", "There is no such rule."],
      [
        "Judges can be replaced by a new president.",
        "This would destroy their independence.",
      ],
    ],
    "D",
    "A judge who cannot be fired for a ruling is free to follow the law.",
    "Determine what would make a judge afraid, and what removes that fear.",
    hamilton,
  ),
  question(
    "federalist-78",
    4,
    "medium",
    "Why would a “limited Constitution” need independent courts?",
    [
      ["Courts can keep the other branches within their limits.", null],
      [
        "Courts can raise the money that the nation needs.",
        "They have no power over money.",
      ],
      [
        "Courts can choose the president if an election fails.",
        "The House does this under the Constitution.",
      ],
      [
        "Courts can add new limits to the text whenever they wish.",
        "Only an amendment changes the text.",
      ],
    ],
    "D",
    "Limits mean little if no one can say when they have been crossed. Hamilton thought that this was the responsibility of judges.",
    "A “limited” constitution says what a government may not do. Who decides when it has done so?",
    hamilton,
  ),
  question(
    "marbury",
    1,
    "medium",
    "Which of the following statements about judicial review is correct?",
    [
      [
        "It is listed among the powers of the courts in Article III.",
        "The Constitution does not mention it.",
      ],
      [
        "It allows the Court to review only laws that are passed by states.",
        "It also covers acts of Congress and of the president.",
      ],
      [
        "It requires a request from the president before it can be used.",
        "It arises in cases that people bring.",
      ],
      ["It was established by the Supreme Court in a case.", null],
    ],
    "A",
    "Marshall reasoned that it follows from the Constitution, but the text does not say it.",
    "Where did the power come from: the text, or a ruling?",
  ),
  question(
    "courts",
    1,
    "hard",
    "The Supreme Court declines to hear an appeal. What is the result?",
    [
      [
        "The law in the case is declared constitutional across the nation.",
        "The Court has not ruled on it.",
      ],
      [
        "The case returns to Congress for a final vote.",
        "Congress does not decide cases.",
      ],
      ["The decision of the lower court stands.", null],
      ["The case must be heard again by a new jury.", "Nothing requires a new trial."],
    ],
    "A",
    "Refusing a case is not a ruling on it. It only leaves things as they are.",
    "Determine who spoke last.",
  ),
  question(
    "marbury",
    5,
    "hard",
    "Which argument could a critic of judicial review make with evidence from the Constitution?",
    [
      [
        "The Constitution says that judges must be elected, but they are not.",
        "It says that they are appointed.",
      ],
      ["The Constitution never says that courts may strike down laws.", null],
      [
        "The Constitution says that Congress may overrule any decision of a court.",
        "It does not say this.",
      ],
      [
        "The Constitution was written after Marbury v. Madison was decided.",
        "It was written 16 years before.",
      ],
    ],
    "C",
    "A critic can say that unelected judges claimed a power that the text does not give them.",
    "Identify a claim that is both true and useful to a critic.",
  ),
]);
