import { bank as build, question, stimulus, table } from "../../../kit.js";

const groups = stimulus(
  table(
    "Share of two groups that voted for Party X (made up for practice)",
    ["Election", "Factory workers", "College graduates"],
    [
      ["1", "62%", "41%"],
      ["2", "60%", "43%"],
      ["3", "44%", "55%"],
      ["4", "42%", "57%"],
      ["5", "41%", "59%"],
    ],
  ),
);

export const bank = build("5.4", [
  question(
    "candidate-centered",
    1,
    "easy",
    "What is a candidate-centered campaign?",
    [
      [
        "One in which party leaders choose the nominee in private",
        "This is the older, party-centered way.",
      ],
      ["One that is built on the candidate’s own image and message", null],
      [
        "One in which only the candidate is allowed to spend money",
        "Parties and outside groups spend as well.",
      ],
      ["One that is paid for by the national government", "This is public funding."],
    ],
    "C",
    "Primaries, television, and social media let candidates reach voters by themselves.",
    "Who is at the center?",
  ),
  question(
    "critical-elections",
    1,
    "easy",
    "What happens in a critical election?",
    [
      [
        "No candidate wins a majority of the electoral votes.",
        "This would send the election to the House.",
      ],
      ["A record number of people vote by mail.", "This is a change in method."],
      [
        "The president loses to a member of the same party.",
        "This would be a primary challenge.",
      ],
      ["Large groups of voters change parties and stay with the new one.", null],
    ],
    "A",
    "The lasting shift is called a realignment.",
    "The change must last.",
  ),
  question(
    "candidate-centered",
    1,
    "medium",
    "How did the spread of primaries change the role of parties?",
    [
      ["Party leaders lost much of their control over who is nominated.", null],
      ["Parties stopped writing platforms.", "They still write them."],
      [
        "Party leaders gained the power to remove any candidate from the ballot.",
        "The change went in the other direction.",
      ],
      [
        "Parties lost their place on the general election ballot.",
        "Party labels still appear.",
      ],
    ],
    "C",
    "In a primary, voters choose the nominee.",
    "Compare who chose before with who chooses now.",
  ),
  question(
    "critical-elections",
    3,
    "medium",
    "In which election does a realignment appear to begin?",
    [
      ["Election 1", "The figures are close to those of Election 2."],
      ["Election 2", "Each group moved by only 2 points."],
      ["Election 3", null],
      ["Election 5", "By then, the change had already lasted for two elections."],
    ],
    "D",
    "Workers fell from 60% to 44%, graduates rose from 43% to 55%, and neither went back.",
    "Identify a large jump that lasts.",
    groups,
  ),
  question(
    "coalitions",
    3,
    "medium",
    "Based on the table, which change in Party X’s message is most likely after Election 3?",
    [
      ["More attention to issues that matter to college graduates", null],
      [
        "An end to all attention to college graduates",
        "They are now its stronger group.",
      ],
      ["A promise never to change its positions", "Parties adjust to their coalitions."],
      ["A request that factory workers not vote", "A party would rather win them back."],
    ],
    "C",
    "Parties shape their message to keep the groups that support them.",
    "Which group has become more important to the party?",
    groups,
  ),
  question(
    "coalitions",
    1,
    "medium",
    "A party uses data on what people buy and read to decide which voters to call. What does this demonstrate?",
    [
      [
        "Parties no longer need volunteers or candidates.",
        "Someone still has to run and to call.",
      ],
      ["Parties are required by law to share data with each other.", "They are not."],
      ["Interest groups have replaced parties.", "The party is doing this itself."],
      ["Parties adapt to new technology in order to reach voters.", null],
    ],
    "A",
    "Data lets a party spend its time on the people whom it is most likely to move.",
    "What changed, and what did the party do about it?",
  ),
  question(
    "critical-elections",
    1,
    "hard",
    "Why is 1932 called a critical election?",
    [
      [
        "It was the first election in which women could vote for president.",
        "That was 1920.",
      ],
      ["The winner lost the popular vote.", "Franklin Roosevelt won by a wide margin."],
      ["It ended the use of nominating conventions.", "Conventions continue today."],
      ["It built a Democratic coalition that lasted for decades.", null],
    ],
    "A",
    "The Depression moved workers, immigrants, and others to the Democrats, and they stayed.",
    "Identify a lasting change in who supports whom.",
  ),
  question(
    "candidate-centered",
    5,
    "hard",
    "Which evidence best supports the claim that parties remain powerful?",
    [
      [
        "A businessman with no party experience wins a nomination.",
        "This suggests that parties are weaker.",
      ],
      ["Most voters choose the same party for president and for Congress.", null],
      [
        "Candidates raise much of their own money online.",
        "This suggests that they depend less on parties.",
      ],
      [
        "More Americans now call themselves independent than in the 1950s.",
        "This suggests weaker ties to parties.",
      ],
    ],
    "C",
    "If the label guides most votes, the party still matters, whoever the candidate is.",
    "Three choices show weaker parties. Find the one that does not.",
  ),
]);
