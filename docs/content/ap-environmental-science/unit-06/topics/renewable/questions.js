import { bank as build, question, stimulus, table } from "../../../kit.js";

const grid = stimulus(
  table(
    "Sources of electricity in one state (made up for practice)",
    ["Source", "Share"],
    [
      ["Natural gas", "38%"],
      ["Nuclear", "22%"],
      ["Wind", "17%"],
      ["Coal", "12%"],
      ["Hydroelectric", "7%"],
      ["Solar", "4%"],
    ],
  ),
);

export const bank = build("6.1", [
  question(
    "two",
    1,
    "easy",
    "What makes an energy source nonrenewable?",
    [
      [
        "It releases smoke when people burn it.",
        "Wood does this too, and it is renewable.",
      ],
      ["It exists in a fixed amount.", null],
      ["It costs more than other sources.", "Price does not decide this."],
      [
        "It can be used only during the day.",
        "This describes solar energy, which is renewable.",
      ],
    ],
    "C",
    "Coal, oil, gas, and uranium do not refill on a human time scale.",
    "Think about supply rather than about pollution.",
  ),
  question(
    "two",
    1,
    "easy",
    "Which list has only renewable sources?",
    [
      ["Wind, uranium, and solar", "Uranium is mined from a fixed supply."],
      ["Coal, oil, and natural gas", "All three are fossil fuels."],
      ["Natural gas, wood, and tides", "Natural gas is a fossil fuel."],
      ["Wind, solar, and geothermal", null],
    ],
    "A",
    "Wind, sunlight, and heat from the Earth are refilled naturally.",
    "Identify a source in each list that is mined or pumped.",
  ),
  question(
    "care",
    1,
    "medium",
    "Why is nuclear power nonrenewable, although it releases little carbon dioxide?",
    [
      ["Its supply of uranium is limited.", null],
      [
        "It makes electricity from steam.",
        "Geothermal plants do too, and they are renewable.",
      ],
      ["It is used in only a few countries.", "This is unrelated to being renewable."],
      ["Its power plants wear out after some years.", "All power plants do."],
    ],
    "D",
    "“Renewable” is about the supply of the source rather than about its emissions.",
    "What does a nuclear plant use as fuel?",
  ),
  question(
    "care",
    1,
    "medium",
    "When is wood used in a way that is not renewable?",
    [
      [
        "When it is burned in a stove and not in a fireplace",
        "The type of fire does not matter.",
      ],
      ["When it is dried before it is burned", "Drying wood helps it to burn well."],
      ["When it is cut faster than the forest grows", null],
      ["When it is used to heat a school", "The user does not matter."],
    ],
    "B",
    "Wood is refilled only if the harvest is no larger than the growth.",
    "Compare the harvest with the growth.",
  ),
  question(
    "two",
    6,
    "medium",
    "What share of this state’s electricity comes from renewable sources?",
    [
      ["21%", "This omits hydroelectric power."],
      ["72%", "This is the nonrenewable share."],
      ["50%", "This counts nuclear power, which is nonrenewable."],
      ["28%", null],
    ],
    "A",
    "Wind 17% + hydroelectric 7% + solar 4% = 28%.",
    "Add only the sources that are refilled.",
    grid,
  ),
  question(
    "two",
    5,
    "medium",
    "Which of the following statements about the table is correct?",
    [
      ["Most of the electricity comes from coal.", "Coal supplies 12%."],
      ["Half of the electricity comes from fossil fuels.", null],
      ["No fossil fuels are used.", "Natural gas and coal are fossil fuels."],
      [
        "Wind supplies more than nuclear power does.",
        "Wind supplies 17%, and nuclear supplies 22%.",
      ],
    ],
    "A",
    "Natural gas 38% + coal 12% = 50%.",
    "Which two sources are fossil fuels?",
    grid,
  ),
  question(
    "care",
    1,
    "medium",
    "How do solar energy and wood differ as renewable sources?",
    [
      [
        "Solar energy is a fossil fuel, and wood is not.",
        "Neither one is a fossil fuel.",
      ],
      ["Wood can be used only at night.", "It can be used at any time."],
      ["Wood can be used up, but the sun’s supply does not shrink with use.", null],
      ["Solar energy can be used up, but wood cannot.", "This is reversed."],
    ],
    "D",
    "However many panels we build, the same sunlight arrives. A forest shrinks if it is cut too fast.",
    "Which supply becomes smaller when people use more?",
  ),
  question(
    "care",
    7,
    "hard",
    "A country plans to replace all of its coal plants with nuclear plants. Which of the following claims about the plan is accurate?",
    [
      ["It would cut carbon emissions.", null],
      [
        "It would end thermal pollution in rivers.",
        "Nuclear plants also release warm water.",
      ],
      ["It would make the country’s electricity renewable.", "Uranium is not renewable."],
      ["It would use no fuel from mines.", "Uranium must be mined."],
    ],
    "C",
    "Nuclear power is low in carbon and nonrenewable. Both halves matter.",
    "Check each claim against what you know about uranium.",
  ),
]);
