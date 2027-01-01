import { bank as build, image, question, stimulus, table } from "../../../kit.js";

const nitrate = stimulus(
  image(
    "nitrate",
    "Three Lewis diagrams of the nitrate ion in brackets, joined by double-headed arrows. In each one, the double bond from nitrogen goes to a different oxygen.",
    "Resonance structures of the nitrate ion, drawn by Page One.",
  ),
);

export const bank = build("2.6", [
  question(
    "resonance",
    3,
    "easy",
    "Which of the following statements about the bonds in the nitrate ion is correct?",
    [
      [
        "One N–O bond is shorter than the other two.",
        "This would be true of a single diagram rather than of the real ion.",
      ],
      [
        "The double bond moves quickly from one oxygen to another.",
        "The ion has one structure all of the time.",
      ],
      [
        "All three N–O bonds are single bonds.",
        "The average bond order is greater than 1.",
      ],
      ["All three N–O bonds have the same length.", null],
    ],
    "B",
    "The real ion is a blend of the three structures, so the bonds are identical.",
    "Resonance is not motion. The diagrams are three descriptions of one ion.",
    nitrate,
  ),
  question(
    "formal-charge",
    5,
    "easy",
    "In NH₄⁺, nitrogen has four bonds and no lone pairs. What is its formal charge?",
    [
      ["0", "5 − 0 − 4 is not 0."],
      ["+1", null],
      ["−1", "This is 4 − 5. Begin with the valence electrons."],
      ["+4", "Four is the number of bonds."],
    ],
    "A",
    "5 valence electrons − 0 dots − 4 lines = +1.",
    "Subtract the dots and the lines from the number of valence electrons.",
  ),
  question(
    "resonance",
    5,
    "medium",
    "What is the average N–O bond order in the nitrate ion?",
    [
      ["4/3", null],
      ["3/2", "This would be 3 bonds in 2 positions, as in nitrite."],
      ["2", "Only one of the three positions has a double bond in each diagram."],
      ["1", "Each diagram also contains a double bond."],
    ],
    "B",
    "Each diagram has 4 bonds (one double and two single) in 3 positions: 4/3.",
    "Count the bonds and the positions. Nitrate has three oxygen atoms.",
    nitrate,
  ),
  question(
    "formal-charge",
    5,
    "medium",
    "In one Lewis diagram, an oxygen atom has one bond and three lone pairs. What is its formal charge?",
    [
      ["+1", "This would be an oxygen with three bonds and one lone pair."],
      ["0", "This would be an oxygen with two bonds and two lone pairs."],
      ["−1", null],
      ["+2", "Three lone pairs are 6 electrons, not 3."],
    ],
    "D",
    "6 valence electrons − 6 dots − 1 line = −1.",
    "Count dots rather than pairs: three lone pairs are six dots.",
  ),
  question(
    "formal-charge",
    6,
    "medium",
    "The table gives the formal charges in two valid diagrams of the same molecule. Which diagram is preferred, and why?",
    [
      ["Diagram 2, because its charges add up to 0", "Both sets total 0."],
      [
        "Diagram 2, because it has more types of charge",
        "Formal charges should be as close to 0 as possible.",
      ],
      [
        "Neither, because formal charges cannot be compared",
        "Comparing them is exactly how the better diagram is chosen.",
      ],
      ["Diagram 1, because all of its formal charges are 0", null],
    ],
    "A",
    "Both diagrams have the right total. Diagram 1 has formal charges that are closer to 0.",
    "A total of 0 is required of every valid diagram of a neutral molecule, so it cannot decide between them.",
    stimulus(
      table(
        "Formal charges in two diagrams of CO₂",
        ["Diagram", "O", "C", "O"],
        [
          ["1", "0", "0", "0"],
          ["2", "+1", "0", "−1"],
        ],
      ),
    ),
  ),
  question(
    "formal-charge",
    6,
    "hard",
    "Three diagrams of the cyanate ion, OCN⁻, all have complete octets. Their formal charges (O, C, N) are (−1, 0, 0), (0, 0, −1), and (+1, 0, −2). Which is best?",
    [
      [
        "(0, 0, −1), because nitrogen is in group 15",
        "The group number is not the reason to choose. Oxygen is more electronegative than nitrogen.",
      ],
      [
        "(+1, 0, −2), because the charges add up to −1",
        "All three total −1, and these charges are the largest.",
      ],
      ["(−1, 0, 0), because the −1 is on oxygen", null],
      [
        "They are equally good, because all have octets",
        "Formal charge is used to choose when more than one diagram has octets.",
      ],
    ],
    "A",
    "The first two have equally small charges. The first puts the −1 on oxygen, which is more electronegative.",
    "When the sizes of the charges tie, look at which atom has the negative one.",
  ),
  question(
    "resonance",
    6,
    "hard",
    "The S–O bonds in SO₃ are described by three equivalent structures, each with one double bond. In SO₂ there are two equivalent structures, each with one double bond. If only these structures are considered, which molecule has the shorter S–O bonds?",
    [
      ["SO₂, because its average bond order is 1.5", null],
      [
        "SO₃, because it has more oxygen atoms",
        "More positions share the one extra bond, so the average order is lower.",
      ],
      [
        "SO₃, because its average bond order is 3",
        "Each S–O bond has an average order of 4/3.",
      ],
      [
        "They are equal, because each has one double bond",
        "The double bond is shared among a different number of positions.",
      ],
    ],
    "D",
    "SO₂ has 3 bonds in 2 positions, 1.5. SO₃ has 4 bonds in 3 positions, 1.33. A higher order means a shorter bond.",
    "Find the average for each molecule before you compare them.",
  ),
  question(
    "limits",
    4,
    "medium",
    "Why is it impossible to draw a Lewis diagram of NO₂ in which every atom has an octet?",
    [
      [
        "Nitrogen can never have an octet.",
        "Nitrogen has an octet in NH₃ and in many other molecules.",
      ],
      ["It has an odd number of valence electrons.", null],
      ["Oxygen cannot form double bonds.", "Oxygen forms a double bond in CO₂."],
      [
        "It has too many valence electrons.",
        "Ozone, O₃, has 18, which is more, and it has complete octets.",
      ],
    ],
    "D",
    "NO₂ has 5 + 2(6) = 17 valence electrons. One must be unpaired.",
    "Octets are made of pairs. With an odd total, at least one electron is left without a partner.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "limits",
    1,
    "easy",
    "Which molecule cannot have a Lewis diagram in which every atom has an octet?",
    [
      ["NO, with 11 valence electrons", null],
      [
        "N₂, with 10 valence electrons",
        "A triple bond and one lone pair on each atom give both atoms an octet.",
      ],
      [
        "CO, with 10 valence electrons",
        "A triple bond and one lone pair on each atom give both atoms an octet.",
      ],
      ["CO₂, with 16 valence electrons", "Two double bonds give every atom an octet."],
    ],
    "C",
    "11 is odd, so one electron must stay unpaired.",
    "Count the valence electrons, and look for an odd number.",
    { bookOnly: true },
  ),
]);
