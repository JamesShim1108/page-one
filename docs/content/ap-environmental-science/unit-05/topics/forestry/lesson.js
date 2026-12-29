import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.17", {
  summary:
    "Sometimes the best way to protect a forest is to cut some of it. Sometimes it is to set it on fire.",
  minutes: 6,
  learningGoals: ["STB-1.G Describe methods for mitigating human impact on forests."],
  bigIdea:
    "A forest can give wood for centuries if people replant it, cut it with care, and let small fires do their work.",
  context: "This last topic answers the clearcut in 5.2 and brings back IPM from 5.14.",
  sections: [
    section(
      "wood",
      "Wood without the damage",
      [
        "Reforestation is planting trees where a forest was cut. It holds the soil and stores carbon again, though a planted forest of one species does not have the diversity of an old one.",
        "Buyers have power too. They can choose wood that was harvested with sustainable methods, which often carries a label, and they can reuse wood and paper so that fewer trees are cut.",
        table(
          "Ways to harvest",
          ["Method", "What is cut", "Effect"],
          [
            ["Clearcutting", "all of the trees", "cheapest, with the most erosion"],
            [
              "Selective cutting",
              "some trees, chosen one by one",
              "most of the cover stays",
            ],
            [
              "Strip cutting",
              "narrow bands, one after another over years",
              "the forest beside each band reseeds it",
            ],
          ],
        ),
      ],
      "Replant, cut with care, and reuse.",
    ),
    section(
      "pests",
      "Insects and disease",
      [
        "Bark beetles kill millions of trees in western North America. Spraying a whole forest is not practical, and it would kill much more than beetles. Foresters use IPM and remove trees that are already infected, so that the pest cannot spread from them.",
      ],
      "Take out the sick trees, and use IPM for the rest.",
    ),
    section(
      "fire",
      "Good fire",
      [
        order(
          "How stopping every fire can cause a larger one",
          "Put the steps in order.",
          [
            "People put out every small fire for decades.",
            "Dead wood and brush pile up.",
            "A dry, hot summer comes.",
            "Lightning starts a fire.",
            "The fire has so much fuel that it reaches the treetops and kills the large trees.",
          ],
          "Small fires clean the forest floor. Without them, fuel collects for a big one.",
        ),
        "In a prescribed burn, trained crews set a small fire under controlled conditions, on a cool day with little wind. It burns the dead wood and brush, so later fires are smaller. It also returns nutrients to the soil. Some pines even need heat to open their cones.",
        sort(
          "Prescribed burn or wildfire?",
          "Sort each description.",
          ["Prescribed burn", "Severe wildfire"],
          [
            ["Set on a cool, still morning in spring", 0, "Crews choose the weather."],
            ["Flames reach the tops of old trees", 1, "There is too much fuel."],
            [
              "Crews wait at the edges with water",
              0,
              "The fire is planned and contained.",
            ],
            [
              "Heat destroys the seeds and life in the soil",
              1,
              "Very hot fires can leave the soil bare for years.",
            ],
          ],
        ),
      ],
      "Burn a little on purpose to avoid a lot by accident.",
    ),
  ],
  terms: {
    Reforestation: "The planting of trees where a forest was cut or burned.",
    "Prescribed burn":
      "A fire that is set on purpose, under controlled conditions, to reduce fuel.",
    "Sustainable forestry":
      "The harvesting of wood in ways that keep a forest healthy and productive.",
    Pathogen: "An organism or virus that causes disease.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Justify a solution",
      body: "A town beside a pine forest has not had a fire for 60 years. Some residents oppose a prescribed burn because of the smoke.",
      transferQuestion:
        "Write two sentences that support the burn and answer their concern.",
      feedback:
        "A prescribed burn removes the dead wood that has collected for 60 years, so a later wildfire would have less fuel and would be easier to stop. It does make smoke for a few days, but a severe wildfire would make far more smoke, and the town could not choose when it came.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
