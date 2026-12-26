import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.11", {
  summary:
    "A city covers a small patch of the map. The land that feeds it, powers it, and takes its trash is far larger.",
  minutes: 6,
  learningGoals: [
    "SPS-6.B Describe the effectiveness of different attempts to address urban sustainability challenges.",
  ],
  bigIdea:
    "Every fix for a city’s environment has an effect on its people, so judge both.",
  context:
    "This is the last topic of the unit. Topic 6.8 was about design. This one is about whether the fixes work.",
  sections: [
    section(
      "problems",
      "What a city uses up",
      [
        "The ecological footprint of a city is all of the land and water needed to supply its people and take in their waste. It is many times larger than the city itself.",
        "The course description lists the main challenges: sprawl, sanitation, climate change, air and water quality, a large footprint, and energy use.",
        table(
          "Three metropolitan areas, per person (made up for practice)",
          [
            "Area",
            "People per square mile",
            "Miles driven each day",
            "Electricity used each day (kWh)",
          ],
          [
            ["V", "1,900", "36", "38"],
            ["W", "11,500", "8", "13"],
            ["X", "5,200", "19", "24"],
          ],
        ),
        [
          "Dense can be greener",
          "Many students think that crowded cities are the worst for the environment. For each person, the reverse is often true. People drive less, and apartments lose less heat than houses do.",
        ],
      ],
      "Look at the figures per person.",
    ),
    section(
      "responses",
      "Four responses, and a test",
      [
        table(
          "What cities try",
          ["Response", "How it helps", "What can go wrong"],
          [
            [
              "Regional planning",
              "towns act together on water, air, and transit",
              "each town may refuse to give up its say",
            ],
            [
              "Brownfield redevelopment",
              "cleans polluted land and uses it again",
              "cleaning is expensive, and rents nearby may go up",
            ],
            [
              "Urban growth boundary",
              "protects farms and slows sprawl",
              "homes inside the line may cost more",
            ],
            [
              "Farmland protection",
              "pays or helps farmers to keep the land in use",
              "costs public money",
            ],
          ],
        ),
        sort(
          "Which response fits?",
          "Choose the best response to each problem.",
          ["Regional planning", "Brownfield redevelopment", "Urban growth boundary"],
          [
            [
              "A closed factory has left oil in the soil near downtown.",
              1,
              "The site has to be cleaned before it can be used.",
            ],
            [
              "Six towns share a river, and each one pollutes it.",
              0,
              "No town can solve this alone.",
            ],
            [
              "New houses cover 2,000 acres of farmland each year.",
              2,
              "A line would stop building beyond it.",
            ],
            [
              "Buses stop at the city limits, though most riders live outside.",
              0,
              "Transit has to cross borders.",
            ],
          ],
        ),
        "Portland, Oregon, has had a growth boundary since the 1970s. Farms and forests begin where the city stops. People argue about how much the line has added to the price of homes. When you judge a policy, say what it was meant to do, whether it did it, and who paid.",
      ],
      "Goal, result, and cost.",
    ),
  ],
  terms: {
    "Ecological footprint":
      "The land and water needed to supply a population and take in its waste.",
    Brownfield: "A former industrial site that may be polluted.",
    "Urban growth boundary": "A line around a city beyond which new building is limited.",
    "Regional planning":
      "Planning by several local governments together for a whole area.",
    Sanitation: "The safe removal of sewage and trash.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "How well does it work?",
      body: "A question asks you to explain the degree to which urban growth boundaries address sprawl.",
      transferQuestion: "What would a full answer include?",
      feedback:
        "A judgment with evidence on both sides. “They are fairly effective at protecting farmland next to the city, since building beyond the line is limited. But some growth may jump to towns outside the boundary, and homes inside it may become less affordable.”",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
