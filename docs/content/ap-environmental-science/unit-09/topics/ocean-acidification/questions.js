import { bank as build, question, stimulus, table } from "../../../kit.js";

const shells = stimulus(
  table(
    "Young oysters kept for 30 days in tanks (made up for practice)",
    ["pH of the water", "Mean mass of the shell (mg)", "Survived"],
    [
      ["8.2", "40", "92%"],
      ["8.0", "33", "85%"],
      ["7.8", "24", "66%"],
      ["7.6", "15", "38%"],
    ],
  ),
);

export const bank = build("9.7", [
  question(
    "chemistry",
    1,
    "easy",
    "Which gas is the primary cause of ocean acidification?",
    [
      ["Sulfur dioxide", "It is a primary cause of acid rain."],
      ["Carbon dioxide", null],
      ["Methane", "It traps heat but does not form this acid."],
      ["Oxygen", "It does not make water acidic."],
    ],
    "A",
    "It dissolves in seawater and forms carbonic acid.",
    "CO₂ + H₂O → ?",
  ),
  question(
    "chemistry",
    1,
    "easy",
    "What happens to the pH of the ocean as it absorbs more carbon dioxide?",
    [
      ["It rises.", "A higher pH means less acidic."],
      ["It remains at 7.", "The ocean is at about 8.1."],
      ["It goes up and down each hour.", "This is not the long-term change."],
      ["It falls.", null],
    ],
    "A",
    "More hydrogen ions mean a lower pH.",
    "Does acid raise or lower pH?",
  ),
  question(
    "effects",
    1,
    "medium",
    "Why do shell-building animals have trouble in water with a lower pH?",
    [
      ["There is less carbonate for them to use.", null],
      [
        "The water is too cold for them to eat.",
        "The pH does not change the temperature.",
      ],
      ["Their shells become too heavy to carry.", "The shells become thinner."],
      [
        "The algae inside them are pushed out.",
        "This is bleaching, which is caused by heat.",
      ],
    ],
    "B",
    "Hydrogen ions join with carbonate, so less is left to make calcium carbonate.",
    "What are shells made of?",
  ),
  question(
    "chemistry",
    1,
    "medium",
    "Which equation shows the first step of ocean acidification?",
    [
      ["CH₄ + 2O₂ → CO₂ + 2H₂O", "This is the burning of methane."],
      ["SO₂ + H₂O → H₂SO₃", "This is a step in acid rain."],
      ["CO₂ + H₂O → H₂CO₃", null],
      ["6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂", "This is photosynthesis."],
    ],
    "A",
    "Carbon dioxide and water form carbonic acid.",
    "Identify carbonic acid.",
  ),
  question(
    "effects",
    5,
    "medium",
    "Which of the following statements do the data support?",
    [
      ["Oysters grow heavier shells at a lower pH.", "The mass falls from 40 to 15 mg."],
      ["More oysters survive at a lower pH.", "Survival falls from 92% to 38%."],
      ["The pH has no effect on the oysters.", "Both measures change a great deal."],
      ["Shells are lighter and survival is lower at a lower pH.", null],
    ],
    "A",
    "From pH 8.2 to 7.6, mass falls from 40 to 15 mg, and survival falls from 92% to 38%.",
    "Read down both columns.",
    shells,
  ),
  question(
    "effects",
    4,
    "medium",
    "Which condition must be the same in all of the tanks?",
    [
      ["The pH of the water", "This is what the scientists change."],
      ["The temperature of the water", null],
      ["The number of oysters that survive", "This is measured as well."],
      ["The mass of the shells at the end", "This is what they measure."],
    ],
    "C",
    "A warmer tank could also slow growth or kill oysters, so the scientists could not tell which factor was the cause.",
    "What else could affect the oysters?",
    shells,
  ),
  question(
    "chemistry",
    1,
    "medium",
    "The pH of the ocean has fallen from about 8.2 to 8.1. Why is this a large change?",
    [
      [
        "The ocean is now more acidic than lemon juice.",
        "Lemon juice has a pH of about 2.",
      ],
      ["The pH scale ends at 8.2.", "It goes from 0 to 14."],
      ["The pH scale uses factors of 10.", null],
      ["The pH of the ocean can never change again.", "It can and does."],
    ],
    "B",
    "A fall of 0.1 means about 26% more hydrogen ions.",
    "What does one step on the pH scale mean?",
  ),
  question(
    "human",
    7,
    "hard",
    "Which action deals with the cause of both ocean warming and ocean acidification?",
    [
      ["Burning less coal and oil", null],
      ["Adding crushed shells to one oyster farm", "This raises the pH in one place."],
      ["Shading a reef with large sheets", "This cannot help the entire ocean."],
      ["Pumping cold water over a reef in summer", "This cools one place for a time."],
    ],
    "D",
    "Carbon dioxide traps heat and forms carbonic acid. Releasing less of it helps with both.",
    "Which gas is behind both problems?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "human",
    7,
    "medium",
    "A country adds crushed limestone to one bay to raise its pH. Why is this not a lasting cure for ocean acidification?",
    [
      [
        "Acidification is caused by plastic and not by CO₂.",
        "The cause is CO₂ that dissolves in seawater.",
      ],
      ["The ocean keeps taking up CO₂ as long as emissions continue.", null],
      [
        "Seawater cannot dissolve CO₂ once its pH is raised.",
        "It still takes up CO₂ from the air.",
      ],
      [
        "Limestone lowers the pH of seawater.",
        "Limestone raises the pH, but only for a time and in one place.",
      ],
    ],
    "D",
    "Only lower emissions deal with the cause. Adding limestone treats one place for a short time.",
    "Ask whether the step removes the cause or only the effect.",
    { bookOnly: true },
  ),
]);
