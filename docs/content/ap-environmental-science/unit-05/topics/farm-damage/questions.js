import { bank as build, question, stimulus, table } from "../../../kit.js";

const plots = stimulus(
  table(
    "Three plots on the same slope after one storm (made up for practice)",
    ["Plot", "Practice", "Soil lost (kg/ha)", "Organic matter in the soil"],
    [
      ["1", "Tilled every year", "1,200", "1.8%"],
      ["2", "Not tilled", "150", "3.9%"],
      ["3", "Tilled, with synthetic fertilizer", "1,150", "1.7%"],
    ],
  ),
);

export const bank = build("5.4", [
  question(
    "tilling",
    1,
    "easy",
    "How does tilling lead to soil erosion?",
    [
      ["It packs the soil into a hard layer of rock.", "Tilling loosens soil."],
      ["It breaks up the soil and the roots that hold it.", null],
      [
        "It covers the soil with a thick layer of dead leaves.",
        "Tilling buries the leaves and leaves the soil bare.",
      ],
      ["It adds more roots that hold the soil together.", "It cuts roots apart."],
    ],
    "C",
    "Loose, bare soil has nothing to hold it in place.",
    "What holds soil in place, and what does a plow do to it?",
  ),
  question(
    "tilling",
    1,
    "medium",
    "How does tilling add carbon dioxide to the air?",
    [
      [
        "Limestone in the soil turns into gas when it is cut.",
        "Cutting stone does not turn it into gas.",
      ],
      [
        "Tilling cools the soil, so carbon escapes.",
        "Cooler soil would slow decomposers.",
      ],
      [
        "Plants breathe in more carbon dioxide after tilling.",
        "This would remove it from the air.",
      ],
      ["Decomposers get more air and work faster.", null],
    ],
    "A",
    "Decomposers need oxygen. Tilling gives them more, and they release carbon dioxide as they work.",
    "What do decomposers do when they receive more oxygen?",
  ),
  question(
    "slash",
    1,
    "easy",
    "Why do farmers burn the plants in slash-and-burn farming?",
    [
      ["To add nutrients from the ash", null],
      ["To keep rain away from the young crops", "Fire does not do this."],
      ["To make the soil more acidic", "Ash makes soil less acidic."],
      ["To add oxygen to the soil", "Fire uses oxygen."],
    ],
    "D",
    "Ash holds the nutrients that were in the plants. It feeds crops for a few years.",
    "What is left after plants burn?",
  ),
  question(
    "slash",
    1,
    "medium",
    "Why do harvests fall a few years after a rainforest is cleared by slash-and-burn?",
    [
      ["Too many earthworms move into the field.", "Earthworms help soil."],
      [
        "The ash keeps adding more nutrients than plants need.",
        "The ash is added once and washes away.",
      ],
      ["Rain washes away the few nutrients in the thin soil.", null],
      ["The forest grows back in one season.", "It takes many years."],
    ],
    "A",
    "In a rainforest, most nutrients are in the living plants. Once they are burned, heavy rain washes the nutrients from the soil.",
    "Where are most of the nutrients in a rainforest?",
  ),
  question(
    "fertilizer",
    1,
    "medium",
    "Which of the following statements compares inorganic and organic fertilizer correctly?",
    [
      ["Inorganic fertilizer adds more organic matter.", "It adds none."],
      [
        "Organic fertilizer is made from nitrogen fixed in factories.",
        "This describes inorganic fertilizer.",
      ],
      ["Neither one can pollute water.", "Both can if too much is used."],
      ["Organic fertilizer releases nutrients more slowly.", null],
    ],
    "B",
    "Compost and manure must be broken down first, so nutrients come out slowly. Inorganic fertilizer dissolves at once.",
    "Which one has to be broken down by decomposers?",
  ),
  question(
    "tilling",
    5,
    "medium",
    "What do plots 1 and 2 show about tilling?",
    [
      [
        "Tilling had no effect on erosion or organic matter.",
        "The tilled plot lost eight times as much soil.",
      ],
      ["The tilled plot lost more soil and held less organic matter.", null],
      [
        "The tilled plot lost more soil and held more organic matter.",
        "It held 1.8%, and the other held 3.9%.",
      ],
      [
        "The plot without tilling lost more of its soil.",
        "It lost 150 kg/ha, compared with 1,200.",
      ],
    ],
    "A",
    "Plot 1 lost 1,200 kg/ha, and plot 2 lost 150. Plot 1 also had less than half as much organic matter.",
    "Compare the first two rows only.",
    plots,
  ),
  question(
    "fertilizer",
    5,
    "hard",
    "Which of the following conclusions do plots 1 and 3 support?",
    [
      [
        "Synthetic fertilizer greatly reduced erosion.",
        "The loss fell only from 1,200 to 1,150 kg/ha.",
      ],
      [
        "Synthetic fertilizer doubled the organic matter in the soil.",
        "It was 1.7%, about the same as in plot 1.",
      ],
      ["Synthetic fertilizer did not improve the soil’s organic matter.", null],
      [
        "Synthetic fertilizer had the same effect as not tilling.",
        "The plot that was not tilled lost far less soil.",
      ],
    ],
    "A",
    "The two plots are nearly the same in both measures. Synthetic fertilizer feeds plants, but it adds no organic matter.",
    "The two plots differ in only one practice. Did the results differ much?",
    plots,
  ),
  question(
    "fertilizer",
    1,
    "medium",
    "How can fertilizer on a field lead to the death of fish in a lake?",
    [
      ["It feeds algae, and their decay uses up the oxygen.", null],
      ["It cools the lake until the water freezes.", "Fertilizer does not cool water."],
      ["It blocks rain and streams from reaching the lake.", "It has no effect on rain."],
      [
        "It turns the lake into salt water, which freshwater fish cannot use.",
        "This is not what fertilizer does.",
      ],
    ],
    "D",
    "Nutrients wash into the lake and cause a bloom. When the algae die, decomposers use the oxygen that fish need.",
    "What grows when nutrients reach the water, and what happens when it dies?",
  ),
]);
