import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.6", {
  summary:
    "Some polls have been famously wrong. Learn to judge a poll, and to explain why polls matter even so.",
  minutes: 8,
  learningGoals: [
    "4.6.A Explain the quality and credibility of claims based on public opinion data.",
  ],
  bigIdea:
    "A claim based on a poll is only as strong as the poll. Check how it was done before you decide what it shows.",
  context:
    "This is one of the most missed topics in the unit. Questions ask whether a claim fits the data, and how polls affect elections and policy.",
  sections: [
    section(
      "famous-misses",
      "When the polls were wrong.",
      [
        table(
          "Three famous misses",
          ["Year", "What the poll said", "What went wrong"],
          [
            [
              "1936",
              "The Literary Digest heard from more than two million people and said that Alf Landon would beat President Franklin Roosevelt. Roosevelt won in a landslide.",
              "It mailed ballots to people on lists of car owners and phone owners. In the Depression, these people were better off than most voters.",
            ],
            [
              "1948",
              "Major polls said that Thomas Dewey would beat President Harry Truman. Truman won.",
              "Pollsters stopped asking weeks before the election, and late choices went to Truman. They also used quotas in place of random samples.",
            ],
            [
              "2016",
              "Polls in several states around the Great Lakes showed Hillary Clinton ahead. Donald Trump won them.",
              "Many polls had too few voters without a college degree and did not weight for this. Many voters also decided late.",
            ],
          ],
        ),
        [
          "The national polls of 2016",
          "They were close to right. They showed Clinton ahead by about 3 points in the popular vote, and she won it by about 2. But presidents are chosen by the Electoral College, state by state, and the state polls were further off.",
        ],
        order(
          "Check a poll in this order",
          "Put the questions in order, from the first thing to check to the last.",
          [
            "Who was asked, and how were they chosen?",
            "What were the exact words of the question?",
            "What are the results and the margin of error?",
            "Does the claim go further than the results do?",
          ],
          "A bad sample ruins everything after it, so begin there. The last question is the one that the exam asks most.",
        ),
      ],
      "Check the sample, the wording, the timing, and the margin.",
    ),
    section(
      "claims",
      "Does the claim fit the data?",
      [
        image(
          "margin-overlap",
          "Two horizontal bars on a scale from 38 to 56 percent. In the top pair, Reyes at 49 percent and Shaw at 46 percent each have a range of 3 points, and the ranges from 46 to 52 and from 43 to 49 overlap. The label says too close to call. In the lower pair, Reyes at 52 percent and Shaw at 43 percent have ranges from 49 to 55 and from 40 to 46, which do not overlap. The label says Reyes leads.",
          "The dot is what the poll found. The bar is the range that the margin of error allows.",
          [
            "In the first poll, could Shaw be ahead?",
            "Yes. Reyes could have 46% and Shaw 49%, and both numbers are inside the bars.",
          ],
        ),
        "Imagine a random poll of 1,000 adults in one state. It has a margin of error of 3 points, and 58% support a new train line.",
        sort(
          "Is the claim supported?",
          "Use only the poll above.",
          ["Supported", "Goes too far"],
          [
            ["Most adults in the state support the line.", 0, "Even 55% would be most."],
            [
              "Most Americans support new train lines.",
              1,
              "The sample is from one state, and the question was about one line.",
            ],
            [
              "People in the state support the line because gas is expensive.",
              1,
              "The poll did not ask why.",
            ],
            [
              "Between about 55% and 61% of adults in the state support the line.",
              0,
              "This is 58% plus or minus 3.",
            ],
            [
              "The line will win if it is on the ballot next year.",
              1,
              "Views can change, and not all adults vote.",
            ],
          ],
        ),
      ],
      "Same people, same question, same time. A claim must stay inside all three.",
    ),
    section(
      "influence",
      "What polls do to politics.",
      [
        table(
          "Polls as a cause",
          ["Effect", "How it works"],
          [
            [
              "Bandwagon effect",
              "Some people back a candidate because the polls show that others do.",
            ],
            [
              "Money and attention",
              "Donors and reporters turn to candidates who lead. Those who trail may have to drop out.",
            ],
            [
              "Debates",
              "Groups that run debates often require a certain level in the polls.",
            ],
            [
              "Policy",
              "Leaders may push a plan that is popular or drop one that is not.",
            ],
          ],
        ),
        [
          "Should leaders follow the polls?",
          "Some say yes: in a democracy, leaders should do what people want. Others say no: polls change fast, the questions may be poor, and leaders should use judgment. This is the same debate as the delegate and trustee models from Unit 2.",
        ],
      ],
      "Polls measure opinion, and they also move it.",
    ),
  ],
  terms: {
    "Bandwagon effect":
      "Support for a candidate that grows because polls show the candidate ahead.",
    "Sampling bias": "An error that comes from a sample that is unlike the population.",
    "Nonresponse bias":
      "An error that comes when the people who do not answer differ from those who do.",
    Credibility: "How much reason there is to believe a claim.",
    "Likely voters": "People who a pollster thinks will actually vote.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Who paid for it?",
      body: "A group that sells solar panels releases a poll. It says that 84% of voters want more solar power. The report does not give the question or say how people were chosen.",
      transferQuestion: "How much weight should a senator give to this poll?",
      feedback:
        "Little, until she knows more. The group gains if people believe the number. This does not make the poll false, but without the wording and the sample, no one can check it. She could ask for both, or look for other polls that asked a similar question.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
