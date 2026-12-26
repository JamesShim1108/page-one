// Original Page One lesson for CED Topic 7.1.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.1", {
  summary:
    "Two world wars, a great depression, and the first national radio shows: fifty-five years in which Americans argued over what government was for, and what their country owed the world.",
  minutes: 9,
  goals: [
    "Name the three big stories of Period 7 and how they connect.",
    "Put the main events of 1890 to 1945 in order.",
    "Write context that leads into an argument.",
  ],
  bigIdea:
    "Between 1890 and 1945, the United States became a world power and gave its national government far larger jobs at home. Each step set off an argument.",
  context:
    "This unit is one of the largest on the exam. It helps to know which decade you are in before you read a question’s source.",
  sections: [
    section(
      "three-stories",
      "Three stories at once",
      ["PCE", "WXT", "WOR"],
      [
        "The CED sorts this period into three stories. The economy grew and then crashed, and reformers changed the rules. Culture and population changed as people moved and as radio and film reached them. And a series of wars pulled the nation into the center of world affairs.",
        sort(
          "Which story?",
          "Match each event with the story it belongs to.",
          ["Economy and reform", "Culture and migration", "The world"],
          [
            [
              "Congress insures bank deposits.",
              0,
              "The FDIC was created in 1933, after thousands of banks had failed.",
            ],
            [
              "Black Southerners move to Chicago and Detroit.",
              1,
              "This was the Great Migration.",
            ],
            [
              "The Senate votes against the Treaty of Versailles.",
              2,
              "The vote kept the nation out of the League of Nations.",
            ],
            [
              "Families across the country hear the same radio program.",
              1,
              "Mass media helped to make a national culture.",
            ],
            [
              "Congress passes the Pure Food and Drug Act.",
              0,
              "Progressive reformers wanted rules for business.",
            ],
            [
              "The United States takes the Philippines from Spain.",
              2,
              "The nation now had a colony in Asia.",
            ],
          ],
        ),
      ],
      "Reform, culture, and war are the three threads of the period.",
    ),
    section(
      "timeline",
      "Get the order right",
      ["WOR", "PCE"],
      [
        order(
          "From empire to superpower",
          "Put these events in order, from first to last.",
          [
            "The United States defeats Spain and gains island territories.",
            "Progressives win four amendments to the Constitution.",
            "The stock market crashes, and the Great Depression begins.",
            "Congress passes the Social Security Act.",
            "Japan attacks Pearl Harbor.",
            "The war ends, and the United Nations is founded.",
          ],
          "The dates are 1898, 1913 to 1920, 1929, 1935, 1941, and 1945.",
        ),
        [
          "A handy trick",
          "Tie each decade to one person. Theodore Roosevelt goes with the 1900s, Wilson with the 1910s, Coolidge with the 1920s, and Franklin Roosevelt with the 1930s and early 1940s.",
        ],
      ],
      "If you know the decade, you can rule out half of the choices.",
    ),
    section(
      "using-context",
      "Context that does some work",
      ["PCE"],
      [
        "Suppose that the prompt asks about the goals of Progressive reform. Good context comes from before the topic, and it explains why the topic came about.",
        table(
          "Two tries at context",
          ["Sentence", "Does it work?"],
          [
            [
              "“Throughout history, people have wanted reform.”",
              "No. It is true of any place and time.",
            ],
            [
              "“After 1865, cities and corporations had grown faster than the rules that were meant to govern them, and Populists had already asked Washington for help.”",
              "Yes. It is specific, it comes first, and it leads into the reformers.",
            ],
          ],
        ),
      ],
      "Context comes before the topic and points toward the argument.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Look back",
      title: "What Period 6 left behind",
      body: "In 1892, the Populists had asked for an income tax, the direct election of senators, and control of the railroads. They lost.",
      transferQuestion:
        "What does it tell you that the first two of these were in the Constitution by 1913?",
      feedback:
        "A party can lose while its ideas win. Middle-class Progressives took up demands that farmers had made first, and they had more influence in both of the main parties. This is a good example of continuity across two periods.",
      links: [
        { topicId: "apush-6-13", sectionId: "populists", label: "Review the Populists" },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7"],
});
