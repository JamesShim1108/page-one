import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.14", {
  summary:
    "How integrated pest management combines biological, physical, and limited chemical controls.",
  minutes: 6,
  learningGoals: [
    "STB-1.C Describe integrated pest management.",
    "STB-1.D Describe the benefits and drawbacks of integrated pest management (IPM).",
  ],
  bigIdea:
    "Integrated pest management combines several methods, watches the pests, and uses chemicals last and least.",
  context:
    "In 5.6, you saw how sprays lead to resistance. IPM is the answer that the exam looks for.",
  sections: [
    section(
      "tools",
      "The toolbox",
      [
        table(
          "Kinds of method",
          ["Kind", "Examples"],
          [
            [
              "Biological",
              "ladybugs that eat aphids, or a disease that kills only the pest",
            ],
            ["Physical", "traps, nets, and pulling weeds"],
            ["Changes in planting", "crop rotation and intercropping"],
            ["Chemical, in small amounts", "a targeted spray when other methods fail"],
          ],
        ),
        "In crop rotation, a farmer plants a different crop in the field each year. A pest that eats only corn wakes in spring to a field of beans and starves. In intercropping, two crops grow side by side, so a pest cannot move easily from one meal to the next.",
        sort(
          "Which kind of method?",
          "Sort each one.",
          ["Biological", "Physical", "Changes in planting", "Chemical"],
          [
            [
              "Tiny wasps are released to lay eggs in caterpillars.",
              0,
              "A living enemy controls the pest.",
            ],
            ["Nets cover the young plants.", 1, "The net is a barrier."],
            ["Onions are planted between rows of carrots.", 2, "This is intercropping."],
            [
              "One corner of a field is sprayed after a count shows too many beetles.",
              3,
              "Chemicals are allowed in IPM if they are limited.",
            ],
          ],
        ),
      ],
      "Enemies, barriers, smart planting, and spray last.",
    ),
    section(
      "steps",
      "Watch first, act second",
      [
        order(
          "IPM on a farm",
          "Put the steps in order.",
          [
            "Prevent pests by rotating crops.",
            "Check the plants often, and count the pests.",
            "Decide whether there are enough pests to matter.",
            "Use biological and physical methods.",
            "Spray a small area if nothing else has worked.",
          ],
          "A few pests are normal. The aim is to keep damage low, and not to kill every insect.",
        ),
        [
          "IPM is not organic farming",
          "Organic rules forbid most synthetic pesticides. IPM allows them in small amounts. Do not write that IPM uses no chemicals.",
        ],
      ],
      "Count before you spray.",
    ),
    section(
      "judge",
      "Good and bad",
      [
        "IPM lowers the risk to wildlife, water supplies, and human health. Because less poison is used, pests become resistant more slowly. But it can be complex and expensive. Farmers need training, and someone has to walk the fields and count.",
        "Biological control can also go wrong. In 1935, Australia brought in cane toads to eat beetles in the sugarcane. The toads left most of the beetles alone, spread across the country, and poisoned animals that ate them.",
      ],
      "Safer and slower to fail, but harder to do.",
    ),
  ],
  terms: {
    "Integrated pest management (IPM)":
      "The use of several methods together to control pests with little harm to the environment.",
    "Biological control": "The use of a living enemy to control a pest.",
    "Crop rotation":
      "The planting of different crops in the same field in different years.",
    Intercropping: "The planting of two or more crops close together.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use the data",
      body: "A farm that sprayed every week spent $90 per hectare on pesticide and lost 12% of its crop. After three years of IPM, it spent $25 on pesticide and $40 on labor per hectare and lost 11%. (These figures are for practice.)",
      transferQuestion:
        "Do the data support the change to IPM? Name one thing that you would still want to know.",
      feedback:
        "Yes. The cost fell from $90 to $65 per hectare, and the loss fell slightly, from 12% to 11%. You might ask about training costs, the weather in those years, or whether nearby farms without IPM also lost less.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
