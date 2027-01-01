import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary: "How to determine comparative advantage and calculate the gains from trade.",
  minutes: 11,
  learningGoals: [
    "MKT-2.A Define absolute and comparative advantage, and find each from data.",
    "MKT-2.B Explain and calculate gains from specialization and trade.",
  ],
  bigIdea:
    "Whoever gives up less should make the good, and a price between the two opportunity costs helps both.",
  context:
    "The slope of a PPC is an opportunity cost. Put two PPCs side by side, and they show who should do what.",
  sections: [
    section(
      "roommates",
      "Two roommates",
      [
        "Ana and Ben share an apartment. In one hour, each can do one of these jobs.",
        table(
          "What one hour can do",
          ["Person", "Rooms cleaned", "Meals cooked"],
          [
            ["Ana", "6", "3"],
            ["Ben", "2", "2"],
          ],
        ),
        "Ana has the absolute advantage in both: she does more of each in an hour. Does that mean that she should do it all? Look at what each job costs her.",
        table(
          "The cost of one job, in the other",
          ["Person", "1 room costs", "1 meal costs"],
          [
            ["Ana", "3 ÷ 6 = ½ meal", "6 ÷ 3 = 2 rooms"],
            ["Ben", "2 ÷ 2 = 1 meal", "2 ÷ 2 = 1 room"],
          ],
        ),
        "A room costs Ana less, and a meal costs Ben less. Ana has the comparative advantage in cleaning, and Ben has it in cooking. Nobody can have a comparative advantage in both, because the costs are reciprocals.",
      ],
      "Compare costs, not speed.",
    ),
    section(
      "input",
      "Output or input?",
      [
        "Some tables show how much is made in an hour. Others show how long one unit takes. Read the title before you divide.",
        table(
          "Two kinds of data",
          ["The table shows", "Cost of 1 unit of X"],
          [
            ["Output: how many per hour", "Other good ÷ X (“other over”)"],
            ["Input: hours per unit", "X ÷ other good"],
          ],
        ),
        order(
          "Hours per unit",
          "Cora needs 4 hours for a chair and 2 hours for a lamp. Dev needs 9 hours for a chair and 3 hours for a lamp. Who should make chairs?",
          [
            "Notice that the numbers are hours per unit, so this is an input problem.",
            "Cora: 4 hours for a chair could have made 4 ÷ 2 = 2 lamps.",
            "Dev: 9 hours for a chair could have made 9 ÷ 3 = 3 lamps.",
            "Compare: 2 lamps is less than 3 lamps.",
            "Cora has the comparative advantage in chairs, so Dev makes lamps.",
          ],
          "Cora is faster at both, but that is only the absolute advantage.",
        ),
      ],
      "“Per hour” or “hours per.”",
    ),
    section(
      "price",
      "A price that both accept",
      [
        "Ana will clean for Ben if he cooks for her. How many rooms should one meal buy? Cooking a meal costs Ben 1 room, so he wants more than 1. Cooking it herself would cost Ana 2 rooms, so she will pay less than 2. Any price between 1 and 2 rooms per meal helps both.",
        graph(
          "Terms of trade for one meal",
          "A number line drawn as a graph. The cost of a meal is 1 room for Ben and 2 rooms for Ana. A slider moves the price between 0 and 3 rooms.",
          [0, 3.2],
          [0, 3],
          {
            ticks: { x: 0.5, y: 5 },
            grid: false,
            height: 200,
            axisLabels: { x: "Rooms for one meal", y: "" },
            sliders: [
              {
                name: "p",
                label: "Price of a meal, in rooms",
                min: 0.25,
                max: 3,
                step: 0.25,
                value: 1.5,
              },
            ],
            segments: [
              {
                from: [1, 0],
                to: [1, 2.2],
                label: "Ben’s cost",
                labelAt: 2.2,
                labelPosition: "n",
              },
              {
                from: [2, 0],
                to: [2, 2.2],
                label: "Ana’s cost",
                labelAt: 2.2,
                labelPosition: "n",
                color: 2,
              },
            ],
            points: [{ at: ["p", 0.9], label: "Price: {p}", position: "n" }],
          },
        ),
        "Slide the price below 1, and Ben would rather clean his own room. Slide it above 2, and Ana would rather cook. Between the lines, each gets something for less than it would cost to make it. That is how trade lets people consume beyond their own PPC.",
      ],
      "Between the two opportunity costs.",
    ),
  ],
  terms: {
    "Absolute advantage":
      "The ability to make more of a good than another producer with the same resources.",
    "Comparative advantage":
      "The ability to make a good at a lower opportunity cost than another producer.",
    Specialization:
      "Spending your resources on the good in which you have a comparative advantage.",
    "Terms of trade": "The rate at which one good is exchanged for another.",
  },
  connections: [
    {
      type: "Test yourself",
      title: "Check the price",
      body: "On the exam, terms of trade are right only if they lie between the two costs.",
      transferQuestion:
        "A chair costs Cora 2 lamps and Dev 3 lamps. Would both accept 1 chair for 4 lamps?",
      feedback:
        "No. Cora, who sells chairs, would be delighted. But Dev can make a chair himself for 3 lamps, so he will not pay 4. A price such as 2.5 lamps works.",
    },
  ],
  sourceIds: ["khan", "fiveable-1", "albert-1"],
});
