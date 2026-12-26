import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.3", {
  summary:
    "Wood, peat, and three kinds of coal are steps on one path. Heat, pressure, and time move a fuel along it.",
  minutes: 7,
  learningGoals: ["ENG-3.C Identify types of fuels and their uses."],
  bigIdea:
    "The more a fuel has been pressed and heated, the more carbon it holds, and the more energy it gives for each kilogram.",
  context:
    "Students miss about a third of the practice questions on this topic. Learn the order of the coals and what tar sands and cogeneration are.",
  sections: [
    section(
      "solid",
      "From swamp to coal",
      [
        order(
          "How coal forms",
          "Put the stages in order.",
          [
            "Plants die in a swamp.",
            "They break down only in part and become peat.",
            "Layers of sediment press the peat into lignite.",
            "Deeper burial and more heat make bituminous coal.",
            "Still more heat and pressure make anthracite.",
          ],
          "Each step drives out water and gas and leaves more carbon.",
        ),
        table(
          "Solid fuels",
          ["Fuel", "What to know"],
          [
            [
              "Wood and charcoal",
              "easy to find, so it is common in developing countries",
            ],
            ["Peat", "partly decayed plants from bogs, dried and burned"],
            ["Lignite", "soft and brown, with the least energy of the coals"],
            ["Bituminous", "the kind that is used most, often to make electricity"],
            ["Anthracite", "hard and black, with the most carbon and energy"],
          ],
        ),
      ],
      "Peat, lignite, bituminous, anthracite: more carbon at each step.",
    ),
    section(
      "liquid",
      "Oil and gas",
      [
        "Natural gas is mostly methane. It is the cleanest of the fossil fuels: for the same energy, it releases about half as much carbon dioxide as coal, and little ash or sulfur. But methane that leaks before it burns is a strong greenhouse gas.",
        "Crude oil is a mix of many compounds. A refinery separates it into fuels for special uses, such as gasoline for cars, diesel for trucks, and jet fuel. In tar sands, the oil is a thick tar called bitumen, mixed with clay, sand, and water. It takes a great deal of energy and water to separate.",
        sort(
          "Which fuel is it?",
          "Match each clue.",
          ["Natural gas", "Crude oil", "Coal"],
          [
            ["It is mostly methane.", 0, "Methane is CH₄, a gas."],
            [
              "Refineries turn it into gasoline and jet fuel.",
              1,
              "Crude oil is a mix that can be separated.",
            ],
            ["Anthracite is one kind of it.", 2, "Anthracite is the hardest coal."],
            ["Tar sands contain a thick form of it.", 1, "The thick form is bitumen."],
          ],
        ),
      ],
      "Gas is mostly methane. Oil becomes many fuels.",
    ),
    section(
      "cogen",
      "Two uses from one fire",
      [
        "An ordinary coal plant turns about a third of the energy in its fuel into electricity. The rest leaves as waste heat. In cogeneration, a plant makes electricity and also uses the heat, for example to warm buildings nearby. One fuel does two jobs, so less energy is wasted.",
      ],
      "Cogeneration: electricity and useful heat from one fuel.",
    ),
  ],
  terms: {
    Peat: "Partly decomposed plant material that can be dried and burned.",
    Lignite: "Soft brown coal with the least energy.",
    "Bituminous coal": "The most widely used kind of coal.",
    Anthracite: "Hard black coal with the most carbon and energy.",
    "Tar sands":
      "A mixture of clay, sand, water, and bitumen from which oil can be taken.",
    Cogeneration: "The use of one fuel to make both electricity and useful heat.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Efficiency in one line",
      body: "A plant burns coal that holds 600 MJ of energy. It makes 200 MJ of electricity and sends 280 MJ of heat to homes.",
      transferQuestion:
        "What is its efficiency as a cogeneration plant? What would it be if the heat were wasted?",
      feedback:
        "With both uses: (200 + 280) ÷ 600 = 0.80, or 80%. With electricity alone: 200 ÷ 600 ≈ 0.33, or 33%.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6", "princeton-8"],
});
