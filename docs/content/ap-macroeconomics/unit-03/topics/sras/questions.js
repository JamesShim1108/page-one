import { bank as build, question } from "../../../kit.js";

export const bank = build("3.3", [
  question(
    "slope",
    2,
    "easy",
    "Why does the short-run aggregate supply curve slope upward?",
    [
      [
        "Resources run out when the price level is high.",
        "This would limit output, not raise it.",
      ],
      ["Wages and some other costs do not adjust immediately.", null],
      ["The government sets output in the short run.", "Firms decide how much to make."],
      [
        "Buyers want more goods when the price level is high.",
        "They want less, and this concerns AD.",
      ],
    ],
    "A",
    "When prices rise and wages do not, each unit earns more, so firms make more.",
    "What remains fixed for a time when prices rise?",
  ),
  question(
    "shift",
    3,
    "easy",
    "The price of oil rises sharply. What happens to SRAS?",
    [
      [
        "It shifts right, because oil companies earn more.",
        "For most firms, oil is a cost.",
      ],
      [
        "It does not shift, because oil is only one good.",
        "Oil is an input for nearly every good.",
      ],
      [
        "It becomes vertical, because total output is fixed.",
        "The slope does not change.",
      ],
      ["It shifts left, because production costs more.", null],
    ],
    "B",
    "Higher input prices mean that firms offer less output at each price level.",
    "Is it now cheaper or more expensive to produce?",
  ),
  question(
    "tradeoff",
    2,
    "easy",
    "The economy moves up along SRAS. What happens to unemployment?",
    [
      ["It falls, because more output needs more workers.", null],
      [
        "It does not change, because SRAS has not shifted.",
        "Output changes along the curve, and so do jobs.",
      ],
      ["It falls to zero.", "Some unemployment always remains."],
      [
        "It rises, because prices are higher.",
        "Higher prices come with more output here.",
      ],
    ],
    "C",
    "Along SRAS, a higher price level corresponds to more output, and firms hire to produce it.",
    "What do firms need in order to produce more?",
  ),
  question(
    "shift",
    3,
    "medium",
    "Workers across the country expect high inflation next year and win large raises. What is the effect?",
    [
      [
        "AD shifts right, and SRAS stays.",
        "The question concerns what labor costs firms.",
      ],
      ["SRAS shifts right, and output rises.", "Labor has become more expensive."],
      ["SRAS shifts left, and prices rise.", null],
      [
        "LRAS shifts left, and capacity falls.",
        "The country’s resources have not changed.",
      ],
    ],
    "A",
    "Expected inflation raises wages, which are a cost for every firm.",
    "Who pays the raises?",
  ),
  question(
    "shift",
    1,
    "medium",
    "Which event moves the economy along SRAS and does not shift it?",
    [
      ["A cut in business taxes", "This lowers costs and shifts SRAS right."],
      ["A rise in productivity", "This lowers the cost of each unit."],
      ["A drought that ruins crops", "This raises costs and shifts SRAS left."],
      ["A rise in consumer confidence", null],
    ],
    "B",
    "People spend more, so AD shifts right, and the economy moves up along SRAS.",
    "Which one is about buyers?",
  ),
  question(
    "slope",
    3,
    "medium",
    "All prices rise by 6%, and all wages rise by 6% at the same time. What do firms do?",
    [
      [
        "They produce more, because prices are higher.",
        "Costs are higher by the same share.",
      ],
      ["They produce the same amount as before.", null],
      ["They hire more workers and cut prices.", "They have no reason to do either."],
      [
        "They produce less, because wages are higher.",
        "Prices are higher by the same share.",
      ],
    ],
    "A",
    "Output rises only when prices move ahead of costs. If both rise together, profit in real terms is the same.",
    "Has the gain on each unit changed in real terms?",
  ),
  question(
    "tradeoff",
    2,
    "medium",
    "A government raises spending to lower unemployment. According to the SRAS curve, what is the cost in the short run?",
    [
      ["Lower output", "Output rises."],
      ["Higher wages at once", "In the short run, wages are sticky."],
      ["A higher price level", null],
      ["A smaller labor force", "Nothing pushes people out of the labor force."],
    ],
    "B",
    "AD shifts right, and the economy moves up along SRAS, with fewer people unemployed and higher prices.",
    "What else changes as you move up the curve?",
  ),
  question(
    "shift",
    3,
    "hard",
    "In one year, the price level rises and real GDP falls. A senator says, “Demand must have increased.” What does the model indicate?",
    [
      ["He is incorrect, because a rise in AD would have raised output as well.", null],
      [
        "He is correct, because AD and SRAS always shift together.",
        "Each curve has its own causes.",
      ],
      [
        "He is incorrect, because prices can never rise when output falls.",
        "They do after a negative supply shock.",
      ],
      [
        "He is correct, because prices rise only when AD increases.",
        "A shift of SRAS can also raise prices.",
      ],
    ],
    "D",
    "Higher prices with lower output mean that SRAS shifted left.",
    "In which direction does each curve move output?",
  ),
]);
