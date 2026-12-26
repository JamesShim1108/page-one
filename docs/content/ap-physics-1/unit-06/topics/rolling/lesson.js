import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.5", {
  summary:
    "Race a hoop and a ball down a ramp. The ball wins every time, whatever they weigh.",
  minutes: 9,
  learningGoals: [
    "6.5.A Describe the kinetic energy of a system that moves and rotates.",
    "6.5.B Describe rolling without slipping.",
    "6.5.C Describe rolling while slipping.",
  ],
  bigIdea:
    "Rolling shares the energy between moving and spinning. The more that goes into the spin, the slower the object moves.",
  context:
    "You have both kinds of kinetic energy and the link v = rω. Rolling uses all of it.",
  sections: [
    section(
      "link",
      "Rolling without slipping",
      [
        "If a wheel rolls and does not slip, its center moves 2πR for each turn. So Δx_cm = RΔθ, v_cm = Rω, and a_cm = Rα.",
        "The point that touches the ground is at rest for an instant. That is why the friction there is static. In the ideal case it does no work, so mechanical energy is conserved while the object rolls.",
        [
          "Static friction, and no loss",
          "A ball that rolls down a rough ramp without slipping loses no mechanical energy to friction. The friction gives the torque that makes the ball spin. In this course, rolling friction is left out.",
        ],
      ],
      "No slipping: v_cm = Rω.",
    ),
    section(
      "race",
      "The race down the ramp",
      [
        "An object of mass M rolls from rest down a height h. Energy: Mgh = ½Mv² + ½Iω². Write I = cMR², with c = 1 for a hoop, ½ for a disk, and ⅖ for a solid ball. With ω = v/R, everything but v, g, h, and c cancels: v = √(2gh/(1 + c)).",
        table(
          "Speeds after a drop of 1 m (g = 10 m/s²)",
          ["Object", "c", "Share of K in the spin", "Speed at the bottom"],
          [
            ["Block that slides, no friction", "0", "0", "4.5 m/s"],
            ["Solid ball", "⅖", "2/7", "3.8 m/s"],
            ["Solid disk", "½", "1/3", "3.7 m/s"],
            ["Hoop", "1", "1/2", "3.2 m/s"],
          ],
        ),
        "The mass and the radius are gone. A bowling ball and a marble, both solid, arrive together.",
        sort(
          "Who wins?",
          "Both start from rest at the same height on the same ramp and roll without slipping.",
          ["The first", "The second", "A tie"],
          [
            [
              "A hoop or a solid disk",
              1,
              "The disk puts less of its energy into the spin.",
            ],
            ["A heavy solid ball or a light solid ball", 2, "The mass cancels."],
            ["A small solid disk or a large solid disk", 2, "The radius cancels."],
            [
              "A solid ball or a hollow ball",
              0,
              "The solid ball has more of its mass close to the axis.",
            ],
            [
              "A block on a smooth ramp or a solid ball that rolls",
              0,
              "The block puts no energy into a spin.",
            ],
          ],
        ),
      ],
      "Shape decides, not mass or size.",
    ),
    section(
      "slip",
      "When it slips",
      [
        "A bowling ball first slides down the lane and hardly spins. The point that touches the lane moves, so the friction is kinetic. It slows the ball, and its torque makes the ball spin faster. While the ball slips, v_cm and Rω are not equal.",
        "At some moment they become equal, and from then on the ball rolls. Kinetic friction took some mechanical energy on the way. For this part, the exam asks for words, not for exact numbers.",
      ],
      "Slipping: kinetic friction, and v ≠ Rω.",
    ),
  ],
  terms: {
    "Rolling without slipping":
      "Rolling in which the point of contact is at rest for an instant, so v_cm = Rω.",
  },
  connections: [
    {
      type: "Combine two topics",
      title: "Up the other side",
      body: "A solid ball rolls without slipping down one hill and then slides up a second hill that is perfectly smooth.",
      transferQuestion: "Does it reach its starting height?",
      feedback:
        "No. On the smooth hill there is no torque, so the ball keeps spinning at the same rate. The energy of the spin does not turn into height.",
    },
  ],
  sourceIds: ["ced", "albert6", "fiveable", "princeton"],
});
