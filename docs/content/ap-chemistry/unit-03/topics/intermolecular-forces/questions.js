import { bank as build, question } from "../../../kit.js";

export const bank = build("3.1", [
  question(
    "dispersion",
    4,
    "easy",
    "Which type of intermolecular force is present in every molecular substance?",
    [
      ["Hydrogen bonding", "This needs H bonded to N, O, or F."],
      ["Dipole-dipole forces", "These act only between polar molecules."],
      ["Ion-dipole forces", "These need ions as well as polar molecules."],
      ["London dispersion forces", null],
    ],
    "B",
    "All molecules have electrons, so all of them can form temporary dipoles.",
    "Polar molecules have dipole-dipole forces in addition to dispersion forces, not in place of them.",
  ),
  question(
    "dipoles",
    4,
    "easy",
    "In which pure substance do the molecules form hydrogen bonds with each other?",
    [
      ["HF", null],
      ["HBr", "Bromine is not N, O, or F."],
      ["CH₄", "The hydrogen atoms are bonded to carbon."],
      ["CH₂F₂", "It has both H and F, but every hydrogen atom is bonded to carbon."],
    ],
    "D",
    "In HF, the hydrogen atom is bonded directly to fluorine.",
    "Consider what the hydrogen is bonded to. Having both H and F in the formula is not enough.",
  ),
  question(
    "dispersion",
    6,
    "easy",
    "Why is Br₂ a liquid at room temperature while Cl₂ is a gas?",
    [
      [
        "Br₂ is polar, and Cl₂ is nonpolar.",
        "Both molecules are nonpolar, because each has two identical atoms.",
      ],
      [
        "The bond inside Br₂ is stronger.",
        "The covalent bond is not broken when a substance boils, and the Br–Br bond is weaker.",
      ],
      ["Br₂ has more electrons, so its dispersion forces are stronger.", null],
      ["Br₂ can form hydrogen bonds.", "There is no hydrogen in Br₂."],
    ],
    "B",
    "Br₂ has 70 electrons and Cl₂ has 34. The larger cloud is more polarizable, so the molecules attract each other more.",
    "Boiling separates molecules. It does not break the bonds inside them.",
  ),
  question(
    "dipoles",
    4,
    "medium",
    "What is the strongest type of attraction between a K⁺ ion and a water molecule?",
    [
      ["Dipole-dipole", "K⁺ is an ion rather than a dipole."],
      ["Ion-dipole", null],
      ["Hydrogen bonding", "K⁺ has no hydrogen, and it is not N, O, or F."],
      ["Covalent bonding", "No electrons are shared between the ion and the molecule."],
    ],
    "A",
    "K⁺ has a full positive charge, and it attracts the partly negative oxygen atom of the polar molecule.",
    "Name the two particles first: one ion and one dipole.",
  ),
  question(
    "dispersion",
    6,
    "medium",
    "Pentane is a long chain, C₅H₁₂, and neopentane is a round molecule with the same formula. Pentane boils at 36°C, and neopentane at 10°C. Which of the following statements explains the difference?",
    [
      [
        "Pentane has more electrons.",
        "The formulas are the same, so the numbers of electrons are equal.",
      ],
      [
        "Pentane is polar, and it has dipole-dipole forces.",
        "Both molecules contain only C and H and are nonpolar.",
      ],
      [
        "Neopentane has weaker covalent bonds.",
        "Covalent bonds are not broken in boiling.",
      ],
      ["Pentane molecules have more surface in contact.", null],
    ],
    "A",
    "Long molecules can lie side by side, so their dispersion forces act over a larger area.",
    "When the formulas are the same, compare the shapes.",
  ),
  question(
    "comparing",
    6,
    "medium",
    "Propane (C₃H₈) and ethanol (C₂H₅OH) each have 26 electrons. Which has the higher boiling point, and why?",
    [
      [
        "Propane, because it has more hydrogen atoms",
        "The number of hydrogen atoms does not decide the strength of the forces.",
      ],
      ["Ethanol, because it also has hydrogen bonding", null],
      [
        "Propane, because only propane has dispersion forces",
        "Every substance has dispersion forces.",
      ],
      [
        "Neither, because they have equal numbers of electrons",
        "Equal electrons mean similar dispersion forces, but ethanol has other forces as well.",
      ],
    ],
    "D",
    "Their dispersion forces are similar. Ethanol has an O–H bond, so it also has hydrogen bonding.",
    "Equal numbers of electrons let you set dispersion aside and compare the other forces.",
  ),
  question(
    "comparing",
    6,
    "hard",
    "HCl is polar and boils at −85°C. I₂ is nonpolar and boils at 184°C. Which of the following statements best explains this?",
    [
      ["I₂ has far more electrons, so its dispersion forces are very strong.", null],
      [
        "Nonpolar molecules always have stronger forces than polar ones.",
        "This is not a general rule. HCl boils higher than nonpolar F₂.",
      ],
      [
        "HCl has no dispersion forces, so its molecules barely attract each other.",
        "HCl has both dispersion and dipole-dipole forces.",
      ],
      [
        "The covalent bond in I₂ is stronger than the bond in HCl.",
        "The bond in HCl is stronger, and no covalent bonds are broken in boiling.",
      ],
    ],
    "B",
    "I₂ has 106 electrons and HCl has 18. In a molecule this large, dispersion forces outweigh the dipole-dipole forces in HCl.",
    "Polarity decides only when the molecules are similar in size.",
  ),
  question(
    "dipoles",
    1,
    "hard",
    "Which description of two neighboring water molecules shows a hydrogen bond?",
    [
      ["The O–H bond inside one molecule", "This is a covalent bond."],
      [
        "An H atom of one molecule next to an H atom of the other",
        "Both are partly positive, so they repel.",
      ],
      ["An H atom of one molecule next to the O atom of the other", null],
      [
        "The O atom of one molecule next to the O atom of the other",
        "Both are partly negative, so they repel.",
      ],
    ],
    "A",
    "The partly positive H of one molecule attracts the partly negative O of the other.",
    "The attraction must be between two molecules and between opposite partial charges.",
  ),
]);
