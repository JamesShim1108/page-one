import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("2.7", {
  summary:
    "Static friction gives as much as it needs to, up to a limit. After that, kinetic friction takes over and pushes with one steady value.",
  minutes: 9,
  learningGoals: [
    "2.7.A Describe kinetic friction between two surfaces.",
    "2.7.B Describe static friction between two surfaces.",
  ],
  bigIdea:
    "Kinetic friction has one value, μ_kF_N. Static friction has a range, from zero up to μ_sF_N.",
  context: "Friction has appeared in every diagram. Now you can find its size.",
  sections: [
    section(
      "kinetic",
      "Kinetic friction",
      [
        "When two surfaces slide past each other, kinetic friction acts on each of them, against its motion relative to the other. Its size is F_f = μ_kF_N. The coefficient μ_k depends on the two materials.",
        "A 20 kg crate slides on a level floor with μ_k = 0.30. The normal force is 200 N, so friction is 0.30(200) = 60 N.",
        [
          "What does not matter",
          "The size of the contact area does not matter, and in this course neither does the speed. A brick slides with the same friction on its wide side as on its narrow side.",
        ],
      ],
      "Sliding: F_f = μ_kF_N.",
    ),
    section(
      "static",
      "Static friction adjusts",
      [
        "Static friction acts when surfaces do not slide. It takes whatever size and direction it needs to prevent sliding, but it has a maximum: F_f ≤ μ_sF_N.",
        graph(
          "Push harder and harder on a crate",
          "A graph of friction against push for a crate with a weight of 200 N. Friction equals the push along a rising line up to 80 N. When the crate starts to slide, friction drops to a constant 60 N.",
          [0, 160],
          [0, 100],
          {
            height: 300,
            ticks: { x: 20, y: 20 },
            axisLabels: { x: "push (N)", y: "friction (N)" },
            functions: [
              {
                expr: "x",
                domain: [0, 80],
                label: "static",
                labelAt: 45,
                labelPosition: "nw",
              },
              {
                expr: "60",
                domain: [80, 160],
                color: 2,
                label: "kinetic",
                labelAt: 125,
                labelPosition: "n",
              },
            ],
            segments: [{ from: [80, 80], to: [80, 60], dashed: true, color: 4 }],
            points: [{ at: [80, 80], label: "starts to slide", position: "ne" }],
            interactive: false,
          },
        ),
        "This crate has μ_s = 0.40 and a weight of 200 N, so static friction can reach 80 N. Push with 50 N, and friction is 50 N: the crate stays at rest. Push with 90 N, and it slides. Then friction is only 60 N, because μ_k is usually smaller than μ_s.",
        sort(
          "How large is the friction?",
          "The crate above is at rest: weight 200 N, μ_s = 0.40, μ_k = 0.30. You push it horizontally.",
          ["0 N", "50 N", "60 N"],
          [
            [
              "You do not push at all.",
              0,
              "Nothing tries to slide the crate, so static friction is zero.",
            ],
            ["You push with 50 N.", 1, "Static friction matches the push."],
            [
              "You push with 100 N.",
              2,
              "The push is over the 80 N limit, so the crate slides.",
            ],
            [
              "You push with 120 N.",
              2,
              "It slides. Kinetic friction does not depend on the push.",
            ],
          ],
        ),
        [
          "Do not reach for μ_sF_N at once",
          "First ask whether the object is about to slip. If it is not, static friction is whatever balances the other forces.",
        ],
      ],
      "At rest: friction matches the push, up to μ_sF_N.",
    ),
    section(
      "ramp",
      "Friction on a ramp",
      [
        "On a ramp, the normal force is mg cos θ. Raise the ramp slowly, and at some angle the box starts to slide. At that moment mg sin θ = μ_s mg cos θ, so μ_s = tan θ. The mass cancels.",
        "That gives you an easy experiment. Put a coin on a book, tilt the book, and measure the angle at which the coin slides.",
      ],
      "The slipping angle gives μ_s = tan θ.",
    ),
  ],
  terms: {
    "Kinetic friction": "The friction between surfaces that slide past each other.",
    "Static friction":
      "The friction between surfaces that do not slide. It adjusts, up to a maximum value.",
    "Coefficient of friction":
      "A number with no unit that compares friction with the normal force for two materials.",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "Why you can walk",
      body: "When you walk, your shoe pushes backward on the ground and does not slip.",
      transferQuestion:
        "What kind of friction acts on your shoe, and in which direction?",
      feedback:
        "Static friction, and it points forward. Friction prevents the shoe from sliding backward, so it is the force that moves you.",
    },
  ],
  sourceIds: ["ced", "albert2", "princeton"],
});
