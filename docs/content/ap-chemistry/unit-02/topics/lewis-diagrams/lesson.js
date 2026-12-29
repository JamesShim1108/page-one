import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.5", {
  summary:
    "A reliable method for drawing Lewis diagrams, with the exceptions that matter.",
  minutes: 11,
  learningGoals: ["2.5.A Represent a molecule with a Lewis diagram."],
  bigIdea:
    "A Lewis diagram accounts for every valence electron as a bond or a lone pair. Shape, polarity, and reactivity all start from it.",
  context:
    "The rest of this unit depends on this skill. An error here carries over to everything that follows.",
  sections: [
    section(
      "the-method",
      "Count, connect, complete, check.",
      [
        "Valence electrons come from the group number. For groups 13 to 18, subtract 10: carbon in group 14 has 4, nitrogen has 5, oxygen has 6, and the halogens have 7. Hydrogen has 1.",
        "For an ion, add one electron for each negative charge, and subtract one for each positive charge.",
        order(
          "Draw CO₂",
          "Put the steps in order.",
          [
            "Count valence electrons: 4 + 2(6) = 16",
            "Put carbon, the less electronegative atom, in the center and connect it with single bonds",
            "Give the outer atoms octets: 16 electrons are now used",
            "Check the center: carbon has only 4 electrons",
            "Turn a lone pair from each oxygen into a bond: O=C=O",
          ],
          "The count tells you when to stop. If the electrons run out before the center has an octet, make multiple bonds.",
        ),
        image(
          "lewis",
          "Three Lewis diagrams. A: carbon dioxide, with two double bonds and two lone pairs on each oxygen. B: ammonia, with three single bonds and one lone pair on nitrogen. C: hydrogen cyanide, with a single bond from H to C, a triple bond from C to N, and one lone pair on nitrogen.",
          "Lewis diagrams of CO₂, NH₃, and HCN, drawn by Page One.",
          [
            "Count the valence electrons in panel C. Does the total match H, C, and N?",
            "One single bond (2), one triple bond (6), and one lone pair (2) make 10. The atoms supply 1 + 4 + 5 = 10.",
          ],
        ),
        ["Hydrogen is never in the center", "It forms one bond and holds two electrons."],
      ],
      "Bonds and lone pairs must add up to the valence electrons that you counted.",
    ),
    section(
      "exceptions",
      "Some atoms do not follow the octet rule.",
      [
        table(
          "Exceptions to know",
          ["Case", "Example", "Around the central atom"],
          [
            ["Too few electrons", "BF₃, BeCl₂", "6 for B, 4 for Be"],
            ["Expanded octet, period 3 or below", "PCl₅, SF₆", "10 for P, 12 for S"],
            ["Odd number of electrons", "NO, NO₂", "One electron is unpaired"],
          ],
        ),
        "Only elements in period 3 or below can have more than eight. Carbon, nitrogen, oxygen, and fluorine never do.",
        sort(
          "How many valence electrons?",
          "Find the total for each species.",
          ["8", "24", "26", "32"],
          [
            ["NH₄⁺", 0, "5 + 4(1) − 1 = 8. A positive charge means one electron fewer."],
            ["CO₃²⁻", 1, "4 + 3(6) + 2 = 24. Add two for the charge."],
            ["PCl₃", 2, "5 + 3(7) = 26."],
            ["SO₄²⁻", 3, "6 + 4(6) + 2 = 32."],
            ["H₂O", 0, "2(1) + 6 = 8."],
          ],
        ),
      ],
      "Boron can have six, period 3 can go past eight, and period 2 never does.",
    ),
  ],
  terms: {
    "Lewis diagram":
      "A drawing that shows the valence electrons of a species as bonds and lone pairs.",
    "Octet rule":
      "The tendency of atoms to have eight valence electrons, counting shared ones.",
    "Lone pair": "A pair of valence electrons that is not shared.",
    "Expanded octet":
      "More than eight electrons around a central atom from period 3 or below.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Draw every electron",
      body: "On free-response questions, include all lone pairs, on the outer atoms too. For an ion, use brackets and write the charge. A diagram with missing lone pairs is incomplete.",
      transferQuestion:
        "How many lone pairs are on the central atom in SF₄? (S has 6 valence electrons, and F has 7.)",
      feedback:
        "One. The total is 6 + 4(7) = 34. Four bonds use 8, and three lone pairs on each F use 24. The 2 that remain go on sulfur.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2", "princeton"],
});
