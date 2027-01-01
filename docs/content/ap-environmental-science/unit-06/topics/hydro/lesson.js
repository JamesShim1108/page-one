import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.9", {
  summary:
    "How dams and tides generate electricity, and the environmental effects of hydroelectric power.",
  minutes: 6,
  learningGoals: [
    "ENG-3.L Describe the use of hydroelectricity in power generation.",
    "ENG-3.M Describe the effects of the use of hydroelectricity in power generation on the environment.",
  ],
  bigIdea:
    "Moving water spins the turbine directly. There is no fuel and no air pollution, but a dam changes the river above and below it.",
  context:
    "The suggested skill is to justify a solution. Be ready to name an advantage and also to pair each harm with a fix.",
  sections: [
    section(
      "ways",
      "Three ways to use moving water",
      [
        image(
          "three-gorges",
          "A photograph from space of a river in mountains. A thin line crosses the river, and the water behind it is much wider.",
          "The Three Gorges Dam on the Yangtze River in China, 2009. NASA, public domain.",
          [
            "Which side of the dam is upstream? How can you tell?",
            "Upstream is the side where the river is wide. The dam holds the water back, so it has filled the valley and made a reservoir.",
          ],
        ),
        table(
          "Dam, river, tide",
          ["Method", "How it works"],
          [
            ["Dam and reservoir", "stored water falls through pipes and spins turbines"],
            [
              "Turbines in a small river",
              "the current spins them, with no large reservoir",
            ],
            ["Tidal power", "water that moves in and out with the tides spins turbines"],
          ],
        ),
        "A reservoir works like a battery. Operators can let more water through when people need more electricity. Wind and solar cannot do this without storage.",
      ],
      "Falling, flowing, or tidal water turns the blades.",
    ),
    section(
      "river",
      "What a dam does to a river",
      [
        sort(
          "Above the dam or below it?",
          "Where does each effect happen?",
          ["Above", "Below"],
          [
            ["Forests and towns are flooded.", 0, "The reservoir covers the valley."],
            [
              "Banks and beaches wear away because no new sediment arrives.",
              1,
              "The sediment is trapped behind the dam.",
            ],
            [
              "Still water becomes warm at the surface, and plants rot on the bottom.",
              0,
              "The river has become a lake. Rotting plants can release methane.",
            ],
            [
              "Floodplain farms no longer get a yearly layer of rich mud.",
              1,
              "The floods that brought it have stopped.",
            ],
          ],
        ),
        "Fish such as salmon swim up rivers to lay eggs, and a dam blocks their way. A fish ladder, a set of small pools like steps, lets some of them pass.",
        table(
          "Pair the harm with a fix",
          ["Harm", "Possible fix"],
          [
            ["Fish cannot pass", "fish ladders, or removal of old dams"],
            ["Sediment is trapped", "release water in pulses to wash some through"],
            ["Large areas are flooded", "use small turbines with no reservoir"],
          ],
        ),
      ],
      "A lake above, a starved river below.",
    ),
  ],
  terms: {
    "Hydroelectric power": "Electricity made by water that spins a turbine.",
    Reservoir: "A lake that forms behind a dam.",
    "Tidal energy": "Energy from water that moves with the tides.",
    "Fish ladder": "A series of pools that lets fish swim past a dam.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Justify it",
      body: "A mountain town burns diesel for electricity. It is thinking about a turbine in its river that needs no dam.",
      transferQuestion:
        "Give one advantage of the turbine over the diesel generator and one over a large dam.",
      feedback:
        "It burns no fuel, so it releases no carbon dioxide or particulates, as diesel does. Unlike a large dam, it does not flood a valley or block all of the fish.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6", "nasa-dam"],
});
