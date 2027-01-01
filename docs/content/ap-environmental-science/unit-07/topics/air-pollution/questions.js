import { bank as build, question, stimulus, table } from "../../../kit.js";

const lead = stimulus(
  table(
    "Lead in the air of one city (made up for practice)",
    ["Year", "Lead (µg/m³)", "Cars (thousands)"],
    [
      ["1975", "1.60", "400"],
      ["1985", "0.40", "480"],
      ["1995", "0.08", "560"],
      ["2005", "0.04", "650"],
    ],
  ),
);

export const bank = build("7.1", [
  question(
    "types",
    1,
    "easy",
    "What is a secondary pollutant?",
    [
      [
        "A pollutant that is less harmful than others",
        "“Secondary” is not about how harmful it is.",
      ],
      ["A pollutant that forms in the air", null],
      [
        "A pollutant that comes from a natural source",
        "Both kinds can come from nature or from people.",
      ],
      [
        "A pollutant that leaves a chimney or an exhaust pipe",
        "This is a primary pollutant.",
      ],
    ],
    "C",
    "Primary pollutants react in the air and make new ones, such as ozone.",
    "Is it released, or does it form later?",
  ),
  question(
    "types",
    1,
    "easy",
    "Which is a secondary pollutant?",
    [
      ["Soot from a truck", "It comes straight from the engine."],
      ["Carbon monoxide from a car", "It comes straight from the exhaust."],
      ["Sulfur dioxide from a coal plant", "It comes straight from the chimney."],
      ["Ozone near the ground", null],
    ],
    "A",
    "No source releases ozone. It forms when NOₓ and VOCs react in sunlight.",
    "Which one does nothing emit directly?",
  ),
  question(
    "list",
    1,
    "medium",
    "Which pollutant comes mainly from burning coal and leads to acid rain?",
    [
      ["Sulfur dioxide", null],
      ["Carbon monoxide", "It harms people indoors and does not cause acid rain."],
      ["Lead", "It harms the brain and does not cause acid rain."],
      ["Radon", "It comes from rock and soil."],
    ],
    "B",
    "Sulfur in the coal joins with oxygen when it burns. In the air, sulfur dioxide becomes sulfuric acid.",
    "Which element in coal forms an acid?",
  ),
  question(
    "list",
    1,
    "medium",
    "Why is carbon monoxide dangerous to people?",
    [
      ["It causes acid rain in the lungs and throat.", "It does not form acid rain."],
      ["It destroys the ozone layer.", "Other chemicals do this."],
      ["It keeps blood from carrying oxygen.", null],
      ["It is radioactive.", "Radon is, and carbon monoxide is not."],
    ],
    "D",
    "It binds to red blood cells in the place of oxygen.",
    "What do red blood cells carry?",
  ),
  question(
    "law",
    5,
    "medium",
    "What do the data suggest about the fall of lead in the air?",
    [
      [
        "It happened because there were fewer cars.",
        "The number of cars rose from 400 to 650 thousand.",
      ],
      ["It happened only after 1995.", "Most of the drop came before 1985."],
      ["It did not happen in this city.", "Lead fell from 1.60 to 0.04 µg/m³."],
      ["It happened although there were more cars.", null],
    ],
    "A",
    "More cars were on the road, so something about the cars or their fuel must have changed. Lead was taken out of gasoline.",
    "Compare the two columns.",
    lead,
  ),
  question(
    "law",
    6,
    "medium",
    "What was the percent decrease in lead from 1975 to 1995?",
    [
      ["5%", "This is the share that was left."],
      ["95%", null],
      ["80%", "This is the decrease from 1985 to 1995."],
      ["1.52%", "This is the difference in µg/m³ rather than a percent."],
    ],
    "A",
    "(1.60 − 0.08) ÷ 1.60 × 100 = 95%.",
    "Divide the change by the value for 1975.",
    lead,
  ),
  question(
    "law",
    1,
    "medium",
    "What did the Clean Air Act authorize the EPA to do?",
    [
      ["Close every coal mine in the country", "The law does not do this."],
      ["Sell clean air to other countries", "No law does this."],
      ["Set limits on common air pollutants, such as lead", null],
      ["Pay people to buy larger cars", "This is not part of the law."],
    ],
    "A",
    "The EPA sets limits, and states and companies must meet them.",
    "What does a regulator do?",
  ),
  question(
    "list",
    7,
    "hard",
    "A town wants to reduce sulfur dioxide in its air. Which step would do the most?",
    [
      ["Replace the coal plant beside the town with wind turbines", null],
      [
        "Ban wood stoves on weekends",
        "Wood smoke is mostly particulates and carbon monoxide.",
      ],
      [
        "Plant trees along its main street",
        "Trees absorb a little pollution but do not stop the source.",
      ],
      [
        "Replace gasoline cars with bicycles in the town center",
        "Gasoline cars are a small source of SO₂.",
      ],
    ],
    "C",
    "Coal is the primary source of sulfur dioxide. Wind turbines release none.",
    "What is the primary source of this gas?",
  ),
]);
