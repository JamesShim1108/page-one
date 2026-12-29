import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "Everything you know about motion works again for spinning, with angles in place of meters.",
  minutes: 7,
  learningGoals: [
    "5.1.A Describe the rotation of a system over time with angular displacement, velocity, and acceleration.",
  ],
  bigIdea: "Trade x for θ, v for ω, and a for α, and the equations of Unit 1 still work.",
  context: "So far every object was a point. A wheel is not, because its spin matters.",
  sections: [
    section(
      "quantities",
      "Angle, angular velocity, angular acceleration",
      [
        "A rigid system keeps its shape as it turns, like a wheel or a door. To say how far it has turned, use the angle Δθ, in radians. One full turn is 2π radians, or about 6.28.",
        "Angular velocity is how fast the angle changes: ω = Δθ/Δt, in rad/s. Angular acceleration is how fast the angular velocity changes: α = Δω/Δt, in rad/s².",
        "There are two directions, clockwise and counterclockwise. Choose one as positive, just as you did on a line.",
        table(
          "The same ideas twice",
          ["Motion along a line", "Rotation"],
          [
            ["x (m)", "θ (rad)"],
            ["v (m/s)", "ω (rad/s)"],
            ["a (m/s²)", "α (rad/s²)"],
            ["v = v₀ + at", "ω = ω₀ + αt"],
            ["x = x₀ + v₀t + ½at²", "θ = θ₀ + ω₀t + ½αt²"],
            ["v² = v₀² + 2aΔx", "ω² = ω₀² + 2αΔθ"],
          ],
        ),
        "A record player turns 33⅓ times a minute. In radians that is 33.3(2π)/60 = 3.5 rad/s.",
        [
          "When a wheel is just a point",
          "If the spin does not matter to the question, you may still treat the object as a point. For a car on a highway, that is usually fine. For a wheel that rolls down a ramp, it is not.",
        ],
      ],
      "θ, ω, and α follow the rules of x, v, and a.",
    ),
    section(
      "solve",
      "Solve it like Unit 1",
      [
        "A fan turns at 20 rad/s. It is switched off and slows to a stop in 8 s, at a constant rate. α = (0 − 20)/8 = −2.5 rad/s². It turns through ½(20 + 0)(8) = 80 rad, or about 13 turns.",
        "The graphs work the same way too. The slope of θ against t is ω, the slope of ω against t is α, and the area under ω against t is the angle turned.",
        graph(
          "Angular velocity of a wheel",
          "A straight line of angular velocity against time that starts at 12 rad/s. A slider sets the angular acceleration from −4 to 2 rad/s². The area from 0 to 5 s is shaded.",
          [0, 5.8],
          [-10, 24],
          {
            height: 300,
            ticks: { x: 1, y: 4 },
            axisLabels: { x: "t (s)", y: "ω (rad/s)" },
            functions: [{ expr: "12 + a*x", domain: [0, 5] }],
            regions: [{ expr: "12 + a*x", base: "0", from: 0, to: 5 }],
            points: [{ at: [5, "12 + 5*a"] }],
            sliders: [
              {
                name: "a",
                min: -4,
                max: 2,
                step: 0.5,
                value: -2,
                label: "Angular acceleration (rad/s²)",
              },
            ],
          },
        ),
        "At −4 rad/s², the line crosses zero at t = 3 s. The wheel stops there and then turns the other way.",
        sort(
          "Spinning up or slowing down?",
          "Counterclockwise is positive.",
          ["Spins faster", "Spins slower"],
          [
            ["ω = +5 rad/s, α = +1 rad/s²", 0, "The signs match."],
            ["ω = +5 rad/s, α = −1 rad/s²", 1, "The signs are opposite."],
            [
              "ω = −5 rad/s, α = −1 rad/s²",
              0,
              "The signs match. The wheel turns clockwise, faster and faster.",
            ],
            ["ω = −5 rad/s, α = +1 rad/s²", 1, "The signs are opposite."],
          ],
        ),
      ],
      "Same equations, same graphs, new letters.",
    ),
  ],
  terms: {
    "Rigid system": "A system that keeps its shape while it moves or turns.",
    Radian:
      "The unit of angle for which arc length equals radius times angle. A full turn is 2π radians.",
    "Angular velocity": "The rate at which an angle changes, in rad/s.",
    "Angular acceleration": "The rate at which angular velocity changes, in rad/s².",
  },
  connections: [
    {
      type: "Try it",
      title: "Clock hands",
      body: "The second hand of a clock makes one turn each minute.",
      transferQuestion:
        "What is its angular velocity? And its angular acceleration, if it moves smoothly?",
      feedback:
        "2π/60 = 0.105 rad/s, clockwise. Its angular acceleration is zero, because the angular velocity does not change.",
    },
  ],
  sourceIds: ["ced", "albert5", "fiveable", "princeton"],
});
