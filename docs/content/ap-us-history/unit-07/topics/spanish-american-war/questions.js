// Original practice questions for Topic 7.3.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("7.3", [
  mc(
    "q01",
    "why-war",
    "1.A",
    "The United States went to war with Spain in 1898 after a rebellion in",
    3,
    "Cuba",
    [
      ["Mexico", "Mexico had been independent since 1821."],
      ["Panama", "Panama broke away from Colombia in 1903."],
      ["the Dominican Republic", "It was not under Spanish rule in 1898."],
    ],
    "Cubans had been fighting for independence since 1895.",
    "The “Panama” choice is plausible because the United States also acted there, but this was five years later.",
  ),
  mc(
    "q02",
    "why-war",
    "5.B",
    "Which of the following best explains why many Americans came to favor war with Spain?",
    1,
    "Newspapers printed shocking stories of Spanish cruelty in Cuba",
    [
      ["Spain had attacked cities on the coast of Florida", "No such attack occurred."],
      [
        "Spain had refused to sell the Philippines to American buyers who had offered to pay",
        "The Philippines were not the issue before the war.",
      ],
      [
        "Cuba had asked to become a state of the Union",
        "Cuban rebels wanted independence.",
      ],
    ],
    "The sinking of the battleship Maine in Havana harbor then turned anger into a demand for war.",
    "The “attacked cities” choice is plausible because Americans did believe that Spain had attacked the Maine, but that was in Havana.",
    { r: "causation" },
  ),
  mc(
    "q03",
    "territories",
    "1.A",
    "In the treaty that ended the war, Spain gave the United States",
    0,
    "Puerto Rico, Guam, and the Philippines",
    [
      [
        "Cuba, Hawaii, and Alaska",
        "Alaska came from Russia, and Hawaii was annexed by Congress.",
      ],
      ["Panama and the right to build a canal there", "These came from Panama in 1903."],
      [
        "Florida and all of its lands west of the Mississippi River",
        "Florida came in 1819.",
      ],
    ],
    "The United States paid $20 million for the Philippines.",
    "The “Cuba” choice is plausible because the war was fought over Cuba, but the island became independent, with limits.",
  ),
  mc(
    "q04",
    "territories",
    "1.B",
    "The Platt Amendment limited the independence of Cuba by",
    2,
    "letting the United States step in to protect its interests there",
    [
      ["making the island a state", "Cuba was never a state."],
      [
        "giving the island back to Spain for a term of twenty years",
        "Spain left permanently in 1898.",
      ],
      ["banning all trade between the two countries", "Trade grew."],
    ],
    "Cuba had to accept the amendment in its constitution, and it also gave the navy a base at Guantánamo Bay.",
    "The “state” choice is plausible because some Americans did want to annex Cuba, but Congress had promised in the Teller Amendment not to.",
  ),
  mc(
    "q05",
    "philippines",
    "1.B",
    "After 1898, Emilio Aguinaldo and his followers fought American troops because they",
    1,
    "had expected independence and not a new ruler",
    [
      ["wanted to return to Spanish rule", "They had fought against Spain."],
      ["had been hired by Germany to take the islands", "There is no basis for this."],
      [
        "were angry that the United States would not make the islands a state",
        "They wanted independence.",
      ],
    ],
    "They had been fighting Spain before the Americans arrived.",
    "The “state” choice is plausible because it is about the status of the islands, but Aguinaldo had declared a republic.",
  ),
  mc(
    "q06",
    "philippines",
    "3.B",
    "Which evidence best supports the claim that the war in the Philippines was larger than the war with Spain?",
    3,
    "It lasted more than three years and killed far more people",
    [
      ["It was fought with the help of the navy", "Both wars were."],
      [
        "It began after the treaty with Spain had been signed in Paris in December 1898",
        "The date does not address size.",
      ],
      [
        "It was opposed by the Anti-Imperialist League",
        "This shows only that it was debated.",
      ],
    ],
    "Fighting with Spain lasted for about four months in 1898.",
    "The “began after” choice is plausible because it is a true fact about the war, but it does not compare the two wars.",
  ),
  mc(
    "q07",
    "territories",
    "5.B",
    "One effect of the war was that the United States",
    0,
    "became more involved in Asia",
    [
      ["ended its trade with China", "It wanted more trade there."],
      ["withdrew from the Caribbean", "It became more active there."],
      [
        "gave up building a navy, since Spain had been its only rival at sea",
        "The navy kept growing.",
      ],
    ],
    "With the Philippines as a base, Secretary of State John Hay asked other powers for an “Open Door” to trade in China.",
    "The “China” choice is plausible because China was a main concern, but the aim was to keep its markets open.",
    { r: "causation" },
  ),
  mc(
    "q08",
    "philippines",
    "4.B",
    "Which later event most clearly shows the same tension as the war in the Philippines, between American ideals and control over other peoples?",
    2,
    "The long American occupation of Haiti after 1915",
    [
      [
        "The passage of the Nineteenth Amendment in 1920",
        "This concerned voting rights at home.",
      ],
      [
        "The purchase of Alaska from Russia in 1867",
        "This came earlier and involved no war.",
      ],
      [
        "The decision to join the Allies in 1917 against Germany",
        "This was not about control of a colony.",
      ],
    ],
    "Marines remained in Haiti until 1934, while the United States spoke of self-government.",
    "The “Allies” choice is plausible because Wilson also spoke of democracy in 1917, but the United States did not rule its allies.",
  ),
]);
