import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.9", {
  summary:
    "To go in a circle at a steady speed, you have to accelerate the whole time, toward the center.",
  minutes: 12,
  learningGoals: [
    "2.9.A Describe the motion of an object that moves in a circle.",
    "2.9.B Describe circular orbits with Kepler’s third law.",
  ],
  bigIdea:
    "Circular motion needs a net force toward the center of size mv²/r. Real forces have to supply it.",
  context: "This is the second law again, for a path that bends.",
  sections: [
    section(
      "center",
      "Acceleration toward the center",
      [
        "The velocity of an object in a circle points along the circle, and it keeps turning. A change in direction is a change in velocity, so there is an acceleration. It points to the center of the circle, and its size is a_c = v²/r.",
        graph(
          "Velocity and acceleration in a circle",
          "A circle with an object on it. A velocity arrow is tangent to the circle, and an acceleration arrow points from the object to the center. A slider moves the object around the circle.",
          [-5.6, 5.6],
          [-4.3, 4.6],
          {
            height: 340,
            axes: false,
            tickLabels: false,
            grid: false,
            parametric: [{ x: "3cos(t)", y: "3sin(t)", domain: [0, "2pi"], color: 4 }],
            segments: [
              {
                from: ["3*cos(d*pi/180)", "3*sin(d*pi/180)"],
                to: [
                  "3*cos(d*pi/180) - 2*sin(d*pi/180)",
                  "3*sin(d*pi/180) + 2*cos(d*pi/180)",
                ],
                arrow: true,
                color: 1,
              },
              {
                from: ["3*cos(d*pi/180)", "3*sin(d*pi/180)"],
                to: ["1.2*cos(d*pi/180)", "1.2*sin(d*pi/180)"],
                arrow: true,
                color: 3,
              },
            ],
            points: [
              { at: ["3*cos(d*pi/180)", "3*sin(d*pi/180)"] },
              {
                mark: false,
                at: [
                  "3*cos(d*pi/180) - 2.4*sin(d*pi/180)",
                  "3*sin(d*pi/180) + 2.4*cos(d*pi/180)",
                ],
                label: "v",
                position: "n",
              },
              {
                mark: false,
                at: ["0.7*cos(d*pi/180)", "0.7*sin(d*pi/180)"],
                label: "a",
                position: "e",
              },
            ],
            sliders: [
              {
                name: "d",
                min: 0,
                max: 360,
                step: 15,
                value: 45,
                label: "Angle around the circle (°)",
              },
            ],
          },
        ),
        "If the speed changes too, there is a second part: the tangential acceleration, which lies along the circle. The total acceleration is the vector sum of the two.",
        "The period T is the time for one full turn, and the frequency f = 1/T is the number of turns each second. At a constant speed, v = 2πr/T.",
      ],
      "a_c = v²/r, toward the center.",
    ),
    section(
      "supply",
      "What supplies the force?",
      [
        "Multiply by the mass, and you get the net force that a circle needs: mv²/r toward the center. This is called the centripetal force, but it is not a new kind of force. It is the sum of the real ones.",
        table(
          "Who pulls toward the center?",
          ["Motion", "Force toward the center"],
          [
            ["A satellite in orbit", "Gravity"],
            ["A car on a flat curve", "Static friction from the road"],
            ["A ball on a string, on a smooth table", "Tension"],
            [
              "A ball on a string that swings in a flat circle in the air (conical pendulum)",
              "The horizontal part of the tension",
            ],
            [
              "A car on a banked curve",
              "The horizontal part of the normal force, and sometimes of friction",
            ],
          ],
        ),
        [
          "Never draw “centripetal force”",
          "It does not belong on a free-body diagram. Draw gravity, the normal force, tension, and friction. Then set their sum toward the center equal to mv²/r.",
        ],
        sort(
          "What turns it?",
          "Name the force that points toward the center.",
          ["Gravity", "Static friction", "Tension", "Normal force"],
          [
            [
              "The Moon goes around Earth.",
              0,
              "Earth’s pull is the force that keeps the Moon in its orbit.",
            ],
            [
              "A coin rides on a turntable without slipping.",
              1,
              "The turntable drags the coin inward without sliding under it.",
            ],
            [
              "A child swings a yo-yo in a circle on a smooth table.",
              2,
              "The string pulls the yo-yo inward.",
            ],
            [
              "Riders stick to the inside wall of a spinning drum.",
              3,
              "The wall pushes the riders inward, at a right angle to its surface.",
            ],
            [
              "A bus takes a flat curve.",
              1,
              "The tires do not slide sideways, so the road’s friction is static.",
            ],
          ],
        ),
        "Let go of the string, and the ball does not fly outward. With no net force, it moves in a straight line along the tangent, as the first law says.",
      ],
      "mv²/r is a sum of real forces.",
    ),
    section(
      "loop",
      "Vertical circles",
      [
        "At the top of a loop, a roller-coaster car has two forces on it, and both point down toward the center: gravity and the normal force. So F_N + mg = mv²/r. At the bottom, the normal force points up to the center and gravity points away: F_N − mg = mv²/r.",
        "The slower the car goes at the top, the less the track has to push. At the lowest possible speed the normal force is zero, and gravity alone turns the car: mg = mv²/r, so v = √(gr).",
        "On a banked curve with no friction, the tilt alone turns the car: tan θ = v²/(gr). Each angle has one right speed. Go faster, and the car tends to slide up the bank.",
        [
          "You are heaviest at the bottom",
          "At the bottom of the loop, F_N = mg + mv²/r. That is why a dip in the road pushes you into the seat.",
        ],
      ],
      "At the top, the least speed is √(gr).",
    ),
    section(
      "orbits",
      "Orbits",
      [
        "For a satellite in a circular orbit, gravity is the only force: GMm/r² = mv²/r. The satellite’s mass cancels, and v = √(GM/r). Higher orbits are slower.",
        "Put v = 2πr/T into the equation, and you get Kepler’s third law for circular orbits: T² = (4π²/(GM))r³. The period depends on the size of the orbit and on the mass in the middle, and on nothing else.",
        "Moving a satellite to an orbit with 4 times the radius multiplies T² by 64. So T becomes 8 times as long.",
      ],
      "T² is proportional to r³.",
    ),
  ],
  terms: {
    "Centripetal acceleration":
      "The part of an acceleration that points toward the center of a circular path, of size v²/r.",
    "Tangential acceleration":
      "The part of an acceleration along a circular path. It changes the speed.",
    Period: "The time for one full cycle or turn.",
    Frequency: "The number of cycles or turns in each unit of time, equal to 1/T.",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "Rain on a curve",
      body: "A car takes a flat curve at the highest speed that the dry road allows. Then it rains, and the coefficient of static friction falls to half.",
      transferQuestion: "How does the highest safe speed change?",
      feedback:
        "μ_s mg = mv²/r gives v = √(μ_s gr). Half the coefficient gives √(1/2), or about 71% of the speed. The mass of the car does not matter.",
    },
  ],
  sourceIds: ["ced", "albert2", "princeton"],
});
