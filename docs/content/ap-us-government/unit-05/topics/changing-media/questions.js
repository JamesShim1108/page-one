import { bank as build, question, stimulus, table } from "../../../kit.js";

const trust = stimulus(
  table(
    "Adults who trust three news outlets, by party (made up for practice)",
    ["Outlet", "Party A", "Party B"],
    [
      ["Channel 1", "71%", "14%"],
      ["Channel 2", "12%", "68%"],
      ["Local newspaper", "49%", "46%"],
    ],
  ),
);

export const bank = build("5.13", [
  question(
    "echo",
    1,
    "easy",
    "What is an echo chamber?",
    [
      ["A room where reporters meet officials", "This is a press room."],
      ["A setting in which people hear mostly their own views", null],
      [
        "A law that limits how many stations one company may own",
        "This would be a rule on ownership.",
      ],
      ["A debate between two candidates", "Here, people hear both sides."],
    ],
    "C",
    "Choosing only friendly sources, or letting software choose them, can create one.",
    "What does an echo return?",
  ),
  question(
    "choice",
    1,
    "easy",
    "How has the rise of cable and the internet most clearly changed the news?",
    [
      ["Everyone now sees the same stories.", "This was closer to the truth in 1970."],
      [
        "The government now approves each story before it is printed.",
        "The First Amendment prevents this.",
      ],
      ["People have many more sources to choose from.", null],
      [
        "Newspapers are the primary source for young adults.",
        "Young adults rely more on online sources.",
      ],
    ],
    "A",
    "With more choices, audiences have split into smaller groups.",
    "Compare three networks with millions of accounts.",
  ),
  question(
    "echo",
    3,
    "medium",
    "Which of the following conclusions is best supported by the table?",
    [
      ["Trust in the two channels divides sharply by party.", null],
      [
        "Channel 1 is more accurate than Channel 2.",
        "Trust is not a measure of accuracy.",
      ],
      [
        "Members of both parties trust the local newspaper least.",
        "For each party, one channel is trusted less.",
      ],
      ["Most people watch both channels.", "The table does not show who watches."],
    ],
    "D",
    "The gaps are 57 points and 56 points, while the local paper has a gap of 3.",
    "Compare the two columns in each row.",
    trust,
  ),
  question(
    "choice",
    1,
    "medium",
    "How can more media choice widen the gap in political knowledge?",
    [
      ["People who like politics lose access to it.", "They have more than ever."],
      [
        "Schools stop teaching courses on government.",
        "This is not an effect of media choice.",
      ],
      [
        "All of the outlets give less time to politics.",
        "Some give all of their time to it.",
      ],
      ["People who are not interested can avoid the news completely.", null],
    ],
    "C",
    "When there were few channels, people met the news even if they were not looking for it.",
    "Consider someone who would rather watch sports.",
  ),
  question(
    "check",
    4,
    "medium",
    "A post claims that a city will close all of its schools. Which step is the best check?",
    [
      [
        "Count how many people have shared it in the last day.",
        "False claims are often shared widely.",
      ],
      ["See whether the city or two independent news outlets report it.", null],
      ["Ask whether you would like it to be true.", "This invites bias."],
      [
        "Look at how professional the picture and the layout are.",
        "A false post can look good.",
      ],
    ],
    "A",
    "Sources that do not depend on each other are strong evidence.",
    "Identify someone else who would know.",
  ),
  question(
    "echo",
    1,
    "medium",
    "Which is the most likely effect when people obtain news only from outlets that share their ideology?",
    [
      ["They become more likely to change parties.", "They hear few reasons to do so."],
      [
        "They learn more about the other side’s best arguments.",
        "They hear these less often.",
      ],
      [
        "They stop voting in primaries and midterms.",
        "People with strong views vote in primaries more.",
      ],
      ["Their existing views grow stronger.", null],
    ],
    "B",
    "Hearing the same view repeatedly tends to confirm it.",
    "Nothing challenges what they believe.",
  ),
  question(
    "echo",
    1,
    "hard",
    "Why might a company’s ownership of many local stations concern a supporter of democratic debate?",
    [
      ["Fewer independent voices may decide what many people hear.", null],
      ["The company may not be sued.", "It may be."],
      [
        "The stations would become part of the national government.",
        "They would stay private.",
      ],
      ["Local stations are not allowed to cover elections.", "They are allowed."],
    ],
    "C",
    "Debate depends on people hearing more than one view.",
    "How many decision makers are left after the purchase?",
  ),
  question(
    "echo",
    5,
    "hard",
    "Which finding would most weaken the claim that social media causes polarization?",
    [
      [
        "Heavy users of social media hold stronger views than light users.",
        "This is consistent with the claim.",
      ],
      [
        "People often share posts that they agree with.",
        "This is consistent with the claim.",
      ],
      [
        "Polarization grew fastest among older adults, who used social media the least.",
        null,
      ],
      [
        "Posts that show anger are shared more often than calm ones.",
        "This suggests a way that it could polarize people.",
      ],
    ],
    "D",
    "If the change is largest where the supposed cause is weakest, something else is probably at work.",
    "Identify a group that has the effect without the cause.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "check",
    1,
    "medium",
    "A website with a clear point of view reports an unemployment rate. What is the best way to treat the number?",
    [
      [
        "Accept it if many people have shared the page.",
        "Shares show that a claim is popular, not that it is true.",
      ],
      [
        "Reject it, because a biased source cannot give accurate facts.",
        "A source with a point of view may still be accurate.",
      ],
      ["Compare it with the original data and with another source.", null],
      [
        "Accept it, because numbers cannot be biased.",
        "Numbers can be chosen or shown in a misleading way.",
      ],
    ],
    "B",
    "Bias is not the same as falsehood. Checking the evidence shows whether the number is correct.",
    "Ask what the evidence is, and who else reports it.",
    { bookOnly: true },
  ),
]);
