import { bank as build, question, stimulus, table } from "../../../kit.js";

const jumps = stimulus(
  table(
    "Ionization energies of element R (kJ/mol)",
    ["1st", "2nd", "3rd", "4th", "5th"],
    [["590", "1,145", "4,912", "6,491", "8,153"]],
  ),
);

export const bank = build("1.7", [
  question(
    "atomic-size",
    4,
    "easy",
    "Which atom has the largest radius?",
    [
      ["Li", "Li has fewer shells than K."],
      ["K", null],
      ["F", "F has only two shells and a high effective nuclear charge, so it is small."],
      [
        "Br",
        "Br is in the same period as K but has many more protons, so it is smaller.",
      ],
    ],
    "D",
    "K has four shells, and it is at the left of its period, where the effective nuclear charge is low.",
    "K and Br both have four shells, so compare their protons.",
  ),
  question(
    "two-questions",
    4,
    "easy",
    "Why does atomic radius decrease from Na to Cl?",
    [
      [
        "Each element has one more electron shell than the last.",
        "All of these elements have three shells.",
      ],
      [
        "Each element has fewer electrons, and therefore less repulsion, than the last.",
        "The number of electrons increases from 11 to 17.",
      ],
      ["The effective nuclear charge increases while the shell remains the same.", null],
      [
        "Shielding by core electrons increases greatly.",
        "The core is the same, [Ne], for all of them.",
      ],
    ],
    "D",
    "Protons are added, but the valence electrons remain in the third shell and are shielded by the same core, so they are pulled in.",
    "Shielding changes a great deal down a group and very little across a period.",
  ),
  question(
    "ionization-energy",
    5,
    "medium",
    "Based on the table, how many valence electrons does element R have?",
    [
      ["2", null],
      [
        "3",
        "The third electron is the first one from the core, which is why it is so difficult to remove.",
      ],
      [
        "1",
        "The increase from the first to the second is small, so both are valence electrons.",
      ],
      ["5", "This is the number of values in the table."],
    ],
    "B",
    "The large jump from 1,145 to 4,912 shows that the third electron comes from an inner shell.",
    "Count the electrons before the jump rather than after it.",
    jumps,
  ),
  question(
    "atomic-size",
    4,
    "medium",
    "Which list is in order from smallest to largest radius?",
    [
      ["Cl⁻, K⁺, Ca²⁺", "This is the reverse order."],
      [
        "K⁺, Ca²⁺, Cl⁻",
        "Ca²⁺ has more protons than K⁺ and the same number of electrons, so it is smaller.",
      ],
      ["Ca²⁺, Cl⁻, K⁺", "Cl⁻ has the fewest protons, so it is the largest."],
      ["Ca²⁺, K⁺, Cl⁻", null],
    ],
    "B",
    "All three have 18 electrons. More protons means a stronger pull and a smaller ion: 20, 19, and 17 protons.",
    "When the electrons are equal, the order of size is the reverse of the order of protons.",
  ),
  question(
    "ionization-energy",
    6,
    "medium",
    "Which is the best explanation of why the first ionization energy of K is lower than that of Na?",
    [
      [
        "K is lower on the periodic table than Na, and ionization energy decreases down a group.",
        "This restates the trend and does not give a reason.",
      ],
      [
        "K has more protons, so it holds its electrons less tightly.",
        "More protons would increase the attraction if nothing else changed.",
      ],
      [
        "K’s valence electron is farther from the nucleus and more shielded, so it is attracted less.",
        null,
      ],
      [
        "K wants to lose its electron more than Na does, because it wants a full shell.",
        "Atoms do not want things. The explanation must involve forces or energy.",
      ],
    ],
    "A",
    "K’s valence electron is in the fourth shell. Greater distance and more shielding reduce the Coulombic attraction.",
    "A trend indicates what happens. An explanation says why, using charge and distance.",
  ),
  question(
    "atomic-size",
    4,
    "medium",
    "Why is a Cl⁻ ion larger than a Cl atom?",
    [
      [
        "The ion has one more electron and the same number of protons, so repulsion spreads the electrons out.",
        null,
      ],
      [
        "The ion has one more proton, so its nucleus is larger.",
        "Forming an ion does not change the number of protons.",
      ],
      [
        "The extra electron goes into a new, fourth shell of the chlorine ion, which adds a layer to its outside.",
        "It goes into the third shell, which becomes full.",
      ],
      [
        "The ion has lost an electron, so the others move apart.",
        "An anion has gained an electron.",
      ],
    ],
    "C",
    "More electrons share the pull of the same 17 protons and repel each other more.",
    "The new electron fills the shell that is already there. It does not start another.",
  ),
  question(
    "ionization-energy",
    4,
    "hard",
    "The first ionization energy of oxygen is slightly lower than that of nitrogen. Which is the best explanation?",
    [
      [
        "Oxygen has fewer protons than nitrogen, so it attracts its electrons less strongly.",
        "Oxygen has 8, and nitrogen has 7.",
      ],
      [
        "Oxygen has a pair of electrons in one 2p orbital, and their repulsion makes one easier to remove.",
        null,
      ],
      [
        "Oxygen’s valence electrons are in a higher shell than those of nitrogen are.",
        "Both have valence electrons in the second shell.",
      ],
      [
        "Oxygen has a full 2p subshell, so its valence electrons are especially stable.",
        "Oxygen has 4 electrons in 2p, which can hold 6.",
      ],
    ],
    "D",
    "Nitrogen has three unpaired 2p electrons. In oxygen, two electrons share an orbital and repel each other.",
    "The general trend is about nuclear charge. This exception is about repulsion between electrons.",
  ),
  question(
    "electronegativity",
    6,
    "hard",
    "Element X is in period 3 with 7 valence electrons. Element Y is in period 5 with 1 valence electron. Which prediction is best supported?",
    [
      [
        "Y has the higher ionization energy, because it has more protons to attract its electrons.",
        "Y’s valence electron is far away and heavily shielded.",
      ],
      [
        "X has the larger radius, because it has more valence electrons that take up space.",
        "X has a stronger pull and fewer shells, so it is smaller.",
      ],
      [
        "Y has the higher electronegativity, because it has more shells to hold shared electrons.",
        "More shells weaken the attraction to shared electrons.",
      ],
      [
        "X has the higher electronegativity, because it has a greater effective nuclear charge and fewer shells.",
        null,
      ],
    ],
    "A",
    "X is chlorine and Y is rubidium. Chlorine’s nucleus attracts shared electrons much more strongly.",
    "More protons do not help if distance and shielding cancel their pull.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "two-questions",
    6,
    "medium",
    "Why does potassium have a larger atomic radius than sodium, although it has more protons?",
    [
      ["Its valence electron is in a higher shell and is more shielded.", null],
      [
        "Its extra protons push the electrons farther out.",
        "Protons attract electrons. They do not push them away.",
      ],
      [
        "Its effective nuclear charge is much lower because it has fewer protons.",
        "Potassium has more protons than sodium.",
      ],
      [
        "Its electrons repel one another only in the fourth shell.",
        "Electrons repel one another in every shell.",
      ],
    ],
    "B",
    "Potassium has one more shell. The greater distance and shielding outweigh the larger nuclear charge.",
    "Going down a group, count the shells.",
    { bookOnly: true },
  ),
  question(
    "electronegativity",
    6,
    "medium",
    "Which explanation of why oxygen is more electronegative than sulfur would earn credit on the exam?",
    [
      [
        "Oxygen has more protons, so its nucleus attracts shared electrons more strongly.",
        "Sulfur has more protons: 16, compared with 8.",
      ],
      [
        "Oxygen has more valence electrons, so it needs fewer electrons.",
        "Both elements have 6 valence electrons.",
      ],
      [
        "Oxygen is above sulfur, and electronegativity increases up a group.",
        "This states the trend and does not give a reason for it.",
      ],
      [
        "Oxygen has fewer shells, so its nucleus attracts shared electrons more strongly.",
        null,
      ],
    ],
    "C",
    "With fewer shells, the shared electrons are closer to the nucleus and less shielded.",
    "A trend is not a reason. Name the distance or the charge.",
    { bookOnly: true },
  ),
]);
