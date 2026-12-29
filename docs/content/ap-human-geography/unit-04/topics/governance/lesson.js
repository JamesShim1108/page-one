import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.7", {
  summary:
    "Does the capital decide, or do the regions? You can often see the answer on a railway map.",
  minutes: 6,
  learningGoals: [
    "IMP-4.C Define federal and unitary states.",
    "IMP-4.D Explain how federal and unitary states affect spatial organization.",
  ],
  bigIdea:
    "In a unitary state, power sits in the center. In a federal state, it is spread among places.",
  context:
    "The last lesson looked at lines inside a state. This one asks how much power the places inside those lines have.",
  sections: [
    section(
      "systems",
      "One center or many",
      [
        table(
          "Two ways to divide power",
          ["Question", "Unitary", "Federal"],
          [
            [
              "Who holds most of the power?",
              "the central government",
              "shared between the center and the regions",
            ],
            [
              "Can the center take power back from regions?",
              "usually, by passing a law",
              "no, the constitution protects it",
            ],
            ["Are laws the same everywhere?", "mostly", "often not"],
            [
              "Examples",
              "France, Japan, Egypt",
              "the United States, Germany, Nigeria, India",
            ],
          ],
        ),
        "Most of the world’s states are unitary. Many of the largest are federal, such as Canada, Brazil, Australia, and Russia, at least on paper.",
        [
          "It is not about democracy",
          "Unitary does not mean dictatorship, and federal does not mean free. Japan is unitary and democratic. The words describe where power sits and not how leaders are chosen.",
        ],
      ],
      "Can the center take it back? Then it is unitary.",
    ),
    section(
      "choosing",
      "Why choose one or the other?",
      [
        sort(
          "Unitary or federal?",
          "Which system would probably suit each country better?",
          ["Unitary", "Federal"],
          [
            [
              "A small island where nearly everyone shares one culture",
              0,
              "There are few regional differences to respect.",
            ],
            [
              "A country with 22 official languages and more than a billion people",
              1,
              "India lets its states make many decisions.",
            ],
            [
              "A country that wants the same schools and laws in every town",
              0,
              "One center can set one standard.",
            ],
            [
              "A country where three large groups each live in their own region",
              1,
              "Each one can run its own schools and courts.",
            ],
          ],
        ),
        "Nature does not decide this. Governments do, and they change their minds. Nigeria has gone from 3 regions to 36 states, partly so that no single group could control the country.",
      ],
      "Large and diverse often means federal.",
    ),
    section(
      "effects",
      "What it does to the map",
      [
        "In a unitary state, ministries, head offices, and jobs collect in the capital. High-speed railways in France spread out from Paris like the spokes of a wheel. The countryside can feel forgotten.",
        "In a federal state, there are more centers of power. Germany has its government in Berlin, its largest banks in Frankfurt, and its highest court in Karlsruhe. The cost is that rules differ. A nurse who moves from one U.S. state to another may need a new license.",
      ],
      "One strong center, or several.",
    ),
  ],
  terms: {
    "Unitary state": "A state in which the central government holds most of the power.",
    "Federal state":
      "A state in which power is divided between a central government and regional governments, and the constitution protects this.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain both sides",
      body: "A country with five large ethnic regions is writing a new constitution.",
      transferQuestion: "Give one advantage and one risk of choosing a federal system.",
      feedback:
        "Advantage: each region can make laws on schools and language that fit its people, so they are less likely to want to leave. Risk: strong regional governments may build a regional identity and give leaders the means to push for independence. Both answers name an effect on the state.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
