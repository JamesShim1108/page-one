import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.10", {
  summary:
    "Dig deep enough anywhere, and the rock is hot. In a few lucky places, you do not have to dig very far.",
  minutes: 4,
  learningGoals: [
    "ENG-3.N Describe the use of geothermal energy in power generation.",
    "ENG-3.O Describe the effects of the use of geothermal energy in power generation on the environment.",
  ],
  bigIdea:
    "Heat from inside the Earth makes steam, and the steam turns a generator. The hard part is reaching the heat.",
  context:
    "Use the power plant chain from Topic 6.5. Only the source of heat has changed.",
  sections: [
    section(
      "how",
      "Steam without a fire",
      [
        order(
          "From hot rock to electricity",
          "Put the steps in order.",
          [
            "Water is sent down a well to hot rock.",
            "The rock heats the water.",
            "Steam rises through another well.",
            "The steam spins a turbine and turns a generator.",
            "Cooled water is sent back down.",
          ],
          "Sending the water back helps to keep the source going.",
        ),
        "The best places are near plate boundaries and hot spots, where magma is close to the surface. Iceland, New Zealand, Kenya, and parts of California make electricity this way.",
      ],
      "Hot rock replaces the fire.",
    ),
    section(
      "limits",
      "Good and bad",
      [
        table(
          "Judge it",
          ["For", "Against"],
          [
            ["runs day and night", "wells are very expensive"],
            ["burns no fuel", "easy to reach in only a few parts of the world"],
            [
              "uses little land",
              "can release hydrogen sulfide, a toxic gas that smells of rotten eggs",
            ],
          ],
        ),
        sort(
          "For or against?",
          "Sort each fact.",
          ["For", "Against"],
          [
            [
              "It makes electricity at night.",
              0,
              "The Earth’s heat does not depend on the sun.",
            ],
            [
              "A country far from any plate boundary would have to drill many kilometers.",
              1,
              "The cost would be too high.",
            ],
            ["Gas from the wells smells of rotten eggs.", 1, "It is hydrogen sulfide."],
            ["The plant burns no fuel.", 0, "Hot rock supplies the heat."],
          ],
        ),
        [
          "Two things with one name",
          "A geothermal power plant uses very hot rock deep in the Earth. A ground-source heat pump uses the steady, mild temperature a few meters down to heat or cool a house, and it works almost anywhere.",
        ],
      ],
      "Steady and clean, but only where the heat is close.",
    ),
  ],
  terms: {
    "Geothermal energy": "Energy from heat stored inside the Earth.",
    "Hydrogen sulfide":
      "A toxic gas that smells of rotten eggs and can escape from geothermal wells.",
    "Ground-source heat pump":
      "A system that uses the steady temperature of shallow ground to heat and cool a building.",
  },
  connections: [
    {
      type: "Course link",
      title: "Back to plate boundaries",
      body: "Japan has more than 100 active volcanoes and must buy most of its fuel from other countries.",
      transferQuestion:
        "Would you expect Japan to have good places for geothermal power? Explain.",
      feedback:
        "Yes. Japan lies where plates meet and one sinks under another, which makes magma. Hot rock is therefore close to the surface in many places.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
