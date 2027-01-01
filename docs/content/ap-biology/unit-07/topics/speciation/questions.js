import { bank as build, question, stimulus, table } from "../../../kit.js";

const flies = stimulus(
  table(
    "Fruit flies from one population were raised for many generations on starch or on maltose, a sugar. Then they were allowed to choose mates (D. Dodd, 1989)",
    ["Female raised on", "Matings with starch males", "Matings with maltose males"],
    [
      ["Starch", "22", "9"],
      ["Maltose", "8", "20"],
    ],
  ),
);

export const bank = build("7.10", [
  question(
    "species",
    1,
    "easy",
    "According to the biological species concept, two animals belong to the same species if they can do what?",
    [
      ["Live in the same place all year", "Many different species share a place."],
      ["Produce offspring that are fertile", null],
      ["Eat the same food", "So can very different species."],
      [
        "Look alike",
        "Different species can look alike, and members of one species can look different.",
      ],
    ],
    "A",
    "The offspring must be able to have offspring of their own. A horse and a donkey can have a mule, but mules are nearly always sterile.",
    "It is not enough to have young. What must the young be able to do?",
  ),
  question(
    "places",
    1,
    "easy",
    "A river changes course and divides a population of squirrels. In time, they become two species. What type of speciation is this?",
    [
      ["Sympatric", "This occurs in populations that live in the same area."],
      ["Artificial", "No one chose the parents."],
      ["Convergent", "This is when different species become similar."],
      ["Allopatric", null],
    ],
    "B",
    "“Allo-” means other, and “-patric” is from the word for homeland. The groups have different homes.",
    "Are they in one place or in two?",
  ),
  question(
    "barriers",
    1,
    "easy",
    "Two types of frogs live in one pond. One breeds in March, and the other breeds in June. What prevents them from interbreeding?",
    [
      ["They breed at different times.", null],
      ["A river lies between them.", "They live in one pond."],
      [
        "Their eggs are different sizes.",
        "The description gives breeding times, not egg sizes.",
      ],
      ["Their hybrids are sterile.", "No hybrids are ever formed."],
    ],
    "C",
    "This is a prezygotic barrier, since it acts before a zygote can form.",
    "Do they ever have the chance to mate?",
  ),
  question(
    "barriers",
    1,
    "medium",
    "A horse and a donkey produce a mule, which is almost always sterile. What type of barrier is this?",
    [
      ["Prezygotic, because the parents cannot mate", "They do mate."],
      ["Prezygotic, because fertilization fails", "A mule is born, so it did not fail."],
      ["Postzygotic, because the hybrid cannot reproduce", null],
      [
        "There is no barrier, because a mule is born.",
        "Genes cannot pass on through the mule.",
      ],
    ],
    "A",
    "The barrier acts after a zygote forms. Genes still cannot flow between horses and donkeys.",
    "Did a zygote form? What happened after that?",
  ),
  question(
    "pace",
    1,
    "medium",
    "One type of finch arrives on a group of islands with many foods and few other birds. Within a few million years, there are 13 species. What is this called?",
    [
      ["Convergent evolution", "Here, one species became many."],
      [
        "Gradualism",
        "This concerns the pace rather than spreading into new ways of life.",
      ],
      ["A bottleneck", "This is a sharp fall in numbers."],
      ["Adaptive radiation", null],
    ],
    "B",
    "When many ways of life are open, one ancestor can give rise to many species quickly.",
    "The lines spread out from one point, as the rays do from the sun.",
  ),
  question(
    "pace",
    1,
    "medium",
    "Fossils of a snail stay almost the same for 5 million years, change greatly within 50,000 years, and then remain the same again. Which pattern is this?",
    [
      ["Gradualism", "The change would be slow and steady."],
      ["Punctuated equilibrium", null],
      ["Artificial selection", "No one was there to breed them."],
      ["Convergent evolution", "Only one type of animal is described."],
    ],
    "C",
    "Long periods with little change are broken by short bursts.",
    "“Punctuated” means broken up, as a sentence is by commas.",
  ),
  question(
    "pace",
    6,
    "medium",
    "Cactuses in America and some spurges in Africa both have thick, green stems and spines. Their flowers and DNA are very different. What is the best explanation?",
    [
      ["They are the same species.", "Their flowers and DNA are very different."],
      [
        "One of them was carried from one continent to the other.",
        "Their DNA would then be similar.",
      ],
      ["Dry places favored the same traits in both.", null],
      [
        "They inherited these traits from a recent common ancestor.",
        "The DNA does not support this.",
      ],
    ],
    "A",
    "This is convergent evolution. Similar conditions led to similar solutions in plants that are not close relatives.",
    "What do the two places have in common?",
  ),
  question(
    "barriers",
    3,
    "hard",
    "What does the experiment suggest about how new species can begin?",
    [
      ["Separation can lead to a preference for one’s own group.", null],
      [
        "Flies raised on different foods can no longer have young.",
        "Fertility was not tested.",
      ],
      [
        "Food has no effect on how flies choose mates.",
        "Most of the matings were between flies raised on the same food.",
      ],
      [
        "Flies change their genes when they are given new food.",
        "The food selected among flies that already varied.",
      ],
    ],
    "B",
    "After many generations on different foods, the flies mostly mated within their own group. This is the start of a prezygotic barrier.",
    "Compare matings within a group with matings between groups.",
    flies,
  ),
  question(
    "places",
    6,
    "hard",
    "A few insects of a species that lives on one type of tree begin to live and mate on a new type of tree in the same forest. After many generations, the two groups rarely mate. What type of change is this?",
    [
      ["Allopatric speciation, because the groups never overlap", "They share a forest."],
      ["The start of sympatric speciation", null],
      [
        "Convergent evolution, because the insects look alike",
        "They started as one species.",
      ],
      [
        "Genetic drift caused by a bottleneck",
        "The information provided does not indicate that the group became very small.",
      ],
    ],
    "A",
    "The groups live in the same area, but gene flow falls because they mate on different trees.",
    "Is there a barrier of land or water? What has stopped the flow of genes?",
  ),
  question(
    "species",
    6,
    "hard",
    "Why can the biological species concept not be used for many fossils and bacteria?",
    [
      ["Fossils and bacteria have no DNA.", "Bacteria have DNA."],
      ["Fossils and bacteria have never changed over time.", "Both show change."],
      ["All bacteria belong to one species.", "There are many kinds."],
      ["It depends on whether individuals can interbreed.", null],
    ],
    "C",
    "You cannot test whether fossils could breed, and bacteria reproduce by dividing in two. Other ways of defining a species are needed.",
    "What would you have to observe in order to use the definition?",
  ),
]);
