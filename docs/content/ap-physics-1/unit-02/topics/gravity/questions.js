import { bank as build, question } from "../../../kit.js";

export const bank = build("2.6", [
  question(
    "law",
    2,
    "easy",
    "Two planets attract each other with a force F. The distance between their centers becomes 3 times as large. What is the new force?",
    [
      ["F/3", "The distance is squared."],
      ["F/9", null],
      ["F/6", "The force depends on the square of 3, which is 9, not on 2 × 3."],
      ["9F", "A larger distance makes the force smaller."],
    ],
    "D",
    "The force is proportional to 1/r², and 3² = 9.",
    "What happens to r² when r triples?",
  ),
  question(
    "field",
    2,
    "medium",
    "A planet has twice Earth’s mass and twice Earth’s radius. What is the gravitational field at its surface? (Earth: 10 N/kg)",
    [
      ["10 N/kg", "The radius is squared, so the two changes do not cancel."],
      ["20 N/kg", "This omits the larger radius."],
      ["2.5 N/kg", "This omits the larger mass."],
      ["5 N/kg", null],
    ],
    "A",
    "g = GM/r². The mass gives a factor of 2, and the radius gives a factor of 1/4: 10 × 2/4 = 5 N/kg.",
    "Work out one factor at a time.",
  ),
  question(
    "apparent",
    2,
    "medium",
    "A 60 kg person stands on a scale in an elevator that accelerates upward at 2 m/s². What does the scale read?",
    [
      ["720 N", null],
      ["480 N", "This would be correct for an acceleration of 2 m/s² downward."],
      ["120 N", "This is the net force on the person."],
      ["600 N", "This is the weight. The scale also has to accelerate the person."],
    ],
    "B",
    "F_N − 600 = 60(2), so F_N = 720 N.",
    "Write ΣF = ma with up as positive.",
  ),
  question(
    "apparent",
    3,
    "medium",
    "Why do astronauts in orbit around Earth feel weightless?",
    [
      [
        "There is no gravity at the height of their orbit.",
        "Gravity there is almost as strong as on the ground. It holds them in orbit.",
      ],
      [
        "Their gravitational mass is zero in space.",
        "Mass does not change with location.",
      ],
      ["They and their ship fall together, so nothing pushes on them.", null],
      [
        "Earth’s pull is canceled by the pull of the Moon.",
        "The Moon’s pull is far weaker.",
      ],
    ],
    "A",
    "The feeling of weight comes from the normal force. In free fall, there is none.",
    "What do you feel when you stand on the ground: gravity, or the floor?",
  ),
  question(
    "masses",
    3,
    "medium",
    "Which experiment measures inertial mass, not gravitational mass?",
    [
      [
        "Hanging an object from a spring scale at rest",
        "This balances the pull of gravity, so it uses gravitational mass.",
      ],
      [
        "Placing an object on one side of a balance",
        "A balance compares the pull of gravity on two sides.",
      ],
      [
        "Measuring the force between two lead balls that attract each other",
        "This uses the gravitational force.",
      ],
      ["Pushing an object with a known force and measuring its acceleration", null],
    ],
    "C",
    "Inertial mass is the resistance to a change in motion: m = F_net/a.",
    "Which one would also work far away from any planet?",
  ),
  question(
    "field",
    3,
    "easy",
    "Why does a hammer fall with the same acceleration as a feather on the Moon, where there is no air?",
    [
      [
        "The Moon pulls on both with the same force.",
        "The pull on the hammer is much larger.",
      ],
      ["The larger pull on the hammer acts on a larger mass.", null],
      ["Objects on the Moon have no mass.", "Mass does not depend on the place."],
      [
        "The Moon’s gravity is too weak to pull on the feather.",
        "The feather falls, so it is pulled.",
      ],
    ],
    "A",
    "The force is proportional to the mass, so a = F_g/m is the same for both.",
    "Compare the force and the mass of the hammer with those of the feather.",
  ),
  question(
    "law",
    2,
    "hard",
    "A satellite is 2 Earth radii above the surface of Earth. How does the gravitational force on it compare with the force at the surface?",
    [
      ["1/2 as large", "Square the distance, and measure from the center."],
      ["1/4 as large", "This uses 2 radii. Add the radius of Earth to the height."],
      ["1/9 as large", null],
      [
        "1/3 as large",
        "The distance from the center is 3 radii, but it must be squared.",
      ],
    ],
    "D",
    "The distance from the center is 1 + 2 = 3 radii, and 1/3² = 1/9.",
    "How far is the satellite from the center of Earth?",
  ),
  question(
    "apparent",
    3,
    "hard",
    "A person stands on a scale in an elevator that is moving downward. The scale reading is greater than the person’s weight. Which statement describes the motion of the elevator?",
    [
      ["Slowing down as it moves down", null],
      [
        "Moving down at a constant speed",
        "Then the scale would read exactly the person’s weight.",
      ],
      ["Falling freely", "Then the scale would read zero."],
      [
        "Speeding up as it moves down",
        "Then the acceleration is down, and the scale would read less.",
      ],
    ],
    "B",
    "A reading above mg means that the acceleration is up. An elevator that moves down with an upward acceleration slows down.",
    "The reading indicates the direction of the acceleration.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "masses",
    3,
    "hard",
    "A person in a closed box with no windows drops a ball, and it accelerates toward the floor at 10 m/s². What can the person conclude?",
    [
      [
        "The box must be at rest on Earth.",
        "A box that accelerates at 10 m/s² in empty space gives the same result.",
      ],
      [
        "The box must be moving at a constant velocity through empty space.",
        "The ball would then float and not move toward the floor.",
      ],
      [
        "The gravitational mass of the ball is greater than its inertial mass.",
        "Experiments show that the two masses are equal.",
      ],
      ["The box may be at rest on a planet or accelerating through empty space.", null],
    ],
    "A",
    "The equivalence principle says that no experiment inside the box can tell the two cases apart.",
    "Ask what would look the same from inside the box.",
    { bookOnly: true },
  ),
]);
