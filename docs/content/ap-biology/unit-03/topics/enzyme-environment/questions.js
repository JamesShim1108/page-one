import { bank as build, question, stimulus, table } from "../../../kit.js";

const heat = stimulus(
  table(
    "Rate of a reaction with an enzyme from a human and one from a hot-spring bacterium (relative, made up for practice)",
    ["Temperature (°C)", "Human enzyme", "Bacterial enzyme"],
    [
      ["20", "35", "5"],
      ["37", "100", "18"],
      ["50", "30", "45"],
      ["70", "0", "100"],
      ["90", "0", "40"],
    ],
  ),
);
const blocked = stimulus(
  table(
    "Rate of a reaction at two amounts of substrate (relative, made up for practice)",
    ["Added to the enzyme", "Low substrate", "Very high substrate"],
    [
      ["Nothing", "50", "100"],
      ["Inhibitor P", "20", "98"],
      ["Inhibitor Q", "25", "50"],
    ],
  ),
);

export const bank = build("3.2", [
  question(
    "temperature-ph",
    1,
    "easy",
    "What happens to an enzyme when it is denatured?",
    [
      ["It is cut into single amino acids.", "The peptide bonds are not broken."],
      ["It turns into a substrate.", "It is still a protein chain."],
      ["It binds more tightly to its substrate.", "The active site no longer fits."],
      ["It loses its shape and ceases functioning.", null],
    ],
    "A",
    "Without its folded shape, there is no working active site.",
    "Consider an egg white in a hot pan.",
  ),
  question(
    "inhibitors",
    1,
    "easy",
    "Where does a competitive inhibitor bind?",
    [
      ["To the substrate", "It binds to the enzyme."],
      ["To the active site of the enzyme", null],
      [
        "To an allosteric site on the enzyme",
        "This describes a noncompetitive inhibitor.",
      ],
      ["To the products", "It keeps the substrate from binding in the first place."],
    ],
    "C",
    "It competes with the substrate for one place.",
    "What are the two molecules competing for?",
  ),
  question(
    "temperature-ph",
    5,
    "easy",
    "What is the optimum temperature of the bacterial enzyme, among those tested?",
    [
      ["70°C", null],
      ["37°C", "This is the best for the human enzyme."],
      ["50°C", "Its rate here is 45."],
      ["90°C", "Its rate here has fallen to 40."],
    ],
    "B",
    "Its rate is highest, 100, at 70°C.",
    "Look down the last column for the largest number.",
    heat,
  ),
  question(
    "temperature-ph",
    6,
    "medium",
    "Why does the human enzyme have no activity at 70°C?",
    [
      [
        "The substrate has been used up by then.",
        "The bacterial enzyme still has substrate at this temperature.",
      ],
      [
        "Molecules move too slowly at this temperature.",
        "They move faster when it is hot.",
      ],
      [
        "The bacterial enzyme has blocked its active site.",
        "The two were tested separately.",
      ],
      ["Heat has broken the bonds that hold its shape.", null],
    ],
    "A",
    "It is denatured, so the substrate no longer fits the active site.",
    "What does high heat do to a protein that is adapted to 37°C?",
    heat,
  ),
  question(
    "inhibitors",
    5,
    "medium",
    "Which inhibitor is most likely competitive, and what evidence supports this conclusion?",
    [
      ["P, because a large amount of substrate overcomes it", null],
      [
        "Q, because a large amount of substrate overcomes it",
        "With Q, the rate reaches only 50.",
      ],
      ["P, because it lowers the rate at low substrate", "Both of them do this."],
      [
        "Q, because it lowers the highest rate",
        "This is a sign of a noncompetitive inhibitor.",
      ],
    ],
    "D",
    "With P, the rate rises from 20 to 98 when there is ample substrate, almost as high as with no inhibitor.",
    "What happens to each one when substrate crowds in?",
    blocked,
  ),
  question(
    "concentration",
    2,
    "medium",
    "On a graph of rate against substrate concentration, the curve levels off. What change would raise the level part of the curve?",
    [
      ["Adding more substrate", "The active sites are already full."],
      ["Adding a competitive inhibitor", "This slows the reaction."],
      ["Adding more enzyme", null],
      ["Removing some of the substrate", "This would lower the rate."],
    ],
    "A",
    "More enzyme means more active sites, so more substrate can be handled each second.",
    "What is in short supply on the flat part?",
  ),
  question(
    "inhibitors",
    6,
    "hard",
    "In a pathway, enzyme 1 changes A to B, enzyme 2 changes B to C, and enzyme 3 changes C to D. D binds to an allosteric site on enzyme 1 and slows it. What is the advantage for the cell?",
    [
      [
        "The cell makes D faster and faster as time goes on.",
        "D slows its own production.",
      ],
      ["The cell stops making D when it already has enough of it.", null],
      [
        "The cell stores large amounts of B and C for later use.",
        "With enzyme 1 slowed, less B is made.",
      ],
      [
        "The cell can do without enzymes 2 and 3 from then on.",
        "They are still needed when D runs low.",
      ],
    ],
    "A",
    "When there is a lot of D, enzyme 1 is slowed. When D is used up, enzyme 1 works again. No material or energy is wasted.",
    "What happens at enzyme 1 when there is a lot of D? And when there is little?",
  ),
  question(
    "temperature-ph",
    3,
    "hard",
    "A student heats an enzyme to 60°C, and its activity stops. When it is cooled to 37°C, the activity returns. What does this demonstrate?",
    [
      [
        "The heat had broken the enzyme’s peptide bonds.",
        "These would not form again by cooling.",
      ],
      ["The enzyme works best at 60°C.", "It did not work at all at 60°C."],
      [
        "The substrate, and not the enzyme, had changed.",
        "The enzyme was the thing that was heated.",
      ],
      ["The enzyme had unfolded and was able to fold again.", null],
    ],
    "A",
    "Denaturation can sometimes be reversed if the chain is whole and the conditions return to normal.",
    "Which bonds can form again by themselves?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "concentration",
    6,
    "medium",
    "An enzyme works at its highest rate, and all its active sites are full. What happens to the rate if more substrate is added?",
    [
      [
        "It falls to zero, because the enzyme is used up.",
        "Enzymes are not used up by the reaction.",
      ],
      [
        "It doubles, because there is more to react.",
        "No active site is free to use the extra substrate.",
      ],
      ["It stays about the same.", null],
      [
        "It falls, because the substrate blocks the enzyme.",
        "Extra substrate waits for a free site. It is not an inhibitor.",
      ],
    ],
    "B",
    "The enzyme is saturated, so only more enzyme could raise the rate.",
    "Count the free active sites.",
    { bookOnly: true },
  ),
]);
