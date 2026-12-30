import { bank as build, question, stimulus, table } from "../../../kit.js";

const regions = stimulus(
  table(
    "The past of four regions (made up for practice)",
    ["Region", "300 million years ago", "Today"],
    [
      ["P", "A warm swamp with thick plants", "Low mountains"],
      ["Q", "A shallow sea", "A desert"],
      ["R", "Bare rock, high above the sea", "Grassland"],
      ["S", "A chain of volcanoes", "Forest"],
    ],
  ),
);

export const bank = build("6.4", [
  question(
    "past",
    1,
    "easy",
    "Why are coal, oil, and gas found in some places and not in others?",
    [
      [
        "People moved them there long before history was written.",
        "They formed in the ground.",
      ],
      ["The geologic history of each region is different.", null],
      [
        "They form wherever a great deal of rain falls.",
        "Rain today does not decide where they are.",
      ],
      ["They collect under large cities.", "Cities have no effect on where they formed."],
    ],
    "A",
    "Fossil fuels formed only where the right conditions existed millions of years ago.",
    "What was the place like when the fuel formed?",
  ),
  question(
    "past",
    1,
    "easy",
    "Coal formed from the remains of",
    [
      ["fish and whales in deep water.", "They are not the source of coal."],
      [
        "dinosaurs in deserts.",
        "Coal came from plants, and much of it is older than the dinosaurs.",
      ],
      ["volcanic ash on islands.", "Ash is rock and holds little carbon."],
      ["plants in ancient swamps.", null],
    ],
    "A",
    "Plants were buried before they could decay completely, and pressure and heat turned them into coal.",
    "Remember peat from Topic 6.3.",
  ),
  question(
    "past",
    1,
    "medium",
    "Oil is often found in rock that lies under dry land. What does this suggest?",
    [
      ["The land was once covered by a sea.", null],
      ["Oil forms from sand.", "It forms from the remains of living things."],
      ["Rain carried the oil there from the ocean.", "Rain does not carry oil."],
      ["Oil can form only in deserts.", "It forms under water."],
    ],
    "B",
    "Oil comes from very small sea organisms that were buried in mud on a sea floor.",
    "Where do the organisms that form oil live?",
  ),
  question(
    "past",
    2,
    "medium",
    "In which region is coal most likely to be found?",
    [
      ["Region R", "Bare rock had no thick plants to bury."],
      ["Region Q", "A shallow sea is a better sign of oil and gas."],
      ["Region P", null],
      ["Region S", "Volcanoes are linked to metal ores."],
    ],
    "D",
    "Coal forms from thick swamp plants, so the past matters rather than the mountains of today.",
    "Consider the column for the past.",
    regions,
  ),
  question(
    "past",
    2,
    "medium",
    "Which region is most likely to contain oil and natural gas?",
    [
      ["Region P", "A swamp is a better sign of coal."],
      ["Region S", "Volcanoes are not a sign of oil."],
      ["Region R", "Nothing was buried in mud on high, bare rock."],
      ["Region Q", null],
    ],
    "A",
    "Oil and gas form from small sea organisms that are buried in mud. The region is a desert now, but it was once a sea.",
    "Where do oil and gas form?",
    regions,
  ),
  question(
    "effects",
    1,
    "medium",
    "Which is a likely result of the uneven distribution of oil?",
    [
      [
        "Every country has the same amount of energy to use.",
        "Uneven distribution means the reverse.",
      ],
      ["Some countries depend on others for their supply.", null],
      [
        "Oil becomes a renewable source.",
        "Its location does not change how fast it forms.",
      ],
      [
        "Countries without oil have no industry.",
        "Many of them buy oil and have large industries.",
      ],
    ],
    "A",
    "Countries that lack oil must buy it, and this affects trade and politics.",
    "What must a country do if it has no oil of its own?",
  ),
  question(
    "effects",
    7,
    "medium",
    "A country has no fossil fuels but has strong winds along its coast. What is one advantage of building wind farms there?",
    [
      [
        "The wind can be sold by the barrel.",
        "Wind cannot be stored and shipped this way.",
      ],
      ["Wind farms would create coal under the sea.", "No process does this."],
      ["The country would depend less on fuel from abroad.", null],
      [
        "The country would no longer use energy.",
        "It would still use energy from the wind.",
      ],
    ],
    "B",
    "Its own wind cannot be cut off by another country, and it burns no fuel.",
    "What does this country have to buy now?",
  ),
  question(
    "past",
    1,
    "hard",
    "Coal has been found in Antarctica. Which explanation is most accurate?",
    [
      ["The land once had a climate that was warm enough for forests.", null],
      [
        "Explorers left it there about a century ago as fuel for their ships.",
        "The coal lies in layers of rock.",
      ],
      ["Coal can form from ice under high pressure.", "Ice holds no plant material."],
      ["Coal drifts from warm to cold places.", "It is part of solid rock."],
    ],
    "D",
    "Continents move and climates change. When the plants grew, Antarctica was warm enough for swamps and forests.",
    "What must have grown there?",
  ),
]);
