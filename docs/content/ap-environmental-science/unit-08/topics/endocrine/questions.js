import { bank as build, question, stimulus, table } from "../../../kit.js";

const fish = stimulus(
  table(
    "Fish above and below a sewage plant (made up for practice)",
    ["Place", "Fish studied", "Females", "Males", "Males with eggs"],
    [
      ["Above the plant", "200", "101", "99", "1"],
      ["Below the plant", "200", "148", "52", "18"],
    ],
  ),
);

export const bank = build("8.3", [
  question(
    "signal",
    1,
    "easy",
    "What is an endocrine disruptor?",
    [
      [
        "A chemical that breaks the bones of an animal",
        "The endocrine system concerns hormones.",
      ],
      ["A chemical that interferes with hormones", null],
      [
        "A bacterium that lives in the stomachs of fish",
        "It is a chemical rather than an organism.",
      ],
      ["A sound that is too loud for animals to bear", "This is noise pollution."],
    ],
    "A",
    "It may imitate a hormone or block one.",
    "What does the endocrine system make?",
  ),
  question(
    "signal",
    1,
    "easy",
    "Which is a common source of endocrine disruptors in rivers?",
    [
      ["Solar panels on the roofs of houses", "They release nothing into rivers."],
      ["Sand from the banks after a flood", "This is sediment."],
      ["Oxygen from plants under the water", "Oxygen is not a disruptor."],
      ["Medicines in sewage", null],
    ],
    "A",
    "Hormones and other medicines pass through people and through most sewage plants.",
    "What goes down the drain in a city?",
  ),
  question(
    "effects",
    1,
    "medium",
    "Which effect in a population of fish is a sign of endocrine disruption?",
    [
      ["There are far more females than males.", null],
      [
        "The fish swim closer to the surface at night.",
        "This is not linked to hormones.",
      ],
      ["The fish are all the same age and the same size.", "Fishing could cause this."],
      [
        "The fish move to colder water in the summer.",
        "This is a reaction to temperature.",
      ],
    ],
    "B",
    "Chemicals that act like female hormones can change the sex of young fish.",
    "Which trait do hormones control?",
  ),
  question(
    "effects",
    1,
    "medium",
    "Why can endocrine disruptors shrink a population without killing any adults?",
    [
      [
        "They make the adults too large to be eaten.",
        "This would not shrink a population.",
      ],
      ["They make the water too warm for eggs to hatch.", "This is thermal pollution."],
      ["Fewer adults can reproduce.", null],
      [
        "They cause adults to live much longer than before.",
        "This would increase the population.",
      ],
    ],
    "D",
    "If males are few or cannot breed, fewer young are born.",
    "What does a population need in order to remain the same size?",
  ),
  question(
    "effects",
    5,
    "medium",
    "Which of the following conclusions do the data support?",
    [
      ["The plant has no effect on the fish.", "The two places differ a great deal."],
      [
        "The plant kills most of the female fish.",
        "There are more females below the plant.",
      ],
      ["The fish above the plant are all female.", "About half are."],
      ["Something below the plant is acting like a hormone.", null],
    ],
    "A",
    "Below the plant, there are 148 females and 52 males, and 18 of the males have eggs.",
    "Compare males and females in each row.",
    fish,
  ),
  question(
    "effects",
    6,
    "medium",
    "What percent of the males below the plant have eggs?",
    [
      ["9%", "This divides by all 200 fish. Divide by the males."],
      ["35%", null],
      ["18%", "This is the number of fish rather than the percent."],
      ["12%", "This divides by the number of females."],
    ],
    "A",
    "18 ÷ 52 ≈ 0.35, or 35%.",
    "How many males are there below the plant?",
    fish,
  ),
  question(
    "signal",
    1,
    "medium",
    "Which of the following is a herbicide that can act as an endocrine disruptor?",
    [
      ["Radon", "It is a radioactive gas."],
      ["Chlorine", "It is used to disinfect water."],
      ["Atrazine", null],
      ["Ozone", "It is a gas that harms the lungs."],
    ],
    "B",
    "Atrazine is sprayed on corn and washes into streams. Studies link it to changes in frogs.",
    "Which one is used on corn?",
  ),
  question(
    "effects",
    4,
    "hard",
    "What is the purpose of studying the fish above the plant?",
    [
      ["To serve as a control", null],
      ["To determine how many fish live in the river", "This needs another method."],
      [
        "To make sure that the fish below the plant are fed",
        "The study did not feed them.",
      ],
      [
        "To double the number of fish in the study",
        "The number matters less than the comparison.",
      ],
    ],
    "D",
    "They show what the fish are like in the same river without the water from the plant.",
    "What do you compare the lower group with?",
    fish,
  ),
]);
