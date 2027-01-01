import { bank as build, question, stimulus, table } from "../../../kit.js";

const woods = stimulus(
  table(
    "Two pine forests in the same dry summer (made up for practice)",
    [
      "Forest",
      "Prescribed burns in the past 30 years",
      "Dead wood (tons/ha)",
      "Large trees killed by a wildfire",
    ],
    [
      ["North", "5", "12", "8%"],
      ["South", "0", "64", "81%"],
    ],
  ),
);

export const bank = build("5.17", [
  question(
    "wood",
    1,
    "easy",
    "What is reforestation?",
    [
      ["Cutting all of the trees in an area", "This is clearcutting."],
      ["Planting trees where a forest was removed", null],
      ["Turning a forest into farmland", "This is one form of deforestation."],
      ["Setting a controlled fire", "This is a prescribed burn."],
    ],
    "A",
    "The prefix “re-” means again. New trees hold the soil and store carbon.",
    "What does “re-” mean?",
  ),
  question(
    "wood",
    1,
    "easy",
    "Which consumer action would help reduce deforestation?",
    [
      [
        "Buying furniture made from old rainforest trees",
        "This would support more cutting.",
      ],
      [
        "Printing a new copy of a book that he or she already owns",
        "This uses more paper.",
      ],
      ["Throwing away used lumber", "Reusing it would save trees."],
      ["Buying wood from forests that are managed sustainably", null],
    ],
    "C",
    "Buyers can reward companies that replant and that cut with care. Reusing wood helps as well.",
    "How could your money reward careful forestry?",
  ),
  question(
    "fire",
    1,
    "medium",
    "What is the primary purpose of a prescribed burn?",
    [
      ["To make later wildfires less severe", null],
      ["To clear land for a parking lot", "The forest is meant to stay a forest."],
      [
        "To kill all of the trees in a forest at once",
        "The fire is kept small so that large trees survive.",
      ],
      ["To warm the soil for farming", "The land is not farmed."],
    ],
    "B",
    "Dead wood and brush are fuel. Burning them on a cool day leaves less for a hot one.",
    "What is the fuel for a large fire?",
  ),
  question(
    "fire",
    1,
    "medium",
    "Why can putting out every small fire make a forest more dangerous?",
    [
      ["Trees forget how to survive a fire over time.", "Trees do not learn or forget."],
      ["Water from the fire trucks drowns the roots.", "This is not a common effect."],
      ["Dead wood builds up and feeds a much larger fire.", null],
      [
        "Small fires attract larger ones from far away.",
        "Fires do not work in this way.",
      ],
    ],
    "A",
    "Small fires used to clear the forest floor every few years. Without them, fuel collects for decades.",
    "What does a small fire remove?",
  ),
  question(
    "pests",
    1,
    "medium",
    "A forest has a few trees with bark beetles. Which step fits sustainable forestry best?",
    [
      [
        "Clearcut the entire forest",
        "This would harm the forest far more than the beetles have.",
      ],
      [
        "Spray every tree from the air each week",
        "This would kill many other species and select for resistance.",
      ],
      ["Do nothing until all of the trees are dead", "Early action can stop the spread."],
      ["Remove the infected trees", null],
    ],
    "A",
    "Taking out the affected trees slows the spread. This is one part of IPM in forests.",
    "How could you stop beetles from moving to the next tree?",
  ),
  question(
    "fire",
    5,
    "medium",
    "Which of the following conclusions do the data support?",
    [
      [
        "Prescribed burns increased the amount of dead wood.",
        "The burned forest had 12 tons per hectare, and the other had 64.",
      ],
      ["The burned forest had less fuel and lost fewer trees.", null],
      [
        "The wildfire was worse in the North, where people had burned the forest.",
        "It killed 8% of the large trees there and 81% in the South.",
      ],
      ["Fire had no effect on either forest.", "Both lost some trees."],
    ],
    "A",
    "The North had five burns, 12 tons of dead wood per hectare, and a loss of 8%. The South had none, 64 tons, and a loss of 81%.",
    "Compare the two rows.",
    woods,
  ),
  question(
    "fire",
    7,
    "hard",
    "A resident says, “A prescribed burn is dangerous, so we should never use one.” Which reply is supported best by the data?",
    [
      [
        "No fire that is set on purpose can ever get out of control.",
        "Some have, and the data do not show this.",
      ],
      [
        "The North had no wildfire that summer, so nothing can be learned from it.",
        "It had one, and it lost 8% of its large trees.",
      ],
      ["Without burns, the South lost ten times as large a share of its trees.", null],
      ["Prescribed burns cost less than fire trucks.", "The table has no data on cost."],
    ],
    "A",
    "81% ÷ 8% is about 10. A small, planned risk lowered a much larger one.",
    "Use a comparison between the two forests.",
    woods,
  ),
  question(
    "wood",
    1,
    "medium",
    "What is one advantage of selective cutting over clearcutting?",
    [
      ["It keeps trees that hold the soil.", null],
      ["It removes all of the shade from the streams.", "Most of the shade stays."],
      ["It needs no workers.", "Workers must choose and cut each tree."],
      [
        "It is faster and cheaper for the company.",
        "Clearcutting is faster and cheaper.",
      ],
    ],
    "D",
    "The trees that remain go on protecting soil, water, and habitat. The method costs more.",
    "What do the trees that are left still do?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "pests",
    7,
    "medium",
    "Bark beetles appear in a large forest. Why do foresters usually not spray the whole forest with insecticide?",
    [
      ["Beetles improve the health of most trees.", "Bark beetles kill trees."],
      [
        "Removing infected trees spreads the beetles faster.",
        "Removing infected trees helps to stop the spread.",
      ],
      ["It is not practical, and it would kill many other species.", null],
      [
        "Insecticides have no effect on beetles.",
        "They can kill beetles. The problem is the size of the area and the harm to other species.",
      ],
    ],
    "D",
    "Foresters remove infected trees and use IPM, which limits the harm to the rest of the forest.",
    "Think about everything else that lives in the forest.",
    { bookOnly: true },
  ),
]);
