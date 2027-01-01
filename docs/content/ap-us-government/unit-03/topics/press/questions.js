import { bank as build, question, quote } from "../../../kit.js";

const blackTimes = quote(
  "The press was to serve the governed, not the governors.",
  "Justice Hugo Black, concurring, New York Times Co. v. United States (1971)",
);

export const bank = build("3.4", [
  question(
    "prior-restraint",
    1,
    "easy",
    "What is prior restraint?",
    [
      [
        "A lawsuit over a false story that has been printed",
        "This comes after publication.",
      ],
      ["A government order that stops publication", null],
      [
        "A promise by editors to check every fact",
        "This is good practice rather than an act of government.",
      ],
      ["A law that lets reporters hide their sources", "This is a shield law."],
    ],
    "A",
    "“Prior” means before. The government acts before the public can read the story.",
    "What does “prior” mean?",
  ),
  question(
    "pentagon-papers",
    2,
    "easy",
    "What did the Court decide in New York Times Co. v. United States?",
    [
      ["The newspapers could print the Pentagon Papers.", null],
      [
        "The newspapers had to pay for libel.",
        "No one claimed that the papers were false.",
      ],
      [
        "The government could stop the papers until the war was over.",
        "The Court refused to stop them.",
      ],
      ["Reporters must always reveal their sources.", "This was not the question."],
    ],
    "C",
    "The government had not met its “heavy burden.”",
    "Who won, the paper or the government?",
  ),
  question(
    "pentagon-papers",
    1,
    "easy",
    "What reason did the government give for stopping the Pentagon Papers?",
    [
      ["Defamation of the president", "The papers were true records."],
      ["Copyright", "The government did not make this claim."],
      ["Obscenity", "The papers were about the history of a war."],
      ["National security", null],
    ],
    "A",
    "The administration said that printing secret documents would harm the nation.",
    "The documents were secret and about a war.",
  ),
  question(
    "pentagon-papers",
    4,
    "medium",
    "Which view of a free press does this quotation express?",
    [
      [
        "The press should help officials to explain their policies.",
        "This would be serving “the governors.”",
      ],
      [
        "The press should be run by the government for the people.",
        "Justice Black wants it to be independent.",
      ],
      ["The press should inform the people and check those in power.", null],
      [
        "The press should report only what everyone agrees is true.",
        "He does not speak of agreement.",
      ],
    ],
    "A",
    "“The governed” are the people. “The governors” are the officials.",
    "Say who “the governed” are.",
    blackTimes,
  ),
  question(
    "still-limits",
    1,
    "medium",
    "A senator sues a website over a story that turned out to be false. What must the senator prove about the website?",
    [
      [
        "That it made an honest mistake about a fact in the story",
        "Honest mistakes about officials are protected.",
      ],
      ["That it knew the story was false or did not care", null],
      [
        "That it did not ask the senator’s permission",
        "The press does not need permission.",
      ],
      ["That it published the story during an election", "The timing does not matter."],
    ],
    "A",
    "This is the “actual malice” rule for public officials.",
    "Officials have a harder case than private people do.",
  ),
  question(
    "prior-restraint",
    1,
    "medium",
    "Why does the Court treat stopping a story as worse than punishing it later?",
    [
      ["Punishing a story later is always unconstitutional.", "Libel can be punished."],
      ["Stopping a story costs the government more money.", "Cost is not the reason."],
      ["The writer of a story has a right to be paid for it.", "Pay is not the issue."],
      ["The public never gets to judge what was kept from it.", null],
    ],
    "A",
    "If a story is printed, people can weigh it. If it is stopped, only the government knows what it said.",
    "Who loses when a story never appears?",
  ),
  question(
    "pentagon-papers",
    2,
    "hard",
    "In a new case, the government asks a judge to prohibit a newspaper from publishing the names of spies who are working overseas now. How could it best distinguish the Pentagon Papers case?",
    [
      [
        "The Pentagon Papers were printed by a newspaper, and so is this story.",
        "This is a similarity.",
      ],
      [
        "The Pentagon Papers dealt with past decisions, and this story would endanger lives at once.",
        null,
      ],
      [
        "The Pentagon Papers were secret, and the names of the spies are secret as well.",
        "This is also a similarity.",
      ],
      [
        "The Pentagon Papers case was decided by a state court, so it does not control this one.",
        "The Supreme Court decided it.",
      ],
    ],
    "C",
    "The Court did not say that prior restraint is never allowed. A direct and immediate harm might meet the burden.",
    "Identify a difference that bears on the harm.",
  ),
  question(
    "still-limits",
    5,
    "hard",
    "Which argument best links freedom of the press to democracy?",
    [
      [
        "Voters can hold officials to account only if they can learn what officials have done.",
        null,
      ],
      [
        "Newspapers employ many people, and so the economy depends on them.",
        "This concerns jobs rather than democracy.",
      ],
      [
        "Reporters are experts, so they should decide which policies are best.",
        "In a democracy, the people and their representatives decide.",
      ],
      [
        "Officials know more than the public does, so they should choose what is printed about them.",
        "This would defeat the purpose of a free press.",
      ],
    ],
    "D",
    "Consent of the governed means little if the governed are kept in the dark.",
    "What does a voter need before an election?",
  ),
]);
