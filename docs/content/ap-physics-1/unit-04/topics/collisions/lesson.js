import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.4", {
  summary:
    "How elastic and inelastic collisions differ in the conservation of kinetic energy.",
  minutes: 8,
  learningGoals: ["4.4.A Describe whether an interaction is elastic or inelastic."],
  bigIdea:
    "Ask two questions about a collision. Is the total momentum the same? Always, if no outside force acts. Is the total kinetic energy the same? Only if the collision is elastic.",
  context:
    "You can find velocities with momentum alone. Energy tells you what kind of collision it was.",
  sections: [
    section(
      "kinds",
      "Elastic or not",
      [
        "In an elastic collision, the total kinetic energy is the same before and after. One object can lose kinetic energy to the other, but the sum does not change. Hard steel balls come close.",
        "In an inelastic collision, some kinetic energy turns into thermal energy, sound, or bent metal. If the objects stick together, the collision is perfectly inelastic, and the loss of kinetic energy is as large as it can be.",
        table(
          "Three kinds of collisions",
          ["Kind", "Total momentum", "Total kinetic energy", "What you see"],
          [
            ["Elastic", "Same", "Same", "They bounce apart"],
            ["Inelastic", "Same", "Less", "They bounce apart, more slowly"],
            ["Perfectly inelastic", "Same", "Least possible", "They stick together"],
          ],
        ),
        [
          "Momentum is not lost",
          "“They stuck together, so momentum was lost” is wrong. If no outside force acts, momentum is conserved in all three kinds. Only the kinetic energy tells them apart.",
        ],
      ],
      "Check the kinetic energy to name the collision.",
    ),
    section(
      "test",
      "Test a collision",
      [
        "Cart 1 has a mass of 2 kg and moves at +4 m/s. Cart 2 has a mass of 2 kg and is at rest. After the collision, cart 1 moves at +1 m/s and cart 2 at +3 m/s.",
        "Momentum: 8 before, and 2 + 6 = 8 after. Kinetic energy: 16 J before, and 1 + 9 = 10 J after. Six joules are gone, so the collision was inelastic.",
        "If the collision had been elastic, cart 1 would have stopped, and cart 2 would have moved at +4 m/s. Equal masses trade velocities.",
        sort(
          "Name the collision",
          "Two carts of 1 kg each. Cart A moves at 6 m/s toward cart B, which is at rest (K = 18 J).",
          ["Elastic", "Inelastic", "Impossible"],
          [
            [
              "A stops, and B moves at 6 m/s.",
              0,
              "The momentum is 6, and K = 18 J, as before.",
            ],
            [
              "Both move together at 3 m/s.",
              1,
              "The momentum is 6, but K = 9 J. This one is perfectly inelastic.",
            ],
            ["A moves at 1 m/s, and B at 5 m/s.", 1, "The momentum is 6, and K = 13 J."],
            [
              "A moves back at 2 m/s, and B moves forward at 8 m/s.",
              2,
              "The momentum is 6, but K = 34 J. There is no source for the additional energy.",
            ],
            ["Both move together at 6 m/s.", 2, "The momentum would double."],
          ],
        ),
      ],
      "Compute p first, and then K.",
    ),
    section(
      "steps",
      "Two laws, one at a time",
      [
        "A lump of clay hits a hanging block and sticks, and then the two swing up. During the hit, use momentum, because kinetic energy is not conserved. During the swing, use energy, because gravity is an external force and the momentum changes.",
        "Say that a 0.10 kg lump hits a 0.90 kg block at 20 m/s. The hit: 0.10(20) = 1.0v, so v = 2.0 m/s. The swing: ½v² = gh, so h = 4.0/20 = 0.20 m.",
        [
          "Do not jump over the crash with energy",
          "If you set ½(0.10)(20²) equal to mgh, you get 2.0 m, which is ten times too high. Most of the kinetic energy went into the clay and the block as heat.",
        ],
      ],
      "Momentum for the crash. Energy for the ride.",
    ),
  ],
  terms: {
    "Elastic collision":
      "A collision in which the total kinetic energy of the system stays the same.",
    "Inelastic collision":
      "A collision in which some of the total kinetic energy changes into other forms.",
    "Perfectly inelastic collision":
      "A collision after which the objects move together with one velocity.",
  },
  connections: [
    {
      type: "Same idea, new place",
      title: "Run it backward",
      body: "Two carts are held together with a squeezed spring between them, at rest. The spring is let go, and they fly apart.",
      transferQuestion:
        "What happens to the total momentum and to the total kinetic energy?",
      feedback:
        "The momentum stays at zero. The kinetic energy grows, because the energy of the spring turns into motion. It is like a perfectly inelastic collision in reverse.",
    },
  ],
  sourceIds: ["ced", "albert4", "princeton"],
});
