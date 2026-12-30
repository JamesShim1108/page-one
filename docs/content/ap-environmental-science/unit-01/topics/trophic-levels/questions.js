import { bank as build, question } from "../../../kit.js";

export const bank = build("1.9", [
  question(
    "levels",
    1,
    "easy",
    "Grass is eaten by a rabbit, and the rabbit is eaten by a fox. At which trophic level is the fox?",
    [
      ["1st", "The first level is the producer, grass."],
      ["2nd", "The fox is a secondary consumer, but that is the third trophic level."],
      ["3rd", null],
      ["4th", "There are only two steps before the fox."],
    ],
    "B",
    "Grass is level 1, the rabbit is level 2, and the fox is level 3.",
    "“Secondary consumer” and “second trophic level” do not mean the same thing.",
  ),
  question(
    "energy-and-matter",
    1,
    "easy",
    "Which of the following statements about ecosystems is correct?",
    [
      ["Energy flows through, and matter is recycled.", null],
      [
        "Matter flows through, and energy is recycled.",
        "This is backward. Energy leaves as heat and cannot be reused.",
      ],
      [
        "Both energy and matter are recycled.",
        "Energy that leaves as heat cannot return to producers as food.",
      ],
      ["Neither energy nor matter is recycled.", "Atoms are used again and again."],
    ],
    "C",
    "Energy enters as light and leaves as heat. Atoms move from the environment to organisms and back.",
    "Decomposers return nutrients to producers, but they cannot return energy.",
  ),
  question(
    "energy-and-matter",
    1,
    "medium",
    "What would happen first to a grassland food web if sunlight were blocked for a long time?",
    [
      [
        "Decomposers would run out of dead matter, and then nutrients would build up in soil.",
        "There would be more dead matter at first.",
      ],
      [
        "Top predators would increase in number, and then herbivores would decline.",
        "Predators would lose their food as lower levels declined.",
      ],
      ["Matter would disappear from the ecosystem.", "Matter is conserved."],
      [
        "Producers would store less energy, and then consumers would run short of food.",
        null,
      ],
    ],
    "A",
    "Producers depend directly on light, so they are affected first, and the effect moves up level by level.",
    "Follow the flow of energy from its source.",
  ),
  question(
    "levels",
    2,
    "medium",
    "A bear eats berries, salmon, and moths. Which of the following statements about the bear is correct?",
    [
      ["It is only a primary consumer.", "It also eats animals."],
      ["It feeds at more than one trophic level.", null],
      [
        "It is a decomposer, because it eats many types of food.",
        "Decomposers break down dead matter into nutrients.",
      ],
      [
        "It is a producer when it eats berries.",
        "Eating a plant makes it a consumer rather than a producer.",
      ],
    ],
    "A",
    "When it eats berries it is a primary consumer, and when it eats fish it is at a higher level.",
    "An animal’s level depends on what it is eating.",
  ),
  question(
    "energy-and-matter",
    1,
    "medium",
    "Which role do decomposers have in the cycling of matter?",
    [
      ["They return nutrients from dead organisms to the soil.", null],
      [
        "They create new nutrients from sunlight and water in the soil.",
        "Decomposers do not photosynthesize, and nutrients are not created.",
      ],
      [
        "They change heat back into chemical energy.",
        "No organism can recycle heat into food.",
      ],
      [
        "They remove dead matter from Earth.",
        "The matter stays on Earth in simpler forms.",
      ],
    ],
    "D",
    "Fungi and bacteria break down complex molecules, and producers can absorb what they release.",
    "“Break down” does not mean “destroy.” Every atom is still there.",
  ),
  question(
    "levels",
    1,
    "medium",
    "Phytoplankton are eaten by zooplankton, which are eaten by herring, which are eaten by seals. Which organism is the secondary consumer?",
    [
      ["Phytoplankton", "They are producers."],
      ["Zooplankton", "They eat producers, so they are primary consumers."],
      ["Herring", null],
      ["Seals", "They eat secondary consumers, so they are tertiary consumers."],
    ],
    "B",
    "Zooplankton are the primary consumers, and the herring that eat them are the secondary consumers.",
    "Start counting consumers from the first animal rather than from the producer.",
  ),
  question(
    "energy-and-matter",
    3,
    "hard",
    "A student writes: “Energy is destroyed at each trophic level, which is why ecosystems need the sun.” Which correction is best?",
    [
      [
        "Energy is recycled by decomposers, so the sun is not needed.",
        "Decomposers recycle matter rather than energy.",
      ],
      [
        "Energy is created at each trophic level by the organisms that live there, so it is not lost.",
        "Energy cannot be created.",
      ],
      [
        "Energy is stored completely at each trophic level.",
        "Most of it is used and leaves as heat.",
      ],
      [
        "Energy is not destroyed. It changes into heat, which organisms cannot use as food.",
        null,
      ],
    ],
    "C",
    "By the first law of thermodynamics, energy is conserved. It leaves the food web as heat, so new energy must come in.",
    "“Lost to the food web” is right, and “destroyed” is wrong.",
  ),
  question(
    "energy-and-matter",
    2,
    "hard",
    "Which path could a single carbon atom follow in a forest?",
    [
      [
        "Sunlight → leaf → caterpillar → heat",
        "This is the path of energy. Sunlight and heat contain no carbon.",
      ],
      ["CO₂ in the air → leaf → caterpillar → bird → CO₂ in the air", null],
      ["Leaf → caterpillar → bird → sunlight", "Atoms do not turn into sunlight."],
      [
        "Bird → caterpillar → leaf → rock within one day",
        "Feeding goes the other way, and rock forms over a very long time.",
      ],
    ],
    "A",
    "Photosynthesis takes the atom from the air, feeding moves it along, and respiration returns it as CO₂.",
    "An atom’s path makes a loop. A path that ends in heat is about energy.",
  ),
]);
