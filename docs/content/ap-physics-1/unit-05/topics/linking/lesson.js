import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "On a merry-go-round everyone has the same angular velocity. The people at the edge still move faster.",
  minutes: 6,
  learningGoals: [
    "5.2.A Relate the linear motion of a point on a rotating system to the system’s rotation.",
  ],
  bigIdea:
    "Multiply an angular quantity by the distance from the axis, and you get the linear one.",
  context:
    "You have two languages, one for lines and one for turns. The radius translates between them.",
  sections: [
    section(
      "link",
      "Multiply by the radius",
      [
        "A point at a distance r from the axis moves along an arc of length Δs = rΔθ. So its speed is v = rω, and its tangential acceleration is a_T = rα.",
        "All points of a rigid system share the same ω and the same α. Their speeds are different. A point twice as far from the axis moves twice as fast.",
        graph(
          "Two riders on a merry-go-round",
          "Two circles around one center, with radii of 1.5 m and 3 m. Two riders sit on the same line from the center. The velocity arrow of the outer rider is twice as long. A slider turns the platform.",
          [-6.2, 6.2],
          [-4.4, 4.7],
          {
            height: 330,
            axes: false,
            tickLabels: false,
            grid: false,
            parametric: [
              { x: "3cos(t)", y: "3sin(t)", domain: [0, "2pi"], color: 4 },
              { x: "1.5cos(t)", y: "1.5sin(t)", domain: [0, "2pi"], color: 4 },
            ],
            segments: [
              {
                from: [0, 0],
                to: ["3*cos(d*pi/180)", "3*sin(d*pi/180)"],
                dashed: true,
                color: 4,
              },
              {
                from: ["3*cos(d*pi/180)", "3*sin(d*pi/180)"],
                to: [
                  "3*cos(d*pi/180) - 2.4*sin(d*pi/180)",
                  "3*sin(d*pi/180) + 2.4*cos(d*pi/180)",
                ],
                arrow: true,
                color: 1,
              },
              {
                from: ["1.5*cos(d*pi/180)", "1.5*sin(d*pi/180)"],
                to: [
                  "1.5*cos(d*pi/180) - 1.2*sin(d*pi/180)",
                  "1.5*sin(d*pi/180) + 1.2*cos(d*pi/180)",
                ],
                arrow: true,
                color: 2,
              },
            ],
            points: [
              { at: [0, 0] },
              { at: ["3*cos(d*pi/180)", "3*sin(d*pi/180)"] },
              { at: ["1.5*cos(d*pi/180)", "1.5*sin(d*pi/180)"], color: 2 },
            ],
            sliders: [
              {
                name: "d",
                min: 0,
                max: 360,
                step: 15,
                value: 30,
                label: "Turn of the platform (°)",
              },
            ],
          },
        ),
        [
          "Radians only",
          "The equation v = rω works only if the angle is in radians. Turn revolutions into radians first: multiply by 2π.",
        ],
        sort(
          "The same or different?",
          "Two ants sit on a spinning disk, one near the center and one at the edge. The disk speeds up.",
          ["The same for both ants", "Larger for the ant at the edge"],
          [
            [
              "Angular velocity",
              0,
              "The disk is rigid, so every point turns through the same angle in the same time.",
            ],
            ["Speed", 1, "v = rω."],
            ["Angular acceleration", 0, "Both share it."],
            ["Tangential acceleration", 1, "a_T = rα."],
            ["Distance traveled in one turn", 1, "It is 2πr."],
            ["Time for one turn", 0, "Both get back to the start together."],
          ],
        ),
      ],
      "v = rω and a_T = rα.",
    ),
    section(
      "contact",
      "Belts, strings, and wheels",
      [
        "When a string unwinds from a drum without slipping, the string moves exactly as fast as the rim: v = rω. The same holds for a bicycle chain on a gear and for a wheel that rolls without slipping.",
        "Two gears that touch have the same speed at their rims. So the smaller one has to turn faster: r₁ω₁ = r₂ω₂. A gear with half the radius turns twice as fast.",
        "Do not mix up the two accelerations of a point on the rim. The tangential one, rα, exists only while the spin changes. The centripetal one, v²/r = rω², exists whenever the wheel turns.",
      ],
      "No slipping means equal speeds at the contact.",
    ),
  ],
  terms: {
    "Tangential speed":
      "The speed of a point along its circular path, equal to its distance from the axis times the angular velocity.",
    "Without slipping":
      "A condition in which two surfaces in contact move at the same speed where they touch.",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "Bicycle gears",
      body: "The chain runs from a large front gear to a small rear gear.",
      transferQuestion:
        "The front gear has a radius of 10 cm and turns once a second. The rear gear has a radius of 4 cm. How fast does the rear wheel turn?",
      feedback:
        "2.5 turns each second. The chain gives both rims the same speed, so 10 × 1 = 4 × 2.5.",
    },
  ],
  sourceIds: ["ced", "albert5", "fiveable", "princeton"],
});
