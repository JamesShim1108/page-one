import { bank as build, question, stimulus, table } from "../../../kit.js";

const rivers = stimulus(
  table(
    "A river before and after a dam (made up for practice)",
    ["Measure below the dam", "Before", "After"],
    [
      ["Sediment (million tons/yr)", "12", "1.5"],
      ["Salmon that return each year", "40,000", "3,000"],
      ["Floods of the valley per decade", "7", "1"],
    ],
  ),
);

export const bank = build("6.9", [
  question(
    "ways",
    1,
    "easy",
    "In a hydroelectric dam, what spins the turbine?",
    [
      ["Steam from boiling water", "No heat is used."],
      ["Falling water", null],
      ["Wind over the reservoir", "Wind turbines use wind."],
      ["Burning gas", "No fuel is burned."],
    ],
    "C",
    "Water that is held behind the dam falls through pipes and pushes the blades.",
    "“Hydro” means water.",
  ),
  question(
    "ways",
    1,
    "easy",
    "What is tidal power?",
    [
      ["Electricity from hot rock near the coast", "This is geothermal power."],
      ["Electricity from sunlight on the sea", "This is solar power."],
      ["Electricity from wind at a beach", "This is wind power."],
      ["Electricity from water that moves with the tides", null],
    ],
    "A",
    "As the tide comes in and goes out, moving water turns a turbine.",
    "What moves water in and out along a coast twice a day?",
  ),
  question(
    "river",
    1,
    "medium",
    "Why does a dam lead to less sediment in the river below it?",
    [
      ["Sediment settles in the slow water.", null],
      ["Fish eat the sediment.", "They do not remove it."],
      ["The turbine grinds the sediment into gas.", "Turbines do not do this."],
      ["The water below the dam becomes too salty.", "This is not what happens."],
    ],
    "D",
    "When water slows down, it can no longer carry mud and sand, so they sink behind the dam.",
    "What happens to mud when moving water becomes still?",
  ),
  question(
    "river",
    1,
    "medium",
    "How can a dam harm salmon?",
    [
      [
        "It makes the ocean too warm for them.",
        "A dam does not change the entire ocean.",
      ],
      ["It gives them too much space.", "Space is not the problem."],
      ["It blocks their way up the river.", null],
      ["It fills the river with radiation.", "A dam is unrelated to radiation."],
    ],
    "D",
    "Adult salmon swim up rivers to breed. Without a way past the dam, they cannot reach those places.",
    "Which way do salmon swim to breed?",
  ),
  question(
    "ways",
    1,
    "medium",
    "What is an advantage of hydroelectric power over solar power?",
    [
      ["It can be built in a desert with no river.", "It needs moving water."],
      ["It costs nothing to build.", "Dams are very expensive."],
      ["It never affects wildlife.", "Dams block fish and flood land."],
      ["It can make electricity at night.", null],
    ],
    "A",
    "Water can be stored behind the dam and released at any hour.",
    "When do solar panels stop working?",
  ),
  question(
    "river",
    6,
    "medium",
    "By what percent did sediment below the dam fall?",
    [
      ["12.5%", "This is 1.5 ÷ 12, the share that is left."],
      ["87.5%", null],
      ["10.5%", "This is the change in millions of tons rather than a percent."],
      ["700%", "This divides by the later value."],
    ],
    "A",
    "(12 − 1.5) ÷ 12 × 100 = 87.5%.",
    "Divide the change by the value before the dam.",
    rivers,
  ),
  question(
    "river",
    5,
    "medium",
    "Farmers in the valley below the dam must buy more fertilizer than before. Which data help to explain this?",
    [
      [
        "The number of salmon fell to 3,000.",
        "Salmon have little to do with the farmers’ fertilizer.",
      ],
      [
        "The river still carries water.",
        "This is not in the table and explains nothing.",
      ],
      ["Floods and sediment both fell.", null],
      ["The dam makes electricity for the city.", "This does not affect the soil."],
    ],
    "A",
    "Floods used to spread mud that was rich in nutrients over the fields. Now the mud stays behind the dam.",
    "What did the floods leave on the fields?",
    rivers,
  ),
  question(
    "river",
    7,
    "hard",
    "An old dam makes little electricity and blocks salmon. Which argument for removing it is best supported by environmental science?",
    [
      ["Salmon and sediment could move along the river again.", null],
      [
        "Removing the dam would make the river renewable.",
        "The river is already a renewable resource.",
      ],
      [
        "Dams release more sulfur dioxide than coal plants do.",
        "They release none as they run.",
      ],
      ["Without the dam, the river would stop flowing.", "It would flow freely."],
    ],
    "C",
    "The benefit of the dam is small, and removing it restores habitat for fish and sediment for the banks.",
    "Which two things does a dam block?",
  ),
]);
