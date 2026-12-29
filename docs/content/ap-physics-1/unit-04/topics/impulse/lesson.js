import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("4.2", {
  summary:
    "To stop, you have to lose all your momentum. You get to choose how long it takes.",
  minutes: 9,
  learningGoals: [
    "4.2.A Describe the impulse delivered to an object or system.",
    "4.2.B Relate impulse to the change in momentum.",
  ],
  bigIdea: "Impulse is force times time, and it equals the change in momentum.",
  context: "Momentum changes only when a net force acts. This topic connects the two.",
  sections: [
    section(
      "theorem",
      "Impulse changes momentum",
      [
        "The impulse of a force is the average force multiplied by the time that it acts: J = F_avg Δt. It is a vector with the direction of the force. The impulse of the net force equals the change in momentum: J = Δp = p − p₀.",
        "This is the second law again. If the mass is constant, Δp/Δt = mΔv/Δt = ma.",
        "A 0.15 kg baseball arrives at 40 m/s and leaves the bat at 50 m/s in the opposite direction. Take the first direction as negative: Δp = 0.15(50) − 0.15(−40) = 13.5 kg·m/s. If the hit lasts 0.0010 s, the average force is 13,500 N.",
        [
          "A bounce doubles the change",
          "A ball that bounces back at the same speed has a change in momentum of 2mv, not zero. A ball that sticks to the wall has a change of mv. Put the signs in before you subtract.",
        ],
      ],
      "F_avg Δt = Δp.",
    ),
    section(
      "time",
      "Buy more time",
      [
        "You jump off a wall and land. Your momentum has to go to zero, whatever you do. If you bend your knees, the landing takes longer, and the force on your legs is smaller.",
        graph(
          "Same impulse, two stops",
          "Two rectangles on a graph of force against time. One is tall and narrow, and the other is low and wide. A slider changes the stopping time, and the height of the rectangle changes so that its area stays 600 newton-seconds.",
          [0, 1.1],
          [0, 6500],
          {
            height: 300,
            ticks: { x: 0.2, y: 1000 },
            axisLabels: { x: "t (s)", y: "average force (N)" },
            functions: [{ expr: "600/x", domain: [0.105, 1.1], dashed: true, color: 4 }],
            segments: [
              { from: ["t", 0], to: ["t", "600/t"] },
              { from: [0, "600/t"], to: ["t", "600/t"] },
            ],
            regions: [{ expr: "600/t", base: "0", from: 0, to: "t" }],
            points: [{ at: ["t", "600/t"] }],
            sliders: [
              {
                name: "t",
                min: 0.1,
                max: 1,
                step: 0.05,
                value: 0.2,
                label: "Stopping time (s)",
              },
            ],
          },
        ),
        "The shaded area is the impulse, and it stays at 600 N·s. Make the time twice as long, and the force falls to half.",
        [
          "What an airbag does",
          "It does not reduce the change in momentum. You still go from 25 m/s to zero. It makes the stop longer, so the average force is smaller. Use exactly this sentence pattern on the exam.",
        ],
        sort(
          "Why does it help?",
          "Decide what the action changes for an object that must stop.",
          ["Longer time, smaller force", "Shorter time, larger force"],
          [
            [
              "A catcher pulls the glove back as the ball arrives.",
              0,
              "The ball stops over a longer time.",
            ],
            [
              "A glass falls on a stone floor.",
              1,
              "The stop is very short, so the force is large enough to break it.",
            ],
            [
              "A car’s front end crumples in a crash.",
              0,
              "The passengers take longer to stop.",
            ],
            [
              "A hammer with a hard steel head strikes a nail.",
              1,
              "Steel hardly gives, so the hit is short and the force is large.",
            ],
            [
              "A gymnast lands on a thick mat.",
              0,
              "The mat gives way and makes the stop longer.",
            ],
          ],
        ),
      ],
      "Same Δp. More time, less force.",
    ),
    section(
      "graphs",
      "Two graphs",
      [
        "The area under a graph of net force against time is the impulse. The slope of a graph of momentum against time is the net force.",
        graph(
          "A soft push",
          "A triangle on a graph of net force against time. The force rises from 0 to 30 N at 0.2 s and falls back to 0 at 0.4 s. The area under it is shaded.",
          [0, 0.5],
          [0, 36],
          {
            height: 270,
            ticks: { x: 0.1, y: 10 },
            axisLabels: { x: "t (s)", y: "F_net (N)" },
            functions: [
              { expr: "150x", domain: [0, 0.2] },
              { expr: "60 - 150x", domain: [0.2, 0.4] },
            ],
            regions: [
              { expr: "150x", base: "0", from: 0, to: 0.2 },
              { expr: "60 - 150x", base: "0", from: 0.2, to: 0.4 },
            ],
            interactive: false,
          },
        ),
        "The area is ½(0.4)(30) = 6 N·s. A 3 kg cart that starts from rest leaves with 6/3 = 2 m/s.",
      ],
      "Area of F–t is Δp. Slope of p–t is F_net.",
    ),
  ],
  terms: {
    Impulse:
      "The average force on an object multiplied by the time that it acts. It equals the change in momentum when the force is the net force.",
    "Impulse–momentum theorem":
      "The impulse of the net force on an object equals the object’s change in momentum.",
  },
  connections: [
    {
      type: "Compare",
      title: "Time or distance?",
      body: "A constant net force acts on two carts, a light one and a heavy one, from rest.",
      transferQuestion:
        "After the same time, which quantity is equal for both: momentum or kinetic energy? And after the same distance?",
      feedback:
        "After the same time, the momentum (Δp = FΔt). After the same distance, the kinetic energy (ΔK = Fd).",
    },
  ],
  sourceIds: ["ced", "albert4", "princeton"],
});
