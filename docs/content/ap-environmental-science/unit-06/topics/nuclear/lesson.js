import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.6", {
  summary:
    "How nuclear fission generates electricity, and the risks of accidents and radioactive waste.",
  minutes: 8,
  learningGoals: [
    "ENG-3.G Describe the use of nuclear energy in power generation.",
    "ENG-3.H Describe the effects of the use of nuclear energy on the environment.",
  ],
  bigIdea:
    "A nuclear plant boils water with heat from splitting uranium. It adds little carbon to the air and leaves waste that must be guarded for thousands of years.",
  context:
    "Free-response questions on this topic often ask about the parts of a reactor, its waste, and its warm water. This lesson covers all three.",
  sections: [
    section(
      "fission",
      "How it works",
      [
        order(
          "Inside a nuclear plant",
          "Put the steps in order.",
          [
            "A neutron strikes an atom of uranium-235.",
            "The atom splits and releases heat and more neutrons.",
            "Those neutrons split more atoms.",
            "The heat turns water into steam.",
            "The steam spins a turbine, which turns a generator.",
          ],
          "From the fourth step on, this is the same as a coal plant.",
        ),
        table(
          "Parts of a reactor",
          ["Part", "Job"],
          [
            ["Fuel rods", "hold the uranium-235"],
            ["Control rods", "absorb neutrons to slow or stop the reaction"],
            ["Coolant, often water", "carries heat away from the core"],
            ["Containment building", "keeps radiation in if something goes wrong"],
          ],
        ),
      ],
      "Fission makes the heat. Steam does the work.",
    ),
    section(
      "halflife",
      "Half-life",
      [
        graph(
          "What is left of 100 g after each half-life",
          "A curve that falls quickly and then slowly. It passes through 100 g at 0, 50 at 1 half-life, 25 at 2, 12.5 at 3, and about 6 at 4.",
          [0, 5],
          [0, 110],
          {
            axisLabels: { x: "half-lives", y: "grams left" },
            ticks: { x: 1, y: 25 },
            functions: [{ expr: "100*0.5^x" }],
            points: [
              { at: [1, 50], label: "50", position: "ne" },
              { at: [2, 25], label: "25", position: "ne" },
              { at: [3, 12.5], label: "12.5", position: "ne" },
            ],
          },
        ),
        "A radioactive element gives off radiation as its nuclei change. Its half-life is the time that it takes for half of it to decay. After each half-life, half of what is left remains.",
        "Suppose that a sample of 80 g has a half-life of 5 years. After 15 years, 15 ÷ 5 = 3 half-lives have passed: 80 → 40 → 20 → 10 g.",
        [
          "It never “runs out” in two half-lives",
          "After one half-life, half is left. After two, a quarter is left, and not zero.",
        ],
      ],
      "Halve what is left, and not what you started with.",
    ),
    section(
      "judge",
      "Clean air, dangerous waste",
      [
        sort(
          "Benefit or problem?",
          "Sort each fact about nuclear power.",
          ["Benefit", "Problem"],
          [
            [
              "It releases no air pollutants while it runs.",
              0,
              "Fission does not burn anything.",
            ],
            [
              "Used fuel stays radioactive for thousands of years.",
              1,
              "It has to be stored safely for longer than any country has existed.",
            ],
            [
              "It returns warm water to a river.",
              1,
              "This is thermal pollution, as in a coal plant.",
            ],
            [
              "A small amount of fuel makes a great deal of electricity.",
              0,
              "Fission releases far more energy than burning does.",
            ],
          ],
        ),
        table(
          "Three accidents to know",
          ["Place and year", "What happened"],
          [
            [
              "Three Mile Island, Pennsylvania, 1979",
              "part of the core melted, and a small amount of radiation was released",
            ],
            [
              "Chernobyl, Ukraine, 1986",
              "an explosion and fire spread radiation over much of Europe",
            ],
            [
              "Fukushima, Japan, 2011",
              "a tsunami cut off the power that cooled the reactors",
            ],
          ],
        ),
        "Uranium is mined and limited, so nuclear power is nonrenewable.",
      ],
      "Low carbon, long-lived waste, rare but serious accidents.",
    ),
  ],
  terms: {
    "Nuclear fission":
      "The splitting of the nucleus of an atom, which releases a great deal of heat.",
    "Uranium-235": "The form of uranium that is split in most nuclear power plants.",
    "Control rod": "A rod that absorbs neutrons to slow a nuclear reaction.",
    "Half-life": "The time that it takes for half of a radioactive sample to decay.",
    "Radioactive waste": "Used fuel and other material that gives off radiation.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Work backward",
      body: "A sample of waste gives off 1/32 of the radiation that it once did. Its half-life is 30 years.",
      transferQuestion: "How long has it been stored?",
      feedback:
        "1/32 is 1/2 multiplied by itself five times, so five half-lives have passed. 5 × 30 = 150 years.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6", "princeton-8"],
});
