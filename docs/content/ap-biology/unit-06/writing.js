// Free-response practice in the AP Biology format: one long question (9 points) and one
// short one (4 points).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(6, 1, {
    title: "A switch that is stuck",
    headline: "Determine which part of a lac operon is defective in each of two mutants.",
    kind: "Long question",
    prompt:
      "In E. coli, the lac operon codes for proteins that take in and break down lactose. Researchers grew normal cells and two types of mutant cells without glucose, with or without lactose. They then measured the amount of lac mRNA and the activity of the enzyme that breaks down lactose. (The data are hypothetical.)",
    blocks: [
      table(
        "Results",
        ["Cells", "Lactose", "lac mRNA (units) ±2 SE", "Enzyme activity (units) ±2 SE"],
        [
          ["Normal", "no", "3 ±1", "2 ±1"],
          ["Normal", "yes", "98 ±6", "95 ±5"],
          ["Mutant 1", "no", "96 ±5", "94 ±6"],
          ["Mutant 1", "yes", "99 ±6", "96 ±5"],
          ["Mutant 2", "no", "3 ±1", "0 ±0"],
          ["Mutant 2", "yes", "97 ±5", "0 ±0"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Describe the role of the operator in the lac operon.",
        points: [
          [
            "Role",
            "Earn the point for stating that it is the DNA sequence where the repressor binds, which blocks transcription.",
          ],
        ],
        answer:
          "The operator is a stretch of DNA near the promoter. When the repressor binds to it, RNA polymerase cannot transcribe the genes.",
        review: ["6.5", "operon", "Operons: one switch for several genes"],
      },
      {
        id: "b1",
        ask: "Identify the independent variables in this experiment.",
        points: [
          [
            "Variables",
            "Earn the point for both the type of cell and the presence of lactose.",
          ],
        ],
        answer:
          "The type of cell (normal, mutant 1, or mutant 2) and whether lactose was present.",
        review: ["6.5", "operon", "Operons: one switch for several genes"],
      },
      {
        id: "b2",
        ask: "Explain why the researchers measured both mRNA and enzyme activity.",
        points: [
          [
            "Reason",
            "Earn the point for stating that this shows whether a mutation affects transcription or a later step, such as translation or the protein itself.",
          ],
        ],
        answer:
          "If only the enzyme had been measured, they could not tell why it was missing. The mRNA shows whether the genes are transcribed. If there is mRNA but no active enzyme, the problem comes after transcription.",
        review: ["6.6", "small", "Small RNAs that say no"],
      },
      {
        id: "c1",
        ask: "Describe the effect of lactose on the amount of lac mRNA in normal cells and in mutant 1. Use the data.",
        points: [
          [
            "Normal cells",
            "Earn the point for stating that lactose raises the mRNA from about 3 to about 98 units.",
          ],
          [
            "Mutant 1",
            "Earn the point for stating that lactose has no clear effect, because the mRNA is high in both cases (96 and 99) and the error bars overlap.",
          ],
        ],
        answer:
          "In normal cells, lactose raises the mRNA from about 3 units to about 98. In mutant 1, the mRNA is about 96 without lactose and 99 with it. The error bars overlap, so lactose makes no clear difference.",
        review: ["6.5", "operon", "Operons: one switch for several genes"],
      },
      {
        id: "c2",
        ask: "A researcher claims that mutant 1 has a repressor that cannot bind to the operator. Support the claim with evidence and reasoning.",
        points: [
          [
            "Evidence",
            "Earn the point for stating that mutant 1 makes a large amount of mRNA even without lactose.",
          ],
          [
            "Reasoning",
            "Earn the point for stating that, in normal cells without lactose, the repressor on the operator blocks RNA polymerase, so a repressor that cannot bind would leave the genes on.",
          ],
        ],
        answer:
          "Mutant 1 makes about 96 units of mRNA with no lactose, when normal cells make about 3. In a normal cell without lactose, the repressor sits on the operator and blocks RNA polymerase. If the repressor could not bind, nothing would stop transcription, and the genes would be on all of the time, as they are in mutant 1.",
        review: ["6.5", "operon", "Operons: one switch for several genes"],
      },
      {
        id: "d",
        ask: "Predict what type of mutation could explain the results for mutant 2, and justify your prediction.",
        points: [
          [
            "Prediction",
            "Earn the point for a mutation in the gene for the enzyme, such as a nonsense or frameshift mutation near its start.",
          ],
          [
            "Justification",
            "Earn the point for stating that mRNA is made in the normal way, so regulation works, but the protein is cut short or misfolded and has no activity.",
          ],
        ],
        answer:
          "Mutant 2 probably has a nonsense mutation early in the gene for the enzyme. Its mRNA rises with lactose, just as in normal cells, so the promoter, the operator, and the repressor work. But there is no enzyme activity. A stop codon near the start would make a very short protein that cannot break down lactose.",
        review: ["6.7", "types", "Small changes"],
      },
    ],
    alternate:
      "In (c2), a change in the operator itself, so that the repressor cannot recognize it, would give the same results. You can earn the points in (d) with a frameshift, or with a change of one amino acid in the active site.",
    errors: [
      "Writing that lactose is the repressor. Lactose binds to the repressor and makes it let go.",
      "Stating that mutant 1 makes “more” without saying more than what.",
      "Forgetting the error bars in part (c1).",
      "Stating that mutant 2 cannot transcribe the genes. Examine its mRNA.",
    ],
  }),
  frq(6, 2, {
    title: "A gene from a jellyfish",
    headline: "Explain how bacteria can be made to glow.",
    kind: "Short question",
    prompt:
      "A jellyfish has a gene for a protein that glows green. Scientists make DNA from the mature mRNA of this gene and put it into a plasmid that also carries a gene for resistance to an antibiotic. They mix the plasmid with bacteria and spread the bacteria on plates that contain the antibiotic. A few colonies grow, and they glow green.",
    parts: [
      {
        id: "a",
        ask: "Describe the feature of the genetic code that lets bacteria make a jellyfish protein.",
        points: [
          [
            "Code",
            "Earn the point for stating that nearly all living things use the same code, so a codon stands for the same amino acid in both.",
          ],
        ],
        answer:
          "The genetic code is nearly universal. A codon stands for the same amino acid in a jellyfish and in a bacterium.",
        review: ["6.4", "code", "Reading the code"],
      },
      {
        id: "b",
        ask: "Explain why the scientists started from mature mRNA and not from the gene in the jellyfish’s chromosome.",
        points: [
          [
            "Introns",
            "Earn the point for stating that the gene has introns, which bacteria cannot remove, and that they have already been removed from the mature mRNA.",
          ],
        ],
        answer:
          "The gene in the chromosome contains introns, and bacteria cannot cut them out. They have already been removed from the mature mRNA, so DNA made from it codes only for the protein.",
        review: ["6.8", "bacteria", "Move it: transformation"],
      },
      {
        id: "c",
        ask: "Predict what would be seen if the same bacteria were spread on plates without the antibiotic.",
        points: [
          [
            "Prediction",
            "Earn the point for stating that the plates would be covered with bacteria, most of which would not glow.",
          ],
        ],
        answer:
          "The plate would be covered with bacteria, and most of them would not glow.",
        review: ["6.8", "bacteria", "Move it: transformation"],
      },
      {
        id: "d",
        ask: "Justify your prediction.",
        points: [
          [
            "Justification",
            "Earn the point for stating that only a few cells take up the plasmid, and that without the antibiotic, cells that lack it can grow as well.",
          ],
        ],
        answer:
          "Only a small number of cells take up the plasmid. Without the antibiotic, nothing stops the others from growing, and they have no gene for the green protein.",
        review: ["6.8", "bacteria", "Move it: transformation"],
      },
    ],
    alternate:
      "In (b), you can also state that the ribosomes of the bacterium would translate the introns, and the protein would be wrong.",
    errors: [
      "Stating that bacteria and jellyfish have the same genes. They share a code.",
      "Stating that the antibiotic makes the bacteria take up the plasmid. It only removes the ones that did not.",
      "Giving the same sentence for (c) and (d).",
    ],
  }),
];
