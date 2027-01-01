import { bank as build, question } from "../../../kit.js";

export const bank = build("4.2", [
  question(
    "balancing",
    5,
    "easy",
    "What is the coefficient of O₂ when the equation CH₄ + O₂ → CO₂ + H₂O is balanced with the smallest whole numbers?",
    [
      ["1", "Then there would be 2 O atoms on the left and more on the right."],
      ["2", null],
      ["3", "The right side has 2 + 2 = 4 O atoms, and each O₂ has 2."],
      ["4", "There are 4 O atoms, but they come in pairs."],
    ],
    "D",
    "CH₄ + 2O₂ → CO₂ + 2H₂O. There are 4 O atoms on each side.",
    "Count atoms first, and then divide by the 2 atoms in O₂.",
  ),
  question(
    "three-equations",
    1,
    "easy",
    "What is a spectator ion?",
    [
      ["An ion that appears unchanged on both sides", null],
      ["An ion that becomes part of a solid", "This ion takes part in the reaction."],
      [
        "An ion that gives an electron to another ion",
        "This ion is changed by the reaction.",
      ],
      [
        "An ion that is left out of the solution",
        "A spectator ion is in the solution the entire time.",
      ],
    ],
    "B",
    "Spectator ions are dissolved before and after the reaction, so they cancel.",
    "Spectators are present, but they only watch.",
  ),
  question(
    "three-equations",
    1,
    "easy",
    "Which substance should be written as separate ions in a complete ionic equation?",
    [
      ["AgCl(s)", "It is a solid."],
      ["CO₂(g)", "It is a molecular gas."],
      ["H₂O(l)", "Water is a molecule that barely ionizes."],
      ["K₂SO₄(aq)", null],
    ],
    "A",
    "K₂SO₄ is a dissolved ionic compound, so it is present as 2K⁺ and SO₄²⁻.",
    "Consider the state symbol. Only (aq) substances can be split, and only if they are strong electrolytes.",
  ),
  question(
    "three-equations",
    1,
    "medium",
    "Solutions of Pb(NO₃)₂ and KI are mixed, and solid PbI₂ forms. What is the net ionic equation?",
    [
      ["Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq)", "This is the molecular equation."],
      ["K⁺(aq) + NO₃⁻(aq) → KNO₃(s)", "K⁺ and NO₃⁻ remain dissolved."],
      ["Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s)", null],
      [
        "Pb²⁺(aq) + I₂(aq) → PbI₂(s)",
        "The solution contains I⁻ ions rather than I₂ molecules. The charge does not balance either.",
      ],
    ],
    "A",
    "Pb²⁺ and I⁻ form the solid. K⁺ and NO₃⁻ are spectators.",
    "A net ionic equation omits every ion that remains dissolved.",
  ),
  question(
    "three-equations",
    1,
    "medium",
    "What is the net ionic equation for the reaction of HNO₃(aq) with NaOH(aq)?",
    [
      [
        "HNO₃(aq) + OH⁻(aq) → H₂O(l) + NO₃⁻(aq)",
        "HNO₃ is a strong acid, so it is already in the form of ions.",
      ],
      ["H⁺(aq) + OH⁻(aq) → H₂O(l)", null],
      ["Na⁺(aq) + NO₃⁻(aq) → NaNO₃(aq)", "These ions remain dissolved and do not react."],
      ["HNO₃(aq) + NaOH(aq) → NaNO₃(aq) + H₂O(l)", "This is the molecular equation."],
    ],
    "A",
    "Both reactants are strong electrolytes. Na⁺ and NO₃⁻ are spectators, and H⁺ and OH⁻ form water.",
    "Keep an acid whole only if it is weak.",
  ),
  question(
    "charge",
    5,
    "medium",
    "Which equation is balanced for both atoms and charge?",
    [
      [
        "Fe(s) + Ag⁺(aq) → Fe²⁺(aq) + Ag(s)",
        "The charge is 1+ on the left and 2+ on the right.",
      ],
      [
        "Fe(s) + 2Ag⁺(aq) → Fe²⁺(aq) + Ag(s)",
        "The charge balances, but there are 2 Ag on the left and 1 on the right.",
      ],
      [
        "2Fe(s) + Ag⁺(aq) → 2Fe²⁺(aq) + Ag(s)",
        "The charge is 1+ on the left and 4+ on the right.",
      ],
      ["Fe(s) + 2Ag⁺(aq) → Fe²⁺(aq) + 2Ag(s)", null],
    ],
    "A",
    "There is 1 Fe and 2 Ag on each side, and the total charge is 2+ on each side.",
    "Balanced atoms are not enough. Add the charges on each side as well.",
  ),
  question(
    "balancing",
    5,
    "medium",
    "When Al + O₂ → Al₂O₃ is balanced with the smallest whole numbers, what is the sum of all the coefficients?",
    [
      ["9", null],
      ["7", "This omits the coefficient 2 of Al₂O₃."],
      ["5", "This omits the coefficient 4 of Al."],
      ["3", "The equation is not balanced with a 1 in front of each formula."],
    ],
    "B",
    "4Al + 3O₂ → 2Al₂O₃, and 4 + 3 + 2 = 9.",
    "Include every coefficient, on both sides.",
  ),
  question(
    "three-equations",
    6,
    "hard",
    "Acetic acid, HC₂H₃O₂, is a weak acid. Which equation best represents its reaction with NaOH(aq), and why?",
    [
      [
        "H⁺ + OH⁻ → H₂O, because all acids give the same net equation",
        "This is true only for strong acids, which are present as H⁺.",
      ],
      [
        "HC₂H₃O₂ + NaOH → NaC₂H₃O₂ + H₂O, because the acid is weak",
        "This is the molecular equation. NaOH and NaC₂H₃O₂ are present as ions.",
      ],
      [
        "HC₂H₃O₂ + OH⁻ → C₂H₃O₂⁻ + H₂O, because most of the acid is in the form of molecules",
        null,
      ],
      [
        "Na⁺ + C₂H₃O₂⁻ → NaC₂H₃O₂, because the salt is what forms",
        "The salt remains dissolved as ions.",
      ],
    ],
    "A",
    "A weak acid ionizes only slightly, so it is written as a whole molecule. Na⁺ is the only spectator.",
    "Write each substance in the form that most of its particles have.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "charge",
    5,
    "medium",
    "A student writes Zn(s) + Ag⁺(aq) → Zn²⁺(aq) + Ag(s). What is wrong with this equation?",
    [
      [
        "Silver should form Ag²⁺.",
        "Silver ions gain electrons here and become silver metal.",
      ],
      ["The atoms are not balanced.", "There is one zinc and one silver on each side."],
      ["The total charge is 1+ on the left and 2+ on the right.", null],
      [
        "The total charge is not 0.",
        "The charge does not have to be 0. It has to be the same on both sides.",
      ],
    ],
    "B",
    "The balanced equation is Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s), with a charge of 2+ on both sides.",
    "After the atoms, add up the charge on each side.",
    { bookOnly: true },
  ),
]);
