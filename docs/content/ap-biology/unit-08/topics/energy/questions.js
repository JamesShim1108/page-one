import { bank as build, question, stimulus, table } from "../../../kit.js";

const pond = stimulus(
  table(
    "Energy stored in one year at each feeding level of a pond (data made up for practice)",
    ["Level", "Organisms", "Energy (kcal per square meter)"],
    [
      ["Producers", "algae", "8,200"],
      ["Primary consumers", "small animals", "820"],
      ["Secondary consumers", "small fish", "75"],
      ["Tertiary consumers", "bass", "7"],
    ],
  ),
);

export const bank = build("8.2", [
  question(
    "pyramid",
    1,
    "easy",
    "Why are there usually fewer top predators than plant eaters in an ecosystem?",
    [
      ["Predators live for a shorter time.", "Many live longer."],
      ["Less energy reaches them.", null],
      ["Predators do not use energy.", "All living things use energy."],
      ["Plant eaters hunt the predators.", "This does not explain their small numbers."],
    ],
    "A",
    "At each level, most of the energy is used or lost as heat. Only about 10% is passed on.",
    "What is left at the top of the pyramid?",
  ),
  question(
    "cycles",
    1,
    "easy",
    "Which of the following statements about energy and matter in an ecosystem is correct?",
    [
      ["Both are recycled.", "Energy leaves as heat and is not used again."],
      ["Energy is recycled, and matter flows through.", "This reverses them."],
      [
        "Neither one is recycled.",
        "Carbon, nitrogen, and other matter are used repeatedly.",
      ],
      ["Matter is recycled, and energy flows through.", null],
    ],
    "B",
    "Atoms go around. Energy comes in as light and leaves as heat.",
    "Does the sun must keep shining? Do new carbon atoms must keep arriving?",
  ),
  question(
    "budget",
    1,
    "easy",
    "Which animal is an ectotherm?",
    [
      ["A lizard", null],
      ["A whale", "Whales are mammals and make their own body heat."],
      ["A robin", "Birds make their own body heat."],
      ["A mouse", "Mice make their own body heat."],
    ],
    "C",
    "A lizard’s temperature depends mostly on its surroundings. It moves into the sun or the shade to control it.",
    "“Ecto-” means outside. Whose heat comes from outside?",
  ),
  question(
    "pyramid",
    5,
    "medium",
    "About what percent of the energy in the producers was passed to the primary consumers?",
    [
      ["1%", "Divide 820 by 8,200."],
      ["90%", "This is the share that was not passed on."],
      ["10%", null],
      ["50%", "The second number is far less than half of the first."],
    ],
    "A",
    "820 ÷ 8,200 = 0.10, or 10%.",
    "Divide the energy at the second level by the energy at the first.",
    pond,
  ),
  question(
    "pyramid",
    6,
    "medium",
    "A cloud of volcanic ash cuts the sunlight in half for two years. What is the most likely effect on the bass?",
    [
      [
        "Their number will rise, because they have less competition.",
        "They would have less to eat.",
      ],
      [
        "There will be no effect, because bass do not use sunlight.",
        "They depend on it through what they eat.",
      ],
      ["They will begin to carry out photosynthesis.", "They are animals and cannot."],
      ["Their number will fall.", null],
    ],
    "C",
    "Less light means less algae, fewer small animals, fewer small fish, and so less food for bass.",
    "Follow the energy up from the sun to the bass.",
    pond,
  ),
  question(
    "cycles",
    1,
    "medium",
    "Which organisms turn nitrogen gas from the air into a form that plants can use?",
    [
      ["Animals", "They obtain nitrogen from their food."],
      ["Certain bacteria", null],
      [
        "Fungi that break down wood",
        "They release nitrogen from dead matter and do not fix nitrogen gas.",
      ],
      [
        "Plants, through their leaves",
        "Leaves take in carbon dioxide but cannot use nitrogen gas.",
      ],
    ],
    "D",
    "Nitrogen-fixing bacteria make ammonia from N₂. Some live in the roots of beans and clover.",
    "This process is carried out by microorganisms in the soil.",
  ),
  question(
    "cycles",
    1,
    "medium",
    "How does the phosphorus cycle differ from the carbon and nitrogen cycles?",
    [
      [
        "It does not involve living things.",
        "Producers take in phosphate, and consumers eat producers.",
      ],
      ["It does not follow the law of conservation of matter.", "All of the cycles do."],
      ["It has no important stage in the air.", null],
      ["It occurs only in the ocean.", "It occurs on land as well."],
    ],
    "A",
    "Phosphate comes from rocks. It moves through soil, water, and living things.",
    "Is there a phosphorus gas in the air that plants could use?",
  ),
  question(
    "budget",
    6,
    "medium",
    "A mouse and a lizard of the same size live in the same cool room. Which needs more food, and why?",
    [
      ["The mouse, because it makes its own heat", null],
      [
        "Neither, because they are the same size",
        "The way that they control their temperature matters.",
      ],
      [
        "The lizard, because it cannot sit in the sun",
        "Its use of energy falls when it is cold.",
      ],
      ["The lizard, because it is colder", "A colder ectotherm uses less energy."],
    ],
    "B",
    "An endotherm burns food to keep its body warm. In a cool room, this takes a large amount of energy.",
    "Which one has to heat itself?",
  ),
  question(
    "makers",
    6,
    "hard",
    "Deep in the ocean, where no light reaches, tube worms and crabs live around hot vents. What is the source of energy for this community?",
    [
      ["Plants that grow near the vents", "There is no light for photosynthesis."],
      ["Bacteria that use chemicals from the vents", null],
      [
        "Sunlight that is stored in the water",
        "Light does not reach this depth and is not stored in water.",
      ],
      [
        "Heat that the animals absorb through their skin",
        "Animals cannot make food from heat.",
      ],
    ],
    "C",
    "These bacteria are chemosynthetic. They obtain energy from small inorganic molecules, such as hydrogen sulfide, and are the producers of the community.",
    "Someone must be the producer. What could it use in place of light?",
  ),
  question(
    "pyramid",
    5,
    "hard",
    "In a grassland, producers store 20,000 kcal per square meter each year. If 10% is passed on at each step, how much is available to the secondary consumers?",
    [
      ["2,000 kcal", "This reaches the primary consumers."],
      ["20 kcal", "This reaches the tertiary consumers."],
      ["18,000 kcal", "This is what is not passed on at the first step."],
      ["200 kcal", null],
    ],
    "B",
    "Producers have 20,000, primary consumers receive 2,000, and secondary consumers receive 200.",
    "Count the steps from producers to secondary consumers. There are two.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "makers",
    1,
    "medium",
    "Which organism brings energy into an ecosystem without using light?",
    [
      ["A crab that eats tube worms", "A crab is a consumer."],
      [
        "A mushroom that grows on a dead tree",
        "A mushroom gets its energy from organic matter that already exists.",
      ],
      [
        "A cyanobacterium at the surface of a lake",
        "This is a producer, but it uses light.",
      ],
      ["A bacterium that gets energy from hydrogen sulfide", null],
    ],
    "B",
    "This is chemosynthesis. The bacterium is an autotroph that uses chemicals as its source of energy.",
    "First find the producers, and then ask what each one uses.",
    { bookOnly: true },
  ),
]);
