import { bank as build, question } from "../../../kit.js";

export const bank = build("1.4", [
  question(
    "adding",
    2,
    "easy",
    "A boat’s deck is long and straight. The boat moves at 9 m/s to the north. A sailor walks at 2 m/s toward the south, relative to the deck. What is the sailor’s velocity relative to the shore?",
    [
      [
        "11 m/s north",
        "The sailor walks against the boat’s motion, so the velocities have opposite signs.",
      ],
      ["7 m/s north", null],
      ["7 m/s south", "The boat’s motion is the larger one, and it is to the north."],
      ["2 m/s south", "This is relative to the deck."],
    ],
    "A",
    "Take north as positive: +9 + (−2) = +7 m/s.",
    "Give each velocity a sign, and then add.",
  ),
  question(
    "adding",
    2,
    "medium",
    "Two trains move toward each other on parallel tracks at 35 m/s and 25 m/s relative to the ground. What is the speed of one train as seen from the other?",
    [
      ["10 m/s", "This would be correct if they moved in the same direction."],
      ["30 m/s", "This is the average of the two speeds."],
      ["35 m/s", "This is relative to the ground."],
      ["60 m/s", null],
    ],
    "B",
    "35 − (−25) = 60 m/s. The gap between the trains closes by 60 m each second.",
    "How fast does the gap between them shrink?",
  ),
  question(
    "acceleration",
    3,
    "medium",
    "A train moves at a constant 30 m/s. A passenger drops a phone. A person on the platform and the passenger both film the fall. What do they agree on?",
    [
      ["The acceleration of the phone", null],
      [
        "The velocity of the phone as it lands",
        "They differ by the 30 m/s of the train.",
      ],
      [
        "The displacement of the phone during the fall",
        "On the platform, the phone also moves forward with the train.",
      ],
      [
        "The path of the phone",
        "The passenger sees a straight line, and the person on the platform sees a curve.",
      ],
    ],
    "D",
    "Both observers are in inertial frames, so both measure 10 m/s² downward.",
    "What remains the same when you add a constant velocity?",
  ),
  question(
    "frames",
    3,
    "easy",
    "Which of the following is an inertial frame, or very nearly one?",
    [
      ["A car that brakes for a red light", "It slows down, so it accelerates."],
      [
        "A bus that turns a corner at a steady speed",
        "Its direction changes, so it accelerates.",
      ],
      ["A train that moves at a steady speed on a straight track", null],
      [
        "A rocket that lifts off from its launch pad",
        "Its speed grows, so it accelerates.",
      ],
    ],
    "B",
    "An inertial frame does not accelerate. A constant velocity is allowed.",
    "Look for zero acceleration, not for zero velocity.",
  ),
  question(
    "adding",
    2,
    "medium",
    "East is positive. Car A moves at +18 m/s and car B at +27 m/s, both relative to the road. What is the velocity of car A relative to car B?",
    [
      ["+9 m/s", "This is the velocity of car B relative to car A."],
      ["+45 m/s", "This would add the two. Subtract the observer’s velocity."],
      ["−45 m/s", "Both cars move east, so the difference is smaller than each speed."],
      ["−9 m/s", null],
    ],
    "C",
    "Subtract the velocity of the observer, which is car B: 18 − 27 = −9 m/s. Car A seems to slide backward.",
    "Who is the observer here?",
  ),
  question(
    "frames",
    3,
    "medium",
    "Dana says that a book on an airplane seat is at rest. Lee, on the ground, says that the book moves at 240 m/s. Who is correct?",
    [
      [
        "Dana, because the book does not slide on the seat",
        "That is true in the frame of the plane. Lee uses a different frame.",
      ],
      ["Both, because each uses a different frame", null],
      [
        "Neither of them, because velocity cannot be measured",
        "It can be measured, relative to a chosen frame.",
      ],
      [
        "Lee, because the ground is the true frame",
        "No inertial frame is more correct than another.",
      ],
    ],
    "A",
    "Velocity is always measured relative to an observer. Both answers are correct in their own frames.",
    "Did they measure relative to the same thing?",
  ),
  question(
    "adding",
    2,
    "hard",
    "A moving walkway is 60 m long and moves at 1.0 m/s. A child who walks at 2.0 m/s relative to the walkway travels from one end to the other in the direction of motion, turns, and walks back against it. How long does the entire trip take?",
    [
      ["60 s", "This uses 2.0 m/s both ways, as if the walkway did not move."],
      [
        "40 s",
        "This uses 3.0 m/s both ways. On the way back the walkway works against the child.",
      ],
      ["80 s", null],
      ["20 s", "This is only the first half."],
    ],
    "B",
    "With the motion: 60 ÷ 3.0 = 20 s. Against it: 60 ÷ 1.0 = 60 s. The total is 80 s.",
    "Find the child’s velocity relative to the building for each way.",
  ),
  question(
    "acceleration",
    3,
    "hard",
    "From a car that drives at a constant 20 m/s, a child throws a ball straight up, as seen from the car. Air resistance is negligible. What does a person beside the road see?",
    [
      ["The ball follows an arc and lands back in the car.", null],
      [
        "The ball rises straight up and lands in front of the car.",
        "The ball has the same forward velocity as the car, so it does not get ahead.",
      ],
      [
        "The ball follows an arc and lands behind the car.",
        "The arc is correct, but the ball and the car move forward at the same rate.",
      ],
      [
        "The ball rises straight up and lands behind the car.",
        "The ball keeps the car’s forward velocity while it is in the air.",
      ],
    ],
    "D",
    "The ball has a forward velocity of 20 m/s all the time, the same as the car. Add the up-and-down motion, and the path is an arc.",
    "What is the ball’s horizontal velocity, seen from the road?",
  ),
]);
