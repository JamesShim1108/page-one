import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("6.5", {
  summary:
    "How fossil fuels are extracted and burned to generate electricity, and the effects of their use.",
  minutes: 7,
  learningGoals: [
    "ENG-3.E Describe the use and methods of fossil fuels in power generation.",
    "ENG-3.F Describe the effects of fossil fuels on the environment.",
  ],
  bigIdea: "Burn the fuel, boil the water, spin the turbine, turn the generator.",
  context:
    "Learn this chain once. Nuclear, biomass, and geothermal plants use it too, with a different source of heat.",
  sections: [
    section(
      "plant",
      "How a power plant works",
      [
        image(
          "power-plant",
          "A diagram of a power plant. 1: flames. 2: a tank of boiling water above the flames. 3: a wheel with blades that steam flows into through a pipe. 4: a box joined to the wheel by a shaft, with a wire leading out. 5: a tank where cool water flows through a pipe and steam turns back into water, which returns to the first tank.",
          "A power plant that runs on steam. Original drawing by Page One.",
          [
            "Name the parts from 1 to 5.",
            "1 is the fuel, which burns. 2 is the boiler. 3 is the turbine. 4 is the generator. 5 is the condenser, where steam becomes water again.",
          ],
        ),
        "Combustion is a reaction between a fuel and oxygen. For methane: CH₄ + 2O₂ → CO₂ + 2H₂O, plus energy. Every fossil fuel gives off carbon dioxide and water.",
        "The generator turns motion into electricity. The condenser cools the steam with water from a river or a lake. That water goes back warmer than it came, which is thermal pollution.",
        order(
          "From coal to light",
          "Put the steps in order.",
          [
            "Coal is burned.",
            "Heat turns water into steam.",
            "Steam spins a turbine.",
            "The turbine turns a generator.",
            "Electricity travels through wires to a lamp.",
          ],
          "Memorize this chain. A question may leave out one step and ask you to supply it.",
        ),
      ],
      "Fuel, steam, turbine, generator.",
    ),
    section(
      "costs",
      "What it does to the environment",
      [
        table(
          "Damage at each stage",
          ["Stage", "Effects"],
          [
            ["Getting the fuel", "mines strip land, and wells can leak or spill"],
            ["Moving it", "pipelines and tankers can spill oil"],
            [
              "Burning it",
              "releases CO₂, sulfur dioxide, nitrogen oxides, and fine particles",
            ],
            ["Cooling the plant", "warms rivers and lakes"],
          ],
        ),
        "In hydraulic fracturing, or fracking, workers pump water, sand, and chemicals into shale at high pressure. The rock cracks, and gas flows out. This can contaminate groundwater and release volatile organic compounds, and it uses a great deal of water.",
        [
          "Name the right gas",
          "If a question asks which product of combustion drives climate change, the answer is carbon dioxide. Sulfur dioxide leads to acid rain. Keep the pairs straight.",
        ],
      ],
      "Damage comes from digging, moving, burning, and cooling.",
    ),
  ],
  terms: {
    Combustion:
      "A reaction between a fuel and oxygen that releases energy, carbon dioxide, and water.",
    Turbine: "A wheel with blades that spins when steam, water, or air pushes on it.",
    Generator: "A machine that turns motion into electricity.",
    "Hydraulic fracturing (fracking)":
      "The cracking of rock with fluid at high pressure to release oil or gas.",
    "Thermal pollution":
      "A harmful change in the temperature of water, often from a power plant.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Units lead the way",
      body: "A plant makes 1,000,000 kWh of electricity a day. It takes 0.4 kg of coal to make 1 kWh.",
      transferQuestion:
        "How many metric tons of coal does it burn in 30 days? (1 metric ton = 1,000 kg)",
      feedback:
        "1,000,000 kWh/day × 0.4 kg/kWh = 400,000 kg/day. Over 30 days: 400,000 × 30 = 12,000,000 kg. Divide by 1,000: 12,000 metric tons. Write each unit, and let them cancel.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6", "princeton-8"],
});
