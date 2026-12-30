// Original practice questions for Topic 6.3. t-numbered items belong to the Unit 6
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.zitkalaSchool, kc: ["KC-6.2.II.E"] };

export const bank = topicBank("6.3", [
  mc(
    "q01",
    "migrants",
    "1.A",
    "Which of the following best explains why the Exodusters moved to Kansas around 1879?",
    0,
    "They wanted land and safety from violence in the South",
    [
      [
        "They were sent there by the army to build forts",
        "They went by their own choice.",
      ],
      ["They had been promised jobs in the silver mines", "Kansas was a farming state."],
      [
        "They wished to join relatives who had come from Europe",
        "The Exodusters were African Americans from the South.",
      ],
    ],
    "After Reconstruction ended, thousands of Black Southerners left to start farms and towns in the West.",
    "The “mines” choice is plausible because jobs did draw many migrants west, but the Exodusters were looking for land and for safety.",
  ),
  mc(
    "q02",
    "war-for-the-plains",
    "5.B",
    "Which of the following was a major effect of the near extinction of the bison?",
    3,
    "Plains peoples lost the basis of their way of life",
    [
      [
        "Railroads stopped building across the Great Plains",
        "Railroad building sped up.",
      ],
      [
        "Settlers left the Plains because they had no meat",
        "Settlers raised cattle and crops.",
      ],
      [
        "The army closed its forts in the West",
        "The army remained and fought more wars.",
      ],
    ],
    "Without the bison, it was far harder to live outside of a reservation.",
    "The “settlers” choice is plausible because it links the bison with food, but it was Native peoples who depended on them.",
    { r: "causation", kc: ["KC-6.2.II.C"] },
  ),
  mc(
    "q03",
    "assimilation",
    "1.B",
    "The Dawes Act of 1887 was intended to",
    2,
    "replace tribal ownership of land with family farms",
    [
      ["return the Black Hills to the Lakota", "The Lakota did not get them back."],
      [
        "give each tribe full control over its own territory",
        "It weakened tribal control.",
      ],
      [
        "move all American Indians to one territory in the South",
        "This was closer to the policy of the 1830s.",
      ],
    ],
    "Its supporters thought that private land would lead people to relinquish tribal life.",
    "The “full control” choice is plausible because it is about land, but the law took power from the tribes.",
    { kc: ["KC-6.2.II.D"] },
  ),
  mc(
    "q04",
    "war-for-the-plains",
    "5.B",
    "The discovery of gold in the Black Hills most directly led to",
    1,
    "the breaking of the Treaty of Fort Laramie by the United States",
    [
      [
        "the passage of the Homestead Act by Congress",
        "This law was passed more than ten years earlier.",
      ],
      [
        "the opening of the Carlisle school in Pennsylvania",
        "The school was part of the policy of assimilation.",
      ],
      [
        "the first use of barbed wire on the Plains",
        "Barbed wire was used on farms and ranches.",
      ],
    ],
    "Miners entered land that had been set aside for the Lakota, and the government sided with the miners.",
    "The “Homestead Act” choice is plausible because it also brought settlers to the Plains, but it came before the discovery.",
    { r: "causation", kc: ["KC-6.2.II.D"] },
  ),
  mc(
    "q05",
    "migrants",
    "1.B",
    "Las Gorras Blancas cut fences in New Mexico in order to protest",
    0,
    "the loss of land that villages had shared",
    [
      ["the arrival of the Exodusters in the region", "Most Exodusters went to Kansas."],
      [
        "the high price of barbed wire for ranchers",
        "They opposed the fences rather than their price.",
      ],
      ["the use of reservations for American Indians", "Their own land was the issue."],
    ],
    "New owners had fenced off land that Mexican American families had long used in common.",
    "The “barbed wire” choice is plausible because the fences were made of it, but the protest was about land.",
    { kc: ["KC-6.2.II.C"] },
  ),
  mc(
    "q06",
    "assimilation",
    "4.A",
    "The Ghost Dance is best understood in the context of",
    3,
    "hunger, defeat, and loss of land on the reservations",
    [
      [
        "a government program to preserve Native ceremonies",
        "Officials tried to stop the ceremonies.",
      ],
      [
        "a victory over the army at Wounded Knee",
        "Wounded Knee was a massacre of the Lakota.",
      ],
      ["the growth of the bison herds after 1885", "The herds were almost gone."],
    ],
    "It promised a world in which the bison and the dead would return.",
    "The “government program” choice is plausible because officials paid close attention to the dance, but they feared it and tried to stop it.",
    { kc: ["KC-6.2.II.E"] },
  ),
  mc(
    "q07",
    "assimilation",
    "5.A",
    "Federal policy toward American Indians in the 1880s differed from the policy of the 1830s because it aimed mainly to",
    1,
    "absorb them into American society",
    [
      [
        "move them to lands west of the Mississippi River",
        "This was the aim of the 1830s.",
      ],
      [
        "recognize each tribe as an independent nation",
        "Congress ended treaties in 1871.",
      ],
      [
        "protect them from contact with settlers and schools",
        "The policy brought more contact with both.",
      ],
    ],
    "Removal gave way to assimilation through schools and private land.",
    "The “move them” choice is plausible because removal also took land, but it describes the earlier policy.",
    { r: "continuity", kc: ["KC-6.2.II.D"] },
  ),
  mc(
    "q08",
    "war-for-the-plains",
    "3.B",
    "Which evidence would best support the claim that American Indians resisted federal policy by military means?",
    2,
    "The defeat of Custer’s troops at the Little Bighorn",
    [
      [
        "The stories that Zitkála-Šá wrote about her school",
        "This was resistance through writing.",
      ],
      [
        "The refusal of parents to send children to school",
        "This was resistance, though not by force.",
      ],
      [
        "The signing of the Treaty of Fort Laramie",
        "This was an agreement rather than a battle.",
      ],
    ],
    "Lakota and Cheyenne fighters won the battle in June 1876.",
    "The “parents” choice is plausible because it is also resistance, but it did not use military force.",
    { kc: ["KC-6.2.II.D"] },
  ),
  mc(
    "t01",
    "assimilation",
    "2.A",
    "Which of the following best describes the author’s point of view in the excerpt?",
    3,
    "She felt that the school had taken away part of who she was",
    [
      [
        "She felt that the school had prepared her for a better life",
        "She describes fear and humiliation.",
      ],
      [
        "She felt that her mother was to blame for sending her away",
        "She longs for her mother’s comfort.",
      ],
      [
        "She felt that short hair was more practical at a school",
        "She writes that it made her look like “a coward.”",
      ],
    ],
    "She writes that she “lost [her] spirit” when her braids were cut.",
    "The “better life” choice is plausible because this is what the schools claimed to do, but it is not what she describes.",
    T,
  ),
  mc(
    "t02",
    "assimilation",
    "4.B",
    "The events in the excerpt occurred in the context of a federal policy that",
    0,
    "sought to replace Native cultures with American customs",
    [
      [
        "let tribes run their own schools on the reservations",
        "The author’s school was far from her home and was run by white teachers.",
      ],
      [
        "required all children in the nation to cut their hair",
        "The rule was for Native students at the schools.",
      ],
      [
        "paid American Indians for land taken in earlier wars",
        "The excerpt is not about payment for land.",
      ],
    ],
    "Boarding schools changed students’ clothing, hair, language, and religion.",
    "The “run their own schools” choice is plausible because the excerpt is about a school, but the tribes did not control it.",
    { ...T, kc: ["KC-6.2.II.D"] },
  ),
  mc(
    "t03",
    "assimilation",
    "2.B",
    "The author most likely published this account in English, in a national magazine, in order to",
    2,
    "show white readers what the schools did to children",
    [
      [
        "show teachers how to run a school with less conflict",
        "She criticizes the schools and does not give advice.",
      ],
      [
        "show Dakota families that the schools were safe",
        "The account shows the opposite.",
      ],
      [
        "show Congress that the treaties had been kept",
        "She does not discuss treaties here.",
      ],
    ],
    "Few readers had heard from a former student, and she used the language of the school to criticize it.",
    "The “teachers” choice is plausible because teachers might have read it, but nothing in the excerpt offers them advice.",
    T,
  ),
]);
