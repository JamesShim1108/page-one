import { bank as build, question, stimulus, table } from "../../../kit.js";

const core = stimulus(
  table(
    "Samples from an ice core (rounded, and made up for practice)",
    ["Age (thousands of years)", "CO₂ (ppm)", "Temperature compared with today (°C)"],
    [
      ["20", "185", "−9"],
      ["60", "210", "−6"],
      ["125", "285", "+2"],
      ["140", "190", "−8"],
      ["330", "290", "+2"],
    ],
  ),
);

export const bank = build("9.5", [
  question(
    "record",
    1,
    "easy",
    "How do scientists know how much carbon dioxide was in the air 100,000 years ago?",
    [
      ["People wrote it down in old books.", "Writing is only about 5,000 years old."],
      ["They measure air bubbles in old ice.", null],
      ["They ask people who live near glaciers.", "No one remembers that far back."],
      ["They measure the carbon in modern trees.", "Trees do not live that long."],
    ],
    "A",
    "Each year’s snow trapped a little air as it turned to ice.",
    "What could hold a sample of old air?",
  ),
  question(
    "feedback",
    1,
    "easy",
    "What is a positive feedback loop?",
    [
      [
        "A change that has only good effects",
        "“Positive” refers to direction rather than to value.",
      ],
      ["A change that cancels itself", "This is negative feedback."],
      ["A change that occurs only once", "A loop repeats."],
      ["A change that leads to more of the same change", null],
    ],
    "C",
    "Warming melts ice, and the loss of ice causes more warming.",
    "Does the loop make the change larger or smaller?",
  ),
  question(
    "feedback",
    1,
    "medium",
    "Why does the loss of sea ice lead to more warming?",
    [
      ["Dark water absorbs more sunlight than ice does.", null],
      ["Ice is a greenhouse gas.", "It is a solid."],
      ["Ice releases heat as it floats.", "Floating does not release heat."],
      ["Water reflects more light than ice does.", "Ice reflects far more than water."],
    ],
    "B",
    "Ice has a high albedo. When it is gone, the energy that it would have reflected warms the sea.",
    "Which would feel hotter in the sun, a white shirt or a black one?",
  ),
  question(
    "feedback",
    1,
    "medium",
    "What happens when permafrost thaws?",
    [
      ["It turns into solid rock.", "Thawing makes the ground softer."],
      ["It takes carbon dioxide out of the air at once.", "It releases carbon."],
      ["Microbes release methane from old plant matter.", null],
      ["It cools the air above it permanently.", "The effect is more warming."],
    ],
    "A",
    "Methane and carbon dioxide trap heat, so more permafrost thaws.",
    "What has been frozen in the soil for thousands of years?",
  ),
  question(
    "record",
    5,
    "medium",
    "What relationship do the samples show?",
    [
      ["CO₂ is higher in colder times.", "It is lower."],
      ["CO₂ and temperature are not related.", "They change together."],
      ["Temperature was the same in all of the samples.", "It goes from −9 to +2°C."],
      ["CO₂ is higher in warmer times.", null],
    ],
    "A",
    "The two warm samples have 285 and 290 ppm. The coldest has 185.",
    "Compare the warmest and the coldest samples.",
    core,
  ),
  question(
    "record",
    5,
    "medium",
    "Carbon dioxide in the air is now over 420 ppm. How does this compare with the samples?",
    [
      [
        "It is about the same as in the sample from 125,000 years ago.",
        "That sample has 285 ppm.",
      ],
      ["It is higher than in any of them.", null],
      [
        "It is lower than in all but one of the samples.",
        "It is higher than in any of them.",
      ],
      [
        "It cannot be compared, because the units differ.",
        "Both are in parts per million.",
      ],
    ],
    "A",
    "The highest sample has 290 ppm.",
    "Find the largest value in the column for CO₂.",
    core,
  ),
  question(
    "effects",
    1,
    "medium",
    "How can a rise in sea level harm a bed of seagrass that is already at its depth limit?",
    [
      ["The seagrass is lifted out of the water.", "The water becomes deeper."],
      ["The seagrass gets too much oxygen.", "This is not the problem."],
      ["It gets too little light.", null],
      ["The water above it turns to ice.", "The sea is warming."],
    ],
    "A",
    "With more water above it, less light reaches the bottom, so photosynthesis falls.",
    "What do plants on the sea floor need from above?",
  ),
  question(
    "feedback",
    4,
    "hard",
    "A student wants to model how ice affects warming. She places two trays under identical lamps, one lined with white paper and one with black paper, and measures the temperature. Which of the following claims does this test?",
    [
      ["Dark surfaces warm more than light ones.", null],
      ["Carbon dioxide traps heat.", "Both trays have the same air."],
      ["The sun releases more heat in summer.", "Both lamps are equal."],
      ["Ice melts faster in salt water.", "There is no ice or salt in the model."],
    ],
    "D",
    "The white paper stands for ice, and the black paper stands for open water. Only the color differs.",
    "What is different between the two trays?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "effects",
    1,
    "medium",
    "How does the loss of sea ice harm polar bears most directly?",
    [
      [
        "The water becomes too salty for them to drink safely.",
        "Melting ice makes seawater less salty, and bears get most of their water from food.",
      ],
      [
        "The sea becomes too deep for light to reach them.",
        "Light matters to producers such as seagrass.",
      ],
      ["They lose the platform from which they hunt seals.", null],
      [
        "The soil becomes too dry for their food to grow.",
        "Polar bears eat seals, not plants.",
      ],
    ],
    "A",
    "Polar bears hunt and rest on sea ice, so less ice means less food.",
    "Name the habitat that is lost, and then the species that uses it.",
    { bookOnly: true },
  ),
]);
