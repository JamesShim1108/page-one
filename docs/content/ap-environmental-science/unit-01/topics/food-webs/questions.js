import { bank as build, question, stimulus, table } from "../../../kit.js";

const web = stimulus(
  table(
    "Who eats whom in a small pond",
    ["Animal", "Eats"],
    [
      ["Tadpoles", "Algae"],
      ["Snails", "Algae"],
      ["Minnows", "Tadpoles"],
      ["Turtles", "Snails and minnows"],
      ["Herons", "Minnows"],
    ],
  ),
);

export const bank = build("1.11", [
  question(
    "chains-and-webs",
    2,
    "easy",
    "In a food web, an arrow points from clover to a rabbit. What does it show?",
    [
      ["Energy moves from the clover to the rabbit.", null],
      [
        "The clover eats the rabbit.",
        "The arrow points toward the organism that is eating.",
      ],
      ["Energy moves from the rabbit to the clover.", "This reverses the arrow."],
      [
        "The rabbit helps the clover to grow.",
        "The arrow shows feeding rather than a benefit.",
      ],
    ],
    "C",
    "Arrows show the direction of energy flow, from food to feeder.",
    "Do not read the arrow as “eats.” Read it as “is eaten by.”",
  ),
  question(
    "feedback-loops",
    1,
    "easy",
    "Which is an example of a negative feedback loop?",
    [
      [
        "Erosion removes soil, plants die, and more soil erodes.",
        "The change increases itself, so this is positive feedback.",
      ],
      [
        "Fire dries out a forest, and drier trees burn more easily.",
        "The change increases itself, so this is positive feedback as well.",
      ],
      ["Mice increase, owls increase, and then mice decrease.", null],
      [
        "An oil spill kills birds, and people clean the beach.",
        "This is a disaster and a response, not a feedback loop within the ecosystem.",
      ],
    ],
    "A",
    "The increase in mice leads to more owls, which brings the number of mice back down.",
    "Negative feedback works against the original change.",
  ),
  question(
    "ripple-effects",
    2,
    "medium",
    "If a disease kills most of the minnows, which change is most likely to happen first?",
    [
      [
        "Algae increase, because tadpoles have fewer competitors.",
        "Tadpoles would increase, and they would eat more algae.",
      ],
      [
        "Snails increase, because turtles have more minnows to eat.",
        "Turtles would have fewer minnows and would eat more snails.",
      ],
      [
        "Herons increase, because they have less competition from turtles.",
        "Herons lose their only food in this web.",
      ],
      ["Tadpoles increase, because fewer of them are eaten.", null],
    ],
    "C",
    "Minnows are the only animals here that eat tadpoles, so losing minnows lets tadpoles increase.",
    "Look first at the direct links: what the lost species ate, and what ate it.",
    web,
  ),
  question(
    "ripple-effects",
    2,
    "medium",
    "After the minnows die, which animal is most at risk, based on the table?",
    [
      ["Turtles", "Turtles can switch to eating more snails."],
      ["Herons", null],
      ["Tadpoles", "Tadpoles benefit, because their predator is gone."],
      ["Snails", "Snails do not depend on minnows for food."],
    ],
    "A",
    "Herons eat only minnows here. Turtles also have snails.",
    "An animal with only one food source is affected most when that source disappears.",
    web,
  ),
  question(
    "ripple-effects",
    1,
    "medium",
    "Wolves were returned to an area where elk had been eating most of the young willow trees. Which sequence describes a trophic cascade?",
    [
      ["Wolves eat elk → fewer elk eat willows → willows increase", null],
      [
        "Wolves eat willows → elk have less food → elk decrease",
        "Wolves do not eat willows.",
      ],
      [
        "Wolves eat elk → more elk are born → willows decrease",
        "Predation would lower the number of elk or keep them away.",
      ],
      [
        "Wolves compete with elk for willows → both decrease",
        "Wolves are predators of elk rather than competitors.",
      ],
    ],
    "C",
    "The effect passes down two levels: predators reduce herbivores, and producers recover.",
    "Check that each arrow is a real feeding link and that the direction of change makes sense.",
  ),
  question(
    "chains-and-webs",
    1,
    "medium",
    "Which of the following statements explains why a food web with many links is often more stable than one with few?",
    [
      [
        "Energy is recycled in a web with many links.",
        "Energy flows one way in any food web.",
      ],
      [
        "No species can go extinct if there are enough links.",
        "Extinction is still possible.",
      ],
      ["Consumers can switch to other foods if one becomes scarce.", null],
      [
        "There are no top predators in food webs that have many links.",
        "Complex webs often have several top predators.",
      ],
    ],
    "B",
    "Alternative foods soften the effect of losing any one species.",
    "Stable means less easily disrupted. It does not mean that nothing can be lost.",
  ),
  question(
    "feedback-loops",
    1,
    "hard",
    "As Arctic tundra warms, permafrost thaws and releases methane, a greenhouse gas that causes more warming. Which of the following statements is correct?",
    [
      [
        "This is negative feedback, because it harms the environment.",
        "“Negative” describes a change that is reduced, not a change that is bad.",
      ],
      [
        "This is negative feedback, because the area of permafrost shrinks.",
        "What matters is whether the warming itself is reduced or increased.",
      ],
      [
        "This is not feedback, because methane is not alive.",
        "Feedback loops can include nonliving parts.",
      ],
      ["This is positive feedback, because warming leads to more warming.", null],
    ],
    "A",
    "The result adds to the original change, so the loop is positive.",
    "Judge the loop by its effect on the first change rather than by whether it is good or bad.",
  ),
  question(
    "ripple-effects",
    7,
    "hard",
    "Urchins are destroying a kelp forest. Which solution is best supported by the idea of a trophic cascade, and what is a reasonable drawback?",
    [
      [
        "Add more urchins, but they may be costly to raise.",
        "More urchins would eat more kelp.",
      ],
      ["Protect sea otters, but they may also eat shellfish that people harvest.", null],
      [
        "Remove the fish that live in the kelp, but fishing may decrease.",
        "The fish are not the cause of the problem.",
      ],
      [
        "Add fertilizer to the water, but it would have no effect on algae.",
        "Fertilizer does affect algae and would not control the urchins.",
      ],
    ],
    "D",
    "Otters eat urchins, so more otters means fewer urchins and more kelp. Otters also eat clams and crabs, which can affect fisheries.",
    "A complete answer has a solution that fits the cause and an honest cost.",
  ),
]);
