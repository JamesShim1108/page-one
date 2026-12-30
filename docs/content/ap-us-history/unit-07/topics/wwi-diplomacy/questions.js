// Original practice questions for Topic 7.5. t-numbered items belong to the Unit 7
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.wilsonWarMessage };

export const bank = topicBank("7.5", [
  mc(
    "q01",
    "neutral-to-war",
    "1.A",
    "When war began in Europe in 1914, President Wilson asked Americans to be",
    0,
    "neutral",
    [
      ["ready to invade Germany", "He hoped to stay out."],
      ["allies of Austria-Hungary", "The United States took no side."],
      [
        "willing to give up all trade with the nations that were at war",
        "Trade with the Allies grew.",
      ],
    ],
    "This was in line with a long tradition of staying out of Europe’s wars.",
    "The “trade” choice is plausible because it might have kept the nation neutral, but trade and loans to the Allies went on.",
  ),
  mc(
    "q02",
    "neutral-to-war",
    "5.B",
    "Which of the following most directly led the United States to declare war in 1917?",
    2,
    "German submarine attacks on ships",
    [
      ["A German landing in New York", "This never occurred."],
      ["The fall of Paris to the German army", "Paris did not fall."],
      [
        "A request from the League of Nations for American troops",
        "The League did not exist yet.",
      ],
    ],
    "Germany began to sink ships without warning in February 1917.",
    "The “landing” choice is plausible because Germany was a threat to American lives, but the threat was at sea.",
    { r: "causation" },
  ),
  mc(
    "q03",
    "neutral-to-war",
    "1.B",
    "The Zimmermann telegram angered Americans because in it Germany",
    1,
    "offered an alliance to Mexico",
    [
      ["demanded money from American banks", "Loans went to the Allies."],
      ["admitted that it had sunk the Maine", "The Maine sank in 1898 in Cuba."],
      [
        "announced that it had made peace with Britain and France",
        "No peace had been made.",
      ],
    ],
    "If Mexico joined the war, Germany would help it to win back land in Texas, New Mexico, and Arizona.",
    "The “Maine” choice is plausible because it is also about an attack that led to a war, but that was in 1898.",
  ),
  mc(
    "q04",
    "tipping-the-balance",
    "1.B",
    "Which of the following statements best describes the part that American troops played in the war?",
    3,
    "They arrived late, but their numbers helped to tip the balance",
    [
      [
        "They fought in Europe from the first month of the war",
        "The war began in 1914, and they fought in 1918.",
      ],
      [
        "They did most of the fighting on the Allied side",
        "The French and British armies did far more.",
      ],
      [
        "They remained at home and only sent supplies",
        "About two million went to France.",
      ],
    ],
    "Fresh soldiers arrived just as Germany was running out of them.",
    "The “most of the fighting” choice is plausible because the Americans did matter in 1918, but the CED calls their combat role “relatively limited.”",
    { kc: ["KC-7.3.II.B"] },
  ),
  mc(
    "q05",
    "treaty-and-senate",
    "1.A",
    "The last of Wilson’s Fourteen Points called for",
    2,
    "an association of nations to keep the peace",
    [
      [
        "heavy payments from Germany to the Allies",
        "This was in the treaty, not in his points.",
      ],
      ["an American colony in Africa", "He called for fairness in colonial claims."],
      [
        "a permanent alliance between the United States and Britain",
        "He wanted a group of all nations.",
      ],
    ],
    "This idea became the League of Nations.",
    "The “alliance” choice is plausible because it is also about security, but Wilson wanted to replace alliances.",
    { kc: ["KC-7.3.II.C"] },
  ),
  mc(
    "q06",
    "treaty-and-senate",
    "1.B",
    "Many senators opposed the Treaty of Versailles because they feared that the League would",
    0,
    "take from Congress the power to decide on war",
    [
      ["be too weak to collect German payments", "This was not their main fear."],
      ["bring back the draft of 1863", "The League did not relate to it."],
      ["let the president serve a third term", "The treaty did not deal with this."],
    ],
    "Article X asked members to protect one another against attack.",
    "The “weak” choice is plausible because some critics did say that the League would fail, but the debate was over American independence.",
    { kc: ["KC-7.3.II.C"] },
  ),
  mc(
    "q07",
    "treaty-and-senate",
    "5.B",
    "The Senate’s vote on the treaty is best seen as a continuity with",
    1,
    "Washington’s warning against permanent alliances",
    [
      [
        "the imperialist wish for new colonies",
        "The treaty was not about American colonies.",
      ],
      [
        "the Freeport Doctrine of Stephen Douglas",
        "This was about slavery in the territories.",
      ],
      [
        "the alliance with France that helped to win the American Revolution",
        "The Senate turned away from such ties.",
      ],
    ],
    "The Senate chose the older tradition of avoiding commitments in Europe.",
    "The “alliance with France” choice is plausible because it is a precedent for American ties to Europe, but the vote went the other way.",
    { r: "continuity", kc: ["KC-7.3.II.C"] },
  ),
  mc(
    "q08",
    "tipping-the-balance",
    "3.B",
    "Which evidence best supports the claim that the United States mattered to the Allied victory for more than its soldiers?",
    3,
    "American loans, food, and arms kept the Allies supplied",
    [
      [
        "American troops fought in the Meuse-Argonne in the fall of 1918",
        "This concerns soldiers.",
      ],
      ["About 116,000 Americans died in the war", "This concerns soldiers."],
      [
        "General John Pershing wanted his army to fight as a separate force",
        "This concerns how the soldiers were used.",
      ],
    ],
    "The flow of money and goods began well before 1917.",
    "The “Meuse-Argonne” choice is plausible because it shows an American part in the victory, but the claim asks for more than soldiers.",
    { kc: ["KC-7.3.II.B"] },
  ),
  mc(
    "t01",
    "neutral-to-war",
    "3.A",
    "In the excerpt, Wilson claims that the United States is going to war in order to",
    1,
    "defend democracy and the rights of nations",
    [
      [
        "win new territory in Europe",
        "He says that the nation wants nothing for itself.",
      ],
      [
        "punish the German people for having chosen a bad government",
        "He speaks of principles rather than of revenge.",
      ],
      ["collect the debts owed to American banks", "He does not mention debts."],
    ],
    "He names democracy, the rights of small nations, and a lasting peace.",
    "The “debts” choice is plausible because critics did say that bankers wanted the war, but Wilson does not say it.",
    { ...T },
  ),
  mc(
    "t02",
    "neutral-to-war",
    "4.B",
    "The argument in the excerpt marks a change from earlier policy because it",
    3,
    "calls the nation to fight in Europe for the sake of ideals",
    [
      ["asks Congress to vote on war", "Congress had voted on earlier wars as well."],
      ["says that war is a terrible thing", "Earlier leaders had said this."],
      [
        "claims that the United States should have a strong government at home and low taxes",
        "This is not in the excerpt.",
      ],
    ],
    "For more than a century, the nation had tried to stay out of Europe’s wars.",
    "The “Congress” choice is plausible because this was a step toward war, but the step was not new.",
    { ...T },
  ),
  mc(
    "t03",
    "treaty-and-senate",
    "5.B",
    "The goal of “a concert of free peoples” later led Wilson to support",
    0,
    "the League of Nations",
    [
      ["the Platt Amendment", "This was about Cuba in 1901."],
      ["the Neutrality Acts", "Congress passed these in the 1930s."],
      [
        "the purchase of the Virgin Islands from Denmark",
        "This was done for defense, before the speech.",
      ],
    ],
    "He hoped that nations acting together could prevent another such war.",
    "The “Neutrality Acts” choice is plausible because they were also a response to this war, but they aimed to keep the country out of the next one.",
    { ...T, r: "causation", kc: ["KC-7.3.II.C"] },
  ),
]);
