import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary:
    "Language, religion, ethnicity, and gender give a place its feel. They can also pull a country together or apart.",
  minutes: 6,
  learningGoals: [
    "PSO-3.D Explain patterns and landscapes of language, religion, ethnicity, and gender.",
  ],
  bigIdea:
    "The same trait can unite one country and divide another. It depends on who shares it.",
  context: "You will use “centripetal” and “centrifugal” again in Unit 4.",
  sections: [
    section(
      "sense-of-place",
      "A sense of place.",
      [
        "Language, religion, and ethnicity help to create a sense of place, the feeling and meaning that people attach to somewhere. People also shape places on purpose: a community garden, a mural, or a street festival. This is called placemaking.",
        order(
          "From the world to the kitchen",
          "Order these from the largest scale to the smallest.",
          [
            "Most people in North Africa and Southwest Asia are Muslim",
            "Iraq has both Sunni and Shia regions",
            "In one city, a street marks the edge between two groups",
            "In one home, two languages are spoken at dinner",
          ],
          "The patterns that you see depend on the scale. A map of countries would show Iraq in one color.",
        ),
      ],
      "Zoom in, and one color on the map becomes many.",
    ),
    section(
      "together-apart",
      "Together or apart.",
      [
        table(
          "Two kinds of force",
          ["Force", "What it does", "Example"],
          [
            [
              "Centripetal",
              "Pulls people together",
              "One national language taught in every school in France",
            ],
            [
              "Centrifugal",
              "Pushes people apart",
              "Two language groups in Belgium, each with its own schools and parties",
            ],
          ],
        ),
        sort(
          "Which force?",
          "Choose the effect on the country as a whole.",
          ["Centripetal", "Centrifugal"],
          [
            ["Nearly everyone celebrates the same national holiday.", 0, "It is shared."],
            [
              "One region has its own religion and wants to leave.",
              1,
              "It divides the country.",
            ],
            [
              "Fans of every group cheer for one national team.",
              0,
              "It gives people something in common.",
            ],
            [
              "A law bans the language of a large minority.",
              1,
              "It turns the minority against the state.",
            ],
          ],
        ),
        [
          "A way to remember",
          "“Petal” parts meet at the center of a flower. “-Fugal” comes from the Latin for “flee,” like “fugitive.”",
        ],
      ],
      "Petals meet at the center. Fugitives flee it.",
    ),
    section(
      "ethnicity-gender",
      "Ethnicity and gender in space.",
      [
        "Ethnicity means belonging to a group that shares ancestry and customs. People of one ethnicity may live close together by choice, for support, or because others kept them out. Often it is some of each.",
        "Gender shapes space too. In some places, custom decides who works in the fields, who goes to market, and who may be out after dark. These patterns change. In 1960, few women worked for pay in many countries where most do today.",
        table(
          "The same map, two causes",
          ["An ethnic neighborhood may form because", "Sign on the ground"],
          [
            [
              "Newcomers want family, food, and a shared language",
              "Shops, places of worship, newspapers",
            ],
            [
              "Landlords or banks refuse them elsewhere",
              "Sharp edges, and poorer services",
            ],
          ],
        ),
      ],
      "Ask whether people chose the pattern or were pushed into it.",
    ),
  ],
  terms: {
    "Sense of place": "The meaning and feeling that people attach to a place.",
    Placemaking: "The way that people shape shared places to give them meaning.",
    "Centripetal force": "Something that pulls the people of a country together.",
    "Centrifugal force": "Something that pushes the people of a country apart.",
    Ethnicity:
      "Belonging to a group that shares ancestry, customs, and often a language or a religion.",
  },
  connections: [
    {
      type: "Compare",
      title: "Many languages, two results",
      body: "Switzerland has four national languages and has been stable for a long time. Other countries with fewer languages have split.",
      transferQuestion: "What could explain the difference?",
      feedback:
        "Language alone does not decide. In Switzerland, each region runs much of its own government, all four languages have official standing, and no group rules the others. Where one group forces its language on the rest, the same variety can become a centrifugal force.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
