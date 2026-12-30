import { bank as build, question, stimulus, table } from "../../../kit.js";

const cytochrome = stimulus(
  table(
    "Differences from human cytochrome c, a protein of about 104 amino acids (approximate)",
    ["Animal", "Amino acids that differ"],
    [
      ["Rhesus monkey", "1"],
      ["Chicken", "13"],
      ["Tuna", "21"],
      ["Fruit fly", "29"],
    ],
  ),
);

export const bank = build("7.6", [
  question(
    "fossils",
    1,
    "easy",
    "In rock layers that have not been disturbed, where are the oldest fossils?",
    [
      ["In the top layer", "New layers are laid down on top of old ones."],
      ["In the bottom layer", null],
      ["In the middle layer", "This layer is younger than the one below it."],
      [
        "They are spread evenly through all of the layers.",
        "Each layer holds fossils of its own time.",
      ],
    ],
    "A",
    "Each layer was laid down on the one below, so the lowest is the oldest.",
    "Consider a pile of newspapers. Where is last month’s?",
  ),
  question(
    "bodies",
    1,
    "easy",
    "The arm of a human, the wing of a bat, and the flipper of a whale have the same bones in the same order. What are these structures called?",
    [
      [
        "Vestigial",
        "These have lost most of their use. All three of these limbs are useful.",
      ],
      ["Analogous", "These have a similar job but not a shared origin."],
      ["Identical", "The shapes and jobs are different."],
      ["Homologous", null],
    ],
    "A",
    "They have the same basic plan because the animals inherited it from a common ancestor.",
    "Same plan, different jobs.",
  ),
  question(
    "sequences",
    1,
    "easy",
    "Why do scientists compare the amino acids of one protein in many species?",
    [
      ["To see how closely the species are related", null],
      [
        "To see how fast the members of each species move",
        "This would not show in a sequence.",
      ],
      ["To find the age of a rock", "This is done with isotopes."],
      ["To determine which species is the best", "Evolution has no best species."],
    ],
    "C",
    "The more recently two species shared an ancestor, the less time there has been for differences to accumulate.",
    "Fewer differences point to what?",
  ),
  question(
    "bodies",
    1,
    "medium",
    "Some whales have small bones where a hip would be, though they have no legs. What does this support?",
    [
      [
        "Whales are growing legs.",
        "The bones are what is left of something rather than the beginning of it.",
      ],
      ["Whales use these bones for walking.", "They have no legs."],
      ["Whales had ancestors with legs.", null],
      ["Whales came from fish.", "Fish have no hip bones of this kind."],
    ],
    "B",
    "A vestigial structure is left over from an ancestor that used it.",
    "Why would an animal with no legs have bones for a hip?",
  ),
  question(
    "fossils",
    5,
    "medium",
    "A fossil has 25% of its original carbon-14. The half-life of carbon-14 is about 5,700 years. About how old is the fossil?",
    [
      ["5,700 years", "After one half-life, 50% would be left."],
      ["17,100 years", "After three, 12.5% would be left."],
      [
        "22,800 years",
        "Multiply by the number of half-lives, which is two, not by four.",
      ],
      ["11,400 years", null],
    ],
    "A",
    "100% to 50% to 25% is two half-lives. 2 × 5,700 = 11,400.",
    "How many times do you have to halve 100 to reach 25?",
  ),
  question(
    "sequences",
    4,
    "medium",
    "Which animal is most closely related to humans, according to the table?",
    [
      ["Chicken", "It has 13 differences."],
      ["Rhesus monkey", null],
      ["Fruit fly", "It has the most differences."],
      ["Tuna", "It has 21 differences."],
    ],
    "C",
    "It has only 1 difference from the human protein.",
    "Identify the smallest number.",
    cytochrome,
  ),
  question(
    "sequences",
    6,
    "medium",
    "Cytochrome c works in the electron transport chain. Why is it useful for comparing species as different as humans and flies?",
    [
      ["It is different in every individual.", "It is nearly the same within a species."],
      ["It is found only in animals.", "Plants and fungi have it as well."],
      ["Nearly all eukaryotes have it.", null],
      ["It changes to suit each environment.", "Its job is the same everywhere."],
    ],
    "A",
    "You can compare only what both species have. A protein that is needed for respiration is found almost everywhere.",
    "What has to be true of a protein before you can compare it in two species?",
    cytochrome,
  ),
  question(
    "bodies",
    6,
    "hard",
    "Sharks and dolphins have similar shapes, but dolphins have the same bones in their flippers that land mammals have in their legs. What does this demonstrate?",
    [
      ["Similar shapes can evolve separately.", null],
      [
        "The two have the same shape because they are the same species.",
        "One is a fish, and one is a mammal.",
      ],
      [
        "Similar shapes always show a close relationship.",
        "They may come from similar conditions.",
      ],
      [
        "Dolphins are more closely related to sharks than to land mammals.",
        "The bones say otherwise.",
      ],
    ],
    "D",
    "Water favors a smooth shape. The bones show the deeper relationship, to mammals that lived on land.",
    "Which evidence is about ancestry, and which is about swimming?",
  ),
  question(
    "fossils",
    6,
    "hard",
    "A fossil fish with sturdy, leg-like fins is found in rock that is 375 million years old. Older rock has fish with ordinary fins. Rock from 360 million years ago has animals with four legs. What is the best conclusion?",
    [
      [
        "One fish of this kind grew legs during its own life.",
        "This concerns a lineage over millions of years.",
      ],
      ["The fossil may show a step between the two groups.", null],
      ["All fish now have leg-like fins.", "Most do not."],
      ["Four-legged animals lived before fish.", "The fish are in the older rock."],
    ],
    "C",
    "It has features of both, and it comes from a time between them. This is what common descent predicts.",
    "Put the three in order by age, and examine the limbs.",
  ),
  question(
    "sequences",
    6,
    "hard",
    "Two species of mice are nearly identical in appearance, but their DNA differs at many positions. A third species differs in appearance but has DNA very similar to that of the first. Which two are more closely related, and why?",
    [
      [
        "The two that look alike, because looks show ancestry best",
        "Looks can be shaped by similar surroundings.",
      ],
      [
        "None, because the three have different DNA",
        "All species have some differences.",
      ],
      ["All three equally, because all of them are mice", "Some are closer than others."],
      ["The first and third, because their DNA is most alike", null],
    ],
    "B",
    "Similar looks can evolve separately. Matches at many places in the DNA are much harder to explain by chance.",
    "Which type of evidence is harder to mislead?",
  ),
]);
