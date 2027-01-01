import { bank as build, question, stimulus, table } from "../../../kit.js";

const uptake = stimulus(
  table(
    "Uptake of two substances by cells, before and after a poison that stops the making of ATP (relative rates, made up for practice)",
    [
      "Substance",
      "Concentration outside",
      "Concentration inside",
      "Uptake before",
      "Uptake after",
    ],
    [
      ["J", "High", "Low", "80", "79"],
      ["K", "Low", "High", "60", "3"],
    ],
  ),
);

export const bank = build("2.5", [
  question(
    "gradients",
    1,
    "easy",
    "Which describes passive transport?",
    [
      ["Movement from low to high concentration, using ATP", "This is active transport."],
      ["Movement from high to low concentration, with no energy from the cell", null],
      ["Movement of large particles in vesicles", "This needs energy."],
      ["Movement that occurs only in plant cells", "All cells have passive transport."],
    ],
    "A",
    "The gradient itself drives the movement.",
    "“Passive” means that the cell does no work.",
  ),
  question(
    "bulk",
    2,
    "easy",
    "A vesicle joins the plasma membrane and empties a hormone outside the cell. What is this called?",
    [
      ["Endocytosis", "This brings material in."],
      ["Osmosis", "This is the movement of water."],
      ["Diffusion", "Diffusion does not use vesicles."],
      ["Exocytosis", null],
    ],
    "A",
    "Material leaves the cell in a vesicle.",
    "“Exo” as in “exit.”",
  ),
  question(
    "bulk",
    1,
    "easy",
    "Why do cells use endocytosis to take in a whole bacterium?",
    [
      ["It is too large to pass through a membrane protein.", null],
      [
        "It is nonpolar, so it dissolves in the membrane.",
        "A whole cell cannot dissolve in a membrane.",
      ],
      ["It moves in by diffusion without any energy.", "Endocytosis uses energy."],
      ["It has the same DNA as the cell that takes it in.", "It does not."],
    ],
    "B",
    "The membrane must wrap around it.",
    "Consider the size of a channel.",
  ),
  question(
    "gradients",
    5,
    "medium",
    "What do the data demonstrate about how substance K enters the cells?",
    [
      [
        "It enters by passive transport, because it moves from high to low.",
        "It moves from low to high.",
      ],
      [
        "It does not enter the cells at any time.",
        "Its uptake before the poison was 60.",
      ],
      ["It enters by active transport, because uptake falls without ATP.", null],
      ["It enters only after the poison is added.", "Uptake nearly stops then."],
    ],
    "A",
    "It moves up its gradient, and it depends on ATP.",
    "Use two clues: the direction, and what the poison does.",
    uptake,
  ),
  question(
    "gradients",
    6,
    "medium",
    "Why did the poison have almost no effect on substance J?",
    [
      [
        "J is moved by a pump that makes its own ATP.",
        "Pumps use ATP and do not make it.",
      ],
      ["J moves down its gradient and needs no ATP.", null],
      ["J is broken down by the poison before it enters.", "Then its uptake would fall."],
      [
        "J moves only from inside the cell to the outside.",
        "The table shows uptake into the cell.",
      ],
    ],
    "C",
    "Its concentration is higher outside, so it enters by passive transport.",
    "Consider the two concentrations.",
    uptake,
  ),
  question(
    "balance",
    1,
    "medium",
    "Why is a concentration gradient useful to a cell?",
    [
      ["It keeps all molecules from moving.", "Molecules are always moving."],
      ["It makes the membrane thicker.", "It does not change the membrane."],
      ["It turns the cell’s proteins into lipids.", "It does not."],
      ["It stores energy that can do work.", null],
    ],
    "B",
    "Substances that flow down a gradient can power other processes, as water behind a dam can.",
    "Compare it with a ball at the top of a hill.",
  ),
  question(
    "gradients",
    2,
    "hard",
    "A substance has the same concentration on both sides of a membrane that it can cross. Which of the following statements is correct?",
    [
      ["Molecules cross in both directions at equal rates.", null],
      ["Molecules have stopped crossing the membrane.", "They keep moving at random."],
      [
        "Molecules cross only from the inside to the outside.",
        "Nothing favors one direction.",
      ],
      ["Molecules can cross only if the cell uses ATP.", "Passive movement continues."],
    ],
    "B",
    "There is movement but no net movement. This is equilibrium.",
    "Net change and movement are two different things.",
  ),
  question(
    "bulk",
    6,
    "hard",
    "A nerve cell releases signals by exocytosis thousands of times per hour, but the surface area of its membrane does not increase over time. Which is the best explanation?",
    [
      ["The vesicles have no membrane of their own.", "Vesicles are made of membrane."],
      ["The signals dissolve the extra membrane.", "Signals do not do this."],
      ["The cell takes membrane back in by endocytosis.", null],
      [
        "The membrane grows, but the cell divides each time.",
        "Most nerve cells do not divide.",
      ],
    ],
    "A",
    "Each vesicle adds membrane when it joins, and endocytosis removes about as much.",
    "What adds membrane to the surface, and what could take it away?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "balance",
    1,
    "medium",
    "A poison stops the membrane of a cell from controlling what passes through it. What happens to the concentration gradients of the cell?",
    [
      [
        "They stay the same, because gradients do not need a membrane.",
        "A selective membrane is what keeps the two sides different.",
      ],
      [
        "They reverse, so that the cell stores more energy.",
        "Free diffusion removes a gradient. It does not reverse it.",
      ],
      [
        "They grow larger, because nothing blocks the solutes.",
        "Solutes spread until the concentrations are equal.",
      ],
      ["They disappear, and the cell dies.", null],
    ],
    "C",
    "Without a selective membrane, the inside and the outside become the same, and the stored energy is lost.",
    "Ask what keeps the inside different from the outside.",
    { bookOnly: true },
  ),
]);
