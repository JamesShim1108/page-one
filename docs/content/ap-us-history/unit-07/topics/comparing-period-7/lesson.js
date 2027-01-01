// Original Page One lesson for CED Topic 7.15.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.15", {
  summary:
    "A guide to comparing developments in Period 7, including two world wars, two eras of reform, and debates over foreign policy.",
  minutes: 9,
  goals: [
    "Compare the home fronts of the two world wars.",
    "Compare Progressive reform with the New Deal.",
    "Write a comparison thesis that explains a likeness or a difference.",
  ],
  bigIdea:
    "A comparison is an argument. It names a likeness and a difference, decides which one matters more, and gives a reason.",
  context:
    "Comparison is one of three reasoning processes in the long essay. The usual mistake is to describe the first thing, then the second, and never to compare them.",
  sections: [
    section(
      "two-wars",
      "Two home fronts",
      ["SOC", "WXT", "MIG"],
      [
        table(
          "The nation at war",
          ["Subject", "World War I", "World War II"],
          [
            ["Length of American fighting", "About nineteen months", "Almost four years"],
            ["Migration", "The Great Migration begins", "A second, larger movement"],
            [
              "Civil liberties",
              "Critics jailed for speech",
              "Japanese Americans incarcerated",
            ],
            [
              "Afterward",
              "A return to tradition in foreign policy",
              "Lasting world leadership",
            ],
          ],
        ),
        sort(
          "Which war?",
          "Decide whether each fact is true of the first war, the second, or both.",
          ["World War I", "World War II", "Both"],
          [
            [
              "Women take over jobs in industry.",
              2,
              "The number was far larger in the second war.",
            ],
            [
              "A president bans discrimination in defense work.",
              1,
              "This was Executive Order 8802.",
            ],
            [
              "The government sells bonds and uses posters.",
              2,
              "Both wars were sold to the public.",
            ],
            [
              "German-language classes are ended in many schools.",
              0,
              "In the 1940s, hostility was aimed mostly at Japanese Americans.",
            ],
            [
              "Black Southerners move to Northern cities for work.",
              2,
              "This is one of the strongest likenesses.",
            ],
          ],
        ),
      ],
      "The home fronts had much in common, and the second changed more.",
    ),
    section(
      "two-reforms",
      "Two waves of reform",
      ["PCE", "WXT"],
      [
        table(
          "Progressives and New Dealers",
          ["Question", "Progressive Era", "New Deal"],
          [
            [
              "What set it off?",
              "Problems of growth in good times",
              "The collapse of the economy",
            ],
            [
              "Main tool",
              "Rules, commissions, and amendments",
              "Rules, and also jobs and direct aid",
            ],
            [
              "Race",
              "Mostly ignored or supported segregation",
              "Some aid, with many excluded",
            ],
          ],
        ),
        "Both believed that government could solve problems that private action had not. The New Deal went further because the crisis was deeper.",
      ],
      "Same belief in government, with different tools and scale.",
    ),
    section(
      "two-debates",
      "Two debates over the world",
      ["WOR"],
      [
        "In 1899, Americans argued over the Philippines. In 1919, they argued over the League of Nations. Both times, one side quoted Washington’s advice to stay out of foreign quarrels. In 1899 that side lost, and in 1919 it won.",
        [
          "A better kind of comparison",
          "Do not stop at “both were debates about foreign policy.” Ask what changed. In 1899, the question was whether to rule others. In 1919, it was whether to make promises to others.",
        ],
      ],
      "The same tradition was used in two different arguments.",
    ),
    section(
      "thesis",
      "From table to thesis",
      ["PCE", "WOR"],
      [
        order(
          "Build a comparison essay",
          "Put the steps in a useful order.",
          [
            "Pick two or three categories, such as work, migration, and civil liberties.",
            "For each one, write down one likeness and one difference.",
            "Decide whether the likeness or the difference matters more overall.",
            "Write a thesis that says so and gives a reason.",
            "Give each body paragraph one category, with evidence from both wars.",
          ],
          "Paragraphs built on categories force you to compare. Paragraphs built on “first war, second war” do not.",
        ),
        table(
          "Two tries at a thesis",
          ["Thesis", "Would it earn the point?"],
          [
            [
              "“The two wars had similarities and differences.”",
              "No. It says nothing about these wars.",
            ],
            [
              "“Although both wars drew women and Black Southerners into industry, the second changed society more, because it lasted longer and ended a depression.”",
              "Yes. It weighs the two and gives reasons.",
            ],
          ],
        ),
      ],
      "Compare by category, and decide what matters more.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Practice with Period 6",
      body: "You can compare across units as well. The immigrants of the 1890s and the Black Southerners of the 1910s both moved to crowded cities for industrial work.",
      transferQuestion:
        "What is one important likeness and one important difference between these two movements?",
      feedback:
        "Both groups were pushed by poverty and pulled by factory jobs, and both built churches, newspapers, and neighborhoods of their own. The difference is that Black migrants were already citizens and faced a color line that most European immigrants and their children could cross in time.",
      links: [
        {
          topicId: "apush-6-8",
          sectionId: "push-and-pull",
          label: "Review push and pull",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7"],
});
