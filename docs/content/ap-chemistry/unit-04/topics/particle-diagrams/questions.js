import { bank as build, question, stimulus } from "../../../kit.js";

const box = stimulus({
  type: "image",
  assetId: "chem-reaction-box",
  caption: "A mixture before and after a reaction, drawn by Page One.",
  alt: "Two boxes. The Before box has four H₂ molecules and three O₂ molecules. The After box has four H₂O molecules and one O₂ molecule.",
});

export const bank = build("4.3", [
  question(
    "reading-a-diagram",
    1,
    "easy",
    "In particle diagrams of a reaction in a closed container, what must be the same before and after the reaction?",
    [
      [
        "The number of molecules",
        "Molecules can join or split, so their number can change.",
      ],
      ["The types of molecules", "A reaction makes new substances."],
      ["The number of atoms of each element", null],
      [
        "The distance between the particles",
        "This can change, for example if a solid forms.",
      ],
    ],
    "A",
    "Atoms are rearranged in a reaction. None are made or destroyed.",
    "Count atoms rather than molecules.",
  ),
  question(
    "drawing-one",
    5,
    "easy",
    "The reaction is 2H₂ + O₂ → 2H₂O. If 6 H₂ molecules react completely with O₂, how many H₂O molecules form?",
    [
      ["6", null],
      ["3", "This is the number of O₂ molecules that are used."],
      ["12", "The ratio of H₂ to H₂O is 2 to 2 rather than 1 to 2."],
      ["2", "This is the coefficient. The actual number depends on how much reacts."],
    ],
    "B",
    "H₂ and H₂O have the same coefficient, so 6 H₂ make 6 H₂O.",
    "Use the ratio between the two substances that the question names.",
  ),
  question(
    "drawing-one",
    1,
    "easy",
    "How should KCl(aq) be shown in a particle diagram?",
    [
      [
        "As KCl molecules spread through the water",
        "KCl is ionic and does not form molecules.",
      ],
      [
        "As K atoms and Cl₂ molecules in the water",
        "Dissolving does not make neutral atoms or Cl₂.",
      ],
      [
        "As a block of ions at the bottom of the container",
        "This shows a solid that has not dissolved.",
      ],
      ["As separate K⁺ and Cl⁻ ions spread through the water", null],
    ],
    "A",
    "A soluble salt separates into ions, and the ions move around on their own.",
    "The symbol (aq) for a salt means separate ions.",
  ),
  question(
    "reading-a-diagram",
    3,
    "medium",
    "Which substance was in excess in the mixture shown?",
    [
      [
        "H₂, because more H₂ molecules were present at the start",
        "There were 4 H₂, but all of them were used.",
      ],
      ["O₂, because some O₂ remained after the reaction", null],
      [
        "H₂O, because it is the substance that was made",
        "A product is not a reactant in excess.",
      ],
      [
        "Neither, because the numbers of atoms are equal in both boxes",
        "This is always true. It does not tell which reactant is left.",
      ],
    ],
    "A",
    "One O₂ is left in the After box, and no H₂ is left. Therefore, there was more O₂ than the reaction needed.",
    "Consider what is left at the end rather than at which one there was more of at the start.",
    box,
  ),
  question(
    "drawing-one",
    1,
    "medium",
    "A container holds 4 N₂ and 6 H₂ molecules. They react as completely as possible: N₂ + 3H₂ → 2NH₃. What is in the container at the end?",
    [
      ["8 NH₃", "This would need 12 H₂ molecules."],
      ["4 NH₃", "The N₂ that did not react is missing."],
      ["2 NH₃ and 3 N₂", "The reaction can happen twice, because there are 6 H₂."],
      ["4 NH₃ and 2 N₂", null],
    ],
    "B",
    "6 H₂ ÷ 3 = 2, so the reaction happens twice. It makes 4 NH₃, uses 2 N₂, and leaves 2 N₂.",
    "Always include the reactant that remains.",
  ),
  question(
    "reading-a-diagram",
    4,
    "medium",
    "A diagram shows 2 X₂ and 6 Y₂ molecules turning into 4 XY₃ molecules, with nothing left over. What is the balanced equation in its simplest form?",
    [
      ["X₂ + 3Y₂ → 2XY₃", null],
      [
        "2X₂ + 6Y₂ → 4XY₃",
        "This describes the diagram, but the coefficients can be divided by 2.",
      ],
      ["X + 3Y → XY₃", "The reactants are X₂ and Y₂ molecules."],
      ["X₂ + Y₂ → XY₃", "The atoms do not balance."],
    ],
    "B",
    "The ratio 2 : 6 : 4 becomes 1 : 3 : 2. Both sides have 2 X and 6 Y atoms.",
    "Count the molecules in the diagram, and then reduce the ratio.",
  ),
  question(
    "drawing-one",
    4,
    "medium",
    "Solutions of AgNO₃ and NaCl are mixed in equal amounts, and AgCl(s) forms. Which description of the final diagram is best?",
    [
      [
        "AgCl units at the bottom, and NaNO₃ units at the bottom",
        "NaNO₃ is soluble, so its ions remain in the solution.",
      ],
      [
        "Separate Ag⁺, Cl⁻, Na⁺, and NO₃⁻ ions spread through the water",
        "This shows no solid.",
      ],
      [
        "Ag⁺ and Cl⁻ packed together at the bottom, with Na⁺ and NO₃⁻ apart in the water",
        null,
      ],
      [
        "AgCl molecules floating in the water, with NaNO₃ molecules between them",
        "AgCl is an ionic solid, and NaNO₃ is present as ions.",
      ],
    ],
    "A",
    "The precipitate is a solid of Ag⁺ and Cl⁻ ions. The spectator ions remain dissolved and apart.",
    "Show each substance in its own state: solid together, dissolved apart.",
  ),
  question(
    "reading-a-diagram",
    6,
    "hard",
    "A student draws 3 CH₄ and 4 O₂ in a “before” box and 3 CO₂ and 6 H₂O in an “after” box, for CH₄ + 2O₂ → CO₂ + 2H₂O. What is the error in the drawing?",
    [
      [
        "Carbon is not conserved, because CH₄ was in excess.",
        "There are 3 C atoms in each box.",
      ],
      ["Oxygen is not conserved, because 4 O₂ can react with only 2 CH₄.", null],
      [
        "Hydrogen is not conserved, because water has fewer H atoms than CH₄ does.",
        "There are 12 H atoms in each box.",
      ],
      [
        "There is no error, because the numbers match the coefficients of the equation.",
        "The “after” box has 12 O atoms, but the “before” box has only 8.",
      ],
    ],
    "D",
    "The correct “after” box has 2 CO₂, 4 H₂O, and 1 CH₄ remaining, with 8 O atoms in each box.",
    "Check each element. The products follow the equation, but there was not enough O₂.",
  ),
]);
