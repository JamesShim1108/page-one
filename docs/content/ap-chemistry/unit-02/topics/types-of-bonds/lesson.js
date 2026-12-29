import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.1", {
  summary:
    "How electronegativity separates ionic, polar covalent, nonpolar covalent, and metallic bonds.",
  minutes: 11,
  learningGoals: [
    "2.1.A Explain the relationship between the type of bonding and the properties of the elements participating in the bond.",
  ],
  bigIdea:
    "A bond is an attraction between nuclei and electrons. What changes from one bond to another is how evenly the electrons are shared.",
  context:
    "Unit 1 ended with atoms gaining and losing valence electrons. Here you look at what holds the atoms together afterward.",
  sections: [
    section(
      "electronegativity",
      "Electronegativity is the pull on shared electrons.",
      [
        "Electronegativity is the ability of an atom in a bond to attract the shared electrons. It increases from left to right across a period and decreases down a group.",
        "Coulomb’s law explains both trends. Across a period, the nuclear charge increases while the electrons are in the same shell, so the pull is stronger. Down a group, the bonding electrons are in shells farther from the nucleus, so the pull is weaker. Fluorine is the most electronegative element.",
        table(
          "Electronegativities of some elements",
          ["H", "C", "N", "O", "F", "Na", "Cl"],
          [["2.2", "2.6", "3.0", "3.4", "4.0", "0.9", "3.2"]],
        ),
        [
          "You do not need to memorize values",
          "Know the trends. If a question needs numbers, it gives them.",
        ],
      ],
      "Up and to the right means more electronegative.",
    ),
    section(
      "sharing",
      "From equal sharing to transfer.",
      [
        table(
          "Three kinds of bonds between two atoms",
          ["Bond", "Electronegativities", "Electrons", "Example"],
          [
            ["Nonpolar covalent", "The same or close", "Shared equally", "Cl–Cl, C–H"],
            ["Polar covalent", "Different", "Shared unequally", "O–H, C–F"],
            [
              "Ionic",
              "Very different, usually a metal and a nonmetal",
              "Transferred",
              "NaCl",
            ],
          ],
        ),
        "In a polar covalent bond, the more electronegative atom has a partial negative charge, δ−, and the other atom has a partial positive charge, δ+. In H–Cl, chlorine is δ−. The larger the difference, the larger the bond dipole.",
        "C–H bonds are treated as nonpolar, although carbon and hydrogen differ slightly.",
        "There is no sharp line between polar covalent and ionic bonds. Every polar bond has some ionic character. To classify a compound, look at its properties too: a high melting point, and conductivity when melted or dissolved, are signs of ionic bonding.",
        sort(
          "Which kind of bond?",
          "Use positions in the periodic table.",
          ["Nonpolar covalent", "Polar covalent", "Ionic", "Metallic"],
          [
            ["N–N in N₂", 0, "The atoms are identical, so they share equally."],
            ["H–F", 1, "Two nonmetals with quite different electronegativities."],
            ["K and Br in KBr", 2, "A metal and a nonmetal."],
            ["Cu and Cu in copper wire", 3, "All of the atoms are metals."],
            [
              "C–H in CH₄",
              0,
              "The difference is so small that it is treated as nonpolar.",
            ],
          ],
        ),
      ],
      "Compare the pull of the two atoms. Equal is nonpolar, unequal is polar, and a transfer is ionic.",
    ),
    section(
      "metallic",
      "Metals share with everyone.",
      [
        "In a metallic solid, the valence electrons are delocalized. They are not held by any one atom and can move through the whole solid. Topic 2.4 uses this idea to explain the properties of metals.",
        "So bonding can be described by where the valence electrons are: between two atoms (covalent), on one ion (ionic), or spread over the whole sample (metallic).",
      ],
      "In a metal, the valence electrons are delocalized.",
    ),
  ],
  terms: {
    Electronegativity:
      "The ability of an atom in a bond to attract the shared electrons.",
    "Nonpolar covalent bond":
      "A bond in which electrons are shared equally or nearly equally.",
    "Polar covalent bond":
      "A bond in which electrons are shared unequally, giving partial charges.",
    "Ionic bond": "The attraction between oppositely charged ions.",
    "Bond dipole": "The separation of partial charges in a polar bond.",
    "Delocalized electrons": "Electrons that are not tied to one atom or bond.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain with Coulomb’s law",
      body: "“Oxygen is more electronegative because it is farther right” gives the trend and not the reason. Write: “Oxygen has more protons than carbon, and its valence electrons are in the same shell, so its nucleus attracts the shared electrons more strongly.”",
      transferQuestion: "Which bond is more polar, C–O or C–F? Give the reason.",
      feedback:
        "C–F. Fluorine is more electronegative than oxygen, so the difference from carbon is larger (1.4 compared with 0.8).",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2", "princeton"],
});
