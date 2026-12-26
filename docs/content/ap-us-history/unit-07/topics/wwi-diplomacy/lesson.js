// Original Page One lesson for CED Topic 7.5.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.5", {
  summary:
    "In 1916, Wilson won an election with the slogan “He kept us out of war.” Five months later, he asked for one. Then the Senate turned down his peace.",
  minutes: 9,
  goals: [
    "Explain why the United States entered the war.",
    "Describe its part in the Allied victory.",
    "Explain why the Senate refused the treaty.",
  ],
  bigIdea:
    "The United States broke with its tradition and fought in Europe, and it helped to decide the war. Then the Senate stepped back from the peace that Wilson had planned.",
  context:
    "Two tensions run through this topic: neutrality against involvement, and Wilson’s ideals against the Senate’s caution.",
  sections: [
    section(
      "neutral-to-war",
      "From neutral to war",
      ["WOR"],
      [
        order(
          "Why 1917?",
          "Put the events in order.",
          [
            "War begins in Europe, and Wilson asks Americans to stay neutral.",
            "A German submarine sinks the Lusitania, with 128 Americans among the dead.",
            "Germany agrees to limit its submarine attacks.",
            "Germany returns to sinking ships without warning.",
            "Newspapers print the Zimmermann telegram.",
            "Congress declares war.",
          ],
          "The first event is from 1914, and the last is from April 1917.",
        ),
        "The nation had not been neutral in its trade. British ships controlled the sea, so American goods and loans went mostly to the Allies. A German victory would have put those loans at risk.",
        "Wilson put the case in terms of ideals. He told Congress that the world “must be made safe for democracy.” Six senators and fifty members of the House voted no.",
      ],
      "Submarines, the telegram, trade, and ideals led to war.",
    ),
    section(
      "tipping-the-balance",
      "Tipping the balance",
      ["WOR"],
      [
        "The country had a small army and had to build a large one with a draft. About two million Americans reached France, most of them in 1918. Germany had just moved troops from the east for one last attack. Fresh American soldiers helped to stop it and joined the drive that ended the war on November 11, 1918.",
        table(
          "Soldiers who died in the war, rounded",
          ["Nation", "Deaths"],
          [
            ["Germany", "About 2,000,000"],
            ["France", "About 1,400,000"],
            ["United States", "About 116,000"],
          ],
        ),
        "The table explains two things. The American part in the fighting was fairly small, as the CED says. And the French, who had lost so much, wanted a harder peace than Wilson did.",
      ],
      "The Americans came late and still mattered.",
    ),
    section(
      "treaty-and-senate",
      "The peace that the Senate refused",
      ["WOR", "PCE"],
      [
        "In January 1918, Wilson had listed Fourteen Points for a fair peace: open treaties, freedom of the seas, self-determination for peoples in Europe, and a League of Nations. At Versailles, the Allies made Germany accept blame and pay heavily. Wilson gave way on much of his list in order to save the League.",
        sort(
          "Three groups in the Senate",
          "Match each view with a group.",
          ["Wilson’s supporters", "Reservationists", "Irreconcilables"],
          [
            [
              "“Pass the treaty just as it stands.”",
              0,
              "Wilson told his party to accept no changes.",
            ],
            [
              "“Pass it, but make clear that only Congress can send us to war.”",
              1,
              "Henry Cabot Lodge led this group.",
            ],
            ["“No League, in any form.”", 2, "About a dozen senators took this view."],
            [
              "“Article X could drag us into any quarrel in Europe, so we need changes.”",
              1,
              "They objected to the promise to defend other members.",
            ],
          ],
        ),
        "Neither side would give way. The Senate voted the treaty down in 1919 and again in 1920, and the United States never joined the League.",
      ],
      "Fear of Article X, and Wilson’s refusal to bend, ended the treaty.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Which came from Washington’s time?",
      body: "In 1796, George Washington advised the nation to avoid permanent alliances. In 1917, Congress sent an army to Europe. In 1920, the Senate stayed out of the League.",
      transferQuestion:
        "Was American policy between 1917 and 1920 more of a change or more of a continuity?",
      feedback:
        "You can argue for either one. Sending an army to Europe was a sharp break. Refusing the League returned to the older path. A strong answer weighs both, and may say that the war was the exception and the Senate vote the rule, at least until 1941.",
      links: [
        {
          topicId: "apush-3-10",
          sectionId: "parties-and-foreign-policy",
          label: "Review the new republic",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7", "wilson-1917"],
});
