// Original practice questions for Topic 7.6. t-numbered items belong to the Unit 7
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.greatMigrationTable };

export const bank = topicBank("7.6", [
  mc(
    "q01",
    "speech",
    "1.A",
    "The Espionage and Sedition Acts of 1917 and 1918 were used to",
    2,
    "punish people who spoke against the war",
    [
      [
        "train spies to work behind German lines",
        "The laws were aimed at people in the United States.",
      ],
      [
        "give the vote to soldiers under the age of twenty-one",
        "The laws did not relate to voting.",
      ],
      ["set the prices of food and fuel", "Other wartime agencies did this."],
    ],
    "Eugene Debs, a Socialist leader, was sentenced to ten years for a speech.",
    "The “spies” choice is plausible because espionage means spying, but most of the people charged had only spoken or written.",
  ),
  mc(
    "q02",
    "speech",
    "1.B",
    "In Schenck v. United States (1919), the Supreme Court ruled that speech could be limited when it",
    0,
    "created “a clear and present danger”",
    [
      ["criticized any member of the government", "The Court did not go that far."],
      ["was printed in a language other than English", "Language was not the issue."],
      [
        "was given by a person who had not been born in the United States",
        "Citizenship was not the issue.",
      ],
    ],
    "Charles Schenck had mailed leaflets against the draft, and the Court let his conviction stand.",
    "The “criticized” choice is plausible because critics were jailed, but the Court tied its rule to danger in wartime.",
  ),
  mc(
    "q03",
    "speech",
    "5.B",
    "Which of the following best explains the Red Scare of 1919 and 1920?",
    3,
    "Fear of revolution after strikes, bombings, and events in Russia",
    [
      [
        "A sudden rise in the number of members of Congress who were Communists",
        "There was no such group.",
      ],
      [
        "A plan by the Allies to attack the United States",
        "The Allies made no such plan.",
      ],
      [
        "Anger at the high price of the uniforms worn by the army",
        "This did not cause it.",
      ],
    ],
    "The attorney general, A. Mitchell Palmer, answered with raids on suspected radicals.",
    "The “Congress” choice is plausible because people did fear Communists, but they were not a force in Congress.",
    { r: "causation" },
  ),
  mc(
    "q04",
    "great-migration",
    "1.A",
    "In the Great Migration, large numbers of African Americans moved from",
    1,
    "the rural South to cities in the North and West",
    [
      ["the North to farms in the South", "The movement went the other way."],
      ["the United States to Liberia in West Africa", "Few people made that journey."],
      [
        "cities on the Atlantic coast to new towns on the Great Plains",
        "This is not the pattern.",
      ],
    ],
    "Chicago, Detroit, and New York were among the main destinations.",
    "The “Great Plains” choice is plausible because the Exodusters had gone to Kansas in 1879, but this movement was to cities.",
    { kc: ["KC-7.2.II.C"] },
  ),
  mc(
    "q05",
    "great-migration",
    "5.B",
    "Why did Northern factories begin to hire more Black workers from the South after 1914?",
    2,
    "The war cut off immigration from Europe just as orders for goods rose",
    [
      [
        "Congress had passed a law against racial discrimination in hiring",
        "Congress did not ban this until 1964.",
      ],
      [
        "Factories wanted to train workers for new mills in the South",
        "The jobs were in the North.",
      ],
      [
        "Southern planters had asked them to do so",
        "Planters tried to stop workers from leaving.",
      ],
    ],
    "The draft then took many of the men who were already working there.",
    "The “law” choice is plausible because such an order did come in the next world war, but not in this one.",
    { r: "causation", kc: ["KC-7.2.II.B.i"] },
  ),
  mc(
    "q06",
    "great-migration",
    "3.B",
    "Which evidence best supports the claim that migrants met racism in the North as well as in the South?",
    0,
    "White mobs attacked Black neighborhoods in Chicago in 1919",
    [
      ["Wages in Chicago were higher than on Southern farms", "This shows opportunity."],
      [
        "Black newspapers told readers in the South about jobs",
        "This shows how news was spread.",
      ],
      [
        "Southern states passed laws that separated Black and white passengers on trains",
        "This concerns the South.",
      ],
    ],
    "The violence in Chicago and other cities that year came to be called the Red Summer.",
    "The “separated” choice is plausible because it is clear evidence of racism, but it is about the region that people were leaving.",
    { kc: ["KC-7.2.II.C"] },
  ),
  mc(
    "q07",
    "quotas",
    "1.B",
    "How did the war strengthen the campaign to limit immigration?",
    3,
    "It raised doubts about the loyalty of people with ties to Europe",
    [
      [
        "It brought more immigrants than in any earlier period",
        "The war cut immigration sharply.",
      ],
      ["It ended the work of nativist groups", "These groups grew."],
      [
        "It led Congress to give land to every immigrant who had served in the army",
        "Congress did not do this.",
      ],
    ],
    "German Americans were a first target, and suspicion spread to others.",
    "The “more immigrants” choice is plausible because the numbers had reached a peak just before the war, but the war itself reduced them.",
    { kc: ["KC-7.2.II.A.i"] },
  ),
  mc(
    "q08",
    "quotas",
    "4.A",
    "Several towns in 1918 stopped teaching German in their schools. This is best understood in the context of",
    1,
    "pressure to show complete loyalty during the war",
    [
      [
        "a lack of teachers after the influenza of that year",
        "The cause was suspicion of German culture.",
      ],
      [
        "a new law that made Spanish the second language of the nation",
        "The nation has never had a law like this.",
      ],
      [
        "the start of free public schools in the United States",
        "These had begun long before.",
      ],
    ],
    "Government posters and speeches told Americans to be on guard against enemies at home.",
    "The “lack of teachers” choice is plausible because influenza did close schools that year, but it does not explain why one language was dropped.",
    { kc: ["KC-7.2.I.C"] },
  ),
  mc(
    "t01",
    "great-migration",
    "3.A",
    "What does the table show about these three cities?",
    0,
    "Detroit’s Black population grew more than twentyfold between 1910 and 1930",
    [
      [
        "Chicago had the largest Black population of the three cities in 1930",
        "New York had the largest.",
      ],
      ["New York’s Black population fell between 1910 and 1920", "It rose."],
      ["Growth in all three cities had stopped by 1920", "Each grew again by 1930."],
    ],
    "It rose from 5,741 to 120,066.",
    "The “Chicago” choice is plausible because Chicago was a major destination, but the table shows more people in New York.",
    { ...T, kc: ["KC-7.2.II.C"] },
  ),
  mc(
    "t02",
    "great-migration",
    "5.B",
    "Which of the following best explains the change shown in the table?",
    2,
    "People left segregation and low pay in the South for work in cities",
    [
      [
        "The federal government moved families to cities where it had built houses",
        "There was no such program.",
      ],
      [
        "Large numbers of immigrants came from Africa in these years",
        "The movement was within the United States.",
      ],
      [
        "The three cities had taken in the farmland around them",
        "This does not explain the change.",
      ],
    ],
    "War work opened the way, and letters and newspapers brought others.",
    "The “federal government” choice is plausible because the war effort did create jobs, but people chose to move on their own.",
    { ...T, r: "causation", kc: ["KC-7.2.II.C"] },
  ),
  mc(
    "t03",
    "great-migration",
    "5.B",
    "Which development of the 1920s was most directly an effect of the change shown in the table?",
    3,
    "The Harlem Renaissance in music, art, and literature",
    [
      ["The trial of John Scopes in Tennessee", "This was about teaching evolution."],
      ["The rise in the number of cars on the road", "This came from mass production."],
      [
        "The refusal of the Senate to join the League of Nations",
        "This was a debate over foreign policy.",
      ],
    ],
    "Black writers and musicians from many places came together in New York.",
    "The “cars” choice is plausible because car factories did bring workers to Detroit, but the rise in cars came from cheaper production.",
    { ...T, r: "causation", kc: ["KC-7.2.II.C"] },
  ),
]);
