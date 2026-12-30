// Essay practice in the AP English Language format (6 points for each essay). The first is
// a synthesis essay with six sources, one of them a graph.
import { essayRows, excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "How much should a park be used?",
    headline:
      "Write a synthesis essay with six sources on the purpose of national parks.",
    kind: "Synthesis",
    prompt:
      "National parks are meant to protect wild places and also to let people enjoy them. These two aims do not always agree. Read the six sources carefully. Then write an essay that develops your position on how far a national park should limit what its visitors can do. Use at least three of the sources, and say clearly which one you are using, for example “(Source A).” Allow 15 minutes for reading and 40 minutes for writing.",
    blocks: [
      excerpts.parksAct,
      excerpts.parksPinchot,
      excerpts.parksMuir,
      excerpts.parksRoosevelt,
      excerpts.parksVisits,
      excerpts.parksGeyser,
    ],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Take a position on how far a park should limit its visitors.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that takes a position that you can defend. “Parks have both benefits and problems” does not earn it.",
          ),
        ],
        answer:
          "A national park should be open to everyone but not to everything: because some damage can never be repaired, the harm that an act might do, and not how popular it is, should decide what visitors may do.",
        review: ["3.1", "two-orders", "Two ways to walk the path"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least three sources, and credit each one.",
        points: essayRows.body({
          evidence:
            "Earn the point if you use evidence from at least two sources that bears on the topic.",
          some: "Earn the point if you use at least three sources and explain how some of the evidence relates to your thesis.",
          line: "Earn the point if specific evidence from at least three sources supports every claim in one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence from your sources supports your reasoning.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example by exploring the tension between use and protection instead of choosing one and forgetting the other.",
        }),
        answer:
          "The law that created the Park Service asks for two things in one breath. It tells the service to “provide for the enjoyment” of the parks and to leave them “unimpaired for the enjoyment of future generations” (Source A). At first these seem to pull against each other. But the word “enjoyment” appears on both sides. The law does not ask us to choose between people and land. It asks us to choose between some people today and all the people who will come after them.\n\nThat is why closing the gates would be wrong. Theodore Roosevelt pointed out that wealthy people can always buy their own wild land. It is the person “of small or moderate means” who needs “big parks or reserves provided for the use of all our people” (Source D). A park that keeps visitors out to stay perfect has forgotten who owns it. If a limit must fall on someone, it should not fall on those who have nowhere else to go.\n\nStill, a crowd changes things. In 1916, the parks had fewer than half a million visits. In 2024, they had about 332 million (Source E). One careless person in 1916 was one careless person. The same small share of 332 million is an army. The guide to Norris Geyser Basin shows what such an army can do. Ebony Geyser may have died because of “objects thrown into its vent by thoughtless visitors,” and the minerals in the water then sealed them in place (Source F). Nobody meant to kill a geyser. Each person threw one thing. No ranger can undo it, and no visitor will see that geyser again.\n\nThis is where I part from Gifford Pinchot. He argues that conservation “demands the welfare of this generation first” (Source B), and for timber he may be right, since trees grow back. A geyser does not. Neither did the valley that John Muir tried to save when he asked if we would also “dam for water-tanks the people’s cathedrals and churches” (Source C). His comparison sounds excessive until we notice what the two have in common: once they are gone, no amount of money or regret brings them back.\n\nSo the rule should follow the harm. Let visitors hike, camp, and swim where a footprint fades by spring. Put up a rail, and mean it, where a coin can end what took thousands of years to make. A limit like that does not take the park away from the public. It is how the public keeps it.",
        review: ["3.3", "conversation", "Make the sources talk"],
      },
    ],
    alternate:
      "You could defend more use. Pinchot (Source B) says that waste can come from not using something, and Roosevelt (Source D) shows that parks matter most to people without money. You would then have to answer Source F.",
    errors: [
      "Writing one paragraph for each source. Give each paragraph a claim of your own.",
      "Quoting Muir and Pinchot without explaining how they answer each other.",
      "Using the graph only to say that visits rose. Explain what the rise means for your claim.",
      "Taking an idea from a source without naming it.",
      "Stating that Muir won. The valley was flooded.",
    ],
  }),
  frq(3, 2, {
    title: "A scientist buys an apple",
    headline: "Analyze how Huxley leads his listeners through an argument.",
    kind: "Rhetorical analysis",
    prompt:
      "In the early 1860s, the biologist T. H. Huxley gave evening lectures in London to an audience of working men. Many of them had left school as children. Read the passage carefully. Write an essay that analyzes the rhetorical choices Huxley makes to persuade his listeners that they already reason as scientists do.",
    blocks: [excerpts.huxleyApple],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Name what Huxley does and what it achieves with these listeners.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that you can defend about Huxley’s choices. A list of devices, such as “he uses an example and repetition,” does not earn it.",
          ),
        ],
        answer:
          "By letting his listeners live through a small event before he explains it, Huxley turns the hard words of science into names for something that they have already done, and so gives them a place in a world that had seemed closed to them.",
        review: ["3.1", "follow-one", "Follow one"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence from the lecture, such as quoted words.",
          some: "Earn the point if you also explain how some of the evidence relates to your thesis.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports the reasoning, and how more than one choice serves Huxley’s purpose.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example of what it meant to speak in this way to men who had been kept out of science.",
        }),
        answer:
          "Huxley opens in a shop and not in a laboratory. “Suppose you go into a fruiterer’s shop, wanting an apple,” he says, and the word “you” does its work at once. Nobody in the hall has to be told what a sour apple tastes like. The sentences are short and move from bite to bite: “hard and green,” then “hard, green, and sour,” then “hard and green” again. The repetition is almost dull, and that is its use. By the third apple, the listeners have refused it in their own minds before Huxley says that they will. They have done the reasoning. He has only described the fruit.\n\nThen he stops and speaks for them. “Nothing can be more simple than that, you think.” He knows that an audience of laborers may expect to be talked down to, and so he says the doubtful thing first and turns it around: if they look closely, they “will be greatly surprised.” What will surprise them is themselves. The compliment is hidden inside a promise, and it gives them a reason to follow him into harder ground.\n\nOnly now does the vocabulary arrive. “You have performed the operation of Induction,” he tells them. The word is grand, but the verb is in the past tense. They are not being asked to learn induction. They are being told that they have finished it. The rest of the paragraph keeps to this pattern, with “you generalize,” “you found,” and “you say,” so that every step of logic belongs to the listener. When he builds the formal argument at the end, “All hard and green apples are sour; this apple is hard and green, therefore this apple is sour,” it has the shape of something from a university, and it is made entirely of apples.\n\nHe also takes care not to flatter too much. Two apples, he admits, are “a very small basis.” The remark makes him sound honest, and it treats the audience as people who can judge evidence. That respect is the deepest persuasion in the passage. Huxley does not bring science down to working men. He shows them that they were standing in it all along.",
        review: ["3.1", "commentary", "Commentary is the glue"],
      },
    ],
    alternate:
      "You could organize the essay around the two halves of the passage: how the story wins agreement, and how the explanation spends it.",
    errors: [
      "Retelling the story of the apples. Explain what each part does to the audience.",
      "Calling the example “relatable” and stopping there. Say to whom, and what it allows Huxley to do next.",
      "Explaining induction instead of explaining why he explains it.",
      "Forgetting the audience. These listeners matter to almost every choice.",
    ],
  }),
];
