import { bank as build, question } from "../../../kit.js";

export const bank = build("4.3", [
  question(
    "law",
    2,
    "easy",
    "A 3 kg cart at 4 m/s hits a 1 kg cart at rest. They stick together. How fast do they move?",
    [
      ["4 m/s", "The same momentum is now shared by more mass."],
      ["3 m/s", null],
      ["2 m/s", "This is the average of 4 and 0. The masses are not equal."],
      ["12 m/s", "This is the total momentum. Divide it by the total mass."],
    ],
    "A",
    "3(4) = (3 + 1)v, so v = 3 m/s.",
    "Which total mass moves after the collision?",
  ),
  question(
    "law",
    2,
    "medium",
    "A 50 kg skater and a 75 kg skater stand still and push off from each other. The lighter one moves at 3 m/s to the left. What does the heavier one do?",
    [
      ["She moves at 3 m/s to the right.", "Equal speeds would need equal masses."],
      ["She moves at 4.5 m/s to the right.", "The heavier skater must be slower."],
      [
        "She stays at rest, because she is heavier.",
        "She gets an impulse of the same size.",
      ],
      ["She moves at 2 m/s to the right.", null],
    ],
    "B",
    "The total stays zero: 50(−3) + 75v = 0, so v = +2 m/s.",
    "The two momenta have the same size and opposite signs.",
  ),
  question(
    "choose",
    3,
    "medium",
    "A ball falls toward the ground and speeds up. Is its momentum constant?",
    [
      ["No, because Earth pulls on it from outside the system.", null],
      ["Yes, because its mass is constant.", "Its velocity changes."],
      [
        "No, because gravity destroys momentum.",
        "Gravity moves momentum between the ball and Earth.",
      ],
      [
        "Yes, because momentum is always conserved.",
        "Momentum is never destroyed, but it can enter the system that you chose.",
      ],
    ],
    "D",
    "The ball alone has a net external force on it. For the ball and Earth together, the total momentum is constant.",
    "What is the system? Does anything outside it exert a force?",
  ),
  question(
    "center",
    3,
    "medium",
    "Two carts move toward each other on a smooth track. Before they collide, their center of mass moves at 0.5 m/s to the right. What is its velocity after they collide and bounce apart?",
    [
      ["0.5 m/s to the left", "The carts turn around, but the center of mass does not."],
      ["0 m/s", "The total momentum is not zero, so the center of mass keeps moving."],
      ["0.5 m/s to the right", null],
      [
        "It depends on whether the collision is elastic.",
        "The kind of collision changes the kinetic energy, not the total momentum.",
      ],
    ],
    "D",
    "No external force acts along the track, so the velocity of the center of mass does not change.",
    "What would it take to change the velocity of the center of mass?",
  ),
  question(
    "two",
    3,
    "medium",
    "Puck 1 moves east and hits puck 2, which is at rest on smooth ice. Afterward, puck 1 moves to the northeast. What must be true of puck 2?",
    [
      [
        "It moves straight to the south.",
        "This would balance the north part only if the east part also worked out, which it need not.",
      ],
      [
        "It moves to the northeast as well.",
        "Then the total would have a north part that was not there before.",
      ],
      [
        "It stays at rest.",
        "Then nothing would balance the northward momentum of puck 1.",
      ],
      ["Its momentum has a part that points south.", null],
    ],
    "A",
    "Before the collision there was no north–south momentum. So the south part of puck 2’s momentum balances the north part of puck 1’s.",
    "Look at the north–south direction by itself.",
  ),
  question(
    "law",
    2,
    "medium",
    "Right is positive. A 4 kg cart at +5 m/s collides with a 6 kg cart at −2 m/s. After the collision the 4 kg cart moves at −1 m/s. What is the velocity of the 6 kg cart?",
    [
      ["+0.67 m/s", "This leaves out the momentum that the 4 kg cart has afterward."],
      ["+2 m/s", null],
      ["−2 m/s", "The 4 kg cart changed its velocity, so the 6 kg cart did too."],
      [
        "+4 m/s",
        "This leaves out the minus sign on the first velocity of the 6 kg cart.",
      ],
    ],
    "D",
    "Before: 20 − 12 = +8 kg·m/s. After: −4 + 6v = 8, so v = +2 m/s.",
    "Write the total before with signs.",
  ),
  question(
    "choose",
    3,
    "hard",
    "A child stands at rest on a cart that is at rest and can roll freely. She throws a heavy ball to the right. She and the cart roll to the left. For which system is the horizontal momentum constant?",
    [
      ["The ball alone", "The child pushes the ball from outside this system."],
      [
        "The child and the cart",
        "The ball pushes back on the child from outside this system.",
      ],
      ["The child, the cart, and the ball", null],
      ["The cart alone", "The child’s feet push the cart from outside this system."],
    ],
    "A",
    "With all three in the system, every horizontal force is internal, so the total stays at zero.",
    "Which system contains both ends of every horizontal force?",
  ),
  question(
    "law",
    2,
    "hard",
    "A 2,000 kg railroad car rolls freely at 6 m/s. A load of 1,000 kg of grain falls straight down into it. Then a hole opens in the floor, and the grain falls out straight down as seen from the car. How fast does the car move at the end?",
    [
      ["4 m/s", null],
      ["3 m/s", "The car has 2/3 of its first speed after the grain lands, not 1/2."],
      ["2 m/s", "The car slows down once, not twice."],
      [
        "6 m/s",
        "The falling grain has the same horizontal velocity as the car, so it takes its momentum with it.",
      ],
    ],
    "C",
    "When the grain lands: 2,000(6) = 3,000v, so v = 4 m/s. The grain that leaves keeps moving at 4 m/s, so the car’s velocity does not change.",
    "What horizontal velocity does the grain have as it leaves?",
  ),
]);
