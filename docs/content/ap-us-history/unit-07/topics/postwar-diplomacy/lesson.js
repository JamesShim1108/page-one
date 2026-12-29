// Original Page One lesson for CED Topic 7.14.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.14", {
  summary:
    "In 1945, Berlin and Tokyo were rubble, London was broke, and Detroit was booming. What would the United States do with its new power?",
  minutes: 8,
  goals: [
    "Explain why the United States came out of the war so strong.",
    "Describe the meetings and institutions that shaped the peace.",
    "Explain why the alliance with the Soviet Union began to break.",
  ],
  bigIdea:
    "The ruin of Europe and Asia, and the American part in the victory, made the United States the most powerful nation in the world. This time it did not step back.",
  context:
    "The contrast with 1919 is worth learning by heart. It makes strong context for the Cold War and an easy comparison for an essay.",
  sections: [
    section(
      "strongest",
      "The last economy standing",
      ["WOR", "WXT"],
      [
        table(
          "The human cost, rounded",
          ["Nation", "Deaths, soldiers and civilians"],
          [
            ["Soviet Union", "About 24 million or more"],
            ["China", "About 15 million or more"],
            ["Germany", "About 7 million"],
            ["Japan", "About 3 million"],
            ["Britain", "About 450,000"],
            ["United States", "About 420,000"],
          ],
        ),
        "The numbers are estimates, and historians still revise them. The pattern is clear. Every other great power had been bombed, invaded, or bankrupted. The American mainland was untouched, and its economy had grown by more than half in five years.",
      ],
      "Others were ruined, and the United States had grown.",
    ),
    section(
      "wartime-meetings",
      "Three leaders at a table",
      ["WOR"],
      [
        "Allied leaders met during the war to plan the peace. At Yalta in February 1945, Roosevelt, Churchill, and Stalin agreed to divide Germany into zones, to found the United Nations, and to hold free elections in eastern Europe. Stalin also promised to enter the war against Japan.",
        "By the meeting at Potsdam that July, Roosevelt had died, and Truman had taken his place. Germany was beaten, and the Allies needed one another less. Stalin’s army held Poland, and free elections did not come.",
        order(
          "The alliance comes apart",
          "Put the events in order.",
          [
            "The Allies agree at Yalta on free elections in Poland.",
            "President Roosevelt dies.",
            "Germany surrenders.",
            "Truman tells Stalin at Potsdam about a powerful new weapon.",
            "Pro-Soviet governments take control across eastern Europe.",
          ],
          "The first event is from February 1945. The last one unfolded over the next three years.",
        ),
      ],
      "Shared enemies had held the alliance together.",
    ),
    section(
      "new-order",
      "A new kind of peace",
      ["WOR", "WXT"],
      [
        sort(
          "After which war?",
          "Decide which peace each fact belongs to.",
          ["After World War I", "After World War II"],
          [
            [
              "The Senate refuses to join a new world organization.",
              0,
              "This was the League of Nations.",
            ],
            ["The Senate votes 89 to 2 to join one.", 1, "This was the United Nations."],
            [
              "Germany is made to pay heavily, and American troops go home.",
              0,
              "Many people blamed this peace for the next war.",
            ],
            [
              "American troops stay in Germany and Japan to help rebuild them.",
              1,
              "Both became allies.",
            ],
            [
              "New banks are set up to steady world trade.",
              1,
              "The IMF and the World Bank came from the meeting at Bretton Woods.",
            ],
          ],
        ),
        "The leaders of 1945 had lived through 1919. They thought that tariffs, debts, and an empty chair at the League had helped to bring on the second war, and they built the new system to avoid them.",
      ],
      "The United States helped to design the peace and stayed to run it.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Bridge to Period 8",
      title: "What comes next?",
      body: "Two powers were left with the strength to shape the world. They had different economies, different governments, and very different memories of the war.",
      transferQuestion:
        "What would the Soviet Union, which had lost more than twenty million people, most want from the peace?",
      feedback:
        "It wanted never to be invaded from the west again, and so it wanted friendly governments between itself and Germany. American leaders saw the same policy as expansion. Both views help to explain the Cold War, which is the first subject of Period 8.",
      links: [
        {
          topicId: "apush-7-15",
          sectionId: "two-debates",
          label: "Compare the debates over America’s role",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7"],
});
