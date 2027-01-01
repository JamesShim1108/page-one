import { bank as build, question, stimulus, table } from "../../../kit.js";

const energies = stimulus(
  table(
    "Energy needed for two processes of the same substance, a molecular liquid (data made up for practice)",
    ["Process", "Energy (kJ/mol)"],
    [
      ["Process 1", "38"],
      ["Process 2", "415"],
    ],
  ),
);

export const bank = build("4.4", [
  question(
    "bonds-or-forces",
    1,
    "easy",
    "What happens to water molecules when water boils?",
    [
      [
        "The O–H bonds break, and H₂ and O₂ form.",
        "This occurs when water is split rather than when it boils.",
      ],
      [
        "The molecules gain electrons and become ions.",
        "Boiling does not transfer electrons.",
      ],
      ["The molecules separate, but they stay whole.", null],
      [
        "The O–H bonds become longer until they break.",
        "The bonds inside the molecules do not break.",
      ],
    ],
    "A",
    "Boiling overcomes the forces between molecules. Each molecule is still H₂O.",
    "The bubbles are H₂O gas rather than hydrogen and oxygen.",
  ),
  question(
    "bonds-or-forces",
    1,
    "easy",
    "Which process requires covalent bonds to break?",
    [
      ["Burning methane", null],
      ["Melting ice", "Only hydrogen bonds between molecules are overcome."],
      ["Evaporating ethanol", "The molecules separate but stay whole."],
      ["Subliming dry ice", "Only forces between CO₂ molecules are overcome."],
    ],
    "D",
    "In CH₄ + 2O₂ → CO₂ + 2H₂O, C–H and O=O bonds break and new bonds form.",
    "Changes of state do not break the bonds inside molecules.",
  ),
  question(
    "dissolving",
    6,
    "easy",
    "Which of the following statements supports the claim that dissolving NaCl in water is a physical change?",
    [
      [
        "Ionic bonds between Na⁺ and Cl⁻ are broken.",
        "This supports the claim that it is a chemical change.",
      ],
      [
        "New attractions form between ions and water molecules.",
        "This is also used to argue for a chemical change.",
      ],
      [
        "The solution conducts electricity, but the solid does not.",
        "This is a change in a property, which could support the other side.",
      ],
      ["Evaporating the water returns solid NaCl.", null],
    ],
    "B",
    "If the same substance can be recovered by evaporation, no new substance was made.",
    "Physical means the same substances before and after.",
  ),
  question(
    "bonds-or-forces",
    4,
    "medium",
    "One of the two processes is boiling, and the other is breaking the molecules apart into atoms. Which of the following statements is best supported by the data?",
    [
      [
        "Process 1 is boiling, because forces between molecules are weaker than bonds.",
        null,
      ],
      [
        "Process 1 is breaking bonds, because bonds need less energy to break.",
        "Bonds are much stronger than the forces between molecules.",
      ],
      [
        "Process 2 is boiling, because a gas has more energy than a liquid.",
        "Boiling needs energy, but far less than breaking bonds does.",
      ],
      [
        "Process 2 is boiling, because boiling breaks every bond in the molecules.",
        "Boiling leaves the molecules whole.",
      ],
    ],
    "C",
    "Overcoming forces between molecules takes tens of kilojoules per mole. Breaking covalent bonds takes hundreds.",
    "Compare 38 with 415, and match the greater number with the stronger attraction.",
    energies,
  ),
  question(
    "bonds-or-forces",
    1,
    "medium",
    "Solid iodine, I₂, sublimes when it is warmed. Which attractions are overcome?",
    [
      ["Covalent bonds between iodine atoms", "The gas is still made of I₂ molecules."],
      ["London dispersion forces between I₂ molecules", null],
      [
        "Ionic bonds between I⁺ and I⁻ ions",
        "Iodine is a molecular substance and has no ions.",
      ],
      ["Hydrogen bonds between I₂ molecules", "There is no hydrogen in I₂."],
    ],
    "A",
    "I₂ molecules are nonpolar, so dispersion forces hold the solid together.",
    "Determine what the gas is made of. If the molecules are whole, no bonds were broken.",
  ),
  question(
    "bonds-or-forces",
    6,
    "medium",
    "A student claims that melting sugar and burning sugar are both chemical changes, because both need heat. What is the best response?",
    [
      [
        "The student is correct, because any process that needs heat is chemical.",
        "Melting ice needs heat, but it is a physical change.",
      ],
      [
        "Neither process is chemical, because sugar is present in both.",
        "Burned sugar is no longer sugar.",
      ],
      ["Only burning breaks bonds within molecules and forms new substances.", null],
      [
        "Only melting is chemical, because it changes the state of the sugar.",
        "A change of state is a physical change.",
      ],
    ],
    "A",
    "Heat can overcome forces between molecules or break bonds. Only the second makes new substances.",
    "Judge by what happens to the molecules rather than by whether heat is used.",
  ),
  question(
    "dissolving",
    1,
    "medium",
    "Sugar, C₁₂H₂₂O₁₁, dissolves in water. Why do most chemists call this a physical change?",
    [
      [
        "Because sugar molecules break apart into C, H, and O atoms",
        "This would be a chemical change.",
      ],
      [
        "Because sugar turns into ions that spread through the water",
        "Sugar does not form ions in water.",
      ],
      [
        "Because no attractions change when sugar dissolves",
        "Attractions between molecules do change.",
      ],
      ["Because sugar molecules spread out but remain whole", null],
    ],
    "B",
    "Only forces between molecules change. The covalent bonds inside the sugar molecules stay.",
    "Sugar and salt are different. Sugar dissolves as molecules, and salt dissolves as ions.",
  ),
  question(
    "dissolving",
    6,
    "hard",
    "A student writes, “Dissolving MgCl₂ is a chemical change.” Which reasoning best supports this claim?",
    [
      [
        "The solid seems to disappear when it is stirred into water.",
        "This is only what it looks like. Sugar also seems to disappear.",
      ],
      [
        "The water becomes a little heavier when the solid is added to it.",
        "Adding any substance adds mass.",
      ],
      [
        "Ionic bonds in the solid break, and new attractions between ions and water form.",
        null,
      ],
      [
        "The mixture has a different volume from the volume of the water alone.",
        "A change in volume also occurs in physical mixtures.",
      ],
    ],
    "A",
    "The claim needs a reason about bonds. Strong attractions between Mg²⁺ and Cl⁻ are broken, and new ones form.",
    "The exam gives credit for reasoning about particles rather than for how the mixture looks.",
  ),
]);
