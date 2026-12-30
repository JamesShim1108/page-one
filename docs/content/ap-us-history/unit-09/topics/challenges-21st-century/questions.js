// Original practice questions for Topic 9.6. t-numbered items belong to the Unit 9
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.bushTerror };

export const bank = topicBank("9.6", [
  mc(
    "q01",
    "war-on-terror",
    "1.A",
    "The United States attacked Afghanistan in October 2001 because its government",
    1,
    "had sheltered the leaders of Al Qaeda",
    [
      ["had tested an atomic bomb", "Afghanistan had no such weapon."],
      ["had invaded Kuwait", "Iraq had done this in 1990."],
      [
        "had refused to sell oil to the United States in the crisis of the 1970s",
        "Afghanistan was not an oil exporter.",
      ],
    ],
    "The Taliban had refused to hand over Osama bin Laden.",
    "The “Kuwait” choice is plausible because it was the cause of an earlier war in the region, but against another country.",
  ),
  mc(
    "q02",
    "war-on-terror",
    "1.B",
    "The primary reason that the Bush administration gave for the invasion of Iraq in 2003 was that Iraq",
    3,
    "was hiding weapons of mass destruction",
    [
      [
        "had attacked Israel that year",
        "Iraq had fired missiles at Israel in 1991 rather than in 2003.",
      ],
      [
        "had carried out the attacks of September 11 by itself",
        "The attackers belonged to Al Qaeda.",
      ],
      [
        "had asked the United Nations to send American troops to protect it from Iran",
        "It did not ask for this.",
      ],
    ],
    "No such weapons were found after the invasion.",
    "The “September 11” choice is plausible because officials did suggest links between Iraq and Al Qaeda, but Iraq had not carried out the attacks.",
  ),
  mc(
    "q03",
    "liberty",
    "5.A",
    "The debate over the USA PATRIOT Act of 2001 was most like the earlier debate over",
    0,
    "the Espionage and Sedition Acts of World War I",
    [
      ["the Homestead Act", "This was about land."],
      ["the Seventeenth Amendment", "This was about the election of senators."],
      [
        "the Interstate Highway Act, which was also defended as a way to protect the nation",
        "Few people saw it as a danger to liberty.",
      ],
    ],
    "Both asked how much freedom should be given up for safety.",
    "The “Highway” choice is plausible because defense was one of its aims, but it did not raise questions about rights.",
    { r: "continuity", kc: ["KC-9.3.II.B"] },
  ),
  mc(
    "q04",
    "liberty",
    "3.B",
    "Which evidence best supports the claim that the war on terrorism raised questions about human rights?",
    2,
    "Prisoners were held for years at Guantánamo Bay without trial",
    [
      [
        "Airports added new checks for passengers",
        "This raised questions of comfort and privacy more than of human rights.",
      ],
      [
        "Congress created the Department of Homeland Security",
        "This was a change in government.",
      ],
      [
        "Many Americans flew flags outside their homes that fall",
        "This shows patriotism.",
      ],
    ],
    "The Supreme Court ruled that prisoners there had some rights to challenge their detention.",
    "The “airports” choice is plausible because it is about security and individuals, but it is a much smaller limit.",
    { kc: ["KC-9.3.II.B"] },
  ),
  mc(
    "q05",
    "economy-climate",
    "5.B",
    "Which of the following did the most to cause the financial crisis of 2008?",
    1,
    "Risky home loans that were packaged and sold to investors",
    [
      ["A sudden rise in tariffs like that of 1930", "Tariffs were low."],
      ["The end of all bank lending in the 1990s", "Lending had grown fast."],
      [
        "The return of soldiers from Iraq and Afghanistan, who could not find work or housing",
        "This was a real problem but not the cause.",
      ],
    ],
    "When house prices fell, banks around the world lost huge amounts of money.",
    "The “tariffs” choice is plausible because it was a cause of the Great Depression’s depth, but the two crises differed in this.",
    { r: "causation", kc: ["KC-9.3.II.D"] },
  ),
  mc(
    "q06",
    "economy-climate",
    "1.B",
    "Debates over climate change have led Americans to argue about",
    0,
    "how quickly to reduce the use of coal, oil, and gas",
    [
      ["whether the nation should return to the gold standard", "This concerns money."],
      ["whether to give the national parks to the states", "This is a separate debate."],
      [
        "how to divide the lands of the West among railroads and farmers",
        "This belonged to the 1800s.",
      ],
    ],
    "Scientists have found that burning these fuels is the primary cause of recent warming.",
    "The “national parks” choice is plausible because it is also about the environment, but it is not about climate.",
    { kc: ["KC-9.3.II.C"] },
  ),
  mc(
    "q07",
    "war-on-terror",
    "5.B",
    "One effect of the long wars in Afghanistan and Iraq was that by 2010 many Americans",
    3,
    "doubted that the nation should send troops to remake other countries",
    [
      ["wanted to bring back the draft", "There was little support for this."],
      [
        "thought that Congress should give the president more power to begin wars",
        "Many wanted less.",
      ],
      [
        "agreed that both wars had reached all of their goals in the first year of fighting",
        "Fighting had gone on for years.",
      ],
    ],
    "Troops remained in Afghanistan until 2021, which made it the longest American war up to that time.",
    "The “more power” choice is plausible because the power of the president was part of the debate, but the wars led many people to want limits.",
    { r: "causation" },
  ),
  mc(
    "q08",
    "economy-climate",
    "4.A",
    "The Dodd-Frank Act of 2010, which set new rules for banks, is best understood in the context of",
    2,
    "public anger after the financial crisis of 2008",
    [
      ["the end of the Cold War", "This was twenty years earlier."],
      ["the wish of large banks for stricter rules", "Most of them fought it."],
      [
        "the attacks of September 11, 2001, which had closed the stock market for several days",
        "The law answered another crisis.",
      ],
    ],
    "Many people had lost homes and jobs while the government rescued large banks.",
    "The “attacks” choice is plausible because the attacks also shook the economy, but the rules were about risky lending.",
    { kc: ["KC-9.3.II.D"] },
  ),
  mc(
    "t01",
    "war-on-terror",
    "3.A",
    "In the excerpt, Bush says that the enemy of the United States is",
    0,
    "a network of terrorists and any government that helps it",
    [
      [
        "the religion of Islam and all who follow it",
        "He says that Muslims are friends rather than enemies.",
      ],
      ["the nation of Iraq", "Iraq is not named in the excerpt."],
      [
        "every country without a freely elected government",
        "He speaks of those who support terrorists.",
      ],
    ],
    "He says that “the enemy of America is not our many Muslim friends.”",
    "The “every country” choice is plausible because he does contrast elected leaders with others, but he does not call all such nations enemies.",
    { ...T },
  ),
  mc(
    "t02",
    "war-on-terror",
    "4.A",
    "The speech was given",
    3,
    "nine days after the attacks of September 11, 2001",
    [
      ["on the day that American troops entered Iraq", "This was in March 2003."],
      [
        "at the end of the war in the Persian Gulf in 1991",
        "His father was president then.",
      ],
      [
        "in the first week of his presidency, before any attack had taken place",
        "He had been in office for eight months.",
      ],
    ],
    "Congress and the public were waiting to hear how the nation would respond.",
    "The “Iraq” choice is plausible because the phrase “war on terror” was used for that war as well, but it came later.",
    { ...T },
  ),
  mc(
    "t03",
    "liberty",
    "5.B",
    "Which action at home most directly followed from the goals in the excerpt?",
    1,
    "Congress gave the government more power to watch suspects",
    [
      [
        "Congress ended the income tax to help families",
        "The tax was cut but not ended.",
      ],
      ["Congress lowered the voting age", "This had been done in 1971."],
      [
        "Congress closed the Department of Defense and shared its work among the fifty states",
        "Defense spending grew.",
      ],
    ],
    "The USA PATRIOT Act passed by large majorities five weeks later.",
    "The “voting age” choice is plausible because it is tied to an earlier war, but it had been settled thirty years before.",
    { ...T, r: "causation", kc: ["KC-9.3.II.B"] },
  ),
]);
