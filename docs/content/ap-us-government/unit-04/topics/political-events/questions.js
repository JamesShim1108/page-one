import { bank as build, question, stimulus, table } from "../../../kit.js";

const trust = stimulus(
  table(
    "Percent who trust the national government always or most of the time (Pew Research Center)",
    ["Year", "Percent"],
    [
      ["1964", "77%"],
      ["1974", "36%"],
      ["1984", "44%"],
      ["1994", "22%"],
      ["2002", "55%"],
      ["2008", "31%"],
    ],
  ),
);

export const bank = build("4.4", [
  question(
    "events",
    1,
    "easy",
    "Which best describes how a major event affects ideology?",
    [
      [
        "It changes people’s attitudes, and these shape what they want from government.",
        null,
      ],
      [
        "It gives everyone in the country the same ideology.",
        "People read the same event in different ways.",
      ],
      ["It affects only people who were there in person.", "News reaches everyone."],
      [
        "It matters only when Congress passes a law because of it.",
        "Attitudes can change with no new law.",
      ],
    ],
    "B",
    "Events are a form of political socialization.",
    "Think of two steps: an attitude first, and then a view on policy.",
  ),
  question(
    "trust",
    3,
    "easy",
    "Between which two years in the table did trust rise the most?",
    [
      ["1964 and 1974", "It fell by 41 points."],
      ["1974 and 1984", "It rose by only 8 points."],
      ["1994 and 2002", null],
      ["2002 and 2008", "It fell by 24 points."],
    ],
    "B",
    "It rose from 22% to 55%, a gain of 33 points.",
    "Subtract the earlier figure from the later one, and look for a gain.",
    trust,
  ),
  question(
    "trust",
    3,
    "medium",
    "Which pair of events most likely helps to explain the change from 1964 to 1974?",
    [
      ["The Great Depression and World War II", "Both ended before 1964."],
      ["The Vietnam War and Watergate", null],
      ["The attacks of September 11 and the Iraq War", "Both came after 2000."],
      ["The financial crisis and the rise of social media", "Both came after 2000."],
    ],
    "C",
    "In both, many Americans concluded that leaders had lied to them.",
    "Check the dates before you check the story.",
    trust,
  ),
  question(
    "events",
    1,
    "medium",
    "After the attacks of September 11, 2001, many Americans supported giving the government more power to search and watch. Which attitude had grown stronger?",
    [
      [
        "A belief that the government should stay out of private life",
        "This would lead to less support for such power.",
      ],
      ["A belief that presidents often break the law", "This is linked with Watergate."],
      [
        "A belief that markets fail without rules",
        "This is linked with the Great Depression.",
      ],
      ["A belief that safety should come first", null],
    ],
    "A",
    "Fear of another attack led people to accept less privacy.",
    "Work backward from the policy to the feeling behind it.",
  ),
  question(
    "events",
    1,
    "medium",
    "After the financial crisis of 2008, some Americans wanted stricter rules for banks, and others wanted the government to spend and borrow less. What does this show?",
    [
      ["People read an event through beliefs that they hold already.", null],
      [
        "Economic events have no effect on what people believe.",
        "Both groups were moved to act.",
      ],
      [
        "Only one of the two groups understood what had happened.",
        "This judges the groups, and the facts do not show it.",
      ],
      [
        "Events move people only toward wanting a larger government.",
        "One group wanted a smaller one.",
      ],
    ],
    "C",
    "One event can move people in opposite directions.",
    "Find the choice that explains both groups.",
  ),
  question(
    "trust",
    3,
    "hard",
    "A student writes, “Watergate caused all of the drop in trust between 1964 and 1974.” Which fact most weakens this claim?",
    [
      ["Trust rose from 1974 to 1984.", "This came later and does not explain the drop."],
      [
        "President Nixon resigned in 1974.",
        "This happened, and it agrees with the student.",
      ],
      ["Trust had fallen to 54% by 1970, before the break-in of 1972.", null],
      [
        "The poll did not ask about any single leader or party by name.",
        "This does not show when trust fell.",
      ],
    ],
    "A",
    "A cause has to come before its effect. More than half of the drop came first.",
    "Look for a fact about timing.",
    trust,
  ),
  question(
    "events",
    1,
    "medium",
    "Why are major events most likely to shape the views of people in their late teens and early twenties?",
    [
      ["They are the only people who follow the news.", "People of all ages follow it."],
      ["Their political views are still forming.", null],
      [
        "They vote more often than people of any other age.",
        "They usually vote less often.",
      ],
      [
        "The law requires schools to teach about each major event as it happens.",
        "There is no such law.",
      ],
    ],
    "C",
    "This is why a shared event can produce a generational effect.",
    "Compare someone with few past events to someone with many.",
  ),
  question(
    "events",
    5,
    "hard",
    "Which evidence best supports the claim that Vietnam and Watergate led to policies that limit the president?",
    [
      [
        "Many young people protested against the war in the late 1960s.",
        "Protest shows an attitude, and not a policy.",
      ],
      [
        "The share of Americans who trusted the government fell below 40%.",
        "This shows an attitude, and not a policy.",
      ],
      [
        "In 2001, Congress passed a law to give the executive branch more power to search.",
        "This expanded power, and it followed another event.",
      ],
      ["Congress passed the War Powers Resolution in 1973 over a veto.", null],
    ],
    "B",
    "The law limits how long a president may keep troops in combat without Congress.",
    "The claim is about policies, so the evidence must be a law or a rule.",
  ),
]);
