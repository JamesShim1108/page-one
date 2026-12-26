import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.9", {
  summary:
    "To get the copper for one car, a mine may have to move many tons of rock. Most of it has to go somewhere.",
  minutes: 7,
  learningGoals: [
    "EIN-2.K Describe natural resource extraction through mining.",
    "EIN-2.L Describe ecological and economic impacts of natural resource extraction through mining.",
  ],
  bigIdea:
    "The best ore is mined first. What is left takes more digging, more energy, and more waste for each ton of metal.",
  context:
    "Students miss more questions here than anywhere else in the unit. Most of the trouble is vocabulary, so learn four words well: overburden, ore, tailings, and slag.",
  sections: [
    section(
      "words",
      "Four words for rock",
      [
        image(
          "surface-mine",
          "A cross section of a pit mine. Number 1 is a pile of loose rock beside the pit. Number 2 is the layer of soil and rock above a colored band. Number 3 is the colored band, where a digger is working.",
          "A surface mine in cross section. Original drawing by Page One.",
          [
            "Which number marks the ore? Which marks the overburden before it is moved, and which marks it after?",
            "3 is the ore. 2 is the overburden in place, and 1 is the pile that is left after it is moved.",
          ],
        ),
        table(
          "Follow the rock",
          ["Word", "What it is", "When it appears"],
          [
            ["Overburden", "soil and rock above the ore", "before you reach the ore"],
            ["Ore", "rock with enough metal to be worth mining", "what you came for"],
            [
              "Tailings",
              "crushed rock left when the mineral is taken out",
              "after the mineral is separated",
            ],
            ["Slag", "waste left when ore is melted", "after smelting"],
          ],
        ),
      ],
      "Over it, in it, left from it, melted from it.",
    ),
    section(
      "kinds",
      "On top or underground",
      [
        image(
          "bingham-mine",
          "A photograph from space of a very large pit with pale stepped walls, cut into brown mountains beside flat farmland.",
          "Bingham Canyon Mine, a copper mine in Utah, seen from the International Space Station in 2007. The pit is more than 4 km wide. NASA, public domain.",
          [
            "What had to be removed before the ore could be reached?",
            "The plants, the soil, and a great deal of rock. That overburden was piled up around the pit.",
          ],
        ),
        "Surface mining removes the overburden. It is cheaper and safer for workers, but it strips away plants and soil, and the bare land erodes. Strip mining is one kind. Subsurface mining digs tunnels. It disturbs less of the surface, but it is expensive and dangerous. As coal near the surface runs out, more of it has to come from below.",
        "Smelting melts ore to separate the metal. It uses a great deal of energy and releases gases such as sulfur dioxide.",
      ],
      "Surface: cheaper and more damage on top. Subsurface: costlier and more dangerous.",
    ),
    section(
      "effects",
      "What a mine leaves behind",
      [
        "When rock with sulfide minerals is exposed to air and water, sulfuric acid forms. This acid mine drainage runs into streams, kills fish, and dissolves toxic metals. Coal mines also release dust and methane.",
        sort(
          "What causes it?",
          "Match each effect with its main cause.",
          ["Removing the overburden", "Water and air on sulfide rock", "Lower-grade ore"],
          [
            [
              "A stream turns orange and becomes acidic.",
              1,
              "This is acid mine drainage. The color comes from iron.",
            ],
            ["Soil washes off a hillside.", 0, "The plants that held the soil are gone."],
            [
              "Each ton of copper takes more energy than it did 50 years ago.",
              2,
              "There is less copper in each ton of rock, so more rock must be crushed.",
            ],
            [
              "A forest habitat disappears.",
              0,
              "The surface is stripped before digging starts.",
            ],
          ],
        ),
        "Mining also gives people materials, energy, and jobs, and an answer may need to say so. In the United States, a law from 1977 requires companies to restore land after surface mining for coal.",
      ],
      "Acid, erosion, and lost habitat, in return for metal and energy.",
    ),
  ],
  terms: {
    Overburden: "The soil and rock that lie above an ore.",
    Ore: "Rock that holds enough of a mineral to be worth mining.",
    Tailings: "The waste that is left after minerals are separated from ore.",
    Slag: "The waste that is left after ore is melted.",
    "Surface mining": "Mining by removing the soil and rock above an ore.",
    "Subsurface mining": "Mining through tunnels under the ground.",
    "Acid mine drainage":
      "Acidic water that forms when air and water react with sulfide minerals in mined rock.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show the setup",
      body: "An ore is 0.5% copper. An older ore from the same mine was 2% copper.",
      transferQuestion: "How many tons of each ore hold 1 ton of copper?",
      feedback:
        "At 2%: 1 ÷ 0.02 = 50 tons of ore. At 0.5%: 1 ÷ 0.005 = 200 tons. The company now has to dig, move, and crush four times as much ore for the same copper, and it makes about four times as much waste.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5", "princeton-7", "nasa-mine"],
});
