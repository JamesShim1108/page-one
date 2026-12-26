// Original Page One lesson for CED Topic 7.11.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.11", {
  summary:
    "Between the wars, the United States signed peace treaties, lent money to Europe, and sent Marines to Nicaragua. Was it really isolationist?",
  minutes: 9,
  goals: [
    "Explain how the United States acted abroad in the 1920s without alliances.",
    "Explain why most Americans wanted to stay out of war in the 1930s.",
    "Trace the steps from neutrality to Pearl Harbor.",
  ],
  bigIdea:
    "After 1919, the United States acted abroad on its own terms and avoided promises to others. As Germany and Japan expanded, most Americans still opposed war, until Japan attacked in December 1941.",
  context:
    "“Isolationist” is only half right. A better word is “unilateral,” which means acting alone and by one’s own choice.",
  sections: [
    section(
      "alone-but-active",
      "Alone, but not absent",
      ["WOR", "WXT"],
      [
        table(
          "The United States abroad between the wars",
          ["Action", "What it shows"],
          [
            [
              "Washington Naval Conference (1921–1922)",
              "It would sign treaties to limit warships",
            ],
            [
              "Dawes Plan (1924)",
              "American banks lent Germany the money to pay Britain and France",
            ],
            [
              "Kellogg-Briand Pact (1928)",
              "It would condemn war, with no promise to act",
            ],
            ["Marines in Haiti and Nicaragua", "It used force close to home"],
            [
              "Good Neighbor Policy (1933)",
              "It promised to stop sending troops to Latin America",
            ],
          ],
        ),
        "The money moved in a circle. American banks lent to Germany, Germany paid Britain and France, and they paid their war debts to the United States. When American loans stopped after 1929, the circle broke.",
      ],
      "The nation used money, treaties, and sometimes Marines, and joined no alliance.",
    ),
    section(
      "staying-out",
      "The wish to stay out",
      ["WOR"],
      [
        "By the middle of the 1930s, many Americans thought that the last war had been a mistake. A Senate committee under Gerald Nye blamed bankers and arms makers. Congress passed Neutrality Acts that banned arms sales and loans to nations at war, and that kept Americans off their ships.",
        "The problem was that the acts treated the attacker and the victim alike. In October 1937, after Japan invaded China, Roosevelt suggested a “quarantine” of nations that broke the peace. The response was so mixed that he let the matter drop.",
        sort(
          "Step toward war, or step away?",
          "Decide what each action did.",
          ["Kept the nation out", "Moved it closer to the Allies"],
          [
            [
              "Congress bans loans to nations at war in 1936.",
              0,
              "Loans were blamed for 1917.",
            ],
            [
              "The Allies may buy arms if they pay cash and carry them away.",
              1,
              "Only nations with ships, such as Britain, could do so.",
            ],
            [
              "Fifty old destroyers go to Britain in return for bases.",
              1,
              "Roosevelt did this in 1940 without a vote in Congress.",
            ],
            [
              "The America First Committee holds large rallies.",
              0,
              "Its best-known speaker was Charles Lindbergh.",
            ],
            [
              "Congress passes Lend-Lease.",
              1,
              "The country would be “the great arsenal of democracy.”",
            ],
          ],
        ),
      ],
      "Memories of 1917 shaped the laws of the 1930s.",
    ),
    section(
      "road-to-war",
      "The road to Pearl Harbor",
      ["WOR"],
      [
        order(
          "From Asia to Hawaii",
          "Put the events in order.",
          [
            "Japan invades China.",
            "Germany invades Poland, and war begins in Europe.",
            "France falls to Germany.",
            "Congress passes the Lend-Lease Act.",
            "The United States stops selling oil to Japan.",
            "Japan attacks Pearl Harbor.",
          ],
          "The first event is from 1937. The last is December 7, 1941.",
        ),
        "Japan’s leaders wanted the oil and rubber of Southeast Asia, and they saw the American fleet in Hawaii as the main obstacle. The attack killed more than 2,400 Americans. Germany declared war on the United States four days later.",
      ],
      "The oil embargo and the attack ended the debate.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Look at the point of view",
      body: "In 1941, the America First Committee had about 800,000 members. They included pacifists, Midwestern farmers, critics of Britain, and some people who admired Germany or blamed Jews for the war.",
      transferQuestion:
        "Why should a historian be careful with the phrase “isolationists believed”?",
      feedback:
        "People reached the same position for very different reasons. Some hated war, some distrusted Britain, and a few sympathized with fascism. Before you generalize from one speech, ask which group the speaker belonged to.",
      links: [
        {
          topicId: "apush-7-5",
          sectionId: "treaty-and-senate",
          label: "Review the fight over the League",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7", "fdr-1937-chicago"],
});
