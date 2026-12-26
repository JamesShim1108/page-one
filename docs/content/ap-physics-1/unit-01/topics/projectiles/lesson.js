import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "Sideways and up-and-down do not talk to each other. That one fact solves every projectile problem.",
  minutes: 11,
  learningGoals: [
    "1.5.A Break a vector into perpendicular components.",
    "1.5.B Describe motion in two dimensions, with projectile motion as the main case.",
  ],
  bigIdea:
    "Split the motion into horizontal and vertical parts. They share only one thing: the time.",
  context:
    "Everything so far was along one line. A thrown ball needs two, and the rules are the same on each.",
  sections: [
    section(
      "components",
      "Break a vector into parts",
      [
        "Any vector can be replaced by two perpendicular vectors, called its components. Suppose that a ball leaves at 20 m/s, 30° above the horizontal. The components are the sides of a right triangle, and 20 m/s is its hypotenuse.",
        graph(
          "A velocity and its components",
          "A right triangle of arrows. The long arrow is a velocity of 20 meters per second at 30 degrees above the horizontal. The horizontal arrow is labeled v sub x, and the vertical arrow is labeled v sub y. A slider changes the angle.",
          [-2, 24],
          [-3, 21],
          {
            height: 380,
            tickLabels: false,
            axes: false,
            grid: false,
            segments: [
              {
                from: [0, 0],
                to: ["20*cos(d*pi/180)", "20*sin(d*pi/180)"],
                arrow: true,
                label: "20 m/s",
                labelAt: 8,
                labelPosition: "nw",
              },
              {
                from: [0, 0],
                to: ["20*cos(d*pi/180)", 0],
                arrow: true,
                color: 2,
                label: "v_x",
                labelAt: 7,
                labelPosition: "s",
              },
              {
                from: ["20*cos(d*pi/180)", 0],
                to: ["20*cos(d*pi/180)", "20*sin(d*pi/180)"],
                arrow: true,
                color: 3,
                label: "v_y",
                labelPosition: "e",
              },
            ],
            points: [{ at: [0, 0] }],
            sliders: [
              { name: "d", min: 10, max: 80, step: 5, value: 30, label: "Angle (°)" },
            ],
          },
        ),
        "The side next to the angle uses cosine: v_x = 20 cos 30° = 17.3 m/s. The side across from the angle uses sine: v_y = 20 sin 30° = 10 m/s. To go back, use the Pythagorean theorem, v = √(v_x² + v_y²), and tan θ = v_y/v_x.",
        [
          "Cosine is not always horizontal",
          "Cosine goes with the side that touches the angle. If the angle is measured from the vertical, then the vertical side takes the cosine.",
        ],
      ],
      "Next to the angle, cosine. Across from it, sine.",
    ),
    section(
      "separate",
      "Two motions at once",
      [
        "A projectile is an object that moves under gravity alone. Gravity points down, so it changes only the vertical velocity. The horizontal velocity stays the same for the whole flight.",
        graph(
          "Dropped and thrown",
          "Two balls leave a height of 45 m at the same moment. One falls straight down, and the other is thrown to the right at 10 meters per second. Dots at 0, 1, 2, and 3 seconds show that both have the same height at each moment: 45, 40, 25, and 0 m.",
          [-4, 36],
          [-5, 52],
          {
            height: 340,
            ticks: { x: 10, y: 10 },
            axisLabels: { x: "x (m)", y: "height (m)" },
            functions: [{ expr: "45 - x^2/20", domain: [0, 30], dashed: true, color: 2 }],
            points: [
              { at: [0, 45] },
              { at: [0, 40] },
              { at: [0, 25] },
              { at: [0, 0] },
              { at: [10, 40], color: 2, label: "1 s", position: "ne" },
              { at: [20, 25], color: 2, label: "2 s", position: "ne" },
              { at: [30, 0], color: 2, label: "3 s", position: "nw" },
            ],
            segments: [
              { from: [0, 40], to: [10, 40], dashed: true, color: 4 },
              { from: [0, 25], to: [20, 25], dashed: true, color: 4 },
            ],
            interactive: false,
          },
        ),
        table(
          "A projectile’s two motions",
          ["Direction", "Acceleration", "Velocity", "Equations"],
          [
            ["Horizontal", "0", "Constant", "x = v_xt"],
            [
              "Vertical",
              "10 m/s² down",
              "Changes by 10 m/s each second",
              "The three from Topic 1.3",
            ],
          ],
        ),
        [
          "Which one lands first?",
          "Neither. A ball that is dropped and a ball that is thrown sideways from the same height land together. Sideways speed does not hold a ball up.",
        ],
      ],
      "Horizontal: steady. Vertical: free fall.",
    ),
    section(
      "solve",
      "Solve for the time first",
      [
        "A ball rolls off a table 0.80 m high at 3.0 m/s. How far from the table does it land? The vertical motion gives the time: 0.80 = ½(10)t², so t = 0.40 s. The horizontal motion uses it: x = (3.0)(0.40) = 1.2 m.",
        order(
          "Find where a ball lands",
          "A ball is thrown at an angle from level ground. Put the steps in order.",
          [
            "Split the first velocity into v_x and v_y",
            "Use the vertical motion to find the time in the air",
            "Use the same time in the horizontal motion",
            "Multiply v_x by the time to get the range",
          ],
          "The vertical motion decides when the flight ends. The horizontal motion only needs to know how long it lasts.",
        ),
        "At the highest point the vertical velocity is zero, but the horizontal velocity is not. The ball at the top of its path is still moving, at v_x.",
      ],
      "Vertical gives the time. Horizontal gives the distance.",
    ),
    section(
      "compare",
      "Compare without numbers",
      [
        "Exam questions often show two paths and ask which ball was in the air longer. Look only at the height. The ball that goes higher stays up longer, no matter how far it travels.",
        graph(
          "Two throws from level ground",
          "Two arcs that start at the same point. Arc A is low and wide: it rises to 5 m and lands at 40 m. Arc B is high and narrow: it rises to 20 m and lands at 20 m.",
          [-2, 44],
          [-2, 24],
          {
            height: 300,
            ticks: { x: 10, y: 5 },
            axisLabels: { x: "x (m)", y: "y (m)" },
            functions: [
              { expr: "x/2 - x^2/80", domain: [0, 40], label: "A", labelAt: 28 },
              { expr: "4x - x^2/5", domain: [0, 20], color: 2, label: "B", labelAt: 13 },
            ],
            interactive: false,
          },
        ),
        "Ball B rises four times as high as ball A, so it is in the air twice as long. Ball A goes farther because its horizontal velocity is much larger.",
      ],
      "Height decides the time in the air.",
    ),
  ],
  terms: {
    Component: "The part of a vector that lies along one axis.",
    Projectile: "An object that moves under the influence of gravity alone.",
    Range: "The horizontal distance that a projectile travels before it lands.",
  },
  connections: [
    {
      type: "Combine two topics",
      title: "The view from a moving cart",
      body: "A cart rolls at a constant 4 m/s and tosses a ball straight up, as seen from the cart. Ignore air resistance.",
      transferQuestion: "Where does the ball come down?",
      feedback:
        "Back in the cart. The ball keeps its horizontal velocity of 4 m/s, so it stays above the cart the whole time. From the ground its path is an arc, and from the cart it is a straight line up and down.",
    },
  ],
  sourceIds: ["ced", "albert", "princeton"],
});
