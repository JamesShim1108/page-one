import { bank as build, question } from "../../../kit.js";

export const bank = build("4.2", [
  question(
    "response",
    1,
    "easy",
    "What is the correct order of the three stages of cell signaling?",
    [
      [
        "Transduction, reception, response",
        "The signal must be received before it can be passed on.",
      ],
      ["Response, reception, transduction", "The response comes last."],
      [
        "Reception, response, transduction",
        "The cell acts only after the signal has been passed along.",
      ],
      ["Reception, transduction, response", null],
    ],
    "C",
    "The ligand binds, the signal is passed along inside the cell, and then the cell acts.",
    "Consider a doorbell: the button, the wire, and then the person who opens.",
  ),
  question(
    "reception",
    1,
    "easy",
    "What happens to a receptor when its ligand binds?",
    [
      ["It leaves the membrane.", "Most receptors stay where they are."],
      ["It changes shape.", null],
      ["It is broken down for energy.", "Receptors are not fuel."],
      [
        "It turns into a second messenger.",
        "A second messenger is a small molecule made later.",
      ],
    ],
    "D",
    "The new shape lets the receptor act on something inside the cell, and this starts the pathway.",
    "Determine how news can pass through a protein that does not move.",
  ),
  question(
    "transduction",
    1,
    "easy",
    "What does a kinase do in a signaling pathway?",
    [
      ["It adds a phosphate to another molecule.", null],
      [
        "It removes a phosphate from another molecule.",
        "This is the function of a phosphatase.",
      ],
      ["It carries the ligand into the cell.", "The ligand usually remains outside."],
      ["It builds new receptors in the membrane.", "Ribosomes make proteins."],
    ],
    "B",
    "Adding a phosphate often switches the next protein on.",
    "Two enzymes have opposite jobs. The kinase is the one that adds.",
  ),
  question(
    "reception",
    1,
    "medium",
    "Cortisol is a steroid hormone. Where is its receptor most likely to be?",
    [
      [
        "On the outer surface of the membrane",
        "This is where the receptors for hydrophilic signals are.",
      ],
      ["Inside a gap junction", "This is a channel between cells."],
      ["Inside the cell", null],
      ["In the blood", "A receptor belongs to the target cell."],
    ],
    "A",
    "A steroid is hydrophobic, so it can cross the membrane and bind to a receptor in the cytoplasm or nucleus.",
    "Decide first whether the molecule can cross the membrane.",
  ),
  question(
    "transduction",
    1,
    "medium",
    "One molecule of a hormone binds to a cell, and 10,000 molecules of glucose are released. What explains the difference in number?",
    [
      ["The hormone is broken into thousands of pieces.", "It remains whole."],
      ["The hormone is used again by thousands of cells.", "This happened in one cell."],
      [
        "Each glucose molecule carries a piece of the hormone.",
        "The two are not joined.",
      ],
      ["Each step of the pathway switches on many copies of the next.", null],
    ],
    "B",
    "This is amplification. If one enzyme switches on ten of the next, four steps can turn 1 into 10,000.",
    "Determine what happens to the number at each step.",
  ),
  question(
    "reception",
    1,
    "medium",
    "A nerve cell releases a ligand that binds to a channel in a muscle cell. The channel opens, and sodium ions rush in. What type of receptor is this?",
    [
      [
        "A G protein-coupled receptor",
        "It would switch on a G protein and would not let ions through itself.",
      ],
      ["A ligand-gated channel", null],
      ["An intracellular receptor", "The ligand binds on the surface."],
      ["A second messenger", "This is a small molecule rather than a receptor."],
    ],
    "A",
    "The ligand opens the gate, and the channel itself lets the ions through.",
    "The receptor and the channel are the same protein.",
  ),
  question(
    "transduction",
    6,
    "hard",
    "Researchers inject cAMP directly into a liver cell that has no receptors for a hormone. The cell responds as if the hormone were there. What does this demonstrate?",
    [
      ["cAMP acts after the receptor in the pathway.", null],
      [
        "cAMP is the ligand for the hormone’s receptor.",
        "The cell has no such receptor, and it still responded.",
      ],
      [
        "The hormone can cross the membrane of the cell.",
        "The hormone was not used in this test.",
      ],
      [
        "The receptor has no role in the normal pathway.",
        "Normally something must start the making of cAMP.",
      ],
    ],
    "D",
    "The researchers skipped the first step and started in the middle. The rest of the pathway ran, so cAMP must be downstream of the receptor.",
    "Skipping a step does not show that the step is useless. Consider where the test began.",
  ),
  question(
    "response",
    6,
    "hard",
    "A chemical blocks all of the phosphatases in a cell. What is the most likely effect on a phosphorylation cascade that has just been started?",
    [
      [
        "The cascade will not start, because no phosphates can be added.",
        "Kinases add the phosphates, and they still work.",
      ],
      [
        "The receptor will move from the membrane into the nucleus.",
        "Nothing in the question affects where the receptor is.",
      ],
      ["The response will last longer than usual.", null],
      [
        "The ligand will no longer fit into the receptor.",
        "The shape of the receptor’s binding site has not changed.",
      ],
    ],
    "A",
    "Phosphatases remove phosphates and switch the proteins off. Without them, the proteins stay switched on.",
    "First decide what a phosphatase does, and then take it away.",
  ),
]);
