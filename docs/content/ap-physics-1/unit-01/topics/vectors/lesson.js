import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "Some quantities are only a size. Others also point somewhere, and in one dimension a plus or minus sign does the pointing.",
  minutes: 6,
  learningGoals: [
    "1.1.A Tell scalars from vectors, and describe a vector by its size and direction.",
    "1.1.B Add vectors along one line, using signs for the two directions.",
  ],
  bigIdea: "Pick a positive direction once. After that, a sign is a direction.",
  context:
    "Every later unit adds things that point: velocities, forces, momenta. Here you learn to do it along one line.",
  sections: [
    section(
      "kinds",
      "Size, or size and direction",
      [
        "“I walked 3 kilometers” tells you a size. “I walked 3 kilometers north” tells you where I ended up. The first is a scalar, which has only a magnitude, or size. The second is a vector, which has a magnitude and a direction.",
        table(
          "Two families of quantities",
          ["Scalars", "Vectors"],
          [
            ["Distance", "Position, displacement"],
            ["Speed", "Velocity"],
            ["Time, mass", "Acceleration"],
            ["Energy", "Force, momentum"],
          ],
        ),
        sort(
          "Scalar or vector?",
          "Does the statement give a direction?",
          ["Scalar", "Vector"],
          [
            ["The car’s mass is 1,200 kg.", 0, "Mass has a size only."],
            [
              "The wind blows at 8 m/s toward the east.",
              1,
              "It has a size and a direction, so it is a velocity.",
            ],
            [
              "The runner covered 400 m in all.",
              0,
              "This is a distance. It says nothing about direction.",
            ],
            [
              "The elevator moved 12 m down.",
              1,
              "This is a displacement: a size and a direction.",
            ],
            [
              "The speedometer reads 25 m/s.",
              0,
              "A speedometer does not know which way the car points.",
            ],
          ],
        ),
      ],
      "A vector points. A scalar does not.",
    ),
    section(
      "arrows",
      "Draw it as an arrow",
      [
        "A vector is drawn as an arrow. The arrow points the way the vector points, and a longer arrow means a larger magnitude. In a symbol, an arrow goes above the letter.",
        graph(
          "Two velocities on one line",
          "A number line of velocity from −8 to 8 meters per second. An arrow from 0 to 6 is labeled A, and a shorter arrow from 0 to −3 is labeled B.",
          [-8, 8],
          [-1.5, 2.5],
          {
            height: 180,
            axes: false,
            tickLabels: false,
            grid: false,
            segments: [
              {
                from: [0, 1.2],
                to: [6, 1.2],
                arrow: true,
                label: "A: 6 m/s",
                labelAt: 3,
                labelPosition: "n",
              },
              {
                from: [0, -0.4],
                to: [-3, -0.4],
                arrow: true,
                color: 2,
                label: "B: 3 m/s",
                labelAt: -1.5,
                labelPosition: "n",
              },
            ],
            points: [{ at: [0, 1.2] }, { at: [0, -0.4], color: 2 }],
            interactive: false,
          },
        ),
        "Arrow A is twice as long as arrow B, so A is twice as fast. They point in opposite directions.",
      ],
      "Length shows size. The tip shows direction.",
    ),
    section(
      "signs",
      "Signs are directions",
      [
        "Along one line there are only two directions. Call one of them positive, and the other is negative. If right is positive, then A is +6 m/s and B is −3 m/s.",
        "To add vectors along a line, add the numbers with their signs. Walk 5 m right and then 8 m left, and your displacement is (+5) + (−8) = −3 m. You are 3 m to the left of where you started.",
        graph(
          "Walk right, then left",
          "A slider sets a second walk, from 9 m left to 9 m right. An arrow of 5 m to the right starts at 0, the second arrow starts at 5, and a third arrow shows the sum from 0 to where the second one ends.",
          [-6, 16],
          [-2.2, 3],
          {
            height: 240,
            tickLabels: false,
            axes: false,
            grid: false,
            segments: [
              {
                from: [0, 2],
                to: [5, 2],
                arrow: true,
                label: "first: +5 m",
                labelAt: 2.5,
                labelPosition: "n",
              },
              {
                from: [5, 0.8],
                to: ["5 + b", 0.8],
                arrow: true,
                color: 2,
                label: "second: {b} m",
                labelAt: 5,
                labelPosition: "ne",
              },
              {
                from: [0, -0.8],
                to: ["5 + b", -0.8],
                arrow: true,
                color: 3,
                label: "sum",
                labelAt: 0,
                labelPosition: "se",
              },
            ],
            points: [{ at: [0, 2] }, { at: [0, -0.8], color: 3 }],
            sliders: [
              {
                name: "b",
                min: -9,
                max: 9,
                step: 1,
                value: -8,
                label: "Second walk (m)",
              },
            ],
          },
        ),
        [
          "Negative does not mean small",
          "A velocity of −20 m/s is faster than a velocity of +5 m/s. The sign says which way. The size is the speed.",
        ],
        [
          "Do not change your mind halfway",
          "You may choose either direction as positive. Write the choice down, and keep it to the end of the problem. A sign that flips in the middle is one of the most common errors in this unit.",
        ],
      ],
      "Choose positive once, then add with signs.",
    ),
  ],
  terms: {
    Scalar: "A quantity with a size but no direction, such as mass or speed.",
    Vector: "A quantity with both a size and a direction, such as velocity or force.",
    Magnitude: "The size of a vector, which is never negative.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "Forces add the same way",
      body: "In Unit 2, two people push a box from opposite sides with 30 N and 50 N.",
      transferQuestion: "What is the size of the net force?",
      feedback:
        "20 N, toward the weaker person’s side. Take one direction as positive: 50 + (−30) = 20.",
    },
  ],
  sourceIds: ["ced", "albert", "princeton"],
});
