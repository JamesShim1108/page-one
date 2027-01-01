// Free-response practice in the AP U.S. Government format: Quantitative Analysis (4
// points) and the Argument Essay (6 points).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "Waiting for a vote",
    headline:
      "Interpret a table on nominees, and explain it using knowledge of the Senate.",
    kind: "Quantitative Analysis",
    prompt:
      "The table shows how long the Senate took to act on a president’s nominees. (The data are hypothetical.)",
    blocks: [
      table(
        "Nominees, by whether one party held both the White House and the Senate",
        ["Office", "Same party: average days", "Different parties: average days"],
        [
          ["Cabinet secretary", "21", "34"],
          ["Ambassador", "88", "140"],
          ["District court judge", "120", "215"],
          ["Appeals court judge", "150", "320"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the office with the longest average wait when different parties held the White House and the Senate.",
        points: [["Read the data", "Earn the point for appeals court judge."]],
        answer: "Appeals court judges waited the longest, 320 days on average.",
        review: ["2.5", "confirm", "The Senate’s second key"],
      },
      {
        id: "b",
        ask: "Describe a difference in the data between judges and other nominees.",
        points: [
          [
            "Describe a difference",
            "Earn the point for a comparison that uses both groups, such as that judges waited longer than Cabinet secretaries or ambassadors in both columns.",
          ],
        ],
        answer:
          "In both columns, judges waited longer than Cabinet secretaries and ambassadors. With different parties in control, an appeals court judge waited 320 days, and a Cabinet secretary waited 34.",
        review: ["2.5", "confirm", "The Senate’s second key"],
      },
      {
        id: "c",
        ask: "Draw a conclusion about why the difference that you described in part (b) exists.",
        points: [
          [
            "Conclusion",
            "Earn the point for a conclusion that explains the difference, such as that judges serve for life, so senators take more time over them or resist them more.",
          ],
        ],
        answer:
          "Federal judges serve for life, and Cabinet secretaries leave with the president or before. Senators have more reason to delay or fight over a judge, because the choice will shape the law for decades.",
        review: ["2.10", "debate", "Ideas for change"],
      },
      {
        id: "d",
        ask: "Explain how the data show the effect of divided government on the president’s ability to carry out an agenda.",
        points: [
          [
            "Connect to a principle",
            "Earn the point for linking the longer waits under different parties to a result for the president, such as offices that stay empty or policies that are not carried out.",
          ],
        ],
        answer:
          "Every wait is longer when the parties differ. While a post is empty, no one whom the president has chosen can lead that office or decide those cases. Therefore, a Senate led by the other party can slow the president’s agenda without passing a single law.",
        review: ["2.3", "party", "Party, polarization, and gridlock"],
      },
    ],
    alternate:
      "In (c), you could write about the number of posts and the courts’ power. Appeals courts decide most federal cases permanently, since the Supreme Court takes so few, and senators know this.",
    errors: [
      "Describing only one group in (b). A difference needs two.",
      "Repeating numbers in (c). A conclusion says why.",
      "Defining divided government in (d) and stopping there. Link it to the president’s agenda.",
      "Stating that the House confirms nominees. Only the Senate does.",
    ],
  }),
  frq(2, 2, {
    title: "How strong should a president be?",
    headline: "Defend a claim about presidential power with the founding documents.",
    kind: "Argument Essay",
    prompt:
      "Develop an argument about whether the expansion of presidential power has helped or harmed American constitutional democracy. Use at least one piece of evidence from one of these documents: Article II of the Constitution, Federalist No. 51, or Federalist No. 70. Use a second piece of evidence from another of these documents or from your knowledge of the course.",
    parts: [
      {
        id: "a",
        ask: "Write your claim or thesis. Take a position, and give your line of reasoning.",
        points: [
          [
            "Claim or thesis",
            "Earn the point for a claim that takes a position and gives a reason. Repeating the prompt does not earn it.",
          ],
        ],
        answer:
          "The expansion of presidential power has helped American constitutional democracy, because emergencies need fast action, and because the other branches have kept the means to push back.",
        review: ["2.6", "two-views", "Two ways to read Article II"],
      },
      {
        id: "b",
        ask: "Support your claim with two pieces of specific and relevant evidence. At least one must be from a document in the prompt.",
        points: [
          [
            "One piece of evidence",
            "Earn the point for one piece of specific evidence that is relevant to the topic.",
          ],
          [
            "Evidence that supports the claim",
            "Earn the point if a piece of specific evidence from one of the documents supports your claim.",
          ],
          [
            "Two pieces that support the claim",
            "Earn the point if a second piece of specific evidence, from another document or the course, also supports your claim.",
          ],
        ],
        answer:
          "In Federalist No. 70, Hamilton argued that “energy in the Executive is a leading character in the definition of good government.” He thought that one person could decide with speed and secrecy, which a group could not. A second piece of evidence is the steel case of 1952. President Truman took over steel mills in the Korean War to prevent a strike, and the Supreme Court ruled that he could not do so without a law. He gave the mills back.",
        review: ["2.6", "federalist-70", "One pair of hands"],
      },
      {
        id: "c",
        ask: "Use reasoning to explain why your evidence supports your claim.",
        points: [
          [
            "Reasoning",
            "Earn the point for explaining how or why the evidence supports the claim, and not only repeating it.",
          ],
        ],
        answer:
          "Hamilton’s argument explains why power has grown: when a nation is attacked or its economy collapses, 535 members of Congress cannot act in hours, and a president can. The steel case shows why this growth has not become tyranny. Truman said that the nation’s need gave him the power, and a court with no army told him that it did not, and he obeyed. Strength in the office has been useful because it is not beyond control.",
        review: ["2.6", "push-back", "Pushing back"],
      },
      {
        id: "d",
        ask: "Respond to an opposing or alternate perspective with refutation, concession, or rebuttal.",
        points: [
          [
            "Response to another view",
            "Earn the point for describing another view and answering it. Naming it is not enough.",
          ],
        ],
        answer:
          "Some would say that checks fail when Congress is led by the president’s own party and looks away. This is a real danger, and it has happened. But it is a failure of the people in Congress to use their power, and not a sign that the power is gone. Voters can change the House every two years, and the courts do not depend on elections at all.",
        review: ["2.5", "other-checks", "Other ways to say no"],
      },
    ],
    alternate:
      "The opposite claim can earn every point. You could argue that the expansion has done harm, use Federalist No. 51 on the need for each branch to resist the others, and add executive agreements that avoid the Senate as a second piece of evidence.",
    errors: [
      "Writing “it has both helped and harmed” with no position.",
      "Quoting a document that does not support your side. Evidence has to work for your claim.",
      "Confusing No. 51 and No. 70. Madison wrote about checks, and Hamilton wrote about energy.",
      "Mentioning another view and moving on. You have to answer it.",
    ],
  }),
];
