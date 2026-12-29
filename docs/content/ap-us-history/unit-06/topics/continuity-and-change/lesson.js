// Original Page One lesson for CED Topic 6.14.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.14", {
  summary:
    "How much did industry really change the country? Learn to argue about continuity and change, with the whole unit as evidence.",
  minutes: 9,
  goals: [
    "Explain the extent to which industrialization brought change from 1865 to 1898.",
    "Explain what stayed the same, and for whom.",
    "Write a thesis that weighs change against continuity.",
  ],
  bigIdea:
    "Industry changed how goods were made, where people lived, and what they argued about. It changed far less for sharecroppers, for women without the vote, and for those who believed in white supremacy.",
  context:
    "Continuity and change is one of three reasoning processes that can shape the long essay. The word “extent” in a prompt asks you to weigh the two sides.",
  sections: [
    section(
      "change",
      "What changed",
      ["WXT", "MIG", "PCE"],
      [
        table(
          "The United States in 1865 and 1898",
          ["Subject", "1865", "1898"],
          [
            ["Railroads", "About 35,000 miles", "More than 180,000 miles"],
            [
              "Large businesses",
              "Few employed more than a thousand people",
              "Trusts and holding companies controlled whole industries",
            ],
            [
              "Immigrants",
              "Mostly from northern and western Europe",
              "Mostly from southern and eastern Europe",
            ],
            [
              "The Plains",
              "Largely Native land, with bison",
              "Farms, ranches, towns, and reservations",
            ],
            ["Federal regulation", "Almost none", "The first two laws, weakly enforced"],
          ],
        ),
      ],
      "Work, cities, the West, and business were all transformed.",
    ),
    section(
      "continuity",
      "What did not change",
      ["SOC", "PCE", "WXT"],
      [
        sort(
          "Change or continuity?",
          "Decide what each fact is best evidence of, for the years 1865 to 1898.",
          ["Change", "Continuity"],
          [
            [
              "Most Southern farm families still grow cotton on land owned by others.",
              1,
              "Sharecropping replaced slavery, and dependence on planters went on.",
            ],
            ["Women cannot vote in national elections.", 1, "Suffrage came in 1920."],
            [
              "Steel output grows more than three hundred times.",
              0,
              "This is growth on a new scale.",
            ],
            [
              "White supremacy shapes law and custom.",
              1,
              "Its form changed, from Black Codes to Jim Crow, and its aim did not.",
            ],
            [
              "Workers join national unions.",
              0,
              "The Knights and the AFL were new in size and reach.",
            ],
            [
              "Americans argue over how far the government should aid business.",
              1,
              "The argument goes back to Hamilton and Jefferson.",
            ],
          ],
        ),
        [
          "Change inside continuity",
          "The best essays notice when a thing changed its form and kept its effect. Racial control in the South is the clearest example in this unit.",
        ],
      ],
      "Race, land in the South, women’s status, and old political debates show continuity.",
    ),
    section(
      "writing-the-essay",
      "From list to thesis",
      ["WXT", "SOC"],
      [
        "A list of changes is not an argument. A thesis has to say how much changed, and why you think so.",
        table(
          "Three tries at a thesis",
          ["Thesis", "Would it earn the point?"],
          [
            [
              "“There were many changes and continuities in this period.”",
              "No. It could be written about any period.",
            ],
            [
              "“Industrialization changed the United States.”",
              "No. It gives no reasoning.",
            ],
            [
              "“Although industry transformed work and cities, it left racial inequality in place, because Southern leaders used the new economy to keep Black workers on the land.”",
              "Yes. It takes a position on extent and gives a reason.",
            ],
          ],
        ),
        order(
          "Plan the essay",
          "Put the steps in a useful order.",
          [
            "Read the prompt, and underline the dates and the word “extent.”",
            "List evidence in two columns: change and continuity.",
            "Decide which column is stronger, and why.",
            "Write a thesis that starts with “Although.”",
            "Give each paragraph one claim, with specific evidence.",
          ],
          "“Although” puts the weaker side first and leaves your main claim for the end of the sentence.",
        ),
      ],
      "Weigh, decide, and give a reason.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Bridge to Period 7",
      title: "What comes next?",
      body: "In 1898, the United States went to war with Spain. In the next twenty years, reformers called Progressives took up many of the demands of farmers, workers, and settlement houses.",
      transferQuestion:
        "Which development of Period 6 do you think did the most to shape the Progressive movement, and why?",
      feedback:
        "Many answers can work. For example, you could argue that the growth of cities mattered most, because crowding, disease, and machines were problems that the middle class could see. A strong answer names a specific Progressive reform and links it back.",
      links: [
        {
          topicId: "apush-6-11",
          sectionId: "critics",
          label: "Review the critics",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "historical-statistics"],
});
