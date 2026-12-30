import { bank as build, question, stimulus, table } from "../../../kit.js";

const river = stimulus(
  table(
    "A river below the pipe of a food factory (made up for practice)",
    ["Distance below the pipe (km)", "Dissolved oxygen (mg/L)", "Kinds of fish"],
    [
      ["0", "8.8", "12"],
      ["5", "4.0", "5"],
      ["10", "1.9", "0"],
      ["25", "5.2", "6"],
      ["45", "8.5", "12"],
    ],
  ),
);

export const bank = build("8.2", [
  question(
    "tolerance",
    1,
    "easy",
    "What happens to organisms when a pollutant moves conditions outside their range of tolerance?",
    [
      [
        "They change into another species within one generation.",
        "Species do not change this quickly.",
      ],
      ["They become stressed, and some die.", null],
      [
        "They grow faster and have more offspring than before.",
        "This is a sign of good conditions.",
      ],
      ["They stop needing oxygen, water, and food.", "They need them as before."],
    ],
    "A",
    "Outside the range, growth and reproduction slow down. In extreme cases, organisms die.",
    "What does stress do to an organism?",
  ),
  question(
    "spill",
    1,
    "easy",
    "How does an oil spill harm seabirds?",
    [
      ["It makes their feathers grow too long for them to fly.", "It mats the feathers."],
      ["It gives them more fish to eat than they can catch.", "Oil also kills fish."],
      ["It turns the sea into fresh water near the coast.", "Oil does not remove salt."],
      ["It coats their feathers.", null],
    ],
    "C",
    "Oiled feathers no longer hold air, so the birds lose heat and cannot float or fly well. They also swallow oil as they clean themselves.",
    "What do feathers do for a bird in cold water?",
  ),
  question(
    "sag",
    5,
    "medium",
    "Why are there no fish 10 km below the pipe?",
    [
      ["There is too little oxygen.", null],
      [
        "The water is too deep there for any fish to live.",
        "The table has no data on depth.",
      ],
      [
        "The factory catches all of the fish there.",
        "The factory makes food waste and does not fish there.",
      ],
      [
        "The water has more oxygen there than fish can use.",
        "It has the least of all the places.",
      ],
    ],
    "B",
    "Dissolved oxygen is only 1.9 mg/L. Most fish need 4 or more.",
    "Find the oxygen level at 10 km.",
    river,
  ),
  question(
    "sag",
    1,
    "medium",
    "Why does dissolved oxygen rise again between 10 and 45 km?",
    [
      ["The factory adds more waste to the river there.", "This would lower it."],
      ["The fish make oxygen as they swim upstream.", "Fish use oxygen."],
      ["The waste has been broken down, and air mixes in.", null],
      ["The bacteria begin to carry out photosynthesis.", "These bacteria use oxygen."],
    ],
    "A",
    "With less waste to feed on, the bacteria decline and use less oxygen.",
    "What happens to the bacteria when their food is depleted?",
    river,
  ),
  question(
    "tolerance",
    1,
    "medium",
    "How does extra sediment harm plants that grow on the bottom of a stream?",
    [
      ["It adds so much oxygen that the plants burn.", "Sediment does not add oxygen."],
      [
        "It turns the stream into salt water over time.",
        "Sediment is not salt in this sense.",
      ],
      ["It makes the stream flow uphill in places.", "This is not possible."],
      ["It blocks the light that they need.", null],
    ],
    "A",
    "Cloudy water lets less light through, so plants cannot carry out as much photosynthesis.",
    "What do plants need that cloudy water stops?",
  ),
  question(
    "tolerance",
    1,
    "medium",
    "What happens to mercury that enters a lake?",
    [
      [
        "Fish turn it into a harmless gas within a day.",
        "They store it in their bodies.",
      ],
      ["Bacteria turn it into toxic methylmercury.", null],
      [
        "Sunlight turns it into oxygen for the plants.",
        "One element cannot become another in this way.",
      ],
      [
        "It floats on the surface and can be skimmed off.",
        "Oil does this, and mercury does not.",
      ],
    ],
    "C",
    "Methylmercury is taken up by organisms and becomes more concentrated in large fish.",
    "Which organisms change it?",
  ),
  question(
    "sag",
    1,
    "medium",
    "What causes an ocean dead zone?",
    [
      ["A lack of salt in the deepest parts of the sea", "Salt is not the issue."],
      ["A lack of sunlight in winter near the poles", "Dead zones come from nutrients."],
      ["Nutrients from rivers", null],
      [
        "Too many whales feeding in one place for years",
        "Whales do not cause dead zones.",
      ],
    ],
    "B",
    "Nutrients cause blooms of algae. When the algae decay, bacteria use up the oxygen.",
    "What do large farming regions send down their rivers?",
  ),
  question(
    "spill",
    7,
    "hard",
    "A tanker has leaked oil near a coast with mangroves, seabirds, and hotels. Which action in the first hours would do the most to protect all three?",
    [
      ["Surround the oil with floating barriers", null],
      [
        "Offer the hotels a loan to replace lost income",
        "This deals with an effect and does not stop the oil.",
      ],
      ["Plant new mangroves on another part of the coast", "This takes years."],
      [
        "Wash the birds at a rescue center",
        "This helps birds that have already been oiled and nothing else.",
      ],
    ],
    "D",
    "Booms keep the oil from spreading to the coast, where it would do the most harm. They work best in calm water.",
    "What stops the oil from reaching the shore?",
  ),
]);
