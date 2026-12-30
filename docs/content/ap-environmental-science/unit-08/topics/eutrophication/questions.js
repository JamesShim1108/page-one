import { bank as build, question, stimulus, table } from "../../../kit.js";

const ponds2 = stimulus(
  table(
    "Two ponds in August (made up for practice)",
    [
      "Pond",
      "Phosphorus (µg/L)",
      "Algae (µg/L)",
      "Oxygen near the bottom (mg/L)",
      "Depth at which you can see (m)",
    ],
    [
      ["P", "8", "2", "8.5", "6.0"],
      ["Q", "120", "75", "1.2", "0.4"],
    ],
  ),
);

export const bank = build("8.5", [
  question(
    "chain",
    1,
    "easy",
    "What begins the process of eutrophication?",
    [
      ["A lack of nutrients in the water", "It begins with too many."],
      ["Extra nutrients in the water", null],
      ["A fall in the temperature of the water", "Cold water slows algae."],
      ["An increase in the number of large fish", "This does not start it."],
    ],
    "C",
    "Nitrogen and phosphorus act as fertilizer for algae.",
    "“Eutrophic” means well fed.",
  ),
  question(
    "chain",
    1,
    "easy",
    "In eutrophication, what uses up most of the dissolved oxygen?",
    [
      [
        "Fish that swim to the surface to feed",
        "Fish use some, but they are the victims here.",
      ],
      ["Sunlight that shines through the algae", "Light does not use oxygen."],
      ["Living algae that carry out photosynthesis", "This makes oxygen."],
      ["The bacteria that break down the dead algae in the lake", null],
    ],
    "A",
    "Decomposers need oxygen as they feed. With so much dead material, they use nearly all of it.",
    "Which step comes after the algae die?",
  ),
  question(
    "chain",
    1,
    "medium",
    "Which sequence is correct?",
    [
      ["Nutrients → bloom → decay → low oxygen", null],
      ["Bloom → nutrients → fish die → decay", "The nutrients must come first."],
      ["Low oxygen → nutrients → decay → bloom", "Low oxygen is a result."],
      ["Decay → low oxygen → bloom → nutrients", "This starts with the last steps."],
    ],
    "B",
    "Nutrients cause the bloom. The bloom dies and decays, and the decay uses up oxygen.",
    "Start with the fertilizer, and end with the fish.",
  ),
  question(
    "words",
    1,
    "medium",
    "How does an oligotrophic lake differ from a eutrophic one?",
    [
      ["It has more nutrients and more algae.", "This describes a eutrophic lake."],
      ["It is always larger and saltier.", "The words are about nutrients."],
      ["It has clear water and few nutrients.", null],
      ["It has less oxygen near the bottom.", "It has more."],
    ],
    "D",
    "“Oligo-” means few. With few nutrients, there are few algae, and the water remains clear.",
    "What does “oligo-” mean?",
  ),
  question(
    "words",
    2,
    "medium",
    "Which pond is eutrophic, and what is the best evidence?",
    [
      [
        "Pond P, because you can see to 6.0 m",
        "Clear water is a sign of an oligotrophic pond.",
      ],
      [
        "Pond P, because it has little phosphorus",
        "Little phosphorus means few nutrients.",
      ],
      [
        "Pond Q, because its bottom water has a large amount of oxygen",
        "It has only 1.2 mg/L.",
      ],
      ["Pond Q, because its phosphorus and algae are high", null],
    ],
    "B",
    "Pond Q has 15 times as much phosphorus and far more algae.",
    "Identify high nutrients and high algae.",
    ponds2,
  ),
  question(
    "fix",
    1,
    "medium",
    "What are the two main human causes of eutrophication?",
    [
      ["Noise from boats and light from cities", "Neither one adds nutrients."],
      ["Farm runoff and wastewater", null],
      [
        "Heat from power plants and salt from roads",
        "These are other types of pollution.",
      ],
      ["Smoke from fires and dust from roads", "These are small sources at most."],
    ],
    "A",
    "Both carry nitrogen and phosphorus into rivers and lakes.",
    "Where do nitrogen and phosphorus come from?",
  ),
  question(
    "words",
    6,
    "medium",
    "How many times as much phosphorus does pond Q have as pond P?",
    [
      ["112 times", "This is the difference, 120 − 8."],
      ["0.07 times", "This is 8 ÷ 120. Turn the division around."],
      ["15 times", null],
      ["37.5 times", "This compares the algae, 75 ÷ 2."],
    ],
    "A",
    "120 ÷ 8 = 15.",
    "Divide the value for Q by the value for P.",
    ponds2,
  ),
  question(
    "fix",
    7,
    "hard",
    "A town on a lake with blooms can choose one project. Which would deal with the cause of the problem?",
    [
      ["Add tertiary treatment to its sewage plant", null],
      ["Bring in more fish each spring", "They would die in the next bloom."],
      [
        "Skim the algae off the surface each week",
        "This removes a result, and the algae grow back.",
      ],
      [
        "Pump air into the bottom of the lake each summer",
        "This adds oxygen but leaves the nutrients.",
      ],
    ],
    "C",
    "Tertiary treatment removes nitrogen and phosphorus before the water reaches the lake.",
    "Which project keeps nutrients out?",
  ),
]);
