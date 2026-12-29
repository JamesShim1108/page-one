import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.4", {
  summary:
    "Energy changes its form, and the total never changes. The trick is to say what your system is.",
  minutes: 13,
  learningGoals: [
    "3.4.A Describe the energies in a system.",
    "3.4.B Use the conservation of mechanical energy to describe a system.",
    "3.4.C Explain how the choice of a system decides whether its energy changes.",
  ],
  bigIdea:
    "Whatever leaves one form of energy shows up in another form, or in another place.",
  context:
    "You have kinetic energy, potential energy, and work. Put them in one equation.",
  sections: [
    section(
      "mechanical",
      "Mechanical energy",
      [
        "Mechanical energy is the kinetic energy plus the potential energy of a system: E = K + U. If no outside force does work on the system, and no friction acts inside it, then E stays the same: K₁ + U₁ = K₂ + U₂.",
        graph(
          "A 1 kg ball falls 20 m",
          "Two straight lines against height, from 0 to 20 m. Potential energy rises from 0 to 200 J. Kinetic energy falls from 200 to 0 J. A dashed line at 200 J shows the total. A slider sets the height, and dots mark both energies.",
          [0, 27],
          [0, 230],
          {
            height: 310,
            ticks: { x: 4, y: 50 },
            axisLabels: { x: "height (m)", y: "energy (J)" },
            functions: [
              {
                expr: "10x",
                domain: [0, 20],
                label: "U",
                labelAt: 17,
                labelPosition: "nw",
              },
              {
                expr: "200 - 10x",
                domain: [0, 20],
                color: 2,
                label: "K",
                labelAt: 3,
                labelPosition: "ne",
              },
              {
                expr: "200",
                domain: [0, 20],
                dashed: true,
                color: 4,
                label: "total",
                labelAt: 10,
              },
            ],
            points: [{ at: ["h", "10*h"] }, { at: ["h", "200 - 10*h"], color: 2 }],
            sliders: [
              { name: "h", min: 0, max: 20, step: 1, value: 15, label: "Height (m)" },
            ],
          },
        ),
        "A roller coaster starts from rest 45 m above the bottom of a track without friction. How fast is it at the bottom? mgh = ½mv², so v = √(2gh) = √900 = 30 m/s. The mass cancels, and the shape of the track does not matter.",
      ],
      "No friction, no outside work: K + U is constant.",
    ),
    section(
      "system",
      "Your system decides the equation",
      [
        "Is gravity a force that does work, or is it part of the potential energy? That depends on what you call the system.",
        table(
          "A ball falls",
          ["System", "What you write"],
          [
            [
              "The ball alone",
              "Gravity is external and does work: W = mgh = ΔK. There is no U.",
            ],
            [
              "The ball and Earth",
              "Gravity is internal: ΔK + ΔU = 0. No work comes from outside.",
            ],
          ],
        ),
        [
          "Do not count gravity twice",
          "Use the work done by gravity, or use mgh as potential energy. Never use both in one equation. The same rule holds for a spring.",
        ],
        "A single object, treated as a point, can have only kinetic energy. For potential energy, the system needs at least two objects that interact, or an object that changes its shape, such as a spring.",
      ],
      "Work by gravity or mgh. Never both.",
    ),
    section(
      "friction",
      "When friction acts",
      [
        "Friction turns mechanical energy into thermal energy and sound. The energy is not destroyed. It is just no longer in K or U. Write: K₁ + U₁ = K₂ + U₂ + F_f d.",
        "A 4 kg box slides from rest down a rough ramp that is 5 m long and 3 m high. Friction is 12 N. At the top U = 120 J. Friction takes 12(5) = 60 J. That leaves 60 J of kinetic energy at the bottom, so v = √30 = 5.5 m/s.",
        "If something pushes from outside, add its work to the left side. A motor puts energy in, and brakes take it out.",
        order(
          "Write an energy equation",
          "Put the steps in order.",
          [
            "Choose the system",
            "Choose the start and the end, and set the zero for height",
            "List the kinetic and potential energy at the start and at the end",
            "Add the work of outside forces and the energy that friction takes",
            "Solve, and check that the answer makes sense",
          ],
          "The system comes first, because it decides which energies and which works appear.",
        ),
      ],
      "Friction moves energy out of K + U.",
    ),
    section(
      "charts",
      "Energy bar charts",
      [
        "A bar chart shows each kind of energy as a bar at the start and at the end. The bars at the end have the same total height as the bars at the start, plus or minus any work from outside.",
        sort(
          "Which energy is largest?",
          "A block is pushed against a spring and let go. It slides along a smooth floor and then up a smooth ramp, where it stops for an instant.",
          ["Spring energy", "Kinetic energy", "Gravitational energy"],
          [
            [
              "The block is held against the squeezed spring.",
              0,
              "All the energy is in the spring.",
            ],
            [
              "The block slides along the floor after it leaves the spring.",
              1,
              "The spring is relaxed, and the height is zero.",
            ],
            [
              "The block stops for an instant on the ramp.",
              2,
              "The speed is zero, and the height is greatest.",
            ],
            [
              "The block comes back to the floor.",
              1,
              "The height is zero again, and the energy is in the motion.",
            ],
          ],
        ),
      ],
      "Same total, different bars.",
    ),
  ],
  terms: {
    "Mechanical energy": "The sum of the kinetic and potential energies of a system.",
    "Conservation of energy":
      "Energy is never made or destroyed. It changes form or moves between a system and its surroundings.",
    "Dissipated energy":
      "Mechanical energy that friction or air resistance has turned into thermal energy or sound.",
  },
  connections: [
    {
      type: "Combine two topics",
      title: "Safe through the loop?",
      body: "A car starts from rest at height h on a smooth track and goes through a loop with radius r. At the top of the loop it needs v² = gr (Topic 2.9).",
      transferQuestion: "What is the smallest h?",
      feedback:
        "The top of the loop is at 2r. Energy: mgh = mg(2r) + ½m(gr), so h = 2.5r.",
    },
  ],
  sourceIds: ["ced", "albert3", "princeton"],
});
