import { bank as build, question, stimulus, table } from "../../../kit.js";

const beetles = stimulus(
  table(
    "Invented data for practice: number of beetles in containers with the same amount of food",
    ["Container", "Species A after 30 days", "Species B after 30 days"],
    [
      ["A alone", "210", "0"],
      ["B alone", "0", "180"],
      ["A and B together", "160", "35"],
    ],
  ),
);

export const bank = build("1.1", [
  question(
    "symbiosis",
    1,
    "easy",
    "Mistletoe grows on a tree and takes water and nutrients from it, which weakens the tree. Which interaction is this?",
    [
      ["Mutualism", "The tree does not benefit."],
      ["Commensalism", "The tree is affected, because it loses water and nutrients."],
      ["Parasitism", null],
      ["Resource partitioning", "This describes competitors that divide up a resource."],
    ],
    "B",
    "The mistletoe benefits and the tree is harmed, so the relationship is parasitism.",
    "Check the second species. “Weakens the tree” means harmed, not unaffected.",
  ),
  question(
    "competition",
    1,
    "easy",
    "Which is an example of intraspecific competition?",
    [
      ["Two male elk fight over the same territory.", null],
      [
        "A wolf and a bear both feed on the same elk.",
        "These are different species, so the competition is interspecific.",
      ],
      ["A wolf hunts an elk.", "This is predation."],
      [
        "An elk eats young aspen trees.",
        "This is herbivory, a type of predator-prey relationship.",
      ],
    ],
    "B",
    "Intraspecific means within one species, and both animals are elk.",
    "Intra- means within. Inter- means between.",
  ),
  question(
    "competition",
    1,
    "medium",
    "Three species of lizards eat insects in the same trees. One hunts on the trunk, one on large branches, and one on twigs. How does this affect the lizards?",
    [
      [
        "It increases competition, because all three share the same trees.",
        "They share the trees but use different parts of them.",
      ],
      ["It ends predation on the insects.", "All three species still eat insects."],
      [
        "It makes the three species mutualists.",
        "They do not help each other. They only get in each other’s way less.",
      ],
      ["It reduces competition, so all three can survive in one place.", null],
    ],
    "C",
    "Hunting in different places is resource partitioning, which lowers competition for insects.",
    "Coexisting is not the same as cooperating.",
  ),
  question(
    "competition",
    5,
    "medium",
    "Which of the following conclusions do the data in the table best support?",
    [
      [
        "Species A preys on species B, which is why B’s number falls so far.",
        "The data show numbers rather than beetles eating each other.",
      ],
      ["Each species does worse when they share food, and B is affected more.", null],
      [
        "Species B benefits from living with species A, even when food is limited.",
        "B falls from 180 alone to 35 with A.",
      ],
      [
        "The two species do not interact.",
        "Both numbers change when the species are together.",
      ],
    ],
    "A",
    "A falls from 210 to 160, and B falls from 180 to 35. Both drop, which fits competition, and B drops more.",
    "A smaller number of B could have several causes. The data do not show predation.",
    beetles,
  ),
  question(
    "competition",
    4,
    "medium",
    "In the beetle experiment, why did the researchers include containers with only one species?",
    [
      ["To see how each species does without the other, for comparison", null],
      [
        "To make sure that the beetles had enough food for the entire month",
        "Every container had the same amount of food.",
      ],
      [
        "To increase the number of beetles in the study",
        "More containers add data, but these have a specific purpose.",
      ],
      [
        "To let each species adapt before they were combined",
        "The containers were separate treatments rather than a first step.",
      ],
    ],
    "D",
    "These containers are controls. Without them, no one could tell whether living together changed anything.",
    "A control shows what happens without the factor being tested.",
    beetles,
  ),
  question(
    "symbiosis",
    1,
    "medium",
    "Fungi on tree roots help the tree absorb water, and the tree gives the fungi sugar. If the fungi die, which is most likely?",
    [
      [
        "The tree grows faster, because it keeps all of its sugar.",
        "It would also lose the extra water and nutrients from the fungi.",
      ],
      [
        "The tree is not affected, because the fungi are not part of it.",
        "The two are partners, so each is affected by the loss of the other.",
      ],
      [
        "The tree absorbs less water and fewer nutrients, so it may grow more slowly.",
        null,
      ],
      [
        "The tree becomes a parasite of the fungi.",
        "The fungi are gone, so there is no relationship.",
      ],
    ],
    "A",
    "In a mutualism, each species depends on the benefit it gets from the other.",
    "The sugar is a cost, but the tree receives more from the trade than it gives.",
  ),
  question(
    "ecosystems",
    1,
    "hard",
    "A drought kills most of the grass in an area. Which of the following statements best describes how resource availability affects interactions there?",
    [
      [
        "Competition among grazing animals decreases, because there is less to compete for.",
        "Competition rises when a needed resource becomes scarce.",
      ],
      [
        "Predators are not affected, because they do not eat grass.",
        "Fewer grazing animals means less food for predators later on.",
      ],
      [
        "Resource partitioning becomes impossible.",
        "Scarcity may push species to use different foods or places.",
      ],
      [
        "Competition among grazing animals increases, and some may switch to other plants.",
        null,
      ],
    ],
    "A",
    "A scarce resource increases competition. Switching to other plants is one way to reduce it.",
    "Less of a resource means more competition for what is left.",
  ),
  question(
    "symbiosis",
    3,
    "hard",
    "An article claims: “Remoras attach to sharks and eat scraps. Since sharks do not seem to mind, the relationship is commensal.” Which finding would most weaken the claim?",
    [
      [
        "Remoras attach to rays, whales, and sea turtles as well as to many types of sharks.",
        "This does not show how the shark is affected.",
      ],
      ["Sharks with remoras have fewer skin parasites than sharks without them.", null],
      [
        "Remoras swim poorly on their own and save energy by riding on sharks.",
        "This shows that remoras benefit, which the claim already says.",
      ],
      [
        "Some sharks never carry remoras.",
        "This does not show an effect on the sharks that do.",
      ],
    ],
    "A",
    "If remoras remove parasites, the shark benefits too, and the relationship is mutualism.",
    "Commensalism requires no effect on one partner, so evidence of an effect weakens the claim.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "ecosystems",
    1,
    "easy",
    "A scientist counts every plant, animal, fungus, and bacterium in a pond, but not its water or sunlight. What is the scientist studying?",
    [
      [
        "An ecosystem",
        "An ecosystem also includes the nonliving parts, such as water and sunlight.",
      ],
      ["A population", "A population is only one species."],
      ["A community", null],
      [
        "A biome",
        "A biome is a large region with a typical climate and typical organisms.",
      ],
    ],
    "A",
    "A community is all the populations of different species in an area, without the nonliving parts.",
    "Ask whether the nonliving parts are included.",
    { bookOnly: true },
  ),
]);
