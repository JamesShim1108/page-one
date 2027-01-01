import { bank as build, question } from "../../../kit.js";

export const bank = build("6.6", [
  question(
    "circle",
    3,
    "easy",
    "A satellite moves in a circular orbit. Which of the following quantities changes as it moves around the planet?",
    [
      ["Its kinetic energy", "The speed is constant in a circular orbit."],
      ["The direction of its velocity", null],
      [
        "Its angular momentum about the planet",
        "Gravity has no torque about the planet.",
      ],
      [
        "The potential energy of the satellite and the planet",
        "The distance is constant.",
      ],
    ],
    "A",
    "The speed and the distance remain the same. The velocity keeps turning toward the planet.",
    "Which one is not just a number?",
  ),
  question(
    "ellipse",
    3,
    "easy",
    "A comet moves toward the Sun along its elliptical orbit. What happens to its kinetic energy and to the potential energy of the comet and the Sun?",
    [
      ["Both grow as the comet comes closer.", "The total must remain the same."],
      [
        "The kinetic energy falls, and the potential energy grows.",
        "This occurs on the way out.",
      ],
      [
        "Neither changes, because the orbit is closed.",
        "That is true only for a circular orbit.",
      ],
      ["The kinetic energy grows, and the potential energy falls.", null],
    ],
    "B",
    "The distance shrinks, so U becomes more negative. The total remains constant, so K grows.",
    "Does the comet speed up or slow down as it falls toward the Sun?",
  ),
  question(
    "ellipse",
    2,
    "medium",
    "At its closest point, a satellite is 8,000 km from Earth’s center and moves at 9 km/s. At its farthest point it is 24,000 km from the center. How fast is it there?",
    [
      ["3 km/s", null],
      ["9 km/s", "Only a circular orbit has the same speed everywhere."],
      ["1 km/s", "The ratio of the distances is not squared."],
      ["27 km/s", "The satellite is slower when it is farther away."],
    ],
    "D",
    "r₁v₁ = r₂v₂, so v₂ = 9(8,000/24,000) = 3 km/s.",
    "The angular momentum is the same at both points.",
  ),
  question(
    "ellipse",
    3,
    "medium",
    "Why is the angular momentum of a satellite about its planet constant, even in an elliptical orbit?",
    [
      ["Its speed is the same at every point.", "The speed changes along an ellipse."],
      [
        "Its distance from the planet does not change.",
        "The distance changes along an ellipse.",
      ],
      ["Gravity points at the planet, so it has no torque about it.", null],
      ["No force acts on it once it is in orbit.", "Gravity acts all the time."],
    ],
    "D",
    "The force lies along the line to the planet, so sin θ = 0, and the torque is zero.",
    "What would it take to change the angular momentum?",
  ),
  question(
    "escape",
    3,
    "medium",
    "What is the total mechanical energy of a planet and an object that moves away at exactly the escape velocity?",
    [
      [
        "It is negative, because gravity attracts the object.",
        "A negative total means that the object is bound and comes back.",
      ],
      [
        "It is positive, because the object is moving.",
        "Then it would still have some speed at an infinite distance.",
      ],
      [
        "It grows as the object moves away.",
        "Only gravity acts, so the total remains the same.",
      ],
      ["It is zero, with U = 0 at an infinite distance.", null],
    ],
    "A",
    "The object just reaches an infinite distance with zero speed. There K = 0 and U = 0.",
    "What are K and U at the end of the trip?",
  ),
  question(
    "escape",
    2,
    "medium",
    "Planet X has the same radius as Earth and 4 times its mass. How does the escape velocity from its surface compare with Earth’s?",
    [
      ["4 times as large", "The mass is under a square root."],
      ["2 times as large", null],
      ["The same", "The escape velocity depends on the mass of the planet."],
      ["16 times as large", "The mass is under a square root, not squared."],
    ],
    "D",
    "v_esc = √(2GM/r). With 4M, the root gives a factor of 2.",
    "How does v_esc depend on M?",
  ),
  question(
    "circle",
    3,
    "medium",
    "A satellite moves from a low circular orbit to a higher one. How do its speed and the total energy of the system change?",
    [
      [
        "Its speed grows, and the total energy grows.",
        "Higher orbits are slower: v = √(GM/r).",
      ],
      [
        "Its speed falls, and the total energy falls.",
        "E = −GMm/(2r) comes closer to zero, so it grows.",
      ],
      ["Its speed falls, and the total energy grows.", null],
      ["Its speed and the total energy remain the same.", "Both depend on r."],
    ],
    "A",
    "v = √(GM/r) becomes smaller, and E = −GMm/(2r) becomes less negative. The engines must add energy.",
    "Consider v and E as functions of r.",
  ),
  question(
    "circle",
    2,
    "hard",
    "For a satellite in a circular orbit, U = −8 × 10⁹ J. What are its kinetic energy and the total energy?",
    [
      ["K = 4 × 10⁹ J and E = −4 × 10⁹ J", null],
      [
        "K = 4 × 10⁹ J and E = 4 × 10⁹ J",
        "The first part is correct. Add U with its sign.",
      ],
      ["K = −4 × 10⁹ J and E = −12 × 10⁹ J", "Kinetic energy is never negative."],
      ["K = 8 × 10⁹ J and E = 0", "This is the case of escape, not of a circular orbit."],
    ],
    "D",
    "In a circular orbit K = GMm/(2r), which is half the size of U. Therefore, E = 4 × 10⁹ − 8 × 10⁹ = −4 × 10⁹ J.",
    "Use GMm/r² = mv²/r to compare K with U.",
  ),
]);
