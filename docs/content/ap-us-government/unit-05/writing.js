// Free-response practice in the AP U.S. Government format: Quantitative Analysis (4
// points), SCOTUS Comparison (4 points), Concept Application (3 points), and the
// Argument Essay (6 points).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "Who shows up?",
    headline: "Interpret census data on voting, and relate it to policy.",
    kind: "Quantitative Analysis",
    prompt:
      "The table shows the percent of adult citizens in each age group who told the Census Bureau that they voted in November 2024.",
    blocks: [
      table(
        "Voting by age, 2024 (U.S. Census Bureau)",
        ["Age", "Percent who voted"],
        [
          ["18 to 29", "51%"],
          ["30 to 44", "62%"],
          ["45 to 64", "70%"],
          ["65 and over", "75%"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the age group that was least likely to vote.",
        points: [["Read the data", "Earn the point for ages 18 to 29."]],
        answer: "Adults aged 18 to 29 were the least likely to vote.",
        review: ["5.2", "who-votes", "Who votes?"],
      },
      {
        id: "b",
        ask: "Describe the pattern in the relationship between age and voting.",
        points: [
          [
            "Describe a pattern",
            "Earn the point for stating that the share who voted rises with age, with support from the table.",
          ],
        ],
        answer:
          "The older the group, the larger the share that voted. It rises at every step, from 51% of the youngest group to 75% of the oldest.",
        review: ["5.2", "who-votes", "Who votes?"],
      },
      {
        id: "c",
        ask: "Draw a conclusion about how a structural barrier could help to cause the pattern that you described in part (b).",
        points: [
          [
            "Conclusion",
            "Earn the point for linking a rule or condition of voting, such as registration, to a reason that it would keep more young adults than older adults from voting.",
          ],
        ],
        answer:
          "In most states, people have to register again after they move to a new address. Young adults move often, for college and for work, and may miss the deadline. Older adults have usually lived in one place for years and are already registered. Therefore, the same rule keeps more young people from voting.",
        review: ["5.2", "rules", "State rules"],
      },
      {
        id: "d",
        ask: "Explain how the pattern in the table could affect the policies that members of Congress support.",
        points: [
          [
            "Connect to policymaking",
            "Earn the point for explaining that members who want to be reelected respond to the groups that vote most, such as by protecting Social Security or Medicare.",
          ],
        ],
        answer:
          "Members of Congress want to be reelected, so they listen most to people who vote. Because 75% of citizens over 65 vote, a member who agrees to cut Social Security risks losing many votes. A member who ignores the cost of college risks fewer, because only about half of young adults vote.",
        review: ["5.7", "budget", "The fight over the budget"],
      },
    ],
    alternate:
      "In (c), you could use the time that voting takes. Many young workers have jobs with changing hours and cannot leave to stand in line, while most people over 65 are retired.",
    errors: [
      "Stating in (b) that more older adults voted. The table shows shares of each group, and not numbers of people.",
      "Giving a reason in (c) that is not structural, such as that young people do not care. The question asks for a barrier.",
      "Omitting the link to reelection in (d). Explain why the votes matter to a member of Congress.",
      "Explaining in (d) why young people do not vote. That is part (c).",
    ],
  }),
  frq(5, 2, {
    title: "The bank and the ballot question",
    headline: "Compare an earlier case about corporate speech with Citizens United.",
    kind: "SCOTUS Comparison",
    prompt:
      "Massachusetts had a law that barred banks and other corporations from spending money to influence the vote on most ballot questions. In 1976, voters were to decide whether the state could adopt a new type of income tax. The First National Bank of Boston wanted to pay for ads against it. The state’s attorney general said that he would enforce the law, and the bank sued. In First National Bank of Boston v. Bellotti (1978), the Supreme Court ruled 5 to 4 for the bank. The majority said that the value of speech in informing the public does not depend on who the speaker is.",
    parts: [
      {
        id: "a",
        ask: "Identify the constitutional clause that is common to both First National Bank of Boston v. Bellotti (1978) and Citizens United v. Federal Election Commission (2010).",
        points: [
          [
            "Common clause",
            "Earn the point for the free speech clause of the First Amendment.",
          ],
        ],
        answer: "Both cases rest on the free speech clause of the First Amendment.",
        review: ["5.11", "citizens-united", "Citizens United v. FEC (2010)"],
      },
      {
        id: "b1",
        ask: "Describe the facts and the ruling in Citizens United that you will compare with Bellotti.",
        points: [
          [
            "Facts and ruling in Citizens United",
            "Earn the point for relevant facts and the holding, such as that a nonprofit corporation was barred from offering a film about a candidate near an election, and the Court ruled that independent political spending by corporations is protected speech.",
          ],
        ],
        answer:
          "In Citizens United, a nonprofit corporation wanted to offer a film that criticized Hillary Clinton shortly before the 2008 primaries. A federal law did not allow corporations to do this. The Court ruled that the government may not bar corporations from spending their own money on independent political speech.",
        review: ["5.11", "citizens-united", "Citizens United v. FEC (2010)"],
      },
      {
        id: "b2",
        ask: "Explain why the facts in both cases led to a similar ruling.",
        points: [
          [
            "Link the facts to the ruling",
            "Earn the point for explaining that in both cases a law stopped a corporation from spending its own money to speak about an election, and the Court said that political speech is protected whoever the speaker is.",
          ],
        ],
        answer:
          "In both cases, a law stopped a corporation from using its own money to speak to voters before an election. Neither wanted to give money to a candidate, so the risk of buying a favor was small. In each case the Court said that political speech is protected even when the speaker is a corporation, and so each law was struck down.",
        review: ["5.11", "give-or-spend", "Giving and spending"],
      },
      {
        id: "c",
        ask: "Describe an action that members of Congress who disagree with Citizens United could take to limit its effect.",
        points: [
          [
            "Action",
            "Earn the point for an action that could work, such as passing a law that requires more disclosure of donors, or proposing a constitutional amendment.",
          ],
        ],
        answer:
          "They could pass a law that requires groups to name their large donors in their ads. The Court upheld disclosure rules in Citizens United, so such a law would probably stand, and voters could judge who is paying for the message.",
        review: ["5.11", "pacs", "PACs and super PACs"],
      },
    ],
    alternate:
      "In (c), you could state that Congress could propose an amendment that allows limits on spending. It would need two-thirds of both houses and three-fourths of the states.",
    errors: [
      "Writing only “the First Amendment” in (a). Name the clause: free speech.",
      "Stating that Citizens United lets corporations give unlimited money to candidates. It is about independent spending.",
      "Omitting the difference between a ballot question and a race between candidates, if you use it. It is a fair point, but it does not explain why the rulings were alike.",
      "Stating in (c) that Congress can overturn the ruling with an ordinary law.",
    ],
  }),
  frq(5, 3, {
    title: "Water in the valley",
    headline: "Identify the iron triangle, and explain what could weaken it.",
    kind: "Concept Application",
    prompt:
      "This scenario is hypothetical. For twenty years, a House subcommittee has given steady funds to a federal agency that supplies cheap water to farms in a dry valley. The Valley Growers Association meets with the agency each month and gives money to the campaigns of the subcommittee’s members. This year, reporters show that nearby towns are running out of water. Scientists, town mayors, and environmental groups call for change, and the story is on the national news for weeks.",
    parts: [
      {
        id: "a",
        ask: "Describe the relationship among the subcommittee, the agency, and the Valley Growers Association.",
        points: [
          [
            "Iron triangle",
            "Earn the point for describing an iron triangle: a long relationship in which a committee, an agency, and an interest group all gain.",
          ],
        ],
        answer:
          "It is an iron triangle, a lasting relationship in which each of the three helps the others. The subcommittee funds the agency, the agency gives the growers cheap water, and the growers support the members’ campaigns.",
        review: ["5.6", "triangle", "Iron triangle or issue network?"],
      },
      {
        id: "b",
        ask: "In the context of the scenario, explain how the media act as a linkage institution.",
        points: [
          [
            "Media as a link",
            "Earn the point for explaining how the news coverage tells the public about the water policy and brings the public’s concern to officials, such as by agenda setting.",
          ],
        ],
        answer:
          "Few people knew about the water policy before the reporters wrote about it. The coverage told the public what the government was doing, and it put the issue on the national agenda, so that members of Congress now have to answer for it. In this way, the media carried information in both directions.",
        review: ["5.12", "roles", "Three jobs"],
      },
      {
        id: "c",
        ask: "In the context of the scenario, explain why the Valley Growers Association might still succeed in keeping the policy.",
        points: [
          [
            "Resources and access",
            "Earn the point for linking the growers’ resources, such as money, expertise, or access built over twenty years, to a reason that the policy would last.",
          ],
        ],
        answer:
          "The growers would each lose a great deal if the cheap water ended, so they will fight hard and for as long as it takes. They have twenty years of close contact with the agency and with the subcommittee’s members, who depend on their campaign money. The towns’ allies are many, but they may move on when the news does.",
        review: ["5.6", "power", "Why some groups win"],
      },
    ],
    alternate:
      "In (b), you could stress the watchdog role: the reporters found a harm that officials had not made public.",
    errors: [
      "Naming an iron triangle in (a) without stating what each partner gains.",
      "Stating in (b) that the media make the policy. They inform and press those who do.",
      "Stating in (c) that the growers have more members. The scenario does not say so.",
      "Calling the new alliance of mayors and scientists an iron triangle. It is closer to an issue network.",
    ],
  }),
  frq(5, 4, {
    title: "Do interest groups help democracy?",
    headline:
      "Defend a claim with a foundational document and knowledge of interest groups.",
    kind: "Argument Essay",
    prompt:
      "Develop an argument about whether interest groups strengthen or weaken representative democracy in the United States. Use at least one piece of evidence from one of these documents: Federalist No. 10, Letter from a Birmingham Jail, or the First Amendment to the Constitution. Use a second piece of evidence from another of these documents or from your knowledge of the course.",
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
          "Interest groups strengthen representative democracy, because they give people a voice between elections and because, where many groups compete, no single one can take control.",
        review: ["5.6", "good-or-bad", "Good for democracy?"],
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
          "In Federalist No. 10, James Madison argued that factions cannot be removed without destroying liberty. He said that a large republic would take in so many different interests that a majority would be less likely to unite against the rights of others. In the Letter from a Birmingham Jail, Martin Luther King Jr. defended organized direct action by the Southern Christian Leadership Conference, because city leaders had broken their promises and would not negotiate.",
        review: ["5.3", "linkage", "Four links"],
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
          "Madison’s argument shows why many groups are safer than few: each has rivals that watch it and answer it, so policy has to take several interests into account. King’s letter shows what groups do for people whom elections have failed. Many Black citizens of Birmingham could not vote, so no official had a reason to listen. By organizing, they made the nation listen, and laws followed. A democracy that heard people only on Election Day would have left them out.",
        review: ["5.7", "protest", "How protest changes policy"],
      },
      {
        id: "d",
        ask: "Respond to an opposing or alternate perspective with refutation, concession, or rebuttal.",
        points: [
          [
            "Response to another view",
            "Earn the point for describing another view and then answering it. Naming it is not enough.",
          ],
        ],
        answer:
          "Critics say that groups with money drown out everyone else, and that an iron triangle can shut the public out of a policy for years. It is true that access is not equal. But the cure is more groups and more openness, such as rules that make donors public, and not fewer voices. When the public learns about a closed arrangement, new groups form to challenge it.",
        review: ["5.6", "triangle", "Iron triangle or issue network?"],
      },
    ],
    alternate:
      "You could argue the other side: that groups weaken democracy because resources are unequal and free riders keep large groups weak. Citizens United and the iron triangle would be good evidence, and Madison’s own warning about factions would serve as the document.",
    errors: [
      "Writing “interest groups have good and bad effects.” This does not take a position.",
      "Using Madison only to say that factions exist. Explain what he expected to happen when there are many.",
      "Describing King’s letter without linking it to organized groups.",
      "Naming the opposing view and stopping. Answer it.",
    ],
  }),
];
