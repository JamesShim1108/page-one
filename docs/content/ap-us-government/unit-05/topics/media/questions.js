import { bank as build, question, stimulus, table } from "../../../kit.js";

const coverage = stimulus(
  table(
    "Subjects of 200 campaign stories (made up for practice)",
    ["Subject", "News Site 1", "News Site 2"],
    [
      ["Polls and who is ahead", "58%", "21%"],
      ["Policy proposals", "12%", "47%"],
      ["Candidates’ personal lives", "18%", "9%"],
      ["Other", "12%", "23%"],
    ],
  ),
);

export const bank = build("5.12", [
  question(
    "horse-race",
    1,
    "easy",
    "Which headline is the best example of horse-race journalism?",
    [
      ["“What the Two Candidates Would Do About High Rents”", "This concerns policy."],
      ["“Grant Pulls Ahead of Moss With Ten Days to Go”", null],
      ["“How a Bill Becomes a Law”", "This explains a process."],
      ["“Governor Hid Report on Unsafe Bridges”", "This is watchdog reporting."],
    ],
    "A",
    "It reports who is ahead, as if the campaign were a race.",
    "Which headline could be about a sport?",
  ),
  question(
    "roles",
    1,
    "easy",
    "Reporters discover that a senator used public money to pay for a vacation. Which role is this?",
    [
      ["Scorekeeper", "This concerns who is ahead."],
      ["Gatekeeper", "This concerns which stories are chosen."],
      ["Watchdog", null],
      ["Fund-raiser", "This is not a role of the news media."],
    ],
    "B",
    "The press found and reported wrongdoing.",
    "Which animal barks when something is wrong?",
  ),
  question(
    "horse-race",
    3,
    "medium",
    "Which of the following conclusions is best supported by the table?",
    [
      ["Site 1 gives more of its coverage to the horse race than Site 2 does.", null],
      [
        "Site 2 has more readers and earns more money than Site 1.",
        "The table does not show readers.",
      ],
      [
        "Site 1 prints more false stories about polls than Site 2.",
        "The table does not judge accuracy.",
      ],
      ["Site 2 never covers polls or who is ahead.", "Polls are 21% of its stories."],
    ],
    "D",
    "Polls and standings are 58% of the stories on Site 1 and 21% on Site 2.",
    "Which row is about the horse race?",
    coverage,
  ),
  question(
    "roles",
    1,
    "medium",
    "After weeks of news about lead in school water, a state legislature holds hearings on it. What does this demonstrate?",
    [
      ["Horse-race journalism", "No one is ahead or behind here."],
      ["The bandwagon effect", "This concerns support for a likely winner."],
      ["Franking", "This is free mail for members of Congress."],
      ["Agenda setting", null],
    ],
    "C",
    "Coverage pushed an issue onto the list of things that officials deal with.",
    "What changed was the list of issues.",
  ),
  question(
    "forms",
    1,
    "medium",
    "Which of the following statements is commentary and not reporting?",
    [
      [
        "“The council voted 6 to 3 to close the library.”",
        "This is a fact about what happened.",
      ],
      ["“The mayor will sign the budget on Friday.”", "This reports a plan."],
      ["“Closing the library is a shameful choice.”", null],
      ["“Turnout was 41 percent, up from 38.”", "This is a fact."],
    ],
    "A",
    "It gives a judgment.",
    "Which one could someone reasonably disagree with?",
  ),
  question(
    "horse-race",
    1,
    "medium",
    "A candidate falls to fourth place in the polls, and her donors stop giving. She leaves the race before any state has voted. Which concern does this illustrate?",
    [
      [
        "Officials may ignore the press during a campaign.",
        "The story concerns donors and voters.",
      ],
      ["Coverage of standings can end a campaign before people vote.", null],
      ["Reporters may not talk about polls before a primary.", "They may."],
      ["Watchdog reporting exposes corruption.", "There is no corruption in the story."],
    ],
    "D",
    "The horse race can shape the result that it claims only to report.",
    "What made the donors stop?",
  ),
  question(
    "roles",
    1,
    "hard",
    "Why is the media called a linkage institution?",
    [
      ["It is one of the three branches of government.", "It is outside the government."],
      [
        "It writes the laws that Congress then votes on.",
        "Members of Congress write bills.",
      ],
      ["It is owned and paid for by the national government.", "Most of it is private."],
      ["It carries information between the people and the government.", null],
    ],
    "B",
    "People learn what officials do, and officials learn what people think.",
    "A link joins two things. Which two?",
  ),
  question(
    "horse-race",
    5,
    "hard",
    "A student argues that readers of Site 1 will know less about policy than readers of Site 2. What evidence would best test this?",
    [
      [
        "A quiz on the candidates’ proposals, given to similar readers of each site",
        null,
      ],
      [
        "A count of the ads that each site shows to its readers in a month",
        "This does not address what readers know.",
      ],
      ["A poll on which site looks better and is easier to use", "This concerns design."],
      [
        "A list of the reporters who work for each site and the schools they went to",
        "This concerns the staff rather than the readers.",
      ],
    ],
    "C",
    "The claim is about knowledge, so knowledge must be measured, among readers who are alike in other ways.",
    "What exactly does the student claim about readers?",
    coverage,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "forms",
    1,
    "medium",
    "“The mayor lost because turnout fell in the two districts that supported her last time.” What kind of content is this sentence?",
    [
      ["Commentary", "The sentence does not argue that the result was good or bad."],
      ["A political advertisement", "It does not ask anyone to vote or to give money."],
      ["Reporting", "Reporting would say only that the mayor lost and by how much."],
      ["Analysis", null],
    ],
    "C",
    "Analysis explains why something happened.",
    "What happened, why it happened, or what someone thinks of it?",
    { bookOnly: true },
  ),
]);
