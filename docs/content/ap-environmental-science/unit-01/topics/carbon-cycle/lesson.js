import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "How carbon moves among air, living things, oceans, and rock, and why burning fossil fuels upsets the balance.",
  minutes: 9,
  learningGoals: [
    "ERT-1.D Explain the steps and reservoir interactions in the carbon cycle.",
  ],
  bigIdea:
    "Carbon is not used up. It moves between places that hold it for days and places that hold it for millions of years.",
  context:
    "This is the first of four cycles. For each one, ask the same questions: where is it stored, what moves it, and how do people change it?",
  sections: [
    section(
      "fast-and-slow",
      "Reservoirs can be fast or slow.",
      [
        "A reservoir is a place where something is stored. A source releases more carbon than it takes in, and a sink takes in more than it releases.",
        table(
          "Where carbon is stored",
          ["Reservoir", "How long carbon stays", "Example"],
          [
            ["Living things", "Short", "Sugar in a leaf"],
            ["Atmosphere", "Short to medium", "CO₂ gas"],
            ["Surface ocean", "Short to medium", "Dissolved CO₂"],
            ["Deep ocean and sediment", "Long", "Shells buried on the sea floor"],
            ["Rock and fossil fuels", "Millions of years", "Limestone, coal, and oil"],
          ],
        ),
      ],
      "Some reservoirs exchange carbon quickly, and others lock it away for millions of years.",
    ),
    section(
      "biological-exchange",
      "Living things trade carbon every day.",
      [
        "Photosynthesis takes CO₂ from the air or water and builds sugar. Cellular respiration breaks down sugar for energy and releases CO₂. All living things respire, including plants, day and night.",
        "Decomposers break down dead matter and also release CO₂. Over a year, in a mature forest, these flows nearly balance.",
        sort(
          "Which way does the carbon go?",
          "Decide what each process does to CO₂ in the atmosphere.",
          ["Removes CO₂", "Adds CO₂"],
          [
            ["A maple tree makes sugar in its leaves.", 0, "This is photosynthesis."],
            ["You exhale while reading this.", 1, "This is cellular respiration."],
            ["Fungi break down a fallen log.", 1, "Decomposers respire and release CO₂."],
            ["A forest burns.", 1, "Combustion turns the carbon in wood into CO₂."],
            ["CO₂ dissolves in cold seawater.", 0, "The ocean is a sink for CO₂."],
            [
              "A car burns gasoline.",
              1,
              "Combustion releases carbon that was stored for millions of years.",
            ],
          ],
        ),
      ],
      "Photosynthesis removes CO₂. Respiration, decomposition, and combustion add it.",
    ),
    section(
      "fossil-carbon",
      "Fossil fuels move carbon from slow to fast.",
      [
        order(
          "The long life of a carbon atom",
          "Put the events in order.",
          [
            "An ancient plant takes in CO₂ from the air",
            "The plant dies and is buried before it fully decomposes",
            "Heat and pressure turn it into coal over millions of years",
            "People dig up the coal and burn it",
            "The carbon returns to the air as CO₂",
          ],
          "The storage took millions of years. The release takes minutes.",
        ),
        "That difference in speed is the problem. Natural sinks, such as forests and oceans, cannot take up carbon as fast as we release it, so CO₂ builds up in the air.",
        graph(
          "CO₂ in the atmosphere at Mauna Loa, Hawaii, rounded values by decade",
          "A line that rises from 317 parts per million in 1960 to 425 in 2024, and gets steeper over time.",
          [1955, 2030],
          [300, 440],
          {
            ticks: { x: 10, y: 20 },
            axisLabels: { x: "year", y: "ppm" },
            segments: [
              [1960, 317],
              [1970, 326],
              [1980, 339],
              [1990, 354],
              [2000, 370],
              [2010, 390],
              [2020, 414],
              [2024, 425],
            ]
              .map((point, index, all) =>
                index ? { from: all[index - 1], to: point } : null,
              )
              .filter(Boolean),
            points: [
              [1960, 317],
              [1970, 326],
              [1980, 339],
              [1990, 354],
              [2000, 370],
              [2010, 390],
              [2020, 414],
              [2024, 425],
            ].map((at) => ({ at })),
            interactive: false,
          },
        ),
      ],
      "Burning fossil fuels quickly returns carbon that took millions of years to store.",
    ),
  ],
  terms: {
    Reservoir: "A place where matter such as carbon is stored.",
    Source: "A reservoir that releases more of a substance than it absorbs.",
    Sink: "A reservoir that absorbs more of a substance than it releases.",
    Photosynthesis:
      "The process that uses light to turn CO₂ and water into sugar and oxygen.",
    "Cellular respiration":
      "The process that releases energy from sugar and gives off CO₂.",
    Combustion: "Burning, which combines carbon in a fuel with oxygen to form CO₂.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "The base of Unit 9",
      body: "Climate change and ocean acidification both begin with extra CO₂. If you can explain where it comes from and why sinks cannot keep up, you are ready for Unit 9.",
      transferQuestion:
        "Burning wood and burning coal both release CO₂. Why is the effect of coal considered different?",
      feedback:
        "The carbon in wood was taken from the air recently, and a new tree can take it up again within decades. The carbon in coal had been out of the cycle for millions of years.",
    },
  ],
  sourceIds: ["fiveable", "albert", "noaa-co2"],
});
