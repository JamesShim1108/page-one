// Original practice questions for Topic 7.2. t-numbered items belong to the Unit 7
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.antiImperialistPlatform };

export const bank = topicBank("7.2", [
  mc(
    "q01",
    "case-for-empire",
    "1.A",
    "Supporters of American expansion in the 1890s often pointed to",
    2,
    "the need for overseas markets",
    [
      ["the need to give colonies the vote", "Few supporters wanted this."],
      ["the wish to end all trade with Asia", "They hoped to increase that trade."],
      ["the advice in Washington’s Farewell Address", "Opponents used that speech."],
    ],
    "Leaders feared that factories would close if they could not sell their goods abroad.",
    "The “Asia” choice is plausible because Asia was at the center of the debate, but supporters wanted more trade there.",
  ),
  mc(
    "q02",
    "case-for-empire",
    "4.A",
    "The census report of 1890 and the work of Frederick Jackson Turner helped the case for expansion by suggesting that",
    0,
    "the western frontier had closed",
    [
      ["American cities had stopped growing", "They were growing fast."],
      [
        "farm prices would soon rise on their own, with no need for new markets",
        "Prices were low, and the report did not say this.",
      ],
      [
        "the navy was already the largest in the world",
        "The British navy was far larger.",
      ],
    ],
    "If open land at home had shaped the nation, some readers thought, it would now need new frontiers.",
    "The “navy” choice is plausible because naval power was part of the case, but Mahan argued that the navy was too small.",
  ),
  mc(
    "q03",
    "case-for-empire",
    "1.B",
    "Alfred Thayer Mahan argued that a great nation needed",
    3,
    "a strong navy, merchant ships, and bases overseas",
    [
      ["a large army stationed along its borders", "His subject was sea power."],
      ["treaties that would ban warships", "He wanted more of them."],
      [
        "high wages and an eight-hour day for the men who worked in its shipyards",
        "This was not part of his argument.",
      ],
    ],
    "His book of 1890 was read by leaders such as Theodore Roosevelt.",
    "The “large army” choice is plausible because it is also about military strength, but Mahan wrote about the sea.",
  ),
  mc(
    "q04",
    "case-against",
    "1.A",
    "Anti-imperialists most often argued that taking the Philippines would",
    1,
    "go against the principle of government by consent",
    [
      ["raise the price of American wheat overseas", "This was not their main argument."],
      [
        "bring too few new markets to pay for the navy’s growing fleet of steel ships",
        "Cost was mentioned, but principle came first.",
      ],
      ["give Spain a reason to remain in Cuba", "Spain had already lost Cuba."],
    ],
    "They pointed out that the United States itself had been born in a revolt against an empire.",
    "The “markets” choice is plausible because some opponents did doubt the profit, but their main argument was about liberty.",
    { kc: ["KC-7.3.I.B"] },
  ),
  mc(
    "q05",
    "case-against",
    "3.B",
    "Which fact best supports the claim that some anti-imperialists were not friends of racial equality?",
    2,
    "Some warned that annexation would let in people they saw as unfit for citizenship",
    [
      [
        "Some gave money to the American Anti-Imperialist League",
        "This shows only that they opposed empire.",
      ],
      ["Some were writers, such as Mark Twain", "This does not address race."],
      [
        "Some quoted the Declaration of Independence in their speeches",
        "This would point to a belief in equality.",
      ],
    ],
    "Racial ideas were used on both sides of the debate, a point that the CED makes directly.",
    "The “quoted the Declaration” choice is plausible because it is a common argument of the group, but it supports the opposite claim.",
    { kc: ["KC-7.3.I.B"] },
  ),
  mc(
    "q06",
    "compare",
    "5.A",
    "Imperialists and anti-imperialists were most alike in that both",
    0,
    "sometimes used racial theories to make their case",
    [
      ["wanted the Philippines to become a state", "Few on either side wanted this."],
      ["opposed all trade with other countries", "Both generally favored trade."],
      [
        "thought that the United States should follow the advice of Washington and stay out of Asia",
        "Only the anti-imperialists said this.",
      ],
    ],
    "One side spoke of a duty to “civilize” others, and part of the other side feared letting them in.",
    "The “Washington” choice is plausible because it is a real argument from the debate, but it belonged to one side.",
    { r: "comparison", kc: ["KC-7.3.I.A", "KC-7.3.I.B"] },
  ),
  mc(
    "q07",
    "case-for-empire",
    "5.B",
    "The argument for overseas expansion in the 1890s was most like which earlier idea?",
    3,
    "Manifest Destiny",
    [
      ["Nullification", "This was about the power of the states."],
      ["Popular sovereignty", "This was about slavery in the territories."],
      [
        "The “forty acres” promised to freed families in 1865",
        "This was about land for freedpeople.",
      ],
    ],
    "Both claimed that Americans were meant to spread their culture and institutions.",
    "The “popular sovereignty” choice is plausible because it also dealt with new territory, but it was about who would decide on slavery there.",
    { r: "continuity" },
  ),
  mc(
    "q08",
    "compare",
    "2.B",
    "A senator from a state with large factories gives a speech in favor of keeping the Philippines. Which fact about him most helps to explain his point of view?",
    1,
    "Companies in his state hoped to sell goods in Asia",
    [
      ["He was born before the Civil War", "Many people on both sides were."],
      [
        "He had once visited the capital of Spain",
        "This does not explain his view on markets.",
      ],
      [
        "Senators at the time were chosen by the legislatures of their states and not by the voters",
        "This was true of every senator.",
      ],
    ],
    "His interest in markets gives a reason for his argument.",
    "The “chosen by legislatures” choice is plausible because it is true of him, but it was just as true of the senators who disagreed.",
  ),
  mc(
    "t01",
    "case-against",
    "3.A",
    "Which of the following best states the main argument of the excerpt?",
    0,
    "Ruling another people against their will betrays American principles",
    [
      [
        "The war in the Philippines costs more than the islands are worth",
        "The platform speaks of principle rather than of cost.",
      ],
      [
        "The Philippines should be returned to Spain, which had governed the islands well",
        "It wants independence for the islands.",
      ],
      [
        "The army should use more soldiers to end the war quickly",
        "It wants the war to stop.",
      ],
    ],
    "The platform returns repeatedly to “the consent of the governed.”",
    "The “costs” choice is plausible because the authors do regret the deaths of soldiers, but their argument is about liberty.",
    { ...T, kc: ["KC-7.3.I.B"] },
  ),
  mc(
    "t02",
    "case-against",
    "2.A",
    "The phrase “the consent of the governed” was used by the authors mainly to",
    2,
    "remind readers of the Declaration of Independence",
    [
      [
        "show that the Filipinos had voted to join the United States",
        "No such vote had been held.",
      ],
      [
        "support the right of the president to make war without asking Congress",
        "They ask for Congress to act.",
      ],
      [
        "argue that women should be able to vote",
        "This is not the subject of the platform.",
      ],
    ],
    "The phrase comes from the nation’s own founding document, which made it difficult to answer.",
    "The “voted” choice is plausible because consent can mean a vote, but the authors say that the Filipinos were being ruled by force.",
    { ...T, kc: ["KC-7.3.I.B"] },
  ),
  mc(
    "t03",
    "compare",
    "5.A",
    "Which of the following would a supporter of annexation most likely have said in reply to the excerpt?",
    3,
    "The Filipinos are not ready to govern themselves, and we have a duty to teach them",
    [
      [
        "The Declaration of Independence was a mistake from the start",
        "Supporters did not say this.",
      ],
      [
        "The islands are too far away to be of any use to American ships",
        "Supporters thought that the islands were useful.",
      ],
      [
        "The Senate should give up all of the land that was won from Spain",
        "This would agree with the excerpt.",
      ],
    ],
    "Leaders such as Albert Beveridge argued that self-government was only for peoples who were “capable” of it.",
    "The “Senate” choice is plausible because the Senate did debate the treaty, but giving up the land was the other side’s aim.",
    { ...T, r: "comparison", kc: ["KC-7.3.I.A", "KC-7.3.I.B"] },
  ),
]);
