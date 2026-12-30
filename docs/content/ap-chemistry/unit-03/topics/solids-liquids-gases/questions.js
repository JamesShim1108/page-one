import { bank as build, question, stimulus, table } from "../../../kit.js";

const volumes = stimulus(
  table(
    "Volume of one mole of substance Q",
    ["Sample", "1", "2", "3"],
    [["Volume (mL)", "48", "52", "24,500"]],
  ),
);

export const bank = build("3.3", [
  question(
    "three-phases",
    1,
    "easy",
    "Which description fits the particles of a liquid?",
    [
      ["Far apart, and moving freely", "This describes a gas."],
      ["Touching, and vibrating in fixed places", "This describes a solid."],
      ["Touching, and sliding past each other", null],
      [
        "Far apart, and vibrating in fixed places",
        "No phase is like this. Particles that are far apart move freely.",
      ],
    ],
    "B",
    "A liquid keeps its volume because its particles touch, and it flows because they can move past each other.",
    "Solids and liquids both have particles that touch. Their motion is different.",
  ),
  question(
    "three-phases",
    4,
    "easy",
    "Why can a gas be compressed much more easily than a liquid?",
    [
      ["There is a lot of empty space between gas particles.", null],
      [
        "Gas particles are softer than liquid particles.",
        "The particles themselves are the same.",
      ],
      [
        "Gas particles are smaller than liquid particles.",
        "A particle does not change size when a substance boils.",
      ],
      ["Gas particles do not move.", "Gas particles move quickly."],
    ],
    "C",
    "Compressing a gas takes away empty space. In a liquid, the particles already touch.",
    "Think about the space between the particles rather than about the particles.",
  ),
  question(
    "three-phases",
    1,
    "easy",
    "How is an amorphous solid, such as glass, different from a crystalline solid?",
    [
      [
        "Its particles flow past each other.",
        "The particles of any solid remain in place.",
      ],
      ["Its particles are far apart.", "The particles of any solid touch."],
      [
        "Its particles do not attract each other.",
        "Without attractions it would not be a solid.",
      ],
      ["Its particles are not in a regular pattern.", null],
    ],
    "A",
    "Crystalline solids have a repeating pattern, and amorphous solids do not.",
    "Both are solids, so the particles in both remain in place.",
  ),
  question(
    "molar-volume",
    3,
    "medium",
    "The table gives the volume of one mole of substance Q in three different phases. Which sample is most likely the gas?",
    [
      ["Sample 1", "Its volume is close to that of sample 2, so its particles touch."],
      ["Sample 3", null],
      ["Sample 2", "A gas would take up hundreds of times more space than the solid."],
      [
        "It cannot be determined without the temperature.",
        "The volume of sample 3 is about 500 times that of the others.",
      ],
    ],
    "D",
    "Its volume is about 500 times as large, so the particles must be far apart.",
    "A solid and a liquid of the same substance have similar volumes. A gas stands out.",
    volumes,
  ),
  question(
    "molar-volume",
    6,
    "medium",
    "Why do the solid and liquid forms of most substances have similar molar volumes?",
    [
      ["The particles are in contact in both phases.", null],
      [
        "The particles do not move in either phase.",
        "Particles vibrate in a solid and slide in a liquid.",
      ],
      [
        "The particles have the same regular pattern in both phases.",
        "A liquid has no regular pattern.",
      ],
      [
        "The particles lose mass when the solid melts.",
        "Mass does not change, and it does not explain volume.",
      ],
    ],
    "C",
    "Melting loosens the pattern, but the particles go on touching.",
    "Similar volume means similar spacing. It does not mean similar order.",
  ),
  question(
    "three-phases",
    1,
    "medium",
    "A student draws liquid ammonia, NH₃, boiling. In the drawing, the gas is made of separate N and H atoms. What is the error?",
    [
      ["The atoms should be touching.", "Gas particles are far apart."],
      [
        "The gas should have more atoms than the liquid.",
        "The number of atoms does not change.",
      ],
      ["The gas should be made of whole NH₃ molecules.", null],
      [
        "There is no error, because boiling breaks bonds.",
        "Boiling overcomes forces between molecules and leaves the N–H bonds whole.",
      ],
    ],
    "D",
    "Boiling is a change of phase. The molecules move apart, but each one remains whole.",
    "Decide whether the change is physical or chemical. Boiling is physical.",
  ),
  question(
    "molar-volume",
    6,
    "medium",
    "Ice floats on liquid water. What does this indicate about the two phases?",
    [
      [
        "Molecules of ice have less mass than molecules of liquid water.",
        "The molecules are identical.",
      ],
      [
        "The same mass takes up less space as ice.",
        "Then ice would be denser, and it would sink.",
      ],
      [
        "Ice has no attractions between its molecules.",
        "Hydrogen bonds hold the molecules of ice in place.",
      ],
      ["The same mass takes up more space as ice.", null],
    ],
    "B",
    "Hydrogen bonds hold the molecules in an open pattern, so ice is less dense than the liquid.",
    "Floating means less dense, so the same mass must have a larger volume.",
  ),
  question(
    "molar-volume",
    5,
    "hard",
    "One mole of a liquid has a volume of 18 mL. After it boils, one mole of the gas has a volume of 30,600 mL. About what percent of the volume of the gas is taken up by the molecules themselves?",
    [
      ["0.059%", null],
      ["5.9%", "Divide 18 by 30,600, and then multiply by 100."],
      ["18%", "This uses the volume of the liquid as a percent."],
      ["99.9%", "This concerns the share that is empty space."],
    ],
    "D",
    "In the liquid the molecules touch, so 18 mL is close to their own volume. 18/30,600 = 0.00059, or 0.059%.",
    "The question asks about the molecules rather than about the empty space.",
  ),
]);
