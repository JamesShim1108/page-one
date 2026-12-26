// Original Page One lesson for CED Topic 7.9.
import { image, order, section, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.9", {
  summary:
    "In four years, one worker in four lost a job and thousands of banks closed. The crash of 1929 was the spark. What was the fuel?",
  minutes: 9,
  goals: [
    "Explain several causes of the Great Depression.",
    "Explain how the downturn fed on itself.",
    "Describe its effects, and Hoover’s response.",
  ],
  bigIdea:
    "The Depression had many causes, and the stock market crash was only the most visible. Weak banks, farm debt, unequal incomes, and falling trade turned a crash into a decade of hard times.",
  context:
    "Never write that the crash “caused” the Depression and stop there. Name one weakness that was already present.",
  sections: [
    section(
      "causes",
      "The weaknesses underneath",
      ["WXT"],
      [
        table(
          "Why it was so bad",
          ["Weakness", "What it led to"],
          [
            [
              "Stocks bought with borrowed money",
              "When prices fell in October 1929, loans could not be repaid",
            ],
            [
              "Small, uninsured banks",
              "About 9,000 banks failed between 1930 and 1933, and savings were lost",
            ],
            [
              "Farm debt and low crop prices",
              "Farmers could not pay the banks or buy goods",
            ],
            ["Unequal incomes", "Factories made more than most families could buy"],
            ["High tariffs and war debts", "World trade fell by more than half"],
          ],
        ),
        "The Federal Reserve had been created to stop such panics. It let the supply of money shrink, and this made the fall steeper.",
      ],
      "The crash hit an economy that was already weak.",
    ),
    section(
      "spiral",
      "How a slump feeds itself",
      ["WXT"],
      [
        order(
          "The downward spiral",
          "Start with the crash, and put the steps in order.",
          [
            "Stock prices fall, and people feel poorer.",
            "Families and companies spend less.",
            "Factories have goods that they cannot sell.",
            "Companies cut pay and lay off workers.",
            "Those workers buy even less.",
          ],
          "The last step leads back to the third. This is why the economy did not mend itself, as many leaders had expected.",
        ),
        "Between 1929 and 1933, the output of the economy fell by almost a third.",
      ],
      "Each cut in spending caused another cut.",
    ),
    section(
      "effects",
      "Hard times",
      ["SOC", "PCE"],
      [
        image(
          "migrant-mother",
          "A black-and-white photograph of a woman in worn clothes who looks past the camera with a tired, worried face. One hand is at her chin. Two children lean on her shoulders with their faces turned away, and a baby lies in her lap.",
          "Dorothea Lange took this photograph of a mother in a camp of pea pickers in Nipomo, California, in 1936.",
          [
            "Lange worked for a government agency. How might this have shaped the picture?",
            "The agency wanted support for its aid to poor farm families. Lange came in close and left out the older children and the tent, so the viewer meets one worried face. The hardship was real, and the picture was also made to persuade.",
          ],
        ),
        "The burden was not equal. Black workers were often the first to be dismissed. Hundreds of thousands of people of Mexican descent, many of them citizens, were pressed to leave for Mexico. On the southern Plains, drought and years of plowing turned the soil to dust, and families from Oklahoma and nearby states moved to California.",
        "President Herbert Hoover asked businesses to keep wages up, paid for some public works, and lent money to banks. He would not give direct aid to individuals. When veterans came to Washington in 1932 to ask for a bonus early, the army drove them out. That fall, Franklin Roosevelt won 42 of the 48 states.",
      ],
      "Suffering was wide and unequal, and voters turned to Roosevelt.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Three panics",
      body: "Panics in 1873 and 1893 had also brought bank failures, lost jobs, and strikes. The government did little in either one.",
      transferQuestion: "Why do you think that the Depression led to far larger reforms?",
      feedback:
        "It was deeper and lasted longer, and more people now worked for wages and could not go back to a farm. The Progressive Era had also given the government tools and an example. A strong answer uses at least two of these causes.",
      links: [
        {
          topicId: "apush-6-12",
          sectionId: "laissez-faire",
          label: "Review laissez-faire",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7", "historical-statistics"],
});
