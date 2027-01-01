import { bank as build, question, stimulus, table } from "../../../kit.js";

export const bank = build("4.4", [
  question(
    "kinds",
    3,
    "easy",
    "Two carts collide on a smooth track and stick together. Which totals are the same before and after?",
    [
      [
        "Momentum and kinetic energy",
        "Some kinetic energy turns into other forms when objects stick.",
      ],
      ["Momentum only", null],
      [
        "Neither momentum nor kinetic energy",
        "No outside force acts, so the total momentum cannot change.",
      ],
      ["Kinetic energy only", "The kinetic energy falls. The momentum remains the same."],
    ],
    "A",
    "This collision is perfectly inelastic. Momentum is conserved, and kinetic energy is not.",
    "Does an outside force act? Do the carts bounce?",
  ),
  question(
    "test",
    2,
    "medium",
    "A 1 kg cart at 6 m/s hits a 2 kg cart at rest, and they stick together. How much kinetic energy changes into other forms?",
    [
      ["6 J", "This is the kinetic energy that is left."],
      ["0 J", "The carts stick, so the collision is inelastic."],
      ["18 J", "This is all of the kinetic energy. The carts still move afterward."],
      ["12 J", null],
    ],
    "B",
    "v = 6/3 = 2 m/s. Before: ½(1)(36) = 18 J. After: ½(3)(4) = 6 J. The difference is 12 J.",
    "Find the common speed with momentum first.",
  ),
  question(
    "test",
    3,
    "medium",
    "A 2 kg ball at 3 m/s hits a 2 kg ball at rest. Afterward the first ball is at rest, and the second moves at 3 m/s. What type of collision was it?",
    [
      ["Elastic, because the total kinetic energy did not change", null],
      [
        "Perfectly inelastic, because one ball stopped",
        "In that case the two would move together.",
      ],
      [
        "Impossible, because the first ball cannot stop",
        "Equal masses can trade velocities.",
      ],
      [
        "Inelastic, because the first ball lost all of its energy",
        "Consider the total. The second ball has all of that energy.",
      ],
    ],
    "D",
    "Before and after, K = 9 J. One ball gave all of its kinetic energy to the other.",
    "Add the kinetic energies of both balls, before and after.",
  ),
  question(
    "steps",
    3,
    "medium",
    "A bullet hits a wooden block that hangs from a cord, and it remains inside. Then the block swings up. Which law connects the speed of the bullet with the speed of the block just after the hit?",
    [
      [
        "Conservation of kinetic energy",
        "Much of the kinetic energy turns into heat inside the wood.",
      ],
      [
        "Conservation of mechanical energy for the bullet and the block",
        "This applies to the swing that follows, not to the collision.",
      ],
      ["Conservation of momentum for the bullet and the block", null],
      [
        "The work–energy theorem with gravity",
        "Gravity does almost no work during the short hit.",
      ],
    ],
    "A",
    "The hit is perfectly inelastic and very short. Momentum is conserved, and kinetic energy is not.",
    "Do the bullet and the block stick together?",
  ),
  question(
    "test",
    2,
    "medium",
    "What do the data demonstrate about the collision?",
    [
      [
        "Momentum is not conserved, and the collision is inelastic.",
        "Before: 0.12. After: −0.04 + 0.16 = 0.12.",
      ],
      [
        "Momentum is conserved, and the collision is inelastic.",
        "The first part is correct. Work out the kinetic energies: 0.036 J before.",
      ],
      [
        "Momentum is not conserved, and the collision is elastic.",
        "Put the minus sign in for glider 1.",
      ],
      ["Momentum is conserved, and the collision is elastic.", null],
    ],
    "C",
    "p is 0.12 kg·m/s before and after. K is 0.036 J before, and 0.004 + 0.032 = 0.036 J after.",
    "Calculate p with signs, and then K without them.",
    stimulus(
      table(
        "Two gliders on an air track (right is positive)",
        ["Glider", "Mass (kg)", "Velocity before (m/s)", "Velocity after (m/s)"],
        [
          ["1", "0.20", "+0.60", "−0.20"],
          ["2", "0.40", "0", "+0.40"],
        ],
      ),
    ),
  ),
  question(
    "kinds",
    3,
    "medium",
    "In an elastic collision between two balls, which of the following statements is always true?",
    [
      [
        "Each ball keeps its own kinetic energy.",
        "Only the total remains the same. Energy can pass from one to the other.",
      ],
      ["The total kinetic energy of the two balls remains the same.", null],
      [
        "The balls stop moving after the collision.",
        "Then the kinetic energy would be gone.",
      ],
      ["Each ball keeps its own momentum.", "The balls exert impulses on each other."],
    ],
    "A",
    "This is the definition of an elastic collision. Each ball’s share can change.",
    "Is the statement about one ball or about the total?",
  ),
  question(
    "kinds",
    3,
    "easy",
    "What happens to the “missing” kinetic energy when two cars collide and crumple?",
    [
      ["Into the momentum of the cars", "Momentum is not a form of energy."],
      ["It is destroyed in the crash.", "Energy is never destroyed."],
      ["Into thermal energy, sound, and bent metal", null],
      ["Into gravitational potential energy", "The cars do not rise."],
    ],
    "D",
    "Nonconservative forces turn part of the kinetic energy into other forms.",
    "What would you hear, see, and feel after the crash?",
  ),
  question(
    "steps",
    2,
    "hard",
    "A 1 kg lump of clay slides at 8 m/s on smooth ice, hits a 3 kg block at rest, and sticks to it. The two then slide up a smooth ramp. How high do they rise?",
    [
      ["0.20 m", null],
      [
        "0.80 m",
        "This sets all the first kinetic energy, 32 J, equal to the energy at the top.",
      ],
      ["0.10 m", "This omits the square on the speed."],
      ["3.2 m", "This uses the clay’s first speed, as if nothing were lost in the hit."],
    ],
    "D",
    "The hit: 8 = 4v, so v = 2 m/s. The ramp: h = v²/(2g) = 4/20 = 0.20 m.",
    "Use momentum for the hit, and energy only after it.",
  ),
]);
