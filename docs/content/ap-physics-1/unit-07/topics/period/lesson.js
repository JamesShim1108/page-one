import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("7.2", {
  summary:
    "Pull a pendulum twice as far to the side, and it still takes the same time to swing.",
  minutes: 7,
  learningGoals: ["7.2.A Describe the frequency and period of an object in SHM."],
  bigIdea:
    "A spring’s period depends on m and k. A pendulum’s depends on L and g. The amplitude does not matter for either one.",
  context: "You know when SHM happens. Next: how long does one cycle take?",
  sections: [
    section(
      "definitions",
      "Period and frequency",
      [
        "The period T is the time for one full cycle: out, back, out the other side, and back again. The frequency f is the number of cycles each second, in hertz (Hz). They are inverses: f = 1/T.",
        "A pendulum that makes 20 full swings in 30 s has T = 1.5 s and f = 0.67 Hz.",
      ],
      "f = 1/T.",
    ),
    section(
      "spring",
      "A mass on a spring",
      [
        "T = 2π√(m/k). A larger mass moves more sluggishly, so the period is longer. A stiffer spring pulls back harder, so the period is shorter.",
        "A 0.50 kg block on a spring with k = 200 N/m has T = 2π√(0.0025) = 2π(0.050) = 0.31 s.",
        graph(
          "Mass and period",
          "A graph of the period against the mass for a spring with k = 200 N/m. The curve starts at the origin and flattens out. Marked points: 0.44 s at 1 kg and 0.89 s at 4 kg.",
          [0, 5],
          [0, 1.1],
          {
            height: 280,
            ticks: { x: 1, y: 0.2 },
            axisLabels: { x: "m (kg)", y: "T (s)" },
            functions: [{ expr: "2*pi*sqrt(x/200)", domain: [0, 5] }],
            points: [
              { at: [1, 0.444], label: "0.44 s", position: "se" },
              { at: [4, 0.889], label: "0.89 s", position: "se" },
            ],
            interactive: false,
          },
        ),
        "Four times the mass gives only twice the period, because of the square root.",
      ],
      "T = 2π√(m/k).",
    ),
    section(
      "pendulum",
      "A simple pendulum",
      [
        "T = 2π√(L/g), for small swings. Only the length and the gravitational field matter. The mass of the bob cancels, as it does in free fall.",
        "A pendulum with a length of 1.0 m has T = 2π√(1.0/10) = 2.0 s. On the Moon, where g is about one sixth as large, the same pendulum takes about 2.4 times as long.",
        sort(
          "What happens to the period?",
          "Each change is made to one oscillator, and nothing else changes.",
          ["Longer", "Shorter", "The same"],
          [
            ["A heavier block is put on the spring.", 0, "T = 2π√(m/k)."],
            [
              "The spring is replaced with a stiffer one.",
              1,
              "k is in the bottom of the fraction.",
            ],
            [
              "The block is pulled twice as far before it is let go.",
              2,
              "The amplitude does not matter.",
            ],
            [
              "The bob of a pendulum is replaced with a heavier one.",
              2,
              "The mass is not in T = 2π√(L/g).",
            ],
            [
              "The cord of a pendulum is made longer.",
              0,
              "L is on the top of the fraction.",
            ],
            [
              "The mass and spring are taken to the Moon.",
              2,
              "g is not in the formula for a spring.",
            ],
          ],
        ),
        [
          "For a straight line, square it",
          "A graph of T against L is a curve. T² = (4π²/g)L is a straight line, so plot T² against L. The slope is 4π²/g. For a spring, plot T² against m, and the slope is 4π²/k.",
        ],
      ],
      "T = 2π√(L/g). No mass, no amplitude.",
    ),
  ],
  terms: {
    Hertz: "The unit of frequency, equal to one cycle per second.",
    "Simple pendulum": "A small mass on a light cord that swings through small angles.",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "A slow grandfather clock",
      body: "A clock with a pendulum runs slow: it loses a minute each day.",
      transferQuestion: "Should you raise or lower the bob?",
      feedback:
        "Raise it. A shorter pendulum has a shorter period, so the clock ticks faster.",
    },
  ],
  sourceIds: ["ced", "albert7", "fiveable", "princeton"],
});
