import { bank as build, question, stimulus, table } from "../../../kit.js";

const lake2 = stimulus(
  table(
    "A lake before and after zebra mussels arrived (made up for practice)",
    ["Measure", "2000 (before)", "2010 (after)"],
    [
      ["Zebra mussels per m²", "0", "9,000"],
      ["Native mussels per m²", "14", "1"],
      ["Plankton (µg/L)", "12", "3"],
      ["Young perch caught per net", "40", "11"],
      ["Depth at which you can see (m)", "2", "6"],
    ],
  ),
);

export const bank = build("9.8", [
  question(
    "why",
    1,
    "easy",
    "When is a species called invasive?",
    [
      ["When it lives on more than one continent", "Many species do so without harm."],
      ["When it threatens native species outside its normal range", null],
      ["When it was brought by people for food", "Wheat was, and it is not invasive."],
      ["When it is larger than the native species", "Size does not decide this."],
    ],
    "A",
    "A species that is new to a place is not invasive unless it does harm.",
    "What must it do to other species?",
  ),
  question(
    "why",
    1,
    "easy",
    "Which traits are typical of invasive species?",
    [
      [
        "They eat one type of food and breed slowly.",
        "These are traits of K-selected specialists.",
      ],
      ["They live only in the place where they evolved.", "These are native species."],
      ["They need the care of people to survive.", "These are domesticated species."],
      ["They are generalists that breed quickly.", null],
    ],
    "A",
    "They can use many resources, and their numbers grow fast.",
    "Consider r-selected species from Unit 3.",
  ),
  question(
    "why",
    1,
    "medium",
    "Why does the population of an invasive species often grow without limit at first?",
    [
      ["It has no natural predators there.", null],
      ["It shares its food with native species.", "It competes with them."],
      ["It uses no food or space.", "It uses both."],
      ["It lives longer in every new place.", "This is not the general reason."],
    ],
    "B",
    "Its predators, parasites, and diseases were left behind.",
    "What kept its numbers down at home?",
  ),
  question(
    "harm",
    5,
    "medium",
    "How did zebra mussels most likely cause the fall in young perch?",
    [
      [
        "They hunted and ate the young perch.",
        "Mussels filter very small food from water.",
      ],
      ["They made the water too cloudy for perch to see.", "The water became clearer."],
      ["They ate the plankton that young perch need.", null],
      [
        "They added more plankton than the perch could eat.",
        "Plankton fell from 12 to 3 µg/L.",
      ],
    ],
    "A",
    "Plankton fell by 75%, and young perch fell from 40 to 11 per net.",
    "What do mussels filter from the water?",
    lake2,
  ),
  question(
    "harm",
    6,
    "medium",
    "What was the percent decrease in native mussels?",
    [
      ["13%", "This is the change in number."],
      ["7%", "This is the share that survived."],
      ["1,300%", "This divides by the later value."],
      ["93%", null],
    ],
    "A",
    "(14 − 1) ÷ 14 × 100 ≈ 93%.",
    "Divide the change by the first value.",
    lake2,
  ),
  question(
    "control",
    1,
    "medium",
    "What is a risk of biological control?",
    [
      ["It uses too much electricity.", "It needs very little."],
      ["The new species may harm native species as well.", null],
      [
        "It leaves chemicals in the soil.",
        "This is a risk of herbicides and pesticides.",
      ],
      ["It works only in winter.", "The season does not decide this."],
    ],
    "A",
    "Cane toads were brought to Australia to eat beetles, and they became a serious pest.",
    "What happens if the helper finds other food?",
  ),
  question(
    "control",
    7,
    "medium",
    "Which measure would best prevent zebra mussels from entering a lake that has none?",
    [
      [
        "Adding more fish to the lake each spring",
        "Fish would not stop the mussels from arriving.",
      ],
      [
        "Counting the native mussels once a year",
        "This measures harm and does not prevent it.",
      ],
      ["Washing boats before they enter the lake", null],
      ["Lowering the level of the lake in summer", "This would harm native species."],
    ],
    "B",
    "Mussels travel on boats and in the water that boats carry. Prevention costs far less than removal.",
    "How would the mussels get there?",
  ),
  question(
    "control",
    7,
    "hard",
    "Goats were brought to an island and are eating a rare plant. Which plan has the best chance of saving the plant permanently?",
    [
      ["Remove all of the goats and stop new ones from landing", null],
      ["Bring in wolves to hunt the goats", "Wolves could eat native animals as well."],
      ["Build a fence around one plant", "One plant is not a population."],
      ["Plant more of the rare plant for the goats to eat", "The goats would increase."],
    ],
    "C",
    "The island is small, so it is possible to remove every goat. The cause of the harm would then be gone.",
    "Which plan removes the cause?",
  ),
]);
