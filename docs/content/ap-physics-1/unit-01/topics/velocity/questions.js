import { bank as build, question } from "../../../kit.js";

export const bank = build("1.2", [
  question(
    "average",
    2,
    "easy",
    "A runner travels 300 m east in 50 s and then 100 m west in 30 s. What is the runner’s average velocity for the entire run?",
    [
      ["5.0 m/s", "This is the average speed, 400 m ÷ 80 s."],
      ["2.5 m/s east", null],
      ["2.5 m/s west", "She finishes to the east of her starting point."],
      [
        "4.7 m/s east",
        "This averages 6.0 and 3.3. The two parts did not take the same time.",
      ],
    ],
    "A",
    "The displacement is 300 − 100 = 200 m east, and the time is 80 s. 200 ÷ 80 = 2.5 m/s east.",
    "Velocity uses displacement, not distance.",
  ),
  question(
    "acceleration",
    2,
    "easy",
    "A train speeds up from 8 m/s to 26 m/s in 12 s. What is its average acceleration?",
    [
      ["2.2 m/s²", "This divides the final velocity by the time."],
      ["18 m/s²", "This is the change in velocity. Divide it by the time."],
      ["0.67 m/s²", "This is the time divided by the change in velocity, inverted."],
      ["1.5 m/s²", null],
    ],
    "C",
    "a = Δv/Δt = (26 − 8)/12 = 1.5 m/s².",
    "Find the change in velocity first.",
  ),
  question(
    "zero",
    3,
    "medium",
    "A ball is thrown straight up. Air resistance is negligible. What are its velocity and acceleration at the highest point?",
    [
      ["The velocity is zero, and the acceleration is 10 m/s² down.", null],
      [
        "The velocity is 10 m/s down, and the acceleration is zero.",
        "These are reversed. At the top the ball stops for an instant.",
      ],
      [
        "The velocity is zero, and the acceleration is 10 m/s² up.",
        "Gravity does not turn around at the top.",
      ],
      ["Both are zero.", "If both were zero, the ball would stay there."],
    ],
    "B",
    "The ball stops for an instant as its velocity changes from up to down. Gravity keeps changing the velocity, even at that instant.",
    "What would happen next if the acceleration were zero there?",
  ),
  question(
    "acceleration",
    3,
    "medium",
    "Right is positive. A bicycle has a velocity of −5 m/s and an acceleration of −1 m/s². What is happening?",
    [
      [
        "It moves left and slows down.",
        "The two signs are the same, so the acceleration adds to the motion.",
      ],
      ["It moves right and slows down.", "The velocity is negative, so it moves left."],
      ["It moves left and speeds up.", null],
      ["It moves right and speeds up.", "The velocity is negative, so it moves left."],
    ],
    "A",
    "After 1 s the velocity is −6 m/s, which is a faster motion to the left.",
    "Work out the velocity one second later.",
  ),
  question(
    "acceleration",
    3,
    "medium",
    "In which case is the object not accelerating?",
    [
      [
        "A car that rounds a curve at a constant 20 m/s",
        "Its direction changes, so its velocity changes.",
      ],
      ["A stone that is falling", "Its speed grows by 10 m/s every second."],
      [
        "A bus that slows down for a stop",
        "Its velocity becomes smaller, so it has an acceleration.",
      ],
      ["A skydiver who falls straight down at a constant 55 m/s", null],
    ],
    "C",
    "A steady speed in a straight line means that the velocity does not change, so the acceleration is zero.",
    "Check the size and the direction of the velocity in each case.",
  ),
  question(
    "average",
    2,
    "medium",
    "A car travels 60 km at 30 km/h and then 60 km at 60 km/h. What is its average speed for the trip?",
    [
      [
        "45 km/h",
        "This is the average of the two speeds, but the car spent twice as long at the slower one.",
      ],
      ["40 km/h", null],
      ["90 km/h", "This adds the speeds. The average must lie between them."],
      ["50 km/h", "Find the two times: 2 h and 1 h."],
    ],
    "A",
    "The first part takes 2 h and the second takes 1 h. 120 km ÷ 3 h = 40 km/h.",
    "How long does each part take?",
  ),
  question(
    "displacement",
    2,
    "easy",
    "An elevator starts at floor 3, rises to floor 11, and then descends to floor 6. Each floor is 4 m high. What is its displacement?",
    [
      ["52 m up", "This is the distance: 32 m up and 20 m down."],
      ["32 m up", "This is the first part of the trip only."],
      ["12 m up", null],
      ["24 m up", "The start was floor 3, not the ground."],
    ],
    "B",
    "The elevator ends 6 − 3 = 3 floors above its start, and 3 × 4 = 12 m.",
    "Only the first and last floors matter.",
  ),
  question(
    "acceleration",
    2,
    "hard",
    "Take right as positive. A ball rolls to the right into a wall at 6 m/s and bounces back at 4 m/s. The bounce takes 0.05 s. What is the ball’s average acceleration during the bounce?",
    [
      ["−200 m/s²", null],
      ["+200 m/s²", "The size is correct, but the wall pushes the ball to the left."],
      ["−80 m/s²", "This omits the 6 m/s that the ball had to lose first."],
      [
        "−40 m/s²",
        "This uses a change of 2 m/s. The ball turned around, so the change is larger.",
      ],
    ],
    "B",
    "Δv = −4 − (+6) = −10 m/s. Then a = −10 ÷ 0.05 = −200 m/s².",
    "Write both velocities with signs before you subtract.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "displacement",
    2,
    "easy",
    "A student walks 30 m east and then 50 m west. What are the distance and the displacement?",
    [
      ["A distance of 80 m and a displacement of 20 m west", null],
      [
        "A distance of 20 m and a displacement of 80 m west",
        "These are switched. The distance is the whole path.",
      ],
      [
        "A distance of 80 m and a displacement of 80 m west",
        "The two parts of the walk point in opposite directions.",
      ],
      [
        "A distance of 80 m and a displacement of 20 m east",
        "The longer part was to the west, so the student ends west of the start.",
      ],
    ],
    "B",
    "The path is 30 + 50 = 80 m long. The end is 50 − 30 = 20 m west of the start.",
    "Distance adds every part. Displacement compares the end with the start.",
    { bookOnly: true },
  ),
  question(
    "zero",
    3,
    "medium",
    "A ball is thrown straight up. Which argument shows that its acceleration is not zero at the highest point?",
    [
      [
        "Gravity becomes stronger as the ball rises.",
        "Near Earth’s surface, the pull of gravity is almost the same at every height.",
      ],
      [
        "The acceleration is zero only while an object moves down.",
        "In free fall, the acceleration is 10 m/s² down the entire time.",
      ],
      [
        "The ball is still moving up at the highest point.",
        "At the highest point, the velocity is zero for an instant.",
      ],
      [
        "If it were zero, the velocity would stay zero, and the ball would not fall.",
        null,
      ],
    ],
    "C",
    "Acceleration is the change in velocity. The ball begins to fall, so its velocity is changing at the top.",
    "Ask what would happen next if the velocity did not change.",
    { bookOnly: true },
  ),
]);
