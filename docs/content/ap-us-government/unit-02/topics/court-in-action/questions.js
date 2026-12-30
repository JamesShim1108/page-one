import { bank as build, question, stimulus, table } from "../../../kit.js";

const terms = stimulus(
  table(
    "Justices who left the Supreme Court (rounded averages, from a 2006 study)",
    ["Left the Court", "Average years served"],
    [
      ["1789–1970", "15"],
      ["1971–2005", "26"],
    ],
  ),
);

export const bank = build("2.10", [
  question(
    "tenure",
    1,
    "easy",
    "How does life tenure affect the Supreme Court?",
    [
      ["It makes justices run for office every six years.", "They never run for office."],
      ["It requires justices to retire at 70.", "There is no required age."],
      ["It lets justices make unpopular rulings without losing their jobs.", null],
      [
        "It lets the president dismiss justices who disagree.",
        "Presidents cannot dismiss justices.",
      ],
    ],
    "A",
    "A justice does not depend on voters or on the other branches to keep the seat.",
    "Determine what a judge has to fear after an unpopular ruling.",
  ),
  question(
    "debate",
    1,
    "easy",
    "Who sets the number of justices on the Supreme Court?",
    [
      ["Congress, by law", null],
      ["The justices, by a vote", "They have no such power."],
      ["The president, by an executive order", "It takes a law."],
      ["The Constitution, in Article III", "Article III does not give a number."],
    ],
    "D",
    "The number has changed several times. It has been nine since 1869.",
    "It is not written in the Constitution.",
  ),
  question(
    "legitimacy",
    1,
    "easy",
    "Why does the Supreme Court depend on public trust?",
    [
      ["Its justices are chosen by voters.", "They are appointed."],
      ["Its budget comes from gifts by the public.", "Congress pays for it."],
      ["Its rulings must be approved in an election.", "They need no approval."],
      ["It has no army or police to enforce its rulings.", null],
    ],
    "A",
    "It relies on the other branches and on the public to accept what it decides.",
    "Remember the sword and the purse.",
  ),
  question(
    "debate",
    3,
    "medium",
    "Which of the following claims do the data best support?",
    [
      [
        "Justices were more fair after 1970 than they were before.",
        "Years of service do not measure fairness.",
      ],
      ["Appointments came to shape the Court for longer than before.", null],
      [
        "Congress lengthened the terms of justices by law in about 1970.",
        "The terms have always been for life.",
      ],
      [
        "Justices before 1970 were removed by the Senate.",
        "No justice has ever been removed.",
      ],
    ],
    "C",
    "The average time on the Court rose by about 11 years.",
    "Say what follows from longer service, and no more.",
    terms,
  ),
  question(
    "tenure",
    5,
    "medium",
    "Which of the following statements would a supporter of life tenure most likely make?",
    [
      [
        "Judges should reflect the results of the last election.",
        "This is what life tenure prevents.",
      ],
      [
        "Judges should answer to the president who chose them.",
        "This would end their independence.",
      ],
      ["Judges who fear for their jobs cannot protect unpopular people.", null],
      [
        "Judges should serve for a short time and then return to Congress.",
        "This is an argument against life tenure.",
      ],
    ],
    "A",
    "Rights matter most to those whom the majority does not like.",
    "Consider whom an independent judge can defend.",
  ),
  question(
    "debate",
    1,
    "medium",
    "Why do Senate fights over Supreme Court nominees tend to be harder than fights over Cabinet nominees?",
    [
      ["Cabinet members do not need to be confirmed.", "They do."],
      ["A justice may serve for decades after the president is gone.", null],
      [
        "The Senate has more time to spare for Court nominees.",
        "Time is not the reason.",
      ],
      ["The House also has to approve Supreme Court nominees.", "Only the Senate votes."],
    ],
    "A",
    "The stakes are higher when the choice cannot be undone at the next election.",
    "Compare how long each one stays.",
  ),
  question(
    "debate",
    1,
    "hard",
    "Congress passes a law that ends each justice’s service after 18 years. What is the strongest constitutional argument against it?",
    [
      [
        "Article I gives Congress no power to pass any laws about courts.",
        "Congress creates lower courts and sets the Court’s size.",
      ],
      [
        "The Tenth Amendment gives the states the power to choose justices.",
        "The president chooses them.",
      ],
      [
        "The First Amendment protects the opinions of the justices.",
        "This does not concern how long they serve.",
      ],
      ["Article III says that judges serve “during good behaviour.”", null],
    ],
    "A",
    "Those words have been read to mean life tenure, so many believe that a change would take an amendment.",
    "Identify the text that deals with how long judges serve.",
  ),
  question(
    "legitimacy",
    4,
    "hard",
    "A justice urges the others to decide a case on narrow grounds instead of settling a bitter national question at once. Which goal best explains this?",
    [
      ["To protect the Court’s legitimacy", null],
      ["To win the next election", "Justices do not run for office."],
      [
        "To take power from the lower courts",
        "A narrow ruling leaves them more to decide.",
      ],
      ["To overturn as many precedents as possible", "A narrow ruling does the reverse."],
    ],
    "C",
    "A careful step is easier for a divided public to accept.",
    "Determine what the Court could lose by moving too fast.",
  ),
]);
