import { bank as build, question, stimulus, table } from "../../../kit.js";

const glow = stimulus(
  table(
    "Light from bacteria in a flask (data made up for practice)",
    ["Cells per mL", "Signal molecule (nM)", "Light (units)"],
    [
      ["10⁵", "0.1", "0"],
      ["10⁶", "1", "0"],
      ["10⁷", "10", "2"],
      ["10⁸", "100", "95"],
    ],
  ),
);

export const bank = build("4.1", [
  question(
    "listeners",
    1,
    "easy",
    "Why does a hormone in the blood affect some cells and not others?",
    [
      [
        "It is carried only to the cells that need it.",
        "The blood carries it nearly everywhere.",
      ],
      ["Only some cells have a receptor for it.", null],
      ["Some cells are too far from the heart.", "Blood reaches the entire body."],
      [
        "It enters every cell and is destroyed in most.",
        "Many hormones never enter a cell at all.",
      ],
    ],
    "A",
    "A cell can respond to a signal only if it has a receptor that the signal fits.",
    "The hormone goes to all of them. Determine what differs between the cells.",
  ),
  question(
    "touch",
    1,
    "easy",
    "Which structure lets small molecules pass directly from one plant cell to the next?",
    [
      ["A gap junction", "This performs the same function in animal cells."],
      ["A cell plate", "This forms when a plant cell divides."],
      ["A ribosome", "This makes proteins."],
      ["A plasmodesma", null],
    ],
    "A",
    "Plasmodesmata are channels through the cell walls of neighboring plant cells.",
    "Animals and plants have different names for channels between cells. The question is about plants.",
  ),
  question(
    "distance",
    1,
    "easy",
    "Insulin is made in the pancreas and acts on cells in the leg. What type of signal is it?",
    [
      ["A hormone", null],
      ["A local regulator", "It would act only near the pancreas."],
      ["A receptor", "This is what receives the signal."],
      ["A second messenger", "This carries a signal inside a cell."],
    ],
    "B",
    "It travels a long way through the blood to reach its target cells.",
    "Consider the distance between the cell that sends and the cell that receives.",
  ),
  question(
    "distance",
    5,
    "medium",
    "Based on the table, what most likely makes the bacteria begin to glow?",
    [
      ["The age of the flask", "The table does not give the age."],
      ["A lack of food", "Food is not shown in the table."],
      ["The signal reaching a high enough level", null],
      [
        "The light from nearby cells",
        "Light appears only after the signal has built up.",
      ],
    ],
    "D",
    "There is almost no light at 10 nM and a great deal at 100 nM. The signal accumulates as the cells become more crowded.",
    "Find the column that rises before the light does.",
    glow,
  ),
  question(
    "distance",
    6,
    "medium",
    "A student moves 10⁶ of the bacteria into one mL of fresh liquid that already contains 100 nM of the signal molecule. If quorum sensing controls the light, what should happen?",
    [
      [
        "They will not glow, because there are too few cells.",
        "The cells do not count each other. They respond to the signal.",
      ],
      ["They will glow, although there are few of them.", null],
      [
        "They will glow only after they divide many times.",
        "The level of the signal is already high.",
      ],
      ["They will stop making the signal and die.", "Nothing in the data suggests this."],
    ],
    "A",
    "The signal is what the cells detect, and normally it is a sign of a crowd. Here the student has added it, so they respond as if they were crowded.",
    "Separate the number of cells from the level of the signal. Which one can a cell sense?",
    glow,
  ),
  question(
    "listeners",
    1,
    "medium",
    "Epinephrine causes heart muscle to contract more forcefully and causes liver cells to release glucose. What best explains the two responses?",
    [
      ["The hormone changes its shape in each organ.", "The same molecule reaches both."],
      ["The liver has no receptor for epinephrine.", "Then it would not respond at all."],
      [
        "The heart gets the hormone before the liver does.",
        "Timing would not change the type of response.",
      ],
      ["The two cells have different proteins inside.", null],
    ],
    "A",
    "Both cells receive the signal. What happens next depends on the relay proteins and enzymes that each type of cell contains.",
    "Both of them hear the message. Determine what each one has to act with.",
  ),
  question(
    "distance",
    1,
    "medium",
    "Why is a neurotransmitter usually classed as a local regulator, even though a nerve cell can be a meter long?",
    [
      ["The chemical itself crosses only a very small gap between cells.", null],
      [
        "The chemical travels in the blood to reach the next cell.",
        "It does not enter the blood on the way.",
      ],
      [
        "The nerve cell is joined to its target by a gap junction.",
        "Then no chemical would have to be released.",
      ],
      [
        "The signal becomes weaker as it moves along the nerve cell.",
        "This is not true, and it is not about the chemical.",
      ],
    ],
    "C",
    "An electrical signal runs along the cell. The chemical is released at the end and acts on the cell next to it.",
    "Determine how far the chemical goes, not how long the cell is.",
  ),
  question(
    "touch",
    6,
    "hard",
    "Researchers place helper T cells and antigen-presenting cells in one dish, with a filter between them. Molecules can pass through the filter, and cells cannot. The T cells do not respond. Without the filter, they do. What do the results support?",
    [
      [
        "The T cells respond to a hormone that travels a long way.",
        "A hormone could pass through the filter.",
      ],
      [
        "The T cells have no receptors on their surfaces.",
        "They respond when there is no filter, so they can receive the signal.",
      ],
      ["The signal requires the two types of cells to touch.", null],
      [
        "The filter destroyed a molecule that the T cells release.",
        "The molecules can pass through it, and nothing suggests that they are destroyed.",
      ],
    ],
    "A",
    "Released chemicals could cross the filter, and yet there was no response. The only thing that the filter stopped was contact.",
    "List what the filter stops and what it lets through.",
  ),
]);
