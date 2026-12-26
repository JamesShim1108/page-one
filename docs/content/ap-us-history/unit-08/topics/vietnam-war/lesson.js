// Original Page One lesson for CED Topic 8.8.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.8", {
  summary:
    "Four presidents said that the United States could not afford to lose Vietnam. None of them told the public how badly it was going.",
  minutes: 9,
  goals: [
    "Explain why the United States became involved in Vietnam.",
    "Explain why its military power did not bring victory.",
    "Explain how the war changed the debate over the power of the president.",
  ],
  bigIdea:
    "Containment led the United States into a civil war that it did not understand. The war divided the nation, cost millions of lives, and left Congress and the public less willing to trust a president.",
  context:
    "Learn the causes and the effects first, and the battles second. The effects at home are the part that essays use most.",
  sections: [
    section(
      "getting-in",
      "Step by step",
      ["WOR", "PCE"],
      [
        order(
          "How it grew",
          "Put the steps in order.",
          [
            "Vietnam defeats France and is divided in two.",
            "Eisenhower sends money and advisers to the South.",
            "Kennedy raises the number of advisers to about 16,000.",
            "Congress passes the Gulf of Tonkin Resolution.",
            "Johnson sends the first combat troops.",
          ],
          "The first step was in 1954, and the last was in 1965. No one step looked like a decision to go to war.",
        ),
        "The reason was containment, and also an image. If one nation in the region fell to communism, Eisenhower had said, the others would fall like a row of dominoes. For many Vietnamese, however, the war was the last part of a long fight against foreign rule, and Ho Chi Minh was its hero.",
        "In August 1964, Johnson said that North Vietnamese boats had attacked American ships twice. The second attack almost certainly never took place. Congress gave him the power to use force, with only two senators against.",
      ],
      "Small steps, taken out of fear of dominoes, led to a large war.",
    ),
    section(
      "the-war",
      "A war without a front",
      ["WOR", "SOC"],
      [
        "By 1968, more than 500,000 American troops were in Vietnam. They won most of the large battles. The enemy hid among farmers, moved at night, and waited. American planes dropped more tons of bombs than all sides had dropped in World War II, and chemicals such as Agent Orange stripped the forests. Each destroyed village made it harder to win support for the government in the South.",
        "At the end of January 1968, during the Tet holiday, Communist forces attacked more than a hundred towns and the American embassy in Saigon. They were beaten back with heavy losses. But the public had been told that the enemy was nearly finished. In March, Johnson said that he would not run again.",
        table(
          "What the draft meant",
          ["Group", "What often happened"],
          [
            ["College students", "Could put off service until 1971"],
            [
              "Young men who went to work after high school",
              "Were more likely to be drafted and sent to fight",
            ],
          ],
        ),
      ],
      "Power on the battlefield could not win the villages or the public.",
    ),
    section(
      "getting-out",
      "Getting out",
      ["PCE", "WOR"],
      [
        "President Nixon brought troops home and trained the South Vietnamese army to take their place. He also bombed Cambodia in secret and then invaded it. In 1971, newspapers printed the Pentagon Papers, a secret history that showed how leaders had misled the public since the 1940s. A cease-fire was signed in 1973. In April 1975, North Vietnam took Saigon.",
        sort(
          "Cost or lesson?",
          "Sort the effects of the war.",
          ["Human cost", "Change in American politics"],
          [
            [
              "About 58,000 Americans were killed.",
              0,
              "Many thousands more came home with lasting injuries.",
            ],
            [
              "Congress passed the War Powers Act.",
              1,
              "It asks presidents to get approval within sixty days.",
            ],
            [
              "Between one and three million Vietnamese died.",
              0,
              "Estimates differ, and many of the dead were civilians.",
            ],
            [
              "The draft was ended.",
              1,
              "The armed forces have been all volunteers since 1973.",
            ],
            [
              "The voting age was lowered to eighteen.",
              1,
              "If you were old enough to fight, people said, you were old enough to vote.",
            ],
          ],
        ),
      ],
      "The war ended in defeat and in new limits on presidents.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Who decides on war?",
      body: "The Constitution gives Congress the power to declare war and makes the president commander in chief. Congress has not declared war since 1942.",
      transferQuestion: "How did Vietnam change the debate over this question?",
      feedback:
        "It showed how far a president could go on the basis of one vague vote. The War Powers Act was an attempt to take some of the power back. Presidents of both parties have said that the act goes too far, and they have often sent troops without asking first, so the debate goes on.",
      links: [
        {
          topicId: "apush-7-5",
          sectionId: "neutral-to-war",
          label: "Compare 1917, when Congress voted",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8"],
});
