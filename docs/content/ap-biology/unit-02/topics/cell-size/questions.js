import { bank as build, question, stimulus, table } from "../../../kit.js";

const agar = stimulus(
  table(
    "Cubes of gel after 10 minutes in a dye that spreads inward (data made up for practice)",
    ["Side (cm)", "Surface-to-volume ratio", "Percent of the volume that is dyed"],
    [
      ["1", "6.0", "78"],
      ["2", "3.0", "49"],
      ["3", "2.0", "35"],
      ["4", "1.5", "27"],
    ],
  ),
);

export const bank = build("2.2", [
  question(
    "ratio",
    5,
    "easy",
    "What happens to the surface area-to-volume ratio of a cell as it grows larger without changing its shape?",
    [
      ["It increases.", "Surface area increases, but the ratio does not."],
      ["It remains the same.", "Surface and volume grow at different rates."],
      ["It increases and then decreases.", "It falls the entire time."],
      ["It decreases.", null],
    ],
    "A",
    "Volume grows faster than surface area.",
    "Compare cubes with sides of 1 and 2.",
  ),
  question(
    "ratio",
    5,
    "easy",
    "A cell is shaped like a cube with sides of 3 μm. What is its surface area-to-volume ratio?",
    [
      ["2", null],
      ["6", "This is the ratio for a side of 1 μm."],
      ["54", "This is the surface area."],
      ["0.5", "This divides the volume by the surface area."],
    ],
    "C",
    "The surface area is 6 × 3² = 54, and the volume is 3³ = 27. 54 ÷ 27 = 2.",
    "Find both numbers, and then divide surface by volume.",
  ),
  question(
    "shape",
    1,
    "easy",
    "How do microvilli help cells in the small intestine?",
    [
      ["They store digested food for later.", "They are folds rather than sacs."],
      ["They make the cells smaller in volume.", "They add surface."],
      ["They add surface for taking in food.", null],
      ["They keep the cells from dividing.", "They are unrelated to division."],
    ],
    "B",
    "More membrane means more places where food molecules can enter.",
    "Folds give more of what?",
  ),
  question(
    "ratio",
    5,
    "medium",
    "Which of the following conclusions do the data best support?",
    [
      [
        "The dye moves faster in small cubes than in large ones.",
        "The dye moves inward at about the same speed in each.",
      ],
      ["The dye reaches a larger share of a small cube in the same time.", null],
      [
        "The largest cube took in the least dye of all.",
        "The table gives percents. The largest cube may hold the most dye.",
      ],
      [
        "The dye stops moving after 10 minutes in every cube.",
        "The table shows only one time.",
      ],
    ],
    "A",
    "With a higher ratio, no part of the cube is far from the surface.",
    "The numbers are percents of each cube’s own volume.",
    agar,
  ),
  question(
    "shape",
    2,
    "medium",
    "Four cells have the same volume. Which shape would exchange materials the fastest?",
    [
      ["A sphere", "A sphere has the least surface for its volume."],
      ["A cube", "It has slightly more surface than a sphere."],
      ["A short, thick cylinder", "It is close to a cube."],
      ["A thin, flat sheet", null],
    ],
    "A",
    "It has the most surface, and every part of it is close to the outside.",
    "Which one has no middle?",
  ),
  question(
    "whole-body",
    1,
    "medium",
    "A shrew eats more than its own weight in food each day, and an elephant eats a small part of its own. Which is the best explanation?",
    [
      [
        "Shrews have larger cells than elephants do.",
        "Their cells are about the same size.",
      ],
      ["Shrews are active only when it is cold.", "This does not explain the pattern."],
      ["Shrews lose heat faster for each gram of body mass.", null],
      ["Shrews have a lower ratio of surface area to volume.", "Theirs is higher."],
    ],
    "D",
    "A small body has a great deal of surface for its mass, so it must burn more fuel to remain warm.",
    "Compare the ratios first, and then the loss of heat.",
  ),
  question(
    "ratio",
    6,
    "hard",
    "Scientists find that a type of cell always divides when it reaches a certain size. Which of the following claims best explains why this helps the cell?",
    [
      ["Two smaller cells have more total surface for the same total volume.", null],
      [
        "Two smaller cells have more total volume than the first cell did.",
        "The total volume is the same just after the cell divides.",
      ],
      [
        "Two smaller cells need no material from outside the cell at all.",
        "All cells need material from outside.",
      ],
      [
        "Two smaller cells have a lower ratio of surface area to volume.",
        "Each one has a higher ratio.",
      ],
    ],
    "D",
    "Dividing raises the ratio, so each new cell can feed itself more easily.",
    "What changes when a cell splits: the total volume or the total surface?",
  ),
  question(
    "ratio",
    5,
    "hard",
    "The side of a cube-shaped cell doubles. By what factors do its surface area and volume change?",
    [
      ["Surface × 2, and volume × 4", "Each of these is one power too low."],
      ["Surface × 4, and volume × 8", null],
      ["Surface × 8, and volume × 4", "This reverses the two."],
      [
        "Surface × 6, and volume × 3",
        "These come from the formulas’ numbers rather than from doubling.",
      ],
    ],
    "A",
    "Surface depends on the side squared (2² = 4), and volume depends on the side cubed (2³ = 8).",
    "Test this with sides of 1 and 2.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "whole-body",
    6,
    "medium",
    "Which statement correctly compares a mouse and an elephant?",
    [
      ["The elephant uses more energy in total, but each gram of mouse uses more.", null],
      [
        "The mouse uses more energy in total, and each gram of mouse uses more.",
        "The elephant is far larger, so its total is greater.",
      ],
      [
        "The elephant uses more energy in total, and each gram of elephant uses more.",
        "Each gram of a small animal uses more, because the animal loses heat faster.",
      ],
      [
        "Both use the same energy for each gram of body mass.",
        "The metabolic rate for each gram is higher in smaller animals.",
      ],
    ],
    "B",
    "A mouse has a high ratio of surface area to volume, so it loses heat quickly and must burn more food for each gram.",
    "Separate the total from the amount for each gram.",
    { bookOnly: true },
  ),
]);
