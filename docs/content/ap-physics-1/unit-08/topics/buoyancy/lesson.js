import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.3", {
  summary:
    "A steel ship floats, and a steel nail sinks. The difference is how much water each one pushes aside.",
  minutes: 11,
  learningGoals: [
    "8.3.A Use Newton’s laws to describe a fluid.",
    "8.3.B Describe the buoyant force on an object in a fluid.",
  ],
  bigIdea:
    "The buoyant force equals the weight of the fluid that the object pushes aside.",
  context:
    "Pressure grows with depth. So the push on the bottom of an object is greater than the push on its top.",
  sections: [
    section(
      "source",
      "Where the force comes from",
      [
        "A fluid pushes on every side of an object. The pushes from the left and the right cancel. The bottom is deeper than the top, so the push up is greater than the push down. The difference is the buoyant force, F_B, and it points up.",
        "How large is it? Imagine that the object is replaced with water of the same shape. That water would stay in place, so the surrounding water must hold up exactly its weight. This is Archimedes’ principle: F_B = ρVg, with the density of the fluid and the volume of the fluid that is pushed aside.",
        [
          "Use the density of the fluid",
          "Not that of the object. And use only the volume that is under the surface.",
        ],
        "Newton’s laws work for the fluid too. Its particles push on each other and on the walls, and all these pushes together are what we see as pressure and flow.",
      ],
      "F_B = ρ_fluid V_displaced g.",
    ),
    section(
      "float",
      "Float, sink, or hang",
      [
        "Two forces act on an object that is under water: its weight, ρ_obj Vg, and the buoyant force, ρ_fluid Vg. The volumes are the same, so compare the densities.",
        table(
          "An object let go under water",
          ["Density of the object", "Net force", "What it does"],
          [
            ["Greater than that of the fluid", "Down", "Sinks"],
            ["Equal", "Zero", "Stays where it is"],
            ["Less than that of the fluid", "Up", "Rises, and then floats"],
          ],
        ),
        "A floating object is at rest, so F_B = mg. It sinks in just far enough to push aside its own weight in fluid. The part that is under the surface is ρ_obj/ρ_fluid. For ice in fresh water, this is 920/1,000 = 92%.",
        graph(
          "How much of it is under water?",
          "A square block that floats in water. The dashed line is the surface. A slider changes the density of the block from 100 to 1,000 kg/m³, and the block sinks deeper: the part under the surface is the density divided by 1,000.",
          [-4, 4],
          [-2.6, 2.6],
          {
            height: 300,
            axes: false,
            tickLabels: false,
            grid: false,
            regions: [
              { expr: "2 - 2*d/1000", base: "0", from: -1, to: 1 },
              { expr: "0", base: "-2*d/1000", from: -1, to: 1, color: 2 },
            ],
            segments: [
              {
                from: [-3.8, 0],
                to: [3.8, 0],
                dashed: true,
                color: 4,
                label: "surface",
                labelAt: 2.8,
              },
              { from: [-1, "2 - 2*d/1000"], to: [1, "2 - 2*d/1000"] },
              { from: [-1, "-2*d/1000"], to: [1, "-2*d/1000"] },
              { from: [-1, "-2*d/1000"], to: [-1, "2 - 2*d/1000"] },
              { from: [1, "-2*d/1000"], to: [1, "2 - 2*d/1000"] },
            ],
            sliders: [
              {
                name: "d",
                min: 100,
                max: 1000,
                step: 50,
                value: 900,
                label: "Density of the block (kg/m³)",
              },
            ],
          },
        ),
        "The steel of a ship is dense. But the ship is mostly air inside, so its average density is less than that of water.",
        sort(
          "Larger, smaller, or the same?",
          "A solid ball is held completely under water. How does each change affect the buoyant force on it?",
          ["Larger", "Smaller", "The same"],
          [
            [
              "Hold it twice as deep.",
              2,
              "The volume of the water pushed aside is the same.",
            ],
            [
              "Use a steel ball in place of a wooden ball of the same size.",
              2,
              "Only the volume and the fluid matter.",
            ],
            ["Use a larger ball.", 0, "It pushes aside more water."],
            ["Move it into sea water.", 0, "Sea water is denser."],
            [
              "Lift it until half of it is out of the water.",
              1,
              "It now pushes aside only half as much.",
            ],
          ],
        ),
      ],
      "Floating: the buoyant force equals the weight.",
    ),
    section(
      "apparent",
      "Lighter under water",
      [
        "Hang a stone from a spring scale, and lower it into water. The scale shows less, because the water helps to hold the stone: F_scale = mg − F_B.",
        "A stone weighs 30 N in air and 20 N in water. So F_B = 10 N, and the water pushed aside weighs 10 N. Its volume is 10/(1,000 · 10) = 0.001 m³. The stone has the same volume and a mass of 3 kg, so its density is 3,000 kg/m³.",
        order(
          "Solve a buoyancy problem",
          "Put the steps in order.",
          [
            "Draw the free-body diagram of the object",
            "Decide how much of it is under the surface",
            "Write F_B with the density of the fluid and this volume",
            "Write ΣF = ma, with a = 0 if the object is at rest",
            "Solve, and compare the densities to check",
          ],
          "The buoyant force is one more arrow on a diagram that you already know. The rest is Newton’s second law.",
        ),
      ],
      "F_scale = mg − F_B.",
    ),
  ],
  terms: {
    "Buoyant force": "The net upward force that a fluid exerts on an object in it.",
    "Archimedes’ principle":
      "The buoyant force equals the weight of the fluid that the object pushes aside.",
  },
  connections: [
    {
      type: "Classic puzzle",
      title: "The stone in the boat",
      body: "A boat with a stone in it floats in a small pool. You throw the stone into the water, and it sinks.",
      transferQuestion:
        "Does the level of the water in the pool rise, fall, or stay the same?",
      feedback:
        "It falls. In the boat, the stone made the boat push aside the stone’s weight in water. On the bottom, it pushes aside only its own volume, which is less, because stone is denser than water.",
    },
  ],
  sourceIds: ["ced", "albert8", "fiveable", "princeton"],
});
