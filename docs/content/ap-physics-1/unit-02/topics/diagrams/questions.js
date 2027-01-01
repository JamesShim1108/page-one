import { bank as build, question, stimulus, forces } from "../../../kit.js";

export const bank = build("2.2", [
  question(
    "forces",
    3,
    "easy",
    "A ball is moving up through the air after it has left a student’s hand. Air resistance is negligible. Which forces act on the ball?",
    [
      [
        "Gravity and the force of the throw",
        "The hand no longer touches the ball, so it exerts no force.",
      ],
      ["Gravity only", null],
      [
        "No force, until the ball starts to fall",
        "Gravity acts on the way up as well. It is what slows the ball down.",
      ],
      ["The force of the throw only", "The throw is over, and Earth still pulls."],
    ],
    "D",
    "The only object that still acts on the ball is Earth.",
    "For each force, name the object that exerts it.",
  ),
  question(
    "draw",
    3,
    "easy",
    "What does the free-body diagram of a lamp that hangs at rest from a cord show?",
    [
      [
        "Gravity down, and the lamp’s pull on the cord",
        "That second force acts on the cord, not on the lamp.",
      ],
      ["Only gravity down", "Then the lamp would fall."],
      [
        "Gravity down, a normal force up, and tension up",
        "The lamp touches only the cord, so there is no normal force.",
      ],
      ["Gravity down, and tension up", null],
    ],
    "A",
    "Two objects act on the lamp: Earth and the cord. The arrows have the same length, because the lamp is at rest.",
    "What touches the lamp?",
  ),
  question(
    "ramp",
    2,
    "medium",
    "A box with a weight of 80 N rests on a ramp that makes a 30° angle with the ground. What is the component of the weight along the ramp?",
    [
      ["40 N", null],
      ["80 N", "This is the full weight, which points straight down."],
      ["46 N", "This is 80 tan 30°."],
      ["69 N", "This is 80 cos 30°, the part into the ramp."],
    ],
    "B",
    "The part along the ramp is mg sin θ = 80 sin 30° = 40 N.",
    "On a flat surface the part along it would be zero. Which function gives zero at 0°?",
  ),
  question(
    "draw",
    1,
    "medium",
    "The diagram shows all the forces on a crate that is on a level floor. Which motion fits the diagram?",
    [
      [
        "The crate speeds up to the right.",
        "Then the push would have to be longer than friction.",
      ],
      [
        "The crate slows down as it moves to the right.",
        "Then friction would have to be longer than the push.",
      ],
      ["The crate moves right at a constant speed.", null],
      [
        "The crate rises from the floor.",
        "Then the normal force would have to be longer than gravity.",
      ],
    ],
    "D",
    "All the forces balance, so the velocity is constant. The crate could also be at rest.",
    "Compare the lengths of the opposite arrows.",
    stimulus(
      forces(
        "Forces on a crate",
        "A dot with four arrows. The normal force up and gravity down have the same length. A push to the right and friction to the left have the same length.",
        [
          ["F_N", 90, 2.6],
          ["F_g", 270, 2.6],
          ["push", 0, 2.6],
          ["F_f", 180, 2.6],
        ],
      ),
    ),
  ),
  question(
    "forces",
    3,
    "medium",
    "On the microscopic level, what are contact forces such as the normal force and friction?",
    [
      [
        "Gravitational forces between the atoms of the two surfaces",
        "Gravity between atoms is far too weak to matter.",
      ],
      [
        "Forces that act without any interaction between particles",
        "Every force comes from an interaction.",
      ],
      [
        "Magnetic forces that act only between metals",
        "Wood and rubber exert contact forces as well.",
      ],
      ["Electric forces between the atoms of the two surfaces", null],
    ],
    "A",
    "When surfaces touch, the electric forces between their atoms add up to the forces that we notice.",
    "Which basic force acts between charged particles in atoms?",
  ),
  question(
    "ramp",
    3,
    "easy",
    "A block slides down a ramp with friction. In which direction does the normal force on the block point?",
    [
      ["Straight up, opposite to gravity", "That holds only on a level surface."],
      ["At a right angle to the ramp, away from it", null],
      [
        "Down along the ramp, with the motion",
        "No contact force pushes the block down the ramp.",
      ],
      ["Up along the ramp, against the motion", "This is the direction of friction."],
    ],
    "A",
    "“Normal” means perpendicular. The surface can push only away from itself.",
    "What does the word normal mean in geometry?",
  ),
  question(
    "draw",
    3,
    "medium",
    "A student draws the free-body diagram of a box on a ramp with these arrows: F_g, F_N, F_f, mg sin θ, and mg cos θ. What should she change?",
    [
      ["Add an arrow for the motion down the ramp.", "Motion is not a force."],
      [
        "Remove F_N, because it is part of mg cos θ.",
        "The normal force is a force of its own, from the ramp.",
      ],
      ["Remove mg sin θ and mg cos θ, because they are parts of F_g.", null],
      [
        "Remove F_g, because its parts are already there.",
        "Keep the real force, and take out its parts.",
      ],
    ],
    "B",
    "A free-body diagram shows each force once. The components belong in the equations or in a separate sketch.",
    "Which arrows count the same force twice?",
  ),
  question(
    "draw",
    2,
    "hard",
    "A child pulls a 4 kg wagon on level ground with a force of 20 N at 60° above the horizontal. How large is the vertical component of the pull, and what does it do to the normal force?",
    [
      ["17 N, and it makes the normal force smaller", null],
      [
        "17 N, and it makes the normal force larger",
        "The size is correct. An upward pull takes over some of the floor’s job.",
      ],
      [
        "10 N, and it makes the normal force smaller",
        "The effect is correct, but 20 cos 60° = 10 N is the horizontal part.",
      ],
      [
        "10 N, and it makes the normal force larger",
        "10 N is the horizontal part, and an upward pull makes the normal force smaller.",
      ],
    ],
    "C",
    "20 sin 60° = 17 N up. The ground now needs to push with only 40 − 17 = 23 N.",
    "Which side of the triangle is across from the 60° angle?",
  ),
]);
