// Free-response practice in the AP Environmental Science format (Question 1: design an
// investigation). The study and its data are made up. Keys: tests/frq.test.mjs.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "Fertilizer in pond water",
    headline: "Analyze an experiment, interpret its data, and trace the flow of energy.",
    kind: "Design an investigation",
    prompt:
      "Students want to know how phosphorus from fertilizer affects a pond. They fill 12 identical jars with 1 liter of water from the same pond and place them under the same light at 22°C. They add different amounts of phosphate, with three jars for each amount. After 14 days, they measure the algae in each jar at noon and the dissolved oxygen just before the lights come on in the morning.",
    blocks: [
      table(
        "Mean results after 14 days (hypothetical data)",
        [
          "Phosphorus added (mg/L)",
          "Algae (µg chlorophyll/L)",
          "Dissolved oxygen before light (mg/L)",
        ],
        [
          ["0", "4", "8.1"],
          ["0.5", "11", "6.4"],
          ["1.0", "19", "3.9"],
          ["2.0", "21", "2.8"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Identify the scientific question that the students are investigating.",
        points: [
          [
            "Question",
            "Earn the point for a question that names both variables, such as “How does the amount of phosphorus added affect the growth of algae in pond water?”",
          ],
        ],
        answer:
          "How does the amount of phosphorus added to pond water affect the amount of algae that grows in 14 days?",
        review: ["1.6", "too-much", "Too much phosphorus"],
      },
      {
        id: "a2",
        ask: "Identify the independent variable and the control group.",
        points: [
          ["Independent variable", "Earn the point for the amount of phosphorus added."],
          [
            "Control group",
            "Earn the point for the jars with no phosphorus added (0 mg/L).",
          ],
        ],
        answer:
          "The independent variable is the amount of phosphorus added. The control group is the three jars with 0 mg/L added.",
        review: ["1.6", "too-much", "Too much phosphorus"],
      },
      {
        id: "a3",
        ask: "Describe one way to change the experiment that would make the results more reliable.",
        points: [
          [
            "Improvement",
            "Earn the point for a specific change, such as more jars for each amount, repeating the experiment, or testing water from several ponds. “Be more careful” does not earn the point.",
          ],
        ],
        answer:
          "Use ten jars for each amount of phosphorus in place of three. One unusual jar would then have less effect on the mean.",
        review: ["1.6", "too-much", "Too much phosphorus"],
      },
      {
        id: "b1",
        ask: "Use the data to describe the relationship between the amount of phosphorus added and the amount of algae.",
        points: [
          [
            "Trend with data",
            "Earn the point for stating that algae increase as phosphorus increases, with values such as 4 to 21 µg/L. You may also note that the increase slows after 1.0 mg/L.",
          ],
        ],
        answer:
          "As more phosphorus was added, the amount of algae increased, from 4 µg/L with none to 21 µg/L with 2.0 mg/L. The increase was small after 1.0 mg/L.",
        review: ["1.6", "too-much", "Too much phosphorus"],
      },
      {
        id: "b2",
        ask: "Explain why the jars with the most algae had the least dissolved oxygen in the morning.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that in the dark there is no photosynthesis to add oxygen, while respiration by the algae and by decomposers goes on using it.",
          ],
        ],
        answer:
          "Without light, algae do not photosynthesize, so no oxygen is added. The algae, and the bacteria that break down dead algae, keep using oxygen for respiration all night. More algae use more oxygen.",
        review: ["1.8", "gross-and-net", "Photosynthesis and respiration"],
      },
      {
        id: "b3",
        ask: "Explain why phosphorus often limits the growth of algae in freshwater ecosystems.",
        points: [
          [
            "Limiting factor",
            "Earn the point for stating that phosphorus is released slowly from rock and has no gas stage in the atmosphere, so little is available to organisms.",
          ],
        ],
        answer:
          "Phosphorus comes from the slow weathering of rock, and it has no major gas stage that could carry it in from the air. Therefore, it is in short supply, and adding it lets algae grow.",
        review: ["1.6", "no-gas", "No gas stage"],
      },
      {
        id: "c1",
        ask: "In the pond, algae are eaten by zooplankton, and zooplankton are eaten by minnows. If the algae store 8,000 kcal per square meter per year, calculate the energy available to the minnows. Use the 10% rule, and show your work.",
        points: [
          [
            "Setup",
            "Earn the point for multiplying by 10% twice, such as 8,000 × 0.1 × 0.1.",
          ],
          ["Answer", "Earn the point for 80 kcal per square meter per year."],
        ],
        answer:
          "Zooplankton: 8,000 × 0.1 = 800. Minnows: 800 × 0.1 = 80 kcal per square meter per year.",
        review: ["1.10", "the-rule", "The 10% rule"],
      },
      {
        id: "c2",
        ask: "Explain why only a small part of the energy in one trophic level reaches the next.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that organisms use most of their energy for life processes and lose it as heat, or that some parts are not eaten or digested.",
          ],
        ],
        answer:
          "Organisms use most of the energy they absorb for respiration, and it leaves as heat. Some of what is left is never eaten or digested, so it does not reach the next level.",
        review: ["1.10", "where-it-goes", "Where the energy goes"],
      },
    ],
    alternate:
      "In (a), a question about dissolved oxygen is also acceptable, because the students measured it. Then the dependent variable is dissolved oxygen.",
    errors: [
      "Naming the algae as the independent variable. It is what the students measure, so it is a dependent variable.",
      "Describing a trend without any values from the table.",
      "Stating that algae “use up the oxygen” without mentioning that it is dark. In the light they release more than they use.",
      "Using the 10% rule only once in part (c).",
    ],
  }),
];
