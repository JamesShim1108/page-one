import { bank as build, question } from "../../../kit.js";

export const bank = build("1.4", [
  question(
    "biological-exchange",
    1,
    "easy",
    "Which process removes carbon dioxide from the atmosphere?",
    [
      ["Cellular respiration", "Respiration releases CO₂."],
      ["Combustion", "Burning releases CO₂."],
      ["Decomposition", "Decomposers release CO₂ as they break down dead matter."],
      ["Photosynthesis", null],
    ],
    "A",
    "Photosynthesis uses CO₂ to build sugars.",
    "Photosynthesis and respiration run in opposite directions.",
  ),
  question(
    "fast-and-slow",
    2,
    "easy",
    "Which reservoir typically holds carbon for the longest time?",
    [
      ["Leaves of a tree", "Leaves live and decompose within a few years."],
      ["Limestone rock", null],
      ["The atmosphere", "CO₂ is exchanged with plants and oceans much sooner."],
      [
        "Animals in a forest",
        "Animals return carbon through respiration and after they die.",
      ],
    ],
    "C",
    "Carbon in sedimentary rock can stay there for millions of years.",
    "Air is a large reservoir, but carbon moves in and out of it quickly.",
  ),
  question(
    "fossil-carbon",
    1,
    "medium",
    "Why does burning fossil fuels raise the amount of CO₂ in the atmosphere, although the carbon cycle is natural?",
    [
      ["It releases carbon much faster than natural sinks can absorb it.", null],
      [
        "It creates new carbon atoms, which did not exist before burning.",
        "Matter is conserved. The atoms were already there, underground.",
      ],
      [
        "It stops plants from carrying out photosynthesis.",
        "Plants still absorb CO₂, but not fast enough to keep up.",
      ],
      [
        "It turns oxygen into carbon.",
        "Combustion combines the two elements and does not change one into the other.",
      ],
    ],
    "C",
    "Carbon stored over millions of years is released within decades, faster than forests and oceans take it up.",
    "The problem is the speed of the release. The sinks still work.",
  ),
  question(
    "biological-exchange",
    1,
    "medium",
    "Which of the following statements about plants and carbon is correct?",
    [
      [
        "Plants carry out photosynthesis but not respiration.",
        "Plant cells respire too, because they need energy.",
      ],
      [
        "Plants respire only at night, when there is no light.",
        "Plants respire all the time.",
      ],
      ["Plants carry out both photosynthesis and respiration.", null],
      [
        "Plants get most of their carbon from the soil.",
        "They take it from CO₂ in the air or water.",
      ],
    ],
    "B",
    "Plants make sugar by photosynthesis and break some of it down by respiration, day and night.",
    "Respiration never stops. It is photosynthesis that needs light.",
  ),
  question(
    "fast-and-slow",
    5,
    "medium",
    "In one year a forest takes in 900 kg of carbon by photosynthesis and releases 820 kg by respiration and decomposition. Which of the following statements is correct?",
    [
      [
        "The forest is a source of 80 kg of carbon.",
        "A source releases more than it absorbs.",
      ],
      [
        "The forest is a sink for 1,720 kg of carbon.",
        "This adds the two flows instead of subtracting them.",
      ],
      ["The forest is neither a source nor a sink.", "The two flows are not equal."],
      ["The forest is a sink for 80 kg of carbon.", null],
    ],
    "A",
    "900 − 820 = 80 kg more was absorbed than released, so the forest is a sink.",
    "Compare what goes in with what comes out. More in means a sink.",
  ),
  question(
    "fossil-carbon",
    1,
    "medium",
    "Which condition is most important for dead plants to become fossil fuels?",
    [
      [
        "They are eaten by animals soon after they die.",
        "The carbon would return to the air through respiration.",
      ],
      ["They are buried before they fully decompose.", null],
      [
        "They are exposed to plenty of oxygen.",
        "Oxygen speeds up decomposition, which releases the carbon.",
      ],
      ["They burn in a forest fire.", "Fire returns the carbon to the air as CO₂."],
    ],
    "C",
    "Burial keeps the carbon away from oxygen and decomposers, so heat and pressure can change it over millions of years.",
    "Oxygen helps decomposers. To store carbon, their work must be stopped.",
  ),
  question(
    "fossil-carbon",
    7,
    "hard",
    "A company plans to plant trees to make up for the CO₂ from burning coal. Which is the strongest limitation of this plan?",
    [
      [
        "Trees store the carbon only while they are alive and standing, and fire or decay can release it again.",
        null,
      ],
      [
        "Trees do not absorb any CO₂ until they are fully grown, which can take a hundred years or even more.",
        "Young trees also carry out photosynthesis.",
      ],
      [
        "Trees release more CO₂ than they absorb during their whole lives.",
        "A growing tree absorbs more than it releases, which is how it gains mass.",
      ],
      [
        "Trees can absorb only the CO₂ that comes from other plants.",
        "All CO₂ molecules are the same to a tree.",
      ],
    ],
    "C",
    "Coal was a long-term reservoir. Trees are a much shorter one, so the carbon may return to the air.",
    "Compare how long each reservoir holds carbon.",
  ),
  question(
    "biological-exchange",
    5,
    "hard",
    "In the Northern Hemisphere, CO₂ in the air falls slightly from May to September and rises from October to April. What best explains this pattern?",
    [
      [
        "People burn much more fuel for travel in summer than they do for heating in winter.",
        "That would raise CO₂ in summer, and the data show a fall.",
      ],
      [
        "The oceans freeze in winter and release all of their CO₂.",
        "Most of the ocean does not freeze, and it does not release all of its CO₂.",
      ],
      [
        "Photosynthesis is greater than respiration in summer, and less than respiration in winter.",
        null,
      ],
      [
        "Decomposers are active only in the summer, and they stop working for the rest of the year.",
        "They would add CO₂ in summer, when it is falling.",
      ],
    ],
    "D",
    "Plants absorb a great deal of CO₂ while they grow. In winter many plants lose their leaves, but respiration and decomposition continue.",
    "Decomposers do work faster in warm weather, but photosynthesis outweighs them in summer.",
  ),
]);
