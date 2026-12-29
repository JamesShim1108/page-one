import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.2", {
  summary:
    "Morning traffic supplies the ingredients. The afternoon sun does the cooking.",
  minutes: 7,
  learningGoals: [
    "STB-2.B Explain the causes and effects of photochemical smog and methods to reduce it.",
  ],
  bigIdea:
    "Nitrogen oxides and VOCs react in heat and sunlight to make ozone and other pollutants, so smog peaks on hot afternoons.",
  context:
    "Questions on this topic often use a graph of one day. Know which curve peaks first and why.",
  sections: [
    section(
      "recipe",
      "The recipe",
      [
        order(
          "How photochemical smog forms",
          "Put the steps in order.",
          [
            "Cars release nitrogen oxides in the morning.",
            "VOCs evaporate from gasoline, paint, and trees.",
            "The sun grows stronger, and its light breaks nitrogen dioxide apart.",
            "Free oxygen atoms join with oxygen gas to make ozone.",
            "Ozone and other pollutants build up into a brown haze.",
          ],
          "Take away the sunlight or either ingredient, and the last steps cannot happen.",
        ),
        "“Photo” means light. Photochemical smog needs strong sunlight and heat, so it is worst in summer, in the afternoon, and in cities with a great deal of traffic, such as Los Angeles and Mexico City.",
        "VOCs are carbon compounds that evaporate easily. Gasoline and formaldehyde are examples, and trees give off natural ones.",
      ],
      "NOₓ + VOCs + heat and sunlight → ozone and smog.",
    ),
    section(
      "day",
      "Read the graph of a day",
      [
        graph(
          "Pollutants in a city on one summer day (a simple model)",
          "Three curves over 24 hours. NO peaks first, at about 7 a.m. NO₂ peaks at about 10 a.m. Ozone is highest at about 3 p.m. and is the tallest curve.",
          [0, 24],
          [0, 120],
          {
            axisLabels: { x: "hour", y: "ppb" },
            ticks: { x: 6, y: 30 },
            functions: [
              {
                expr: "70*exp(-((x - 7)^2)/5)",
                label: "NO",
                labelAt: 6,
                labelPosition: "nw",
                color: 2,
              },
              {
                expr: "55*exp(-((x - 10)^2)/9) + 6",
                label: "NO₂",
                labelAt: 10,
                labelPosition: "n",
              },
              {
                expr: "95*exp(-((x - 15)^2)/16) + 5",
                label: "ozone",
                labelAt: 17,
                labelPosition: "ne",
              },
            ],
          },
        ),
        [
          "Not at rush hour",
          "Many students say that ozone peaks when traffic does. Traffic makes the ingredients. Ozone comes hours later, after sunlight has had time to act.",
        ],
        sort(
          "More smog or less?",
          "How would each change affect ozone near the ground?",
          ["More", "Less"],
          [
            [
              "A week of hot, sunny days with no wind",
              0,
              "Heat and light drive the reactions, and still air keeps the smog in place.",
            ],
            ["A cloudy, cool day", 1, "Weak sunlight slows the reactions."],
            ["Half of the drivers take a train", 1, "Fewer engines release less NOₓ."],
            [
              "Gas stations stop using nozzles that catch vapor",
              0,
              "More VOCs escape into the air.",
            ],
          ],
        ),
      ],
      "NO first, NO₂ next, ozone last.",
    ),
    section(
      "harm",
      "Harm and help",
      [
        "Smog irritates the eyes, inflames the lungs, and makes asthma worse. Ozone also damages the leaves of crops.",
        [
          "Good up high, bad nearby",
          "Ozone in the stratosphere protects us from ultraviolet light. Ozone near the ground harms us. It is the same molecule in two places, so always say which one you mean.",
        ],
        "To reduce smog, cut the ingredients. Catalytic converters lower NOₓ and hydrocarbons, vapor nozzles catch VOCs, and public transport takes cars off the road.",
      ],
      "Cut NOₓ or VOCs, and you cut the smog.",
    ),
  ],
  terms: {
    "Photochemical smog":
      "A mix of pollutants that forms when nitrogen oxides and VOCs react in heat and sunlight.",
    "Volatile organic compounds (VOCs)":
      "Carbon compounds that evaporate easily, such as those in gasoline and paint.",
    "Tropospheric ozone": "Ozone near the ground, which harms people and plants.",
  },
  connections: [
    {
      type: "Case study",
      title: "Two kinds of smog",
      body: "London’s smog in 1952 came from coal smoke on cold, damp days. It was gray and full of sulfur dioxide and soot. The smog of Los Angeles is brown and comes from cars on hot, sunny days.",
      transferQuestion:
        "Why would closing coal furnaces not solve the problem in Los Angeles?",
      feedback:
        "Photochemical smog forms from nitrogen oxides and VOCs, which come mostly from vehicles there. Coal furnaces are the source of the other kind, gray or industrial smog.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7", "princeton-9"],
});
