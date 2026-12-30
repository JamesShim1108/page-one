import { bank as build, question, stimulus, table } from "../../../kit.js";

const beetles = stimulus(
  table(
    "Color of beetles in a park where soot darkened the tree bark (invented data for practice)",
    ["Year", "Light beetles", "Dark beetles"],
    [
      ["1", "180", "20"],
      ["5", "110", "90"],
      ["10", "30", "170"],
    ],
  ),
);

export const bank = build("2.6", [
  question(
    "natural-selection",
    1,
    "easy",
    "Which of the following statements about natural selection is correct?",
    [
      [
        "Individuals change their own genes when they need to in order to survive.",
        "Need does not cause genes to change.",
      ],
      ["Helpful inherited traits become more common over generations.", null],
      [
        "All members of a population are equally likely to survive.",
        "Differences in survival are what drive selection.",
      ],
      [
        "Traits that are learned are passed on through genes.",
        "Only inherited traits are passed on in this way.",
      ],
    ],
    "A",
    "Selection acts on inherited differences, and its effect appears in the population over generations.",
    "Individuals live or die. Populations evolve.",
  ),
  question(
    "when-change-is-fast",
    1,
    "easy",
    "A pond dries up quickly. Which outcome is NOT likely for an individual frog that lives there?",
    [
      ["It moves to another pond", "Moving is one of the usual responses."],
      ["It buries itself in mud until rain falls", "This is a change in behavior."],
      ["It dies", "Some individuals do not survive a sudden change."],
      ["It evolves lungs that need no water", null],
    ],
    "B",
    "An individual can change its behavior, move, or die. It cannot evolve, because evolution takes generations.",
    "Three of these can happen to one frog in one lifetime.",
  ),
  question(
    "natural-selection",
    5,
    "medium",
    "By how many percentage points did the share of dark beetles increase from year 1 to year 10?",
    [
      ["75", null],
      ["150", "This is the increase in the number of dark beetles."],
      ["85", "This is the share in year 10."],
      ["750", "This is the percent increase in the number of dark beetles."],
    ],
    "C",
    "Year 1: 20/200 = 10%. Year 10: 170/200 = 85%. The increase is 75 percentage points.",
    "Find each share first, and then subtract. Do not compare the counts.",
    beetles,
  ),
  question(
    "natural-selection",
    1,
    "medium",
    "What best explains the change shown in the table?",
    [
      [
        "Soot landed on light beetles and turned them dark.",
        "The dark color is inherited, and soot on a beetle’s body would not be passed on.",
      ],
      [
        "Light beetles chose to become dark so that they could hide from birds.",
        "Beetles cannot choose their color.",
      ],
      ["Dark beetles were harder to see, so more survived to breed.", null],
      [
        "The number of beetles grew, so more colors appeared.",
        "The total remained at 200.",
      ],
    ],
    "B",
    "On dark bark, dark beetles were better hidden. They left more offspring, and the color became more common.",
    "Look for survival and reproduction in the answer, not for choice.",
    beetles,
  ),
  question(
    "natural-selection",
    1,
    "medium",
    "Which is an adaptation?",
    [
      [
        "A dog learns to sit when it hears a whistle",
        "Learned behavior is not inherited.",
      ],
      ["A cactus species has spines that protect it from animals", null],
      [
        "A swimmer builds muscle by training every day",
        "This change happens to one person and is not inherited.",
      ],
      ["A plant bends after a rock falls on it", "This is an injury to one plant."],
    ],
    "C",
    "The spines are inherited, and they help the species survive and reproduce.",
    "Determine whether the trait is passed on through genes.",
  ),
  question(
    "when-change-is-fast",
    1,
    "medium",
    "Which population is most likely to adapt to a rapid change in climate?",
    [
      [
        "A large population of elephants with one calf every four or five years",
        "The time between generations is long.",
      ],
      [
        "A small population of clones that reproduce quickly",
        "Clones have almost no genetic variation for selection to act on.",
      ],
      [
        "A small population of whales that went through a bottleneck",
        "They reproduce slowly and have little genetic diversity.",
      ],
      ["A large, varied population of insects with ten generations a year", null],
    ],
    "B",
    "It has genetic diversity and short generations, so helpful traits can spread quickly.",
    "Speed alone is not enough. There also has to be variation.",
  ),
  question(
    "when-change-is-fast",
    7,
    "hard",
    "Farmers find that an insecticide kills fewer pests each year. Which plan would best slow the growth of resistance?",
    [
      ["Alternate among several different methods of control", null],
      [
        "Use twice as much of the same insecticide every year",
        "This kills more of the insects that are not resistant and favors the resistant ones.",
      ],
      [
        "Use the same insecticide more often in smaller amounts",
        "The pests would still face the same selective pressure.",
      ],
      [
        "Stop growing crops that insects eat",
        "This gives up the harvest and is not a practical solution.",
      ],
    ],
    "B",
    "Insects that resist one method are killed by another, so no single trait has a steady advantage.",
    "Resistance grows because of constant selection by one chemical. More of that chemical does not remove the pressure.",
  ),
  question(
    "natural-selection",
    4,
    "hard",
    "Scientists want to test whether wild fish have adapted to polluted water. Which evidence would be strongest?",
    [
      [
        "Fish that were caught in the polluted river survive for longer in polluted water than fish from a clean river do.",
        "The river fish might only have acclimatized during their lives.",
      ],
      [
        "More fish live in the polluted river than in the clean river.",
        "Other differences, such as the amount of food, could explain this.",
      ],
      [
        "Offspring of polluted-river fish, raised in clean water, still tolerate the pollution better than others.",
        null,
      ],
      [
        "Fish in the polluted river look different from fish in the clean river.",
        "A difference in appearance may be unrelated to pollution.",
      ],
    ],
    "A",
    "The young fish were never exposed, so their tolerance must be inherited. This separates adaptation from acclimatization.",
    "Raising the offspring in clean water removes the chance that they adjusted during their own lives.",
  ),
]);
