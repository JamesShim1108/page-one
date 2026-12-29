import { bank as build, question } from "../../../kit.js";

export const bank = build("2.1", [
  question(
    "boundary",
    3,
    "easy",
    "The system is a boat together with the sailor who stands on it. Which force is internal?",
    [
      ["The push of the water on the boat", "The water is outside the system."],
      ["The push of the sailor’s feet on the deck", null],
      ["The push of the wind on the sail", "The wind is outside the system."],
      ["The pull of Earth on the sailor", "Earth is outside the system."],
    ],
    "A",
    "The sailor and the deck are both inside the boundary, so the force between them is internal.",
    "Are both of the objects in the interaction inside the boundary?",
  ),
  question(
    "center",
    2,
    "easy",
    "A 2 kg mass is at x = 0, and a 6 kg mass is at x = 8 m. Where is the center of mass?",
    [
      ["2 m", "This is too close to the smaller mass. The heavier one counts for more."],
      ["4 m", "This is the midpoint, which is right only for equal masses."],
      [
        "8 m",
        "The smaller mass still counts, so the center of mass is not at the larger one.",
      ],
      ["6 m", null],
    ],
    "B",
    "x_cm = (2 · 0 + 6 · 8)/(2 + 6) = 48/8 = 6 m.",
    "Weight each position by its mass.",
  ),
  question(
    "moves",
    3,
    "medium",
    "A firework shell flies along an arc and explodes in midair. Ignore air resistance. What does the center of mass of all the pieces do right after the explosion?",
    [
      ["It keeps following the same arc as before.", null],
      [
        "It moves faster than before, because of the energy of the explosion.",
        "The pieces gain speed, but the forces of the explosion are internal.",
      ],
      [
        "It moves toward the largest piece.",
        "The pieces move, but their average position is not pulled toward one of them.",
      ],
      [
        "It stops in the air and then falls straight down.",
        "Nothing outside the shell stops it.",
      ],
    ],
    "D",
    "The forces of the explosion are internal, so gravity is still the only external force.",
    "Are the forces of the explosion internal or external?",
  ),
  question(
    "center",
    3,
    "easy",
    "Where is the center of mass of a hollow rubber ring with the same thickness all around?",
    [
      [
        "At the lowest point of the ring",
        "The mass is spread evenly around, so no point of the ring is special.",
      ],
      ["On the inner edge of the ring", "The lines of symmetry do not meet there."],
      ["At the center of the hole", null],
      ["At any point of the rubber", "A body has only one center of mass."],
    ],
    "D",
    "Every line of symmetry of the ring passes through the middle of the hole. A center of mass does not have to be inside the material.",
    "Where do the lines of symmetry cross?",
  ),
  question(
    "boundary",
    3,
    "medium",
    "A tugboat pulls a barge. You want to know only the acceleration of the two together, and you know the push of the water on each. Which system makes this easiest?",
    [
      ["The tugboat alone", "Then you also need to know the tension in the rope."],
      ["The barge alone", "Then you also need to know the tension in the rope."],
      ["The rope alone", "The rope tells you nothing about the push of the water."],
      ["The tugboat and the barge together", null],
    ],
    "B",
    "With both in one system, the pull of the rope is internal and drops out.",
    "Which choice makes the unknown force internal?",
  ),
  question(
    "moves",
    3,
    "medium",
    "Two skaters stand still on smooth ice and push off from each other. One has twice the mass of the other. Where is their center of mass 3 seconds later?",
    [
      [
        "Closer to where the lighter skater is heading",
        "The lighter skater moves faster, but the average position stays put.",
      ],
      ["In the same place as before the push", null],
      [
        "Halfway between the two skaters",
        "The midpoint is the center of mass only for equal masses.",
      ],
      [
        "Closer to where the heavier skater is heading",
        "The heavier skater moves more slowly, and the two effects cancel.",
      ],
    ],
    "A",
    "There is no external horizontal force, so a center of mass at rest stays at rest.",
    "Is there any external horizontal force?",
  ),
  question(
    "center",
    2,
    "medium",
    "Three small balls have the masses 1 kg, 2 kg, and 3 kg. They sit at the points (0, 0), (6, 0), and (0, 4), in meters. Where is the center of mass?",
    [
      ["(2, 1.33)", "This is the average of the points, without the masses."],
      [
        "(12, 12)",
        "These are the sums of mass times position. Divide them by the total mass.",
      ],
      ["(2, 2)", null],
      [
        "(3, 2)",
        "This leaves out the ball at the origin, or treats the masses as equal.",
      ],
    ],
    "D",
    "x = (0 + 12 + 0)/6 = 2 m, and y = (0 + 0 + 12)/6 = 2 m.",
    "Do the x-values and the y-values one at a time.",
  ),
  question(
    "center",
    2,
    "hard",
    "A 60 kg person stands at one end of a uniform plank that is 4 m long and has a mass of 20 kg. How far from the person is the center of mass of the person and the plank together?",
    [
      ["0.5 m", null],
      ["2.0 m", "This is the center of the plank alone."],
      ["1.5 m", "This measures from the middle of the plank, not from the person."],
      [
        "1.0 m",
        "This puts the 20 kg at the far end. The plank’s mass is centered at its middle.",
      ],
    ],
    "D",
    "The plank acts like 20 kg at 2 m from the person. x_cm = (60 · 0 + 20 · 2)/80 = 0.5 m.",
    "Where is the center of mass of the plank by itself?",
  ),
]);
