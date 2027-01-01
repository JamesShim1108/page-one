import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.7", {
  summary:
    "The causes and effects of acid deposition, including its effects across regional boundaries.",
  minutes: 7,
  learningGoals: [
    "STB-2.H Describe acid deposition.",
    "STB-2.I Describe the effects of acid deposition on the environment.",
  ],
  bigIdea:
    "Sulfur dioxide and nitrogen oxides turn into acids in the air and fall downwind. How much harm they do depends on the rock below.",
  context:
    "Keep three problems apart: acid rain (SO₂ and NOₓ), smog (NOₓ and VOCs), and climate change (CO₂). They share smokestacks, but not causes.",
  sections: [
    section(
      "form",
      "How it forms",
      [
        order(
          "From coal to acid rain",
          "Put the steps in order.",
          [
            "Coal with sulfur is burned.",
            "Sulfur dioxide leaves the chimney.",
            "The gas reacts with water and oxygen in the air.",
            "Sulfuric acid forms.",
            "The acid falls with rain or dust, often far downwind.",
          ],
          "Nitrogen oxides follow the same path and become nitric acid.",
        ),
        "Coal-burning power plants are the main source of sulfur dioxide. Nitrogen oxides come from them and from motor vehicles. The acid can fall in rain or snow, or as dry particles, so the general name is acid deposition.",
        "Clean rain has a pH of about 5.6, because carbon dioxide makes it slightly acidic. Each step of 1 on the pH scale is a factor of 10. Rain of pH 4.6 is 10 times as acidic as clean rain, and rain of pH 3.6 is 100 times as acidic.",
      ],
      "SO₂ → sulfuric acid. NOₓ → nitric acid.",
    ),
    section(
      "effects",
      "What it does",
      [
        table(
          "Three places it does harm",
          ["Where", "Effect"],
          [
            ["Lakes and streams", "the pH falls, and fish eggs and small animals die"],
            ["Soil", "acid washes out calcium and magnesium and frees toxic aluminum"],
            [
              "Buildings and statues",
              "limestone and marble slowly dissolve, and metal corrodes",
            ],
          ],
        ),
        "Tall chimneys were once built to keep smoke away from nearby towns. They worked, and sent it farther. Plants in the Ohio River valley harmed lakes in New York and Canada.",
      ],
      "Sour lakes, poor soil, melting statues.",
    ),
    section(
      "rock",
      "Why one lake dies and another does not",
      [
        "Limestone is made of calcium carbonate, which neutralizes acid. A lake on limestone can take in acid rain for years with little change. Granite cannot neutralize acid, so lakes on granite lose their fish first.",
        sort(
          "At risk or protected?",
          "Both places get the same acid rain.",
          ["At high risk", "Protected for now"],
          [
            ["A small lake in granite mountains", 0, "Granite does not neutralize acid."],
            [
              "A pond in a limestone valley",
              1,
              "Calcium carbonate reacts with the acid.",
            ],
            [
              "A marble statue in a park",
              0,
              "Marble is also calcium carbonate, so the acid eats it away. The rock is what gets used up.",
            ],
            [
              "Farmland where the owner spreads limestone",
              1,
              "The limestone raises the pH of the soil.",
            ],
          ],
        ),
      ],
      "Limestone buffers. Granite does not.",
    ),
  ],
  terms: {
    "Acid deposition":
      "The falling of acids from the air in rain, snow, or dry particles.",
    pH: "A scale of acidity. Each step down of 1 means 10 times more acid.",
    Buffer: "A substance that keeps pH from changing much.",
    Downwind: "In the direction toward which the wind blows.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Follow the pH",
      body: "A lake had a pH of 6.5 in 1960 and 4.5 in 1990.",
      transferQuestion: "How many times as acidic was it in 1990?",
      feedback:
        "The pH fell by 2 steps, and each is a factor of 10, so 10 × 10 = 100 times as acidic. Writing “2 times” is the usual mistake.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7", "princeton-9"],
});
