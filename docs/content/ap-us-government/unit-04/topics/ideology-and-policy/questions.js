import { bank as build, question, stimulus, table } from "../../../kit.js";

const turnout = stimulus(
  table(
    "Turnout and views on a new bus line in one city (made up for practice)",
    ["Age", "Voted in the last city election", "Support the bus line"],
    [
      ["18–29", "14%", "74%"],
      ["30–64", "33%", "52%"],
      ["65 and over", "61%", "31%"],
    ],
  ),
);

export const bank = build("4.8", [
  question(
    "who-shows-up",
    1,
    "easy",
    "Whose beliefs does public policy most directly reflect at a given time?",
    [
      ["Those of every person who lives in the country", "Many people do not take part."],
      ["Those of citizens who take part in politics", null],
      [
        "Those of the judges on the Supreme Court",
        "They review laws, and they do not write policy goals.",
      ],
      [
        "Those of the people who wrote the Constitution",
        "It sets limits, but policy changes with today’s citizens.",
      ],
    ],
    "A",
    "People who vote, write, and organize are the ones whom lawmakers hear.",
    "Compare people who live here with people who act.",
  ),
  question(
    "liberty-order",
    1,
    "easy",
    "Which policy gives more weight to social order than to individual liberty?",
    [
      [
        "A law that allows people to record the police in public",
        "This protects a freedom to speak and record.",
      ],
      ["A rule that police need a warrant to enter a home", "This favors liberty."],
      ["A law that lets adults ride a motorcycle with no helmet", "This favors liberty."],
      ["A curfew for all residents after a riot", null],
    ],
    "B",
    "The curfew limits where people may go in order to restore calm.",
    "Look for a freedom that is given up for safety.",
  ),
  question(
    "who-shows-up",
    3,
    "medium",
    "Based on the table, why might the council reject the bus line even if about half of all residents support it?",
    [
      ["Those who vote most often support it least.", null],
      ["Those aged 18–29 oppose it more than any other group.", "They support it most."],
      ["Those aged 30–64 vote more often than anyone else.", "Those 65 and over do."],
      [
        "Those 65 and over support it but do not vote.",
        "The table shows the reverse on both counts.",
      ],
    ],
    "C",
    "Of those 65 and over, 61% voted, and only 31% support the line.",
    "Read the last row across.",
    turnout,
  ),
  question(
    "who-shows-up",
    3,
    "medium",
    "Which change would most likely help the bus line pass?",
    [
      ["Higher turnout among people 65 and over", "Most of them oppose it."],
      ["Lower turnout among people aged 18 to 29", "They are its strongest supporters."],
      ["Higher turnout among people aged 18 to 29", null],
      [
        "A poll that asks more people 65 and over what they think",
        "A poll does not change who votes.",
      ],
    ],
    "B",
    "Of this group, 74% support the line and only 14% voted, so there is much room for change.",
    "Find the group with high support and low turnout.",
    turnout,
  ),
  question(
    "liberty-order",
    1,
    "medium",
    "After 2001, Congress expanded the power to collect phone records. In 2015, it limited that power. What does this best demonstrate?",
    [
      [
        "Congress may never change a law that protects the nation.",
        "It changed this one.",
      ],
      ["The balance of liberty and order moves over time.", null],
      [
        "Americans no longer cared about security after 2015.",
        "The limit does not show this.",
      ],
      ["Only courts can protect the privacy of citizens.", "Congress did so here."],
    ],
    "C",
    "As fear faded and concern about privacy grew, policy moved back toward liberty.",
    "Identify a choice that explains both dates.",
  ),
  question(
    "who-shows-up",
    1,
    "medium",
    "In 1996, a welfare law set work requirements and time limits. Which belief did it reflect most directly?",
    [
      ["Individualism", null],
      ["Equality of outcome", "The law did not aim at equal incomes."],
      ["The invisible hand", "The law was about public aid, not about how markets work."],
      ["Popular sovereignty", "This is the idea that power comes from the people."],
    ],
    "B",
    "It rested on the view that people who can work should support themselves.",
    "Consider the value that stresses self-reliance.",
  ),
  question(
    "liberty-order",
    1,
    "hard",
    "A lawmaker opposes a ban on a type of rifle but supports longer sentences for selling drugs. Which of the following statements is most accurate?",
    [
      ["He favors order on both issues.", "He rejects a limit on guns."],
      [
        "He favors liberty on both issues.",
        "He supports strict punishment for drug sales.",
      ],
      ["He favors liberty on guns and order on drugs, as many conservatives do.", null],
      [
        "His views cannot be linked with any ideology, since they do not agree.",
        "This mix is common.",
      ],
    ],
    "D",
    "People weigh liberty and order issue by issue.",
    "Judge each of the two policies by itself.",
  ),
  question(
    "liberty-order",
    5,
    "hard",
    "Which evidence best supports the claim that a crisis tends to move policy toward order?",
    [
      [
        "Congress limited the collection of phone records in 2015.",
        "This moved policy toward liberty.",
      ],
      [
        "The Bill of Rights was added to the Constitution in 1791.",
        "This protected liberty.",
      ],
      [
        "Several states have made marijuana legal for adults.",
        "This moved toward liberty with no crisis.",
      ],
      ["Congress passed the USA PATRIOT Act weeks after the attacks of 2001.", null],
    ],
    "A",
    "A crisis came first, and a law that expanded the power to search followed at once.",
    "You need a crisis, a policy that favors order, and the right sequence.",
  ),
]);
