import { bank as build, question, stimulus, table } from "../../../kit.js";

const switchOff = stimulus(
  table(
    "Amounts in a leaf before and after the light is turned off (relative, made up for practice)",
    ["Time", "ATP and NADPH", "Rate of CO₂ use"],
    [
      ["Light on", "100", "100"],
      ["10 seconds after", "40", "85"],
      ["1 minute after", "6", "12"],
      ["5 minutes after", "2", "1"],
    ],
  ),
);

export const bank = build("3.4", [
  question(
    "two-parts",
    1,
    "easy",
    "Where in the chloroplast do the light reactions occur?",
    [
      ["In the stroma", "The Calvin cycle occurs there."],
      ["In the thylakoids", null],
      ["In the outer membrane", "This separates the chloroplast from the cytosol."],
      ["In the nucleus", "This is another organelle."],
    ],
    "A",
    "The membranes hold the pigments, the electron carriers, and ATP synthase.",
    "Where is the chlorophyll?",
  ),
  question(
    "two-parts",
    1,
    "easy",
    "Where does the oxygen gas that plants release come from?",
    [
      ["From carbon dioxide", "Its oxygen atoms go into sugar and water."],
      ["From glucose", "This is a product of photosynthesis."],
      ["From the soil", "Roots take in minerals and water."],
      ["From water", null],
    ],
    "A",
    "Water is split in the light reactions to replace electrons, and oxygen remains.",
    "Which molecule is split when light is captured?",
  ),
  question(
    "calvin",
    1,
    "easy",
    "What do the light reactions supply to the Calvin cycle?",
    [
      ["ATP and NADPH", null],
      [
        "Oxygen and water",
        "Oxygen is released, and water is used in the light reactions.",
      ],
      ["Glucose and oxygen", "Sugar is what the Calvin cycle makes."],
      ["Carbon dioxide and light", "Carbon dioxide comes from the air."],
    ],
    "B",
    "One carries energy, and the other carries electrons.",
    "What does building sugar cost?",
  ),
  question(
    "light",
    2,
    "medium",
    "In a chloroplast, in which direction do protons flow as ATP synthase makes ATP?",
    [
      [
        "From the stroma into the thylakoid",
        "They are pumped in this direction, and that uses energy.",
      ],
      ["From the cytosol into the stroma", "ATP synthase is in the thylakoid membrane."],
      ["From the thylakoid to the stroma", null],
      [
        "From the stroma out to the cytosol",
        "ATP synthase is in the thylakoid membrane.",
      ],
    ],
    "A",
    "Protons are crowded inside the thylakoid, and they move down their gradient.",
    "Where are they more concentrated?",
  ),
  question(
    "calvin",
    5,
    "medium",
    "Which of the following statements do the data best support?",
    [
      [
        "The Calvin cycle runs faster in the dark.",
        "The use of CO₂ falls almost to zero.",
      ],
      [
        "The Calvin cycle uses light directly.",
        "It continues for a short time after the light is off.",
      ],
      ["The Calvin cycle does not need ATP or NADPH.", "It slows as they are depleted."],
      ["The Calvin cycle runs until its ATP and NADPH run out.", null],
    ],
    "B",
    "Ten seconds after the light is off, it is still at 85. When ATP and NADPH fall to 6, it falls to 12.",
    "Compare how the two columns fall.",
    switchOff,
  ),
  question(
    "light",
    6,
    "medium",
    "A chemical makes thylakoid membranes leak protons. The light and the electron chain still work. What is the most likely effect?",
    [
      ["Less ATP is made, because the proton gradient is lost.", null],
      [
        "More ATP is made, because protons move faster.",
        "They pass through the leaks rather than through ATP synthase.",
      ],
      [
        "No oxygen is made, because water cannot be split.",
        "The electron chain still works, so water is still split.",
      ],
      [
        "Nothing changes, because ATP synthase uses light.",
        "It uses the flow of protons.",
      ],
    ],
    "C",
    "The gradient is what drives ATP synthase. If protons leak across, there is no flow through it.",
    "What turns ATP synthase?",
  ),
  question(
    "two-parts",
    6,
    "hard",
    "Plants are given water made with a heavy form of oxygen and normal carbon dioxide. Where will the heavy oxygen appear first?",
    [
      ["In the sugar that is made", "The oxygen in sugar comes from carbon dioxide."],
      [
        "In the carbon dioxide around the leaf",
        "Photosynthesis takes this in and does not make it.",
      ],
      ["In the oxygen gas that is released", null],
      [
        "In the ATP that is made",
        "The making of ATP does not take oxygen from the split water.",
      ],
    ],
    "A",
    "The light reactions split water and release its oxygen as a gas.",
    "Follow the oxygen atom in water.",
  ),
  question(
    "calvin",
    6,
    "hard",
    "On a hot day, a plant closes the pores in its leaves, and carbon dioxide inside the leaf runs low. The sun is bright. Why does the plant soon release less oxygen?",
    [
      [
        "The Calvin cycle releases oxygen, and it has stopped.",
        "The light reactions release the oxygen.",
      ],
      ["The light reactions run short of ADP and NADP⁺.", null],
      ["Oxygen gas is made from carbon dioxide.", "It is made from water."],
      [
        "Chlorophyll cannot absorb light without carbon dioxide.",
        "It still absorbs light, but the electrons have nowhere to go.",
      ],
    ],
    "C",
    "Without carbon dioxide, the Calvin cycle stops using ATP and NADPH. Then there is little ADP and NADP⁺ to go back to the light reactions, and they slow down.",
    "What does the Calvin cycle send back?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "history",
    1,
    "easy",
    "Which organisms first released large amounts of oxygen into the atmosphere of Earth?",
    [
      ["Land plants", "Plants appeared much later."],
      ["Cyanobacteria", null],
      ["Animals", "Animals use oxygen and do not release it."],
      ["Fungi", "Fungi do not carry out photosynthesis."],
    ],
    "A",
    "Photosynthesis first arose in prokaryotes, and the kind that cyanobacteria carry out releases oxygen.",
    "Photosynthesis is far older than plants.",
    { bookOnly: true },
  ),
  question(
    "history",
    6,
    "medium",
    "Rocks show that oxygen in the atmosphere rose sharply long before the first plants. Which claim does this evidence support?",
    [
      [
        "Plants must have lived earlier than any fossil shows.",
        "Prokaryotes can release oxygen, so early plants are not needed to explain the rise.",
      ],
      ["The first animals released the oxygen.", "Animals take in oxygen."],
      [
        "Oxygen in the air does not come from living things.",
        "Photosynthesis is the main source of the oxygen in the air.",
      ],
      ["Photosynthesis that releases oxygen began in prokaryotes.", null],
    ],
    "A",
    "Something released oxygen before there were plants. Cyanobacteria carry out this kind of photosynthesis.",
    "Ask what was alive at the time and could make oxygen.",
    { bookOnly: true },
  ),
]);
