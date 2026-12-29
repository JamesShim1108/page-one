import { bank as build, question, stimulus, table } from "../../../kit.js";

const chart = stimulus(
  table(
    "Part of the genetic code",
    ["mRNA codon", "Amino acid"],
    [
      ["AUG", "Met (start)"],
      ["GCU, GCC", "Ala"],
      ["UUU, UUC", "Phe"],
      ["UAC, UAU", "Tyr"],
      ["AAA, AAG", "Lys"],
      ["UAA, UAG, UGA", "Stop"],
    ],
  ),
);

export const bank = build("6.4", [
  question(
    "code",
    2,
    "easy",
    "Which amino acids are coded by the mRNA 5′–AUG GCU UUC UAA–3′?",
    [
      ["Met, Ala, Phe, Stop", "Stop is a signal and not an amino acid."],
      ["Met, Ala, Phe", null],
      ["Ala, Phe", "AUG codes for an amino acid as well as being the start."],
      ["Phe, Ala, Met", "Read from the 5′ end."],
    ],
    "A",
    "Read three bases at a time from the 5′ end. AUG is Met, GCU is Ala, UUC is Phe, and UAA ends the chain.",
    "Take the codons one by one, and stop at the stop codon.",
    chart,
  ),
  question(
    "code",
    1,
    "easy",
    "How many bases make up a codon?",
    [
      ["One", "This would allow only four amino acids."],
      ["Two", "This would allow only 16, and there are 20."],
      ["Four", "This would be more than are needed."],
      ["Three", null],
    ],
    "C",
    "The mRNA is read in triplets. 4 × 4 × 4 = 64 codons, more than enough for 20 amino acids.",
    "Think of the word “triplet.”",
  ),
  question(
    "steps",
    1,
    "easy",
    "What brings each amino acid to the ribosome?",
    [
      ["tRNA", null],
      ["mRNA", "This carries the code."],
      ["rRNA", "This is part of the ribosome."],
      ["DNA polymerase", "This copies DNA."],
    ],
    "B",
    "Each tRNA carries one kind of amino acid and has an anticodon that pairs with a codon.",
    "The t stands for transfer.",
  ),
  question(
    "code",
    1,
    "medium",
    "Several codons code for the same amino acid. What is one effect of this?",
    [
      ["One codon can stand for two amino acids.", "It is the other way around."],
      ["Translation can begin at any codon.", "It begins at AUG."],
      ["Some changes in DNA do not change the protein.", null],
      [
        "A protein can be made even when there is no mRNA.",
        "The ribosome has to have a message to read.",
      ],
    ],
    "A",
    "If a mutation changes GCU to GCC, the amino acid is still alanine.",
    "If two codons mean the same thing, what happens when one becomes the other?",
  ),
  question(
    "steps",
    1,
    "medium",
    "In bacteria, ribosomes can begin to translate an mRNA before it is finished. Why is this not possible in a eukaryotic cell?",
    [
      [
        "Eukaryotic cells have no ribosomes in their cytoplasm to do it.",
        "They do, and this is where translation takes place.",
      ],
      ["Eukaryotic mRNA has no start codon.", "It has one."],
      [
        "Eukaryotes use a different genetic code.",
        "The code is nearly the same in all living things.",
      ],
      ["Transcription and translation happen in different places.", null],
    ],
    "A",
    "In a eukaryote, the mRNA is made and processed in the nucleus and then leaves it. Bacteria have no nucleus.",
    "What stands between the DNA and the ribosomes in one of these cells?",
  ),
  question(
    "retro",
    1,
    "medium",
    "What is unusual about a retrovirus?",
    [
      ["It has no genetic material.", "It has RNA."],
      ["It copies its RNA into DNA.", null],
      ["It turns proteins into RNA.", "No known enzyme does this."],
      ["It uses its own ribosomes.", "Viruses use the ribosomes of the host."],
    ],
    "D",
    "Reverse transcriptase makes DNA from the RNA of the virus. The DNA then joins the genome of the host.",
    "“Retro” means backward. Which step usually goes from DNA to RNA?",
  ),
  question(
    "code",
    6,
    "medium",
    "A human gene is put into a bacterium, and the bacterium makes the human protein. What does this support?",
    [
      [
        "Humans evolved from modern bacteria.",
        "The two share an ancestor. One did not come from the other.",
      ],
      [
        "Bacteria can remove introns.",
        "They cannot. Scientists use a version of the gene without introns.",
      ],
      ["All living things share a common ancestor.", null],
      [
        "Bacteria and humans have nearly all of the same genes.",
        "They share the code and not all of the genes.",
      ],
    ],
    "A",
    "The bacterium reads the codons in the same way as a human cell does. A shared code is evidence of shared ancestry.",
    "What has to be the same in both for this to work?",
  ),
  question(
    "steps",
    2,
    "hard",
    "One base is changed in 5′–AUG UAC AAA–3′, so that the second codon becomes UAA. What is the result?",
    [
      ["The chain ends after one amino acid.", null],
      [
        "The reading frame shifts by one.",
        "A base was replaced. None was added or lost.",
      ],
      [
        "The second amino acid is changed to lysine.",
        "UAA does not code for an amino acid.",
      ],
      ["Nothing changes.", "UAC is Tyr, and UAA is a stop codon."],
    ],
    "B",
    "UAA is a stop codon, so the ribosome releases the chain after Met.",
    "Look up both codons in the chart.",
    chart,
  ),
  question(
    "retro",
    6,
    "hard",
    "A drug blocks reverse transcriptase. At which point does it stop a retrovirus from making copies of itself?",
    [
      [
        "When it attaches to the surface of the cell",
        "This depends on proteins on the outside.",
      ],
      ["Before its genes can join the DNA of the host", null],
      [
        "When the host’s DNA is copied before mitosis",
        "The host uses DNA polymerase for this.",
      ],
      [
        "When its proteins are made on the ribosomes of the host",
        "The infection stops before this.",
      ],
    ],
    "C",
    "The RNA of the virus has to be copied into DNA before it can enter the host’s genome. Without the enzyme, this cannot happen.",
    "What does the enzyme make, and what is that used for?",
  ),
  question(
    "steps",
    5,
    "hard",
    "A mature mRNA has 1,500 bases. The start codon begins at base 101, and the stop codon ends at base 1,000. How many amino acids are in the new protein?",
    [
      ["300", "The last of these codons is the stop codon."],
      ["500", "Not all of the mRNA is translated."],
      ["900", "Three bases code for one amino acid."],
      ["299", null],
    ],
    "A",
    "Bases 101 to 1,000 are 900 bases, or 300 codons. One of them is the stop codon, which adds no amino acid.",
    "Count the bases from start to stop, and divide by three. Then think about the last one.",
  ),
]);
