import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.9", {
  summary:
    "Why populations grow quickly as countries industrialize, and why the growth slows.",
  minutes: 8,
  learningGoals: ["EIN-1.D Define the demographic transition."],
  bigIdea:
    "As a country industrializes, death rates fall first, and birth rates fall later. In the time between, the population grows quickly.",
  context:
    "This last topic brings together birth rates, death rates, fertility, and age structure.",
  sections: [
    section(
      "four-stages",
      "Four stages.",
      [
        "The demographic transition is the change from high birth and death rates to low ones as a country develops.",
        graph(
          "The demographic transition model (simplified)",
          "Two curves over four stages. The birth rate stays near 40 through stage 2, falls during stage 3, and is near 12 in stage 4. The death rate starts near 38, falls quickly in stage 2 to about 14, and ends near 10. The gap between them is widest at the end of stage 2.",
          [0, 4],
          [0, 50],
          {
            axisLabels: { x: "stage", y: "per 1,000" },
            ticks: {
              x: [
                { at: 0.5, label: "1" },
                { at: 1.5, label: "2" },
                { at: 2.5, label: "3" },
                { at: 3.5, label: "4" },
              ],
              y: 10,
            },
            curves: [
              {
                through: [
                  [0, 40],
                  [1, 40],
                  [1.9, 39],
                  [2.4, 29],
                  [3, 14.5],
                  [3.4, 12.5],
                  [4, 12],
                ],
                label: "births",
                labelAt: 1.9,
                labelPosition: "ne",
              },
              {
                through: [
                  [0, 38],
                  [0.9, 37],
                  [1.4, 24],
                  [2, 14],
                  [3, 10.5],
                  [4, 10],
                ],
                color: 3,
                dashed: true,
                label: "deaths",
                labelAt: 1.5,
                labelPosition: "sw",
              },
            ],
            asymptotes: [{ x: 1 }, { x: 2 }, { x: 3 }],
          },
        ),
        table(
          "What happens in each stage",
          ["Stage", "Births and deaths", "Growth"],
          [
            ["1 Preindustrial", "Both high", "Slow, or none"],
            ["2 Transitional", "Births high, deaths falling", "Very fast"],
            ["3 Industrial", "Births falling, deaths low", "Fast, and slowing down"],
            ["4 Postindustrial", "Both low", "Slow, none, or a decline"],
          ],
        ),
        "Deaths fall first because of clean water, better food, and medicine. Births fall later, as more women get an education, people move to cities, and parents expect their children to live.",
        [
          "The gap is the growth",
          "The population grows fastest where the two curves are farthest apart, and not where the birth rate is highest.",
        ],
      ],
      "Deaths fall in stage 2. Births fall in stage 3.",
    ),
    section(
      "using-the-model",
      "Place a country in the model.",
      [
        order(
          "The story of one country",
          "Put the events in order.",
          [
            "Many children are born, and many people die of disease and hunger",
            "Clean water and vaccines arrive, and the death rate falls",
            "The population grows quickly",
            "More girls go to school, and families move to cities and have fewer children",
            "Birth and death rates are both low, and the population is nearly stable",
          ],
          "These follow the four stages, with rapid growth in the second.",
        ),
        sort(
          "Which stage?",
          "Rates are births and deaths per 1,000 people.",
          ["Stage 1", "Stage 2", "Stage 3", "Stage 4"],
          [
            [
              "Births 41, and deaths falling from 30 to 15",
              1,
              "Births are still high while deaths drop.",
            ],
            ["Births 11, deaths 10", 3, "Both are low."],
            ["Births 42, deaths 39", 0, "Both are high."],
            [
              "Births falling from 30 to 18, and deaths near 8",
              2,
              "Deaths are already low, and births are dropping.",
            ],
          ],
        ),
        "Less developed countries are often in stage 2 or 3. They tend to have a higher infant mortality rate and more children in the workforce than more developed countries. The model is a pattern and not a law. Countries move through it at different speeds.",
      ],
      "Look at which rate is changing. That tells you the stage.",
    ),
  ],
  terms: {
    "Demographic transition":
      "The change from high to low birth and death rates as a country develops.",
    "Preindustrial stage": "Stage 1, with high birth and death rates.",
    "Transitional stage": "Stage 2, with a falling death rate and rapid growth.",
    "Industrial stage": "Stage 3, with a falling birth rate.",
    "Postindustrial stage": "Stage 4, with low birth and death rates.",
  },
  connections: [
    {
      type: "Compare",
      title: "Four stages, three shapes",
      body: "Stage 2 countries have age structure diagrams with a wide base. In stage 3 the base stops widening. In stage 4 the sides are nearly straight, or the base is narrow.",
      transferQuestion:
        "Which stage fits a country with a doubling time of 25 years, a birth rate of 38, and a death rate of 10?",
      feedback:
        "Stage 2, near its end. Births are still high, deaths have fallen, and the growth rate is 2.8%.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
