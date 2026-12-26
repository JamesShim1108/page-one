import { lesson as build, routeMap, section, sort } from "../../../kit.js";

export const lesson = build("4.3", {
  summary:
    "Power on a map is control: of people, of land, of water, and sometimes of a strait only 21 miles wide.",
  minutes: 7,
  learningGoals: [
    "PSO-4.C Describe the concepts of political power and territoriality as used by geographers.",
  ],
  bigIdea:
    "To see who has power, ask who controls the people, the land, and the resources.",
  context:
    "The last lesson was about lines. This one is about what lies inside them and why people fight for it.",
  sections: [
    section(
      "land",
      "This place is ours",
      [
        "Territoriality is the connection of people, with their culture and their economy, to land. You can see it at every scale. A family fences its yard. A gang paints its name on a wall. A state sends soldiers to a glacier where no one lives.",
        "It is more than owning. People name the land, bury their dead in it, tell stories about it, and defend it. Jerusalem is small and has no oil, yet it is among the most contested places in the world.",
      ],
      "Land carries identity and not only value.",
    ),
    section(
      "control",
      "Control without a flag",
      [
        "Colonies are nearly gone. Control is not. In neocolonialism, a country is independent on paper, but outside governments, banks, or companies shape its choices. A country that owes billions to a foreign lender, or that sells one crop to one buyer, may find it hard to say no.",
        "Compare the two. Under colonialism, the governor comes from abroad. Under neocolonialism, the president is elected at home, but the terms of the loan are written abroad.",
      ],
      "New kind of control: economic and indirect.",
    ),
    section(
      "squeezed",
      "Straits and shatterbelts",
      [
        routeMap({
          title: "Five narrow places",
          caption:
            "Choke points between Europe and Asia. Coastlines: Natural Earth, public domain.",
          alt: "Map from the Mediterranean to Southeast Asia with five choke points marked: the Strait of Gibraltar, the Suez Canal, the Bab el-Mandeb, the Strait of Hormuz, and the Strait of Malacca. A sea route joins them.",
          view: [-30, -8, 116, 50],
          routes: [
            {
              label: "Europe to East Asia",
              sea: true,
              points: [
                [-9, 38],
                [-5.6, 35.9],
                [5, 38],
                [15, 35],
                [31, 32],
                [32.5, 30],
                [38, 20.5],
                [43.3, 12.6],
                [55, 13],
                [79, 5.2],
                [95, 6],
                [100.5, 3],
                [104.5, 1.4],
                [109, 7],
                [114, 20],
              ],
            },
          ],
          places: [
            {
              name: "Gibraltar",
              at: [-5.6, 35.95],
              clue: "The only natural way from the Mediterranean to the Atlantic",
              side: "left",
            },
            {
              name: "Suez Canal",
              at: [32.5, 30.3],
              clue: "Dug through Egypt, and blocked for six days by one ship in 2021",
            },
            {
              name: "Bab el-Mandeb",
              at: [43.3, 12.6],
              clue: "Between Yemen and the Horn of Africa, at the southern end of the Red Sea",
              side: "left",
            },
            {
              name: "Hormuz",
              at: [56.4, 26.5],
              clue: "The way out for oil from the Persian Gulf",
            },
            {
              name: "Malacca",
              at: [100.5, 3],
              clue: "Between Sumatra and the Malay Peninsula, on the way to China and Japan",
              side: "left",
            },
          ],
        }),
        "A choke point is a narrow passage that is hard to avoid. If ships cannot use Suez, they have to go around the whole of Africa, which adds more than a week. This is why a small country or even a small armed group beside a strait can worry the entire world.",
        "A shatterbelt is a region caught between stronger powers that compete there. It is under pressure from outside and often divided inside. Eastern Europe in the Cold War is the usual example. Southeast Asia in the 1960s is another.",
        sort(
          "Which kind of power?",
          "Choose the idea that fits best.",
          ["Territoriality", "Neocolonialism", "Choke point", "Shatterbelt"],
          [
            [
              "A foreign lender tells a country to cut its spending on schools.",
              1,
              "Control comes through money.",
            ],
            [
              "Two empires each arm a different side in the small countries between them.",
              3,
              "The region is squeezed by outside powers.",
            ],
            [
              "Warships guard a strait 20 miles wide.",
              2,
              "Whoever holds it can stop trade.",
            ],
            [
              "A people refuse any payment for a sacred mountain.",
              0,
              "The land is part of who they are.",
            ],
          ],
        ),
      ],
      "Narrow place: choke point. Squeezed region: shatterbelt.",
    ),
  ],
  terms: {
    Territoriality:
      "The connection of people, their culture, and their economy to the land.",
    Neocolonialism:
      "Control of an independent country by economic or political pressure and not by direct rule.",
    "Choke point":
      "A narrow passage, such as a strait, that is important for trade or defense.",
    Shatterbelt:
      "A region that is caught between stronger, competing powers and is often broken up.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Change the scale",
      body: "In 2021, a container ship ran aground in the Suez Canal and stayed there for six days.",
      transferQuestion: "Give one effect at the local scale and one at the global scale.",
      feedback:
        "Local: businesses in Egyptian towns along the canal lost customers, and tugboats and diggers were brought in. Global: hundreds of ships waited, so goods and parts reached Europe and Asia late. Name the scale in your answer, so that the reader does not have to guess.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
