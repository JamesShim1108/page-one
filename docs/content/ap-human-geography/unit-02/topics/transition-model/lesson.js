import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary:
    "How the demographic transition model explains changes in birth rates, death rates, and population growth.",
  minutes: 9,
  learningGoals: ["2.5 (IMP-2.B) Explain theories of population growth and decline."],
  bigIdea:
    "Populations do not grow because people begin to have more children. They grow because fewer people die.",
  context:
    "The demographic transition model is the center of this unit. Expect a question that gives you data and asks for the stage.",
  sections: [
    section(
      "five-stages",
      "Five stages.",
      [
        image(
          "transition",
          "A graph with five stages from left to right. The birth rate line is high through stages 1 and 2, falls in stage 3, and is low in stages 4 and 5. The death rate line is high in stage 1, falls quickly in stage 2, and stays low, rising a little in stage 5 above the birth rate. The space between the lines is widest at the end of stage 2.",
          "The gap between the two lines is natural increase.",
          [
            "In which stage does the population grow the fastest, and how can you tell?",
            "Stage 2 into early stage 3. The gap between the birth rate and the death rate is widest there.",
          ],
        ),
        table(
          "What happens in each stage",
          ["Stage", "Birth rate", "Death rate", "Growth"],
          [
            ["1", "High", "High", "Very slow"],
            ["2", "High", "Falling fast", "Fastest"],
            ["3", "Falling", "Low", "Slowing"],
            ["4", "Low", "Low", "Very slow"],
            ["5", "Very low", "Low, or rising a little", "Decline"],
          ],
        ),
        order(
          "Follow the causes",
          "Put the changes in the order in which they usually come.",
          [
            "Disease and famine keep the death rate as high as the birth rate",
            "Better food, clean water, and medicine lower the death rate",
            "The population grows quickly",
            "People move to cities, girls stay in school, and families choose to have fewer children",
            "Birth and death rates are both low, and growth slows almost to a stop",
          ],
          "Deaths fall because of health. Births fall later because of changes in how people live and what they want.",
        ),
        [
          "No country is in stage 1",
          "A few isolated groups may be. Every country now has a death rate that is far below what it was before modern medicine.",
        ],
      ],
      "Deaths fall in stage 2. Births fall in stage 3.",
    ),
    section(
      "which-stage",
      "Find the stage from the data.",
      [
        "Look at the birth rate first. If it is above about 30 per 1,000 and the death rate has fallen, it is stage 2. If the birth rate is in the middle and falling, it is stage 3. If both are low and close, it is stage 4. If deaths are more than births, it is stage 5.",
        sort(
          "Which stage?",
          "Use the birth and death rates per 1,000.",
          ["Stage 2", "Stage 3", "Stage 4", "Stage 5"],
          [
            [
              "Births 44, deaths 12",
              0,
              "The birth rate is still high, and deaths have fallen.",
            ],
            ["Births 12, deaths 9", 2, "Both are low and close together."],
            ["Births 7, deaths 12", 3, "There are more deaths than births."],
            ["Births 21, deaths 6", 1, "The birth rate is partway down."],
          ],
        ),
        "Pyramids fit the stages too. Stage 2 has a wide base. Stage 4 has nearly straight sides. Stage 5 has a base that is narrower than the middle.",
      ],
      "Compare the two rates, and then look at how high the birth rate is.",
    ),
    section(
      "epidemiological",
      "Why death rates change.",
      [
        "The epidemiological transition model explains the falling death rate by asking what people die of. In early stages, it is infection and famine, which strike the young. Later, it is heart disease and cancer, which strike the old.",
        table(
          "What people die of",
          ["Stage", "Main causes of death"],
          [
            ["1", "Infectious disease, famine, and injury"],
            ["2", "Fewer epidemics, thanks to clean water and better food"],
            ["3", "Heart disease and cancer"],
            ["4", "The same diseases, but later in life because of better care"],
            [
              "5 (proposed)",
              "Infections return, as germs resist medicine and travel is fast",
            ],
          ],
        ),
      ],
      "First infections, and then the diseases of old age.",
    ),
    section(
      "limits",
      "What the model leaves out.",
      [
        "The model was built from the history of Western Europe. Other countries may not follow the same path or the same schedule. England took more than a century. South Korea took a few decades.",
        "It also ignores migration, and it does not account for government policies such as China’s limit on births. Stage 5 is a later addition that some geographers debate.",
        [
          "Use it with care",
          "The model describes a pattern. It does not say that every country must follow it.",
        ],
      ],
      "It leaves out migration and policy, and it began with Europe.",
    ),
  ],
  terms: {
    "Demographic transition model":
      "A model of how birth rates, death rates, and population growth change as a society develops.",
    "Epidemiological transition":
      "The change over time in the main causes of death, from infections to diseases of old age.",
    "Natural increase": "Growth that comes from having more births than deaths.",
  },
  connections: [
    {
      type: "Think it through",
      title: "Why does the birth rate wait?",
      body: "In stage 2, parents still have six children, as their own parents did. In their experience, two or three may die. They also need workers on the farm. It takes years of seeing children survive before large families begin to seem unnecessary.",
      transferQuestion:
        "Why might a government that wants slower growth begin by making children healthier?",
      feedback:
        "When parents trust that their children will live, many choose to have fewer. So a lower infant mortality rate often leads to a lower birth rate later, though the population grows in the meantime.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
