import { bank as build, question, stimulus, table } from "../../../kit.js";

const ligase = stimulus(
  table(
    "Short DNA fragments in bacteria that are copying their DNA. The mutant has a change in the gene for ligase (data made up for practice)",
    ["Cells", "Temperature", "Short fragments (relative number)"],
    [
      ["Normal", "30 °C", "5"],
      ["Normal", "42 °C", "6"],
      ["Mutant", "30 °C", "6"],
      ["Mutant", "42 °C", "88"],
    ],
  ),
);

export const bank = build("6.2", [
  question(
    "semi",
    1,
    "easy",
    "What does it mean that DNA replication is semiconservative?",
    [
      ["Half of the DNA in a cell is copied.", "All of it is copied."],
      ["Each new molecule has one old strand and one new one.", null],
      ["Only one of the two old strands is used as a template.", "Both are used."],
      [
        "The old strands join again after they are copied.",
        "This was one early idea, called conservative replication. It turned out to be incorrect.",
      ],
    ],
    "D",
    "The two strands separate, and each serves as the template for a new partner.",
    "“Semi” means half. Half of each new molecule is what?",
  ),
  question(
    "fork",
    1,
    "easy",
    "Which enzyme unwinds the two strands of DNA?",
    [
      ["Ligase", "Ligase joins fragments together."],
      ["Topoisomerase", "This relieves the twisting ahead of the fork."],
      ["DNA polymerase", "This adds nucleotides to a new strand."],
      ["Helicase", null],
    ],
    "A",
    "Helicase breaks the hydrogen bonds between the bases and opens the fork.",
    "Its name comes from the shape of DNA, a helix.",
  ),
  question(
    "fork",
    1,
    "easy",
    "What does DNA polymerase need before it can begin a new strand?",
    [
      ["A short RNA primer", null],
      ["A stop codon", "This belongs to translation."],
      ["A piece of DNA from another cell", "The cell uses its own strands as templates."],
      ["A ribosome", "Ribosomes make proteins."],
    ],
    "C",
    "DNA polymerase can add to a strand but cannot start one. A primer gives it an end to add to.",
    "It can extend, but it cannot begin.",
  ),
  question(
    "strands",
    1,
    "medium",
    "In which direction is new DNA made?",
    [
      [
        "5′ to 3′ on the leading strand and 3′ to 5′ on the lagging strand",
        "Polymerase works in only one direction on both.",
      ],
      [
        "3′ to 5′ on both strands",
        "Polymerase reads the template this way, but it builds the other way.",
      ],
      ["5′ to 3′ on both strands", null],
      [
        "In either direction, depending on the cell",
        "The rule is the same in all cells.",
      ],
    ],
    "A",
    "Nucleotides can be added only to the 3′ end. This is true of both strands, which is why one of them has to be made in pieces.",
    "The two strands look different, but the enzyme works in the same way on each.",
  ),
  question(
    "strands",
    1,
    "medium",
    "Why is the lagging strand made in short fragments?",
    [
      ["Its template has fewer bases.", "The two templates have the same number."],
      [
        "It is made only after the leading strand is finished.",
        "They are made at about the same time.",
      ],
      [
        "Its polymerase is a slower enzyme.",
        "The speed of the enzyme is not the reason.",
      ],
      ["It must be built away from the opening fork.", null],
    ],
    "B",
    "Polymerase must work 5′ to 3′. On this strand, that means moving away from the fork, so it must start again each time that more template is uncovered.",
    "Picture a zipper opening. On one side, you can follow it. On the other, you cannot.",
  ),
  question(
    "semi",
    5,
    "medium",
    "A DNA molecule made only of heavy nitrogen is placed in light nitrogen and copied twice. Of the four molecules that result, how many contain some heavy nitrogen?",
    [
      ["1", "There were two heavy strands, and they ended up in different molecules."],
      ["2", null],
      ["4", "After two rounds, some molecules are made only of new strands."],
      ["0", "The heavy strands are kept rather than destroyed."],
    ],
    "C",
    "The two old strands are never broken up. Each is in one of the four molecules.",
    "Follow the two original strands. Where are they after two rounds?",
  ),
  question(
    "fork",
    6,
    "medium",
    "A drug blocks topoisomerase in bacteria. What is the most direct effect?",
    [
      [
        "The fragments on the lagging strand are not joined.",
        "This is the function of ligase.",
      ],
      ["The hydrogen bonds between the bases cannot break.", "Helicase breaks them."],
      ["The DNA ahead of the fork becomes too tightly twisted.", null],
      [
        "New nucleotides pair with the incorrect bases.",
        "The drug does not act on pairing.",
      ],
    ],
    "A",
    "As the strands are pulled apart, the DNA in front winds up more tightly. Topoisomerase allows it to relax.",
    "Pull apart two twisted strings, and watch what happens farther along.",
  ),
  question(
    "strands",
    6,
    "hard",
    "Which strand is most affected in the mutant cells at the higher temperature, and why?",
    [
      ["The lagging strand, because its fragments are not joined", null],
      [
        "The leading strand, because it is made first",
        "The two strands are made at about the same time.",
      ],
      [
        "Both strands equally, because neither has a primer",
        "The mutation is in ligase rather than in the enzyme that makes primers.",
      ],
      [
        "The leading strand, because it has the most fragments",
        "The leading strand is made in one long piece.",
      ],
    ],
    "B",
    "Ligase seals the gaps between fragments. The lagging strand is made of fragments, so many short pieces are left when ligase does not work.",
    "Which strand depends on ligase the most?",
    ligase,
  ),
  question(
    "strands",
    5,
    "hard",
    "What is the best evidence in the table that the mutant’s ligase works at 30 °C?",
    [
      [
        "Mutant cells have more short fragments at 42 °C than at 30 °C.",
        "This shows that it fails at 42 °C.",
      ],
      ["At 30 °C, the mutant and the normal cells have about the same number.", null],
      [
        "All of the cells have some short fragments.",
        "This is true but does not show whether the ligase works.",
      ],
      ["Normal cells have few short fragments at 42 °C.", "This describes normal cells."],
    ],
    "C",
    "If the mutant had no working ligase at 30 °C, fragments would pile up, as they do at 42 °C. It has 6, and normal cells have 5.",
    "Compare the mutant with the control at the temperature in the question.",
    ligase,
  ),
  question(
    "semi",
    6,
    "hard",
    "Bases are paired correctly in nearly every step of replication. If one mistake is made and is not repaired, how many of the four DNA molecules after the next round will carry the changed pair?",
    [
      ["All of them", "The mistake is on only one strand of one molecule."],
      ["Three of them", "Each correct strand gives a correct copy."],
      ["None of them", "Nothing has corrected it."],
      ["One of them", null],
    ],
    "A",
    "One strand of one of the two molecules has the mistake. When that molecule is copied, only the strand with the mistake gives a changed pair.",
    "How many strands have the mistake? Each strand makes one new molecule.",
  ),
]);
