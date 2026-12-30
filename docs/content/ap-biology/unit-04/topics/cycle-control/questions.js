import { bank as build, question, stimulus, table } from "../../../kit.js";

const levels = stimulus(
  table(
    "Amounts of two proteins in dividing cells, in units (data made up for practice)",
    ["Stage", "Protein X", "Protein Y"],
    [
      ["G1", "2", "50"],
      ["S", "20", "51"],
      ["G2", "80", "49"],
      ["Start of M", "100", "50"],
      ["End of M", "3", "50"],
    ],
  ),
);

export const bank = build("4.6", [
  question(
    "checkpoints",
    1,
    "easy",
    "What is the purpose of a checkpoint in the cell cycle?",
    [
      [
        "To make the cell divide as fast as it can",
        "A checkpoint can only slow a cell down.",
      ],
      ["To make sure that one stage is finished before the next begins", null],
      ["To cut the number of chromosomes in half", "This occurs in meiosis."],
      [
        "To give the cell enough time to take in some water",
        "Water is not what is checked.",
      ],
    ],
    "A",
    "The cell proceeds only if conditions have been met. Otherwise, it stops and repairs the problem.",
    "Think of a guard at a gate rather than of an engine.",
  ),
  question(
    "checkpoints",
    1,
    "easy",
    "What does the checkpoint in M make sure of?",
    [
      ["That the DNA has been copied", "This is checked in G2, before M begins."],
      ["That the cell has grown enough", "This is checked in G1."],
      ["That the cytoplasm has divided", "This comes after the checkpoint."],
      ["That every chromosome is attached to the spindle", null],
    ],
    "A",
    "If one chromosome were not attached, one new cell would get too many and the other too few.",
    "Determine what has to be true just before the chromatids are pulled apart.",
  ),
  question(
    "cyclins",
    5,
    "easy",
    "Which protein in the table is most likely a cyclin?",
    [
      ["Protein X", null],
      ["Protein Y", "Its amount hardly changes, as you would expect of a CDK."],
      ["Both proteins", "Only one of them rises and falls."],
      ["Neither protein", "One of them follows the pattern of a cyclin."],
    ],
    "B",
    "The amount of protein X rises to 100 at the start of M and drops to 3 at the end. Cyclins are named for this cycle.",
    "One row of numbers changes and the other does not.",
    levels,
  ),
  question(
    "cyclins",
    6,
    "medium",
    "Protein Y is a kinase that works only when it is bound to protein X. When is its activity highest?",
    [
      ["In G1", "There is almost no protein X for it to bind."],
      ["In S", "There is some protein X, but far less than there is later."],
      ["At the start of M", null],
      ["At the same level all the time", "Its amount is steady, but it needs a partner."],
    ],
    "D",
    "The amount of protein Y does not change, so its activity depends on protein X, which is highest at the start of M.",
    "Having the kinase is not enough. Determine when it has the most partners.",
    levels,
  ),
  question(
    "failure",
    1,
    "medium",
    "A cell’s DNA is badly damaged and cannot be repaired. What normally happens?",
    [
      ["The cell undergoes apoptosis.", null],
      ["The cell divides faster to replace itself.", "This would pass the damage on."],
      [
        "The cell joins with a healthy cell next to it.",
        "Cells do not repair DNA in this way.",
      ],
      [
        "The cell removes the damaged chromosome and goes on.",
        "It would lose many genes.",
      ],
    ],
    "B",
    "The loss of one cell is better for the organism than a line of cells with damaged DNA.",
    "Determine what is best for the entire organism rather than for the one cell.",
  ),
  question(
    "failure",
    6,
    "medium",
    "In some tumors, both copies of the gene for p53 are nonfunctional. Why does this promote tumor growth?",
    [
      [
        "p53 normally makes the cell divide, and now it does so faster.",
        "p53 is a brake rather than an engine.",
      ],
      [
        "p53 normally carries food to the cell, and now the cell needs less.",
        "p53 does not carry food.",
      ],
      [
        "Broken p53 turns into a hormone that other cells respond to.",
        "It is a protein that has lost its job.",
      ],
      ["Cells with damaged DNA are no longer stopped or killed.", null],
    ],
    "A",
    "p53 stops the cycle when DNA is damaged, or starts apoptosis. Without it, damaged cells go on dividing.",
    "A tumor suppressor does what its name says. Determine what is lost when it is gone.",
  ),
  question(
    "cyclins",
    6,
    "hard",
    "A mutation keeps protein X from being destroyed at the end of M. What is the most likely effect?",
    [
      [
        "The cell will stop in G1, because protein X is missing.",
        "Protein X remains high, so it is not missing.",
      ],
      ["Protein Y will stay active when it should have been switched off.", null],
      [
        "Protein Y will be destroyed in place of protein X.",
        "Nothing suggests that one replaces the other.",
      ],
      [
        "The cell will copy its DNA without any kinase activity at all.",
        "There would be more kinase activity rather than less.",
      ],
    ],
    "A",
    "Protein X switches protein Y on. If X is not removed, Y continues adding phosphates, and the normal order of the cycle is upset.",
    "Determine what the drop from 100 to 3 normally does to protein Y.",
    levels,
  ),
  question(
    "failure",
    6,
    "hard",
    "A drug holds spindle fibers in place so that chromatids cannot separate. In a trial, many tumor cells stopped in M and then died. Which explanation is most appropriate?",
    [
      [
        "The drug damaged the DNA, so the cells stopped before they copied it.",
        "The cells stopped in M, after the DNA had been copied.",
      ],
      [
        "The drug removed the cells’ receptors, so they no longer got a signal to divide.",
        "The cells had already begun to divide.",
      ],
      [
        "The M checkpoint held the cells, and cells held too long can undergo apoptosis.",
        null,
      ],
      [
        "The drug made the cells divide so often that they ran out of cytoplasm.",
        "They did not finish even one division.",
      ],
    ],
    "A",
    "The checkpoint does not let a cell go on until the chromosomes are ready to separate. A cell that is arrested there may start its own death.",
    "Use the clue in the question: in which stage did the cells stop?",
  ),
]);
