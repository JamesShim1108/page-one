import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "Your coffee is still, and it is also moving at 250 meters per second. It depends on who measures.",
  minutes: 6,
  learningGoals: [
    "1.4.A Describe the reference frame of an observer.",
    "1.4.B Compare motion as different inertial observers measure it.",
  ],
  bigIdea:
    "Observers who move at constant velocity disagree about an object’s velocity but agree about its acceleration.",
  context: "So far every velocity was measured from the ground. That was a choice.",
  sections: [
    section(
      "frames",
      "Who is measuring?",
      [
        "A reference frame is the point of view from which position and velocity are measured. On a plane, your cup is at rest in the frame of your seat, and it moves at 250 m/s in the frame of the ground. Both statements are correct.",
        "An inertial frame is one that does not accelerate. The ground is close enough to one for this course, and so is a train that moves in a straight line at a steady speed.",
      ],
      "Every velocity needs “relative to what?”",
    ),
    section(
      "adding",
      "Combine the velocities",
      [
        "To change frames, add velocities with their signs. The velocity of a walker relative to the ground is the walker’s velocity relative to the train plus the train’s velocity relative to the ground.",
        table(
          "A train moves at +20 m/s, and right is positive",
          ["Walker relative to the train", "Walker relative to the ground"],
          [
            ["+2 m/s (toward the front)", "+22 m/s"],
            ["0 (standing still)", "+20 m/s"],
            ["−2 m/s (toward the back)", "+18 m/s"],
          ],
        ),
        "To get the velocity of A relative to B when you know both relative to the ground, subtract: v(A relative to B) = v(A) − v(B). A car at +30 m/s passes a truck at +25 m/s. Relative to the truck, the car moves at +5 m/s. Relative to the car, the truck moves at −5 m/s.",
        [
          "Two cars that meet",
          "Cars that drive toward each other at 30 m/s and 25 m/s have a relative speed of 55 m/s: 30 − (−25) = 55. The signs do the work, as long as you put them in.",
        ],
        sort(
          "What does the truck driver see?",
          "The truck moves at +25 m/s. Find the velocity of each object relative to the truck.",
          ["Moves forward", "At rest", "Moves backward"],
          [
            ["A car at +30 m/s", 0, "30 − 25 = +5 m/s."],
            ["A car at +25 m/s", 1, "25 − 25 = 0. The two stay side by side."],
            ["A bicycle at +8 m/s", 2, "8 − 25 = −17 m/s. It falls behind."],
            ["A tree", 2, "0 − 25 = −25 m/s. The tree seems to rush backward."],
          ],
        ),
        "On the AP Physics 1 exam, relative velocity is along one line only.",
      ],
      "Relative velocity: subtract the observer’s velocity.",
    ),
    section(
      "acceleration",
      "What everyone agrees on",
      [
        "Drop a ball in a train that moves at a constant velocity. You see it fall straight down. A person on the ground sees it move forward as it falls. You disagree about its velocity, and you both measure an acceleration of 10 m/s² downward.",
        "All inertial observers measure the same acceleration, because adding a constant velocity does not change how fast the velocity changes.",
      ],
      "Same acceleration in every inertial frame.",
    ),
  ],
  terms: {
    "Reference frame":
      "The point of view, or set of axes, from which an observer measures position and velocity.",
    "Inertial frame": "A reference frame that does not accelerate.",
    "Relative velocity":
      "The velocity of an object as an observer measures it, with the observer’s own motion taken into account.",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "The other train",
      body: "You sit in a train at a station. Out of the window, the train beside yours starts to slide backward, or so it seems.",
      transferQuestion: "Which train is moving? How could you find out?",
      feedback:
        "The view alone cannot tell you, because only relative velocity is visible. Look at something that is fixed to the ground, such as the platform.",
    },
  ],
  sourceIds: ["ced", "albert", "princeton"],
});
