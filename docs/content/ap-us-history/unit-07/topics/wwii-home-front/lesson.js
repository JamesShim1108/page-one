// Original Page One lesson for CED Topic 7.12.
import { image, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.12", {
  summary:
    "The war ended the Depression and opened new jobs. It also put 120,000 people behind barbed wire because of where their families had come from.",
  minutes: 10,
  goals: [
    "Explain how the war changed the economy.",
    "Explain what women and Black, Mexican American, and other workers gained, and for how long.",
    "Explain the incarceration of Japanese Americans and the arguments about it.",
  ],
  bigIdea:
    "Total war gave the government more power and gave many Americans new chances. It also showed how far a democracy might go in limiting rights out of fear.",
  context:
    "Balance is the key to this topic. For each group, look for a gain and a limit.",
  sections: [
    section(
      "arsenal",
      "The arsenal of democracy",
      ["WXT"],
      [
        "In 1940, almost 15 percent of workers were unemployed. By 1944, the figure was just over 1 percent. Government orders for ships, planes, and tanks did what the New Deal had not done. Car makers stopped making cars and built bombers.",
        table(
          "Paying and planning for war",
          ["Measure", "What it did"],
          [
            ["Income tax for most workers", "Was now taken out of each paycheck"],
            ["War bonds", "Let citizens lend money to the government"],
            ["Rationing", "Limited gasoline, sugar, meat, and rubber"],
            ["War Production Board", "Decided what factories would make"],
          ],
        ),
        "American factories supplied Britain and the Soviet Union as well as millions of American troops. The CED calls this industrial base “pivotal.”",
      ],
      "War production ended the Depression and armed the Allies.",
    ),
    section(
      "opportunity",
      "New jobs, old barriers",
      ["SOC", "WXT"],
      [
        image(
          "we-can-do-it",
          "A poster of a woman in a blue work shirt and a red scarf with white dots. She rolls up her sleeve, bends her arm to show her muscle, and looks straight at the viewer. Words above her read: We can do it!",
          "J. Howard Miller made this poster for the Westinghouse company in 1943.",
          [
            "Who was the poster made for, and who sees it today?",
            "It hung for about two weeks in Westinghouse factories, to keep up the spirits of workers who already had jobs there. It became famous in the 1980s as a symbol of women’s strength. A source can take on a new meaning long after it was made.",
          ],
        ),
        sort(
          "Gain or limit?",
          "Decide what each fact shows about the war years.",
          ["A gain", "A limit"],
          [
            [
              "More than six million women take jobs during the war.",
              0,
              "Many of them were married and over the age of thirty-five.",
            ],
            [
              "Many women are dismissed when the soldiers return.",
              1,
              "Polls showed that most of them had wanted to stay.",
            ],
            [
              "Roosevelt bans discrimination in defense industries.",
              0,
              "A. Philip Randolph’s threat to march had won it.",
            ],
            [
              "The armed forces stay segregated.",
              1,
              "President Truman ordered an end to this in 1948.",
            ],
            [
              "Membership in the NAACP grows about ninefold.",
              0,
              "The war helped to build the movement of the 1950s.",
            ],
            [
              "White mobs attack Black workers and their families in Detroit in 1943.",
              1,
              "Housing and jobs were in short supply, and 34 people died.",
            ],
          ],
        ),
      ],
      "Doors opened for the length of the war, and the demand for rights grew.",
    ),
    section(
      "incarceration",
      "Behind barbed wire",
      ["SOC", "PCE"],
      [
        image(
          "manzanar",
          "A wooden sign hangs from two posts and reads Manzanar War Relocation Center. Behind it are a stone guardhouse, a parked car, low barracks, and snow-covered mountains under heavy clouds.",
          "Ansel Adams photographed the entrance to the camp at Manzanar, California, in 1943.",
          [
            "The sign says “relocation center.” What does the word leave out?",
            "It sounds like help with moving. The people inside had been forced from their homes, and guards with guns kept them there. The government did not let photographers show the guard towers, and so the words and the picture both need a careful reader.",
          ],
        ),
        "In February 1942, Roosevelt signed Executive Order 9066. The army then removed about 120,000 people of Japanese descent from the West Coast. Two-thirds of them were citizens. They could take what they could carry, and most lost homes and businesses. No one of Japanese descent in the United States was convicted of spying for Japan during the war.",
        "In Korematsu v. United States (1944), the Supreme Court upheld the order by six votes to three. Justice Murphy wrote that it fell into “the ugly abyss of racism.” In 1988, Congress apologized and paid $20,000 to each survivor.",
      ],
      "Fear and racism overrode the rights of citizens.",
    ),
    section(
      "new-arrivals",
      "Workers from Mexico",
      ["MIG", "SOC"],
      [
        "In the 1930s, the government had pushed Mexican families to leave. In 1942, it asked for workers. The Bracero Program brought Mexican men to American farms and railroads on short contracts. Pay and housing were often worse than had been promised.",
        "In the summer of 1943, sailors in Los Angeles attacked young Mexican Americans who wore zoot suits, and the police arrested the victims. About half a million Mexican Americans served in the armed forces during the war.",
      ],
      "Policy toward Mexican workers changed with the need for labor.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Compare two wars",
      body: "In 1918, the government jailed people for what they said. In 1942, it imprisoned people for their ancestry.",
      transferQuestion: "How would you compare the two limits on civil liberties?",
      feedback:
        "In both cases, leaders claimed that danger in wartime called for it, and the Supreme Court agreed. The difference is the target. The first punished speech by individuals after a trial. The second punished a whole group with no charges and no trials.",
      links: [
        {
          topicId: "apush-7-6",
          sectionId: "speech",
          label: "Review speech in World War I",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7", "korematsu-1944", "eo-8802"],
});
