import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "How the production possibilities curve represents opportunity cost, efficiency, and growth.",
  minutes: 11,
  learningGoals: [
    "MKT-1.C Define the production possibilities curve, use it to show trade-offs, efficiency, and growth, and calculate opportunity cost from it.",
  ],
  bigIdea:
    "The slope of the curve is the opportunity cost of the good on the horizontal axis.",
  context:
    "This is the first graph of the course. It works for a country, a firm, or one baker.",
  sections: [
    section(
      "line",
      "One baker, one constant cost",
      [
        "Mei has one oven for 10 hours. In an hour she can bake 6 loaves of bread or 3 cakes. All bread gives 60 loaves, and all cake gives 30 cakes.",
        graph(
          "Mei’s production possibilities",
          "A straight line from 60 loaves on the vertical axis to 30 cakes on the horizontal axis. A slider moves a point along the line.",
          [0, 40],
          [0, 75],
          {
            ticks: { x: 10, y: 15 },
            axisLabels: { x: "Cakes", y: "Loaves" },
            sliders: [{ name: "c", label: "Cakes", min: 0, max: 30, step: 3, value: 9 }],
            functions: [
              {
                expr: "60 - 2*x",
                domain: [0, 30],
                label: "PPC",
                labelPosition: "ne",
                labelAt: 21,
              },
            ],
            points: [{ at: ["c", "60 - 2*c"], label: "Mei bakes here", position: "ne" }],
          },
        ),
        "Slide the point. Each cake takes 20 minutes of oven time, and those 20 minutes could have made 2 loaves. So the opportunity cost of a cake is 2 loaves, everywhere on the line. A straight PPC means a constant opportunity cost.",
        [
          "Read it both ways",
          "If 1 cake costs 2 loaves, then 1 loaf costs ½ of a cake. The two costs are always reciprocals.",
        ],
      ],
      "Straight line, constant cost.",
    ),
    section(
      "bend",
      "A curve that bows outward",
      [
        "Now give Mei a partner who is quick with cakes and slow with bread. To get the first cakes, the partner switches, and little bread is lost. To get the last cakes, even Mei, the bread expert, must switch. Each cake costs more bread than the one before.",
        table(
          "A bakery with two different bakers",
          ["Point", "Cakes", "Loaves", "Cost of 10 more cakes"],
          [
            ["A", "0", "60", "—"],
            ["B", "10", "55", "5 loaves"],
            ["C", "20", "42", "13 loaves"],
            ["D", "30", "0", "42 loaves"],
          ],
        ),
        "When resources are not equally good at both jobs, opportunity costs increase, and the PPC is bowed out from the origin.",
      ],
      "Different skills, increasing cost.",
    ),
    section(
      "use",
      "Efficient, wasted, out of reach",
      [
        "A point on the curve is productively efficient: nothing is wasted. A point inside shows idle resources or bad organization. A point outside cannot be reached yet.",
        sort(
          "What happens on the graph?",
          "The bakery’s PPC has cakes and bread on its axes.",
          [
            "The curve moves out",
            "The curve moves in",
            "The point moves, but not the curve",
          ],
          [
            ["The bakery buys a second oven.", 0, "It has more resources."],
            [
              "Both bakers stay home one morning, although they are able to work.",
              2,
              "The ability is there and is not used, so the point is inside.",
            ],
            ["A fire destroys the oven.", 1, "A resource is gone."],
            [
              "The bakers learn a recipe that rises in half the time.",
              0,
              "Better technology lets the same resources make more.",
            ],
            [
              "The bakery makes more bread and fewer cakes this week.",
              2,
              "It slides along the curve.",
            ],
          ],
        ),
        "Better technology for one good only turns the curve outward along that good’s axis. A faster way to decorate cakes raises the largest number of cakes, but the largest number of loaves stays at 60.",
      ],
      "On it, inside it, beyond it.",
    ),
  ],
  terms: {
    "Production possibilities curve (PPC)":
      "A graph of the most that can be made of two goods with the resources and technology available.",
    "Opportunity cost": "The value of the next best choice that is given up.",
    "Constant opportunity cost":
      "A cost that is the same for every unit. It makes the PPC a straight line.",
    "Increasing opportunity cost":
      "A cost that grows as more of a good is made. It makes the PPC bow outward.",
    "Productive efficiency":
      "Making goods without wasting resources, so that more of one is possible only with less of another.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show the subtraction",
      body: "Opportunity cost from a table is what you lose divided by what you gain.",
      transferQuestion:
        "In the table of the two bakers, what is the cost of each cake between C and D?",
      feedback:
        "Bread falls from 42 to 0, and cakes rise by 10. 42 ÷ 10 = 4.2 loaves for each cake.",
    },
  ],
  sourceIds: ["khan", "fiveable-1", "albert-1"],
});
