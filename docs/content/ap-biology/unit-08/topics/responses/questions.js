import { bank as build, question, stimulus, table } from "../../../kit.js";

const woodlice = stimulus(
  table(
    "Position of 20 woodlice after 15 minutes in a box, half damp and half dry, at one temperature (data made up for practice)",
    ["Side", "Number of woodlice"],
    [
      ["Damp", "18"],
      ["Dry", "2"],
    ],
  ),
);

export const bank = build("8.1", [
  question(
    "respond",
    1,
    "easy",
    "A plant in a window bends toward the light. Of which concept is this an example?",
    [
      ["Communication between plants", "No other plant is involved."],
      ["A response to the environment", null],
      [
        "Natural selection within one plant",
        "Selection acts on populations over generations.",
      ],
      ["A mutation caused by light", "The genes of the plant have not changed."],
    ],
    "A",
    "Growth toward light is a response to a cue from outside. It lets the plant capture more energy.",
    "What changed around the plant, and what did the plant do?",
  ),
  question(
    "signals",
    1,
    "easy",
    "A skunk with bold black and white stripes is left alone by most predators. What do the stripes do?",
    [
      ["They keep the skunk warm.", "Nothing here concerns temperature."],
      ["They hide the skunk in grass.", "Bold stripes are easy to see."],
      ["They help the skunk to see at night.", "Stripes on fur do not affect sight."],
      ["They act as a warning signal.", null],
    ],
    "B",
    "Predators that have been sprayed learn to avoid the pattern. Both sides gain.",
    "Who sees the stripes, and what have they learned?",
  ),
  question(
    "together",
    1,
    "easy",
    "Why do many fish swim in schools?",
    [
      ["Each fish is less likely to be eaten.", null],
      [
        "Fish in schools never compete with one another.",
        "They still compete for food and mates.",
      ],
      ["It makes them easier to see.", "This would be a cost rather than a reason."],
      [
        "Each fish wants to help its species.",
        "Animals do not act for the good of a species.",
      ],
    ],
    "C",
    "In a group, there are more eyes to spot a predator, and any one fish is less likely to be the one that is caught.",
    "How does being in a crowd help one fish?",
  ),
  question(
    "respond",
    3,
    "medium",
    "What is the independent variable in this experiment?",
    [
      ["The number of woodlice on each side of the box", "This is what was measured."],
      ["The type of animal", "All of them were woodlice."],
      ["The moisture on each side of the box", null],
      ["The temperature of the room", "This was kept the same."],
    ],
    "A",
    "The researchers set one side damp and one side dry. The number of woodlice is the dependent variable.",
    "What did the researchers choose to make different?",
    woodlice,
  ),
  question(
    "respond",
    5,
    "medium",
    "The expected number is 10 on each side if moisture does not matter. What is chi-square for these data?",
    [
      ["6.4", "This is only one of the two terms."],
      ["1.6", "Square each difference before you divide."],
      ["25.6", "Add the two terms once."],
      ["12.8", null],
    ],
    "C",
    "(18 − 10)² ÷ 10 = 6.4, and (2 − 10)² ÷ 10 = 6.4. Together, they make 12.8.",
    "For each side, square the difference and divide by the expected number. Then add.",
    woodlice,
  ),
  question(
    "signals",
    6,
    "medium",
    "A bee that finds flowers returns to the hive and does a dance that shows other bees the direction. How could this raise the fitness of the dancer?",
    [
      ["It uses up energy that the bee does not need.", "Using energy is a cost."],
      ["The hive, full of its relatives, gets more food.", null],
      ["It keeps other bees away from the flowers.", "The dance sends them there."],
      [
        "The other bees become its offspring.",
        "They are already grown and are mostly its sisters.",
      ],
    ],
    "D",
    "Bees in a hive share many genes. Helping relatives to survive helps those genes to be passed on.",
    "Who is in the hive, and what do they share with the dancer?",
  ),
  question(
    "together",
    1,
    "medium",
    "A ground squirrel produces a loud alarm call when it sees a hawk. The call draws attention to the caller. Why might such calls have evolved?",
    [
      [
        "The caller does not know that the hawk is there.",
        "It calls because it has seen the hawk.",
      ],
      [
        "Hawks are frightened of loud calls.",
        "If this were so, there would be no risk in calling.",
      ],
      ["The callers often have close relatives nearby.", null],
      [
        "Squirrels want their species to go on.",
        "Selection does not act on what a species wants.",
      ],
    ],
    "A",
    "An allele for calling can spread if it saves relatives that carry the same allele, even at some risk to the caller.",
    "Which squirrels hear the call? What might they share with the caller?",
  ),
  question(
    "signals",
    6,
    "hard",
    "Some plants, when chewed by caterpillars, release chemicals that attract wasps. The wasps attack the caterpillars. Which result would best show that the chemicals benefit the plant?",
    [
      ["Plants that cannot make the chemicals produce fewer seeds.", null],
      [
        "Plants with no caterpillars release no chemicals.",
        "This shows when they are released rather than whether they help.",
      ],
      [
        "Caterpillars eat more on plants that release the chemicals.",
        "This would be a cost.",
      ],
      [
        "Wasps visit plants of many kinds.",
        "This does not link the chemicals to a benefit.",
      ],
    ],
    "B",
    "Seeds are a measure of fitness. If plants without the signal leave fewer, the signal helps.",
    "Identify the result that measures reproductive success.",
  ),
  question(
    "respond",
    6,
    "hard",
    "Birds of one species fly south when the days become shorter, though the weather is still warm and food is plentiful. Why might day length be a better cue than temperature?",
    [
      ["Birds cannot sense temperature.", "They can."],
      ["Day length changes in the same way every year.", null],
      [
        "Short days make the birds hungry.",
        "Food is plentiful, according to the question.",
      ],
      [
        "Temperature has no effect on food.",
        "Cold weather reduces the supply of insects.",
      ],
    ],
    "C",
    "A warm week in the fall could mislead a bird that relied on temperature. The length of the day is a reliable sign of what is coming.",
    "Which cue can be trusted from one year to the next?",
  ),
  question(
    "together",
    3,
    "hard",
    "A researcher wants to know whether wolves catch more food in larger packs. Which measurement would be the best dependent variable?",
    [
      [
        "The total food that each pack catches",
        "A larger pack could catch more but give each wolf less.",
      ],
      ["The number of wolves in the pack", "This is the independent variable."],
      ["The size of the largest wolf", "This does not measure food."],
      ["The food that each wolf gets per day", null],
    ],
    "A",
    "Fitness depends on what each wolf gets. A large pack that catches a lot may still leave its members hungry.",
    "If a pack of 20 catches twice as much as a pack of 5, is each wolf better off?",
  ),
]);
