// Original Page One lesson for CED Topic 7.13.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.13", {
  summary:
    "Sixteen million Americans served in a war on two sides of the world. How was it won, and why do people still argue about how it ended?",
  minutes: 9,
  goals: [
    "Explain what Americans thought they were fighting for.",
    "Explain the reasons for the Allied victory.",
    "Describe the debate over the atomic bomb.",
  ],
  bigIdea:
    "The Allies won through cooperation, production, science, and the service of millions. The atomic bomb ended the war and opened an argument that has not closed.",
  context:
    "You will not be asked for the details of battles. Know why the Allies won, two campaigns, and both sides of the debate over the bomb.",
  sections: [
    section(
      "why-they-fought",
      "What the war was about",
      ["WOR", "NAT"],
      [
        "In January 1941, before the nation was at war, Roosevelt named four freedoms that everyone in the world should have: freedom of speech, freedom of worship, freedom from want, and freedom from fear. Posters and films repeated them for the rest of the war.",
        "As Allied armies moved into Germany and Poland in 1945, soldiers found the camps. Nazi Germany had murdered six million Jews, and millions of other people. American officials had known of the killing since 1942, and critics then and now have said that they did too little. In Asia, Japanese forces had killed huge numbers of civilians and prisoners.",
      ],
      "Americans saw the war as a fight for freedom, and what they found confirmed it.",
    ),
    section(
      "how-won",
      "How it was won",
      ["WOR", "WXT"],
      [
        order(
          "Turning points",
          "Put the events in order.",
          [
            "The American navy defeats Japan at Midway.",
            "The Soviet army stops Germany at Stalingrad.",
            "Allied troops land in Normandy on D-Day.",
            "Germany surrenders.",
            "Atomic bombs fall on Hiroshima and Nagasaki.",
          ],
          "The events run from June 1942 to August 1945.",
        ),
        table(
          "Why the Allies won",
          ["Reason", "Example"],
          [
            [
              "Cooperation",
              "Britain and the United States planned together, and the Soviet Union did most of the fighting against Germany",
            ],
            ["Production", "American factories built almost 300,000 aircraft"],
            ["Science", "Radar, code breaking, penicillin, and the atomic bomb"],
            ["Strategy", "Island-hopping in the Pacific, and two fronts in Europe"],
          ],
        ),
      ],
      "Allies, factories, science, and strategy worked together.",
    ),
    section(
      "service",
      "Who served",
      ["SOC"],
      [
        sort(
          "Match the group",
          "Match each fact with the people it describes.",
          ["Women", "Black Americans", "Japanese Americans", "Navajo"],
          [
            [
              "About 350,000 served in uniform, as pilots, nurses, and clerks.",
              0,
              "Some flew planes from factories to bases.",
            ],
            [
              "Their pilots trained at Tuskegee, Alabama.",
              1,
              "They flew more than fifteen thousand individual missions.",
            ],
            [
              "Their regiment, the 442nd, was among the most decorated in the army.",
              2,
              "Many had families in the camps.",
            ],
            [
              "Their language became a code that Japan never broke.",
              3,
              "The code talkers served with the Marines in the Pacific.",
            ],
            [
              "More than a million served, mostly in segregated units.",
              1,
              "Most were kept in supply and labor jobs for much of the war.",
            ],
          ],
        ),
        "Many came home expecting more. The G.I. Bill of 1944 paid for college and backed home loans, though Black veterans were often refused by local banks and schools.",
      ],
      "Service strengthened the claim to equal rights.",
    ),
    section(
      "bomb",
      "The bomb",
      ["WOR"],
      [
        "On August 6, 1945, one plane dropped one bomb on Hiroshima. A second fell on Nagasaki three days later. By the end of the year, as many as 200,000 people had died, most of them civilians. Japan announced its surrender on August 15.",
        table(
          "The argument",
          ["For using it", "Against using it"],
          [
            [
              "An invasion might have killed far more people on both sides",
              "Most of the dead were civilians",
            ],
            [
              "It ended the war quickly",
              "Japan was close to defeat, and the Soviet Union was about to attack",
            ],
            [
              "Japan had refused to surrender",
              "A demonstration or clearer terms might have worked",
            ],
          ],
        ),
        "Some historians add that Truman also wanted to impress the Soviet Union. For an essay, you do not have to decide who was right. You have to show that you know what each side rests on.",
      ],
      "The bomb hastened the end of the war and began a moral debate.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Think about sources",
      body: "Truman defended the bomb for the rest of his life. A group of scientists who had helped to build it asked in June 1945 for a demonstration first.",
      transferQuestion:
        "How does the position of each source affect its value to a historian?",
      feedback:
        "Each had special knowledge and a stake in the answer. Truman knew what he had been told by his generals, and he had to defend his decision. The scientists knew what the weapon could do, and they felt responsible for it. Use both, and say why each one saw it that way.",
      links: [
        {
          topicId: "apush-7-14",
          sectionId: "wartime-meetings",
          label: "Go to the postwar settlement",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7"],
});
