// Original practice questions for Topic 9.5. t-numbered items belong to the Unit 9
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.foreignBornTable };

export const bank = topicBank("9.5", [
  mc(
    "q01",
    "newcomers",
    "1.A",
    "After 1980, most immigrants to the United States came from",
    0,
    "Latin America and Asia",
    [
      ["Italy and Poland", "This was true around 1900."],
      ["Ireland and Germany", "This was true around 1850."],
      [
        "Britain and Canada, which had been favored by the laws of the 1920s",
        "Their share was small.",
      ],
    ],
    "The law of 1965 had ended the quotas that favored Europe.",
    "The “Italy” choice is plausible because it describes the last great wave of immigration, but that wave ended in the 1920s.",
    { kc: ["KC-9.2.II.B"] },
  ),
  mc(
    "q02",
    "sun-belt",
    "5.B",
    "Which of the following was a political effect of migration within the United States after 1980?",
    2,
    "Texas and Florida gained seats in Congress",
    [
      ["New York and Ohio gained seats in Congress", "They lost seats."],
      ["The Senate gave more seats to large states", "Each state has two."],
      [
        "The number of members in the House of Representatives was raised to more than six hundred",
        "It has remained at 435.",
      ],
    ],
    "Seats in the House move with the census every ten years.",
    "The “New York” choice is plausible because the state is still one of the largest, but it grew more slowly than the South and West.",
    { r: "causation" },
  ),
  mc(
    "q03",
    "newcomers",
    "5.B",
    "Which of the following statements best describes the part that immigrants played in the economy after 1980?",
    3,
    "They filled jobs at both ends, from farms and building sites to hospitals and software firms",
    [
      ["They worked only in farming", "They worked in many fields."],
      ["They were kept out of paid work by law", "Most worked."],
      [
        "They mostly took over the jobs of the managers of the largest companies in the country",
        "This describes very few.",
      ],
    ],
    "Some arrived with little schooling, and others with advanced degrees.",
    "The “farming” choice is plausible because farms did depend on immigrant workers, but they were only a part of the total.",
    { r: "causation", kc: ["KC-9.2.II.B"] },
  ),
  mc(
    "q04",
    "debate",
    "1.B",
    "The Immigration Reform and Control Act of 1986",
    1,
    "gave legal status to many people already here and fined employers who hired others",
    [
      ["ended all immigration from Mexico", "Immigration went on."],
      ["brought back the quotas of the 1920s", "Those had ended in 1965."],
      [
        "made every person who had been born in the Western Hemisphere a citizen of the United States",
        "It did nothing of the kind.",
      ],
    ],
    "About 2.7 million people gained legal status.",
    "The “ended” choice is plausible because the law was meant to reduce unauthorized immigration, but it did not stop immigration.",
    { kc: ["KC-9.2.II.B"] },
  ),
  mc(
    "q05",
    "debate",
    "3.B",
    "Which evidence best supports the claim that views on immigration did not follow party lines in the 1980s?",
    0,
    "A Republican president signed a law that gave legal status to millions of people",
    [
      ["Immigrants settled in many different states", "This is not about parties."],
      [
        "Some people opposed immigration, and others supported it",
        "This does not mention parties.",
      ],
      [
        "The number of people who had been born in Asia grew faster than any other group in the decade",
        "This concerns population.",
      ],
    ],
    "President Reagan signed the act in 1986 with votes from both parties.",
    "The “some people” choice is plausible because it shows a divided public, but it does not show how the parties were divided.",
    { kc: ["KC-9.2.II.B"] },
  ),
  mc(
    "q06",
    "sun-belt",
    "1.B",
    "Which of the following helped to draw people to the South and West between 1980 and 2010?",
    3,
    "Jobs, lower costs of housing, and warm winters",
    [
      [
        "A federal law that paid each family to move",
        "There was no program of this kind.",
      ],
      [
        "The growth of steel mills in the region of the Great Lakes",
        "These were closing, and this region is in the North.",
      ],
      ["A shortage of land", "Land was cheaper and easier to find there."],
    ],
    "Cities such as Phoenix, Houston, and Atlanta about doubled in size or grew even more, counting their suburbs.",
    "The “steel mills” choice is plausible because jobs did shape migration, but the mills were closing, and people left.",
  ),
  mc(
    "q07",
    "newcomers",
    "5.A",
    "Immigration after 1980 was most like immigration around 1900 in that",
    1,
    "newcomers supplied labor and changed the culture of cities",
    [
      ["most people came from the same countries", "The countries were different."],
      [
        "there were no laws to limit who could enter",
        "Limits existed in both periods and were much stricter in the second.",
      ],
      [
        "most immigrants settled on free land that had been given to them under the Homestead Act",
        "This was not true of most in either period.",
      ],
    ],
    "In both periods, some native-born Americans feared the change.",
    "The “same countries” choice is plausible because Mexico was a source in both, but most people in 1900 came from Europe.",
    { r: "comparison", kc: ["KC-9.2.II.B"] },
  ),
  mc(
    "q08",
    "debate",
    "4.B",
    "A bill in 2005 that would have made it a crime to be in the country without papers led to huge marches in 2006. This is best understood in the context of",
    2,
    "a debate that had grown along with the number of unauthorized immigrants",
    [
      ["the first arrival of immigrants from Mexico", "This had begun long before."],
      [
        "a promise by both parties to end all border controls",
        "Neither party made this promise.",
      ],
      [
        "the end of the Cold War, which had caused most people to leave Mexico and Central America",
        "This was not the primary cause.",
      ],
    ],
    "By then, about 11 million people were living in the country without legal status.",
    "The “end of the Cold War” choice is plausible because wars in Central America had sent many people north in the 1980s, but the debate in 2006 was about a much larger movement.",
    { kc: ["KC-9.2.II.B"] },
  ),
  mc(
    "t01",
    "newcomers",
    "3.A",
    "Which of the following statements does the table support?",
    3,
    "The foreign-born share of the population almost tripled between 1970 and 2022",
    [
      [
        "The foreign-born population fell between 1980 and 1990",
        "It rose from 14.1 to 19.8 million.",
      ],
      [
        "About half of the population was foreign-born in 2010",
        "The share was 12.9 percent.",
      ],
      [
        "The number of foreign-born people grew faster in the 1970s than in any later decade shown",
        "The increase was largest in the 1990s.",
      ],
    ],
    "It went from 4.7 percent to 13.9 percent.",
    "The “1970s” choice is plausible because growth did begin in that decade, but the gain of 4.5 million was smaller than the gains that came later.",
    { ...T, kc: ["KC-9.2.II.B"] },
  ),
  mc(
    "t02",
    "newcomers",
    "5.B",
    "Which development did the most to make the change in the table possible?",
    0,
    "The end of national quotas in 1965",
    [
      ["The beginning of the Bracero Program", "This was in 1942, and it ended in 1964."],
      ["The passage of the Chinese Exclusion Act", "This kept people out."],
      [
        "The end of slavery and the ratification of the Fourteenth Amendment in 1868",
        "This was a century earlier.",
      ],
    ],
    "Relatives of citizens and residents could now come from any part of the world.",
    "The “Bracero” choice is plausible because it brought many workers from Mexico, but on short contracts and before the period in the table.",
    { ...T, r: "causation", kc: ["KC-9.2.II.B"] },
  ),
  mc(
    "t03",
    "debate",
    "4.B",
    "The foreign-born share in 2022 was closest to the share in",
    2,
    "1910, at the height of immigration from southern and eastern Europe",
    [
      ["1970, when the share was at its lowest point", "The table shows 4.7 percent."],
      ["1990", "The table shows 7.9 percent."],
      [
        "1945, after two decades of tight limits, depression, and war",
        "Immigration had been very low for years.",
      ],
    ],
    "In 1910, it was about 14.7 percent.",
    "The “1945” choice is plausible because it is also outside the table, but the quotas and the war had kept the share low.",
    { ...T, kc: ["KC-9.2.II.B"] },
  ),
]);
