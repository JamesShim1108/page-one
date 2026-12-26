import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary: "Mass times velocity. One simple product that makes crashes easy.",
  minutes: 5,
  learningGoals: ["4.1.A Describe the linear momentum of an object or system."],
  bigIdea: "p = mv. Momentum is a vector, so its sign matters as much as its size.",
  context:
    "In a crash, forces are huge, brief, and hard to measure. Momentum lets you compare before and after without them.",
  sections: [
    section(
      "define",
      "How hard is it to stop?",
      [
        "Momentum is mass times velocity: p = mv. Its unit is kg·m/s. A slow truck and a fast baseball can have the same momentum.",
        "Momentum points the way the velocity points. A 2 kg cart at −3 m/s has a momentum of −6 kg·m/s.",
        "The momentum of a system is the vector sum of the momenta of its parts. Two equal carts that move toward each other at the same speed have a total momentum of zero, although both are moving.",
        table(
          "Momentum and kinetic energy",
          ["Compare", "Momentum", "Kinetic energy"],
          [
            ["Formula", "mv", "½mv²"],
            ["Kind", "Vector, with a sign", "Scalar, never negative"],
            ["Speed doubles", "2 times", "4 times"],
            [
              "Two equal carts that approach at the same speed",
              "Total is zero",
              "Total is 2K",
            ],
          ],
        ),
        sort(
          "Equal, larger, or smaller?",
          "Compare the size of each momentum with that of a 1,000 kg car at 10 m/s.",
          ["Larger", "Equal", "Smaller"],
          [
            ["A 2,000 kg van at 5 m/s", 1, "2,000 × 5 = 10,000 kg·m/s."],
            ["The same car at 12 m/s", 0, "12,000 kg·m/s."],
            ["A 100 kg motorcycle at 50 m/s", 2, "5,000 kg·m/s."],
            [
              "The same car at 10 m/s in the opposite direction",
              1,
              "The direction is different, and the size is the same.",
            ],
          ],
        ),
      ],
      "p = mv, with a sign.",
    ),
    section(
      "models",
      "Collisions and explosions",
      [
        "In a collision, two objects push on each other for a short time, and those internal forces are much larger than any outside force. In an explosion, internal forces push the parts of a system away from each other. A person who jumps off a skateboard is an explosion in this sense.",
        "In both cases, you look at two moments only: just before and just after. What happens in between can be as messy as it likes.",
      ],
      "Compare just before with just after.",
    ),
  ],
  terms: {
    Momentum:
      "The product of an object’s mass and velocity. It is a vector, measured in kg·m/s.",
    Collision:
      "A short interaction in which the forces between the objects are much larger than any outside force.",
    Explosion:
      "An interaction in which internal forces push the parts of a system apart.",
  },
  connections: [
    {
      type: "Compare",
      title: "Same momentum, different energy",
      body: "A truck and a bullet have the same momentum.",
      transferQuestion: "Which one has more kinetic energy?",
      feedback:
        "The bullet. K = p²/(2m), so with the same momentum, the smaller mass has more kinetic energy.",
    },
  ],
  sourceIds: ["ced", "albert4", "princeton"],
});
