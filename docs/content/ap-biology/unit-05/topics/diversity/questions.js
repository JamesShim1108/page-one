import { bank as build, question, stimulus, table } from "../../../kit.js";

const error = stimulus(
  table(
    "Chromosomes in the four gametes made by one cell with 2n = 8",
    ["Gamete", "Number of chromosomes"],
    [
      ["1", "5"],
      ["2", "5"],
      ["3", "3"],
      ["4", "3"],
    ],
  ),
);

export const bank = build("5.2", [
  question(
    "cross",
    1,
    "easy",
    "When does crossing over occur?",
    [
      ["Anaphase II", "The chromatids are being pulled apart by then."],
      ["Prophase I", null],
      [
        "Between meiosis I and meiosis II",
        "The homologous chromosomes are in different cells by then.",
      ],
      ["Interphase", "The chromosomes have not yet paired up."],
    ],
    "C",
    "Homologous chromosomes pair up in prophase I. While they are side by side, they can trade pieces.",
    "They must be next to each other in order to trade.",
  ),
  question(
    "cross",
    1,
    "easy",
    "Crossing over exchanges DNA between which two structures?",
    [
      [
        "Sister chromatids of one chromosome",
        "Sister chromatids are copies of each other, so a trade would change nothing.",
      ],
      ["A chromosome and the spindle", "The spindle is made of protein fibers."],
      [
        "An X chromosome and an unrelated chromosome",
        "Only chromosomes that carry the same genes pair up.",
      ],
      ["Non-sister chromatids of a homologous pair", null],
    ],
    "A",
    "One chromosome of the pair came from the mother and one from the father. A trade between them makes a chromatid with some of each.",
    "The trade matters only if the two pieces can differ.",
  ),
  question(
    "error",
    1,
    "easy",
    "What is nondisjunction?",
    [
      ["The failure of chromosomes to separate correctly", null],
      ["The random joining of an egg and a sperm", "This is fertilization."],
      ["A change in one base of a gene", "This is a point mutation."],
      [
        "The exchange of DNA between homologous chromosomes",
        "This is crossing over, which is normal.",
      ],
    ],
    "C",
    "When chromosomes or chromatids do not separate, some gametes receive an extra one and others are missing one.",
    "Break up the word: “non,” “dis,” “junction.”",
  ),
  question(
    "shuffle",
    5,
    "medium",
    "An organism has 2n = 6. Because of independent assortment alone, how many different combinations of chromosomes can its gametes have?",
    [
      ["6", "This is the number of chromosomes rather than the number of combinations."],
      ["9", "This is 3², but each pair has two ways to line up."],
      ["8", null],
      ["64", "This is 2⁶. Use the number of pairs, which is 3."],
    ],
    "B",
    "There are 3 pairs, and each can face either way. 2 × 2 × 2 = 8.",
    "How many pairs are there? How many ways can each one face?",
  ),
  question(
    "shuffle",
    1,
    "medium",
    "What makes independent assortment possible?",
    [
      ["Chromatids trade pieces at chiasmata.", "This is crossing over."],
      [
        "Each egg can be fertilized by any one of many sperm.",
        "This is random fertilization.",
      ],
      ["DNA polymerase sometimes makes mistakes.", "This is a source of new mutations."],
      ["Each pair of chromosomes lines up without regard to the others.", null],
    ],
    "A",
    "In metaphase I, the mother’s chromosome may face either pole. The way that one pair faces does not affect the next pair.",
    "Consider how the pairs stand in metaphase I.",
  ),
  question(
    "error",
    2,
    "medium",
    "Based on the table, in which division did the error occur, and what evidence supports this conclusion?",
    [
      [
        "Meiosis II, because no gamete is normal",
        "An error in meiosis II would leave two of the gametes normal.",
      ],
      ["Meiosis I, because all four gametes are affected", null],
      [
        "Meiosis II, because two gametes have an extra chromosome",
        "This is true of an error in meiosis I. Consider all four.",
      ],
      [
        "Meiosis I, because two gametes are normal",
        "None of these gametes has the normal number, 4.",
      ],
    ],
    "C",
    "If a homologous pair fails to separate in meiosis I, both cells that enter meiosis II are abnormal, so all four gametes are abnormal as well.",
    "If only one of the second divisions had gone wrong, how many gametes would be normal?",
    error,
  ),
  question(
    "error",
    5,
    "medium",
    "A gamete with 5 chromosomes from this table joins a normal gamete of the same species. How many chromosomes will the zygote have?",
    [
      ["8", "This would be the number if both gametes were normal."],
      ["10", "The other gamete is normal and has 4."],
      ["9", null],
      ["5", "Add the chromosomes of the other gamete."],
    ],
    "A",
    "A normal gamete has 4. 5 + 4 = 9, which is one more than the usual 8.",
    "Add the two gametes together.",
    error,
  ),
  question(
    "cross",
    6,
    "hard",
    "A scientist breeds yeast cells that cannot form chiasmata. She compares their spores with the spores of normal yeast. Which difference should she expect?",
    [
      [
        "Alleles on the same chromosome will remain together more often in the mutant.",
        null,
      ],
      [
        "The mutant’s spores will be diploid.",
        "The question does not say that the divisions fail to occur.",
      ],
      [
        "The mutant’s spores will show more new combinations of alleles.",
        "Taking away a source of variation would not add variation.",
      ],
      [
        "The mutant’s spores will all be genetically identical.",
        "Independent assortment still mixes whole chromosomes.",
      ],
    ],
    "B",
    "Without crossing over, each chromosome is passed on in one piece, so alleles that are located on the same chromosome go together.",
    "What does crossing over do to alleles that are neighbors?",
  ),
  question(
    "shuffle",
    3,
    "hard",
    "Which question could be tested by looking at sperm cells from one mouse?",
    [
      [
        "Do mice with more offspring live longer?",
        "This would take many mice, followed over their lives.",
      ],
      ["Does heat change how often crossing over occurs?", null],
      [
        "Is sexual reproduction better than asexual reproduction?",
        "“Better” would have to be defined, and one mouse could not settle it.",
      ],
      [
        "Which female will choose this mouse as a mate?",
        "Sperm cells would not indicate this.",
      ],
    ],
    "A",
    "You could compare the share of recombinant sperm made at two temperatures. This has one factor to change and one thing to measure.",
    "Identify a factor that you can change and a result that you can count in sperm.",
  ),
  question(
    "error",
    6,
    "hard",
    "A test that only counts chromosomes can find Down syndrome. Why?",
    [
      [
        "It changes the sequence of one gene.",
        "A change in one gene would not change the count.",
      ],
      [
        "It is caused by crossing over between sister chromatids.",
        "Such a trade would not change the number of chromosomes.",
      ],
      [
        "It comes from a chromosome that has lost all of its genes.",
        "Nothing has been lost. There is something extra.",
      ],
      ["It usually comes from having an extra copy of chromosome 21.", null],
    ],
    "C",
    "Most people with Down syndrome have three copies of chromosome 21, usually because of nondisjunction. A count shows 47 chromosomes rather than 46.",
    "The test counts. What would make the count come out differently?",
  ),
]);
