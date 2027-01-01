// Free-response practice in the AP U.S. Government format: Quantitative Analysis (4
// points), Concept Application (3 points), and the Argument Essay (6 points).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "Trust, then and now",
    headline: "Interpret actual poll results, and explain them using course concepts.",
    kind: "Quantitative Analysis",
    prompt:
      "The table shows the percent of Americans who said that they trust the government in Washington to do what is right “just about always” or “most of the time.”",
    blocks: [
      table(
        "Trust in the national government (Pew Research Center, with early polls by the National Election Study)",
        ["Year", "Percent"],
        [
          ["1964", "77%"],
          ["1968", "62%"],
          ["1974", "36%"],
          ["1980", "25%"],
          ["1994", "22%"],
          ["2002", "55%"],
          ["2008", "31%"],
          ["2025", "17%"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the year in the table when trust was highest.",
        points: [["Read the data", "Earn the point for 1964."]],
        answer: "Trust was highest in 1964, at 77%.",
        review: ["4.4", "trust", "What happened to trust"],
      },
      {
        id: "b",
        ask: "Describe the change in trust from 1964 to 1980.",
        points: [
          [
            "Describe a trend",
            "Earn the point for stating that trust fell, with support from the table, such as from 77% to 25%.",
          ],
        ],
        answer:
          "Trust fell in every poll shown over this period. It went from 77% in 1964 to 25% in 1980, a drop of 52 points.",
        review: ["4.4", "trust", "What happened to trust"],
      },
      {
        id: "c",
        ask: "Draw a conclusion about how a major political event could have caused the change that you described in part (b).",
        points: [
          [
            "Conclusion",
            "Earn the point for linking a relevant event of the time, such as Vietnam or Watergate, to a reason that people would trust the government less.",
          ],
        ],
        answer:
          "In the Watergate scandal, Americans learned that President Nixon had helped to cover up a crime. People who had assumed that a president obeys the law now had proof that one did not. Therefore, they were less likely to say that Washington does what is right.",
        review: ["4.4", "events", "Events that taught lessons"],
      },
      {
        id: "d",
        ask: "Explain how low trust, as shown in the table, could affect the ability of the national government to make policy.",
        points: [
          [
            "Connect to policymaking",
            "Earn the point for explaining how low trust would affect policymaking, such as that voters would support candidates who promise a smaller national role, or resist new programs.",
          ],
        ],
        answer:
          "When only 17% of people trust Washington, a member of Congress who proposes a large new program can expect voters to doubt that it will work or be fair. Members want to be reelected, so they may avoid the bill or leave the issue to the states.",
        review: ["4.8", "who-shows-up", "Policy follows participation"],
      },
    ],
    alternate:
      "In (c), you could use the Vietnam War. Leaders said that the war was going well while the news showed that it was not, and many people concluded that the government was not honest with them.",
    errors: [
      "Naming an event from the wrong time in (c). The change ends in 1980, so September 11 cannot explain it.",
      "Naming an event in (c) with no reason. Explain why it would lower trust.",
      "Explaining in (d) why trust fell. The question asks what low trust does next.",
      "Writing that no one trusts the government. The lowest figure is 17%.",
    ],
  }),
  frq(4, 2, {
    title: "The poll and the stadium",
    headline: "Evaluate a poll, and explain how it could affect a policy.",
    kind: "Concept Application",
    prompt:
      "This scenario is hypothetical. The owner of a baseball team wants a city to pay for a new stadium. The team posts a question on its own website: “Do you support the exciting new stadium that will bring thousands of jobs to our city?” Of 22,000 people who answer, 88% say yes. The owner tells the city council, “The people have spoken. Nearly nine in ten residents want this stadium.”",
    parts: [
      {
        id: "a",
        ask: "Describe a problem with the way that the poll chose its sample.",
        points: [
          [
            "Sampling problem",
            "Earn the point for describing how the sample is unlike the city, such as that people on the team’s website chose to answer and are likely to be fans.",
          ],
        ],
        answer:
          "The sample was not random. The people who answered were visitors to the team’s website who chose to take part. Most of them are probably fans, and some may not live in the city.",
        review: ["4.5", "sampling", "Who gets asked?"],
      },
      {
        id: "b",
        ask: "In the context of the scenario, explain how the wording of the question could have affected the result.",
        points: [
          [
            "Effect of wording",
            "Earn the point for explaining how words such as “exciting” or the promise of jobs, with no mention of the cost, would lead more people to say yes.",
          ],
        ],
        answer:
          "The question calls the stadium “exciting” and promises thousands of jobs, but it does not say that the city would pay. A person who reads only the benefits is more likely to say yes than one who is also told the cost. Therefore, the result is probably higher than true support.",
        review: ["4.5", "wording", "How the question is asked"],
      },
      {
        id: "c",
        ask: "In the context of the scenario, explain how a member of the council with a conservative or libertarian view of the economy might argue against the plan.",
        points: [
          [
            "Ideology applied",
            "Earn the point for linking a belief in limited government or free enterprise to a reason to oppose public money for a private team.",
          ],
        ],
        answer:
          "A member with these views may say that the government should have a small role in the marketplace. The team is a private business. If the stadium will make money, the owner can find investors to pay for it. Taxpayers should not be forced to take the risk.",
        review: ["4.9", "marketplace", "How much should government regulate?"],
      },
    ],
    alternate:
      "In (a), you could state that 22,000 answers do not fix the problem. The Literary Digest had more than two million in 1936, and it named the wrong winner.",
    errors: [
      "Stating in (a) that the sample is too small. It is large, and it is biased.",
      "Writing “the wording is biased” in (b) and stopping. Explain which words, and which way they push.",
      "Giving a reason in (c) with no link to ideology, such as that the stadium would be ugly.",
      "Omitting the scenario. Parts (b) and (c) ask for it.",
    ],
  }),
  frq(4, 3, {
    title: "Markets and rules",
    headline: "Defend a claim about government and the economy with Smith as evidence.",
    kind: "Argument Essay",
    prompt:
      "Develop an argument about whether the national government should play a larger or a smaller role in regulating the economy. Use at least one piece of evidence from one of these documents: The Wealth of Nations, Federalist No. 10, or the Constitution of the United States. Use a second piece of evidence from another of these documents or from your knowledge of the course.",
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
          "The national government should play a smaller role in regulating the economy, because competition usually protects the public better than officials can, and because power over the economy attracts factions that want to use it for themselves.",
        review: ["4.9", "marketplace", "How much should government regulate?"],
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
          "In The Wealth of Nations, Adam Smith wrote that we get our dinner not from the kindness of the butcher or the baker, but “from their regard to their own interest.” Sellers who want to earn a living have to offer what buyers want. In Federalist No. 10, James Madison warned about factions, groups that act together for their own benefit and against the good of others. He wrote that property is the most common and lasting source of them.",
        review: ["4.1", "smith", "Adam Smith and free enterprise"],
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
          "Smith’s point means that the public is often served without an order from anyone. If a baker sells poor bread, buyers leave, and no agency has to act. Madison’s warning shows what may go wrong when the government does act. A rule can help one industry and shut out its rivals, so each industry has a reason to press Congress for rules in its favor. The less the government regulates, the less there is for factions to capture.",
        review: ["4.9", "marketplace", "How much should government regulate?"],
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
          "Others say that firms without rules will pollute rivers or plan together to raise prices. Smith himself warned that people in the same trade often do this. The danger is real, so laws against such agreements should stay. But this calls for a few firm rules that keep competition alive, and not for a large role in deciding what firms make, whom they hire, and what they charge.",
        review: ["4.1", "smith", "Adam Smith and free enterprise"],
      },
    ],
    alternate:
      "The opposite claim can earn every point. You could argue for a larger role, use the commerce clause to show that the Constitution gives Congress this power, use Smith’s warning that sellers plot to raise prices, and answer the view that rules slow growth.",
    errors: [
      "Writing that Smith wanted no government. He gave it duties, including justice and public works.",
      "Writing “there should be some regulation” as a claim. Say larger or smaller, and say why.",
      "Confusing fiscal and monetary policy in an example.",
      "Repeating the quotation in (c) in new words. Explain how it supports your side.",
    ],
  }),
];
