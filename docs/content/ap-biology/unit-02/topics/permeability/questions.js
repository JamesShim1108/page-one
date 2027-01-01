import { bank as build, question, stimulus, table } from "../../../kit.js";

const rates = stimulus(
  table(
    "How fast four substances cross a pure phospholipid bilayer (relative rates, made up for practice)",
    ["Substance", "Polar or charged?", "Rate"],
    [
      ["P", "Nonpolar, small", "10,000"],
      ["Q", "Polar, small", "50"],
      ["R", "Polar, large", "0.1"],
      ["S", "Charged, small", "0.000001"],
    ],
  ),
);

export const bank = build("2.4", [
  question(
    "who-crosses",
    1,
    "easy",
    "Which substance crosses a phospholipid bilayer the most easily?",
    [
      ["Glucose", "It is large and polar."],
      ["Sodium ions", "They are charged."],
      ["Oxygen gas", null],
      ["Starch", "It is very large and polar."],
    ],
    "B",
    "It is small and nonpolar, so it can pass between the tails.",
    "Identify small and nonpolar.",
  ),
  question(
    "walls",
    1,
    "easy",
    "Which is a function of the cell wall in plants?",
    [
      ["Making ATP for the cell", "Mitochondria do this."],
      ["Keeping the cell from bursting", null],
      ["Choosing which ions may enter", "The membrane does this."],
      ["Storing the cell’s genetic information", "The nucleus does this."],
    ],
    "C",
    "It pushes back when water enters.",
    "The wall is strong, but it is not picky.",
  ),
  question(
    "why",
    1,
    "easy",
    "Why is it difficult for ions to cross a membrane without help?",
    [
      ["They are attracted to water and not to the hydrophobic tails.", null],
      [
        "They are too large to fit between the phospholipids.",
        "Most ions are very small.",
      ],
      ["They are destroyed by enzymes on the surface.", "Enzymes do not destroy ions."],
      [
        "They are pushed out by the cell wall.",
        "Many cells have no wall, and walls let ions pass.",
      ],
    ],
    "B",
    "The middle of the membrane is oily, and a charge has nothing to interact with there.",
    "Consider charge first, and size second.",
  ),
  question(
    "who-crosses",
    5,
    "medium",
    "Which substance in the table could be carbon dioxide?",
    [
      ["R", "Carbon dioxide is small."],
      ["S", "Carbon dioxide has no charge."],
      ["Q", "Carbon dioxide is nonpolar as a whole."],
      ["P", null],
    ],
    "C",
    "Carbon dioxide is small and nonpolar, and it crosses quickly.",
    "Decide on its size and polarity, and then find the row.",
    rates,
  ),
  question(
    "who-crosses",
    5,
    "medium",
    "Which of the following claims do the data best support?",
    [
      [
        "Size is the only thing that affects how fast a substance crosses.",
        "Q and S are both small, and their rates are very different.",
      ],
      ["Charge slows a substance more than large size does.", null],
      ["Large molecules cross faster than small ones.", "R is slower than P and Q."],
      ["No polar substance can cross a bilayer at all.", "Q crosses at a low rate."],
    ],
    "A",
    "S is small but charged, and it crosses far more slowly than R, which is large.",
    "Compare R with S.",
    rates,
  ),
  question(
    "why",
    6,
    "medium",
    "A drug must enter cells without using any transport protein. Which type of molecule should its designers aim for?",
    [
      ["Small and nonpolar", null],
      ["Large and polar", "These hardly cross."],
      ["Small and charged", "Charge stops a molecule even if it is small."],
      ["Large and charged", "This has two problems."],
    ],
    "C",
    "It can dissolve in the hydrophobic middle and pass through.",
    "Match the drug to the middle of the membrane.",
  ),
  question(
    "walls",
    6,
    "hard",
    "Plant cells and animal cells are placed in pure water. The animal cells burst, and the plant cells do not. Which explanation is most accurate?",
    [
      [
        "Water cannot pass through the wall of a plant cell.",
        "Water passes through it easily.",
      ],
      [
        "Plant cells have no solutes, so no water enters.",
        "They have solutes, and water does enter.",
      ],
      ["The wall pushes back as the plant cell swells.", null],
      [
        "Plant membranes let water leave but not enter.",
        "Water crosses in both directions.",
      ],
    ],
    "A",
    "Pressure builds inside the wall until water stops entering.",
    "Water enters both types of cells. What happens next?",
  ),
  question(
    "why",
    3,
    "hard",
    "A student wants to test whether a membrane protein is needed for glucose to enter cells. Which experiment is best?",
    [
      ["Measure glucose uptake in cells at two temperatures", "This tests temperature."],
      ["Compare glucose uptake in cells with and without the protein", null],
      [
        "Compare the size of glucose with that of the protein",
        "Sizes do not show what is needed.",
      ],
      [
        "Measure oxygen uptake in cells with the protein",
        "This measures another substance and has no comparison.",
      ],
    ],
    "A",
    "Only the protein differs, so a change in uptake can be linked to it.",
    "Change one thing: the thing that the question is about.",
  ),
]);
