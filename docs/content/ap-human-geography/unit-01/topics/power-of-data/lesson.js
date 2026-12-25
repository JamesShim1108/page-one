import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "Data about places move money, votes, stores, and help. Mistakes in the data move them too.",
  minutes: 6,
  learningGoals: [
    "1.3 (IMP-1.C) Explain the geographical effects of decisions made using geographical information.",
  ],
  bigIdea:
    "When someone uses a map to make a decision, the map changes the world that it describes.",
  context:
    "You know how the data are collected. This topic asks what people do with them. On Fiveable, students miss more practice questions here than in any other topic of the unit.",
  sections: [
    section(
      "who-uses-it",
      "Four kinds of users.",
      [
        table(
          "Who decides what",
          ["User", "Data", "Decision"],
          [
            ["A person", "Travel times and rents", "Where to live"],
            ["A business", "Incomes, traffic, and rival stores", "Where to open a shop"],
            ["An organization", "Reports of hunger or disease", "Where to send help"],
            [
              "A government",
              "Census counts",
              "Where to build schools and how to divide seats",
            ],
          ],
        ),
        "In the United States, census counts decide how many seats each state has in the House of Representatives. They also help to decide where large amounts of federal money go.",
        sort(
          "Who is deciding?",
          "Choose the kind of user.",
          ["Person", "Business", "Organization", "Government"],
          [
            [
              "A family checks a flood map before it buys a home.",
              0,
              "It is a personal choice.",
            ],
            [
              "A coffee company looks for a corner with many walkers.",
              1,
              "The goal is to sell more.",
            ],
            [
              "The Red Cross sends water where a satellite shows the worst damage.",
              2,
              "It is an aid group.",
            ],
            [
              "A city uses ages from the census to place a new senior center.",
              3,
              "A public body is planning services.",
            ],
          ],
        ),
      ],
      "People, businesses, organizations, and governments all act on geographic data.",
    ),
    section(
      "effects",
      "From a number to a change on the ground.",
      [
        order(
          "How data reshape a place",
          "Put the steps in order.",
          [
            "A census shows that a suburb has grown fast",
            "The school district sees that its schools will be full",
            "It builds a new school on the edge of town",
            "Families choose homes near the new school",
            "The edge of town grows even faster",
          ],
          "The decision came from the data, and it then changed the data. Effects like this are what “explain the geographic effects” is asking for.",
        ),
        "So a full answer goes one step past the decision. Do not stop at “the store opened there.” Say what changed for the place: traffic, jobs, rents, or who moves in.",
      ],
      "Data, decision, and then the effect on the place.",
    ),
    section(
      "limits",
      "When the data are wrong or incomplete.",
      [
        "If a group is undercounted, its area may get fewer seats and less money for ten years, until the next census. If a map is out of date, help may go to the wrong place.",
        "Data can also harm people on purpose. In the 1930s, U.S. government maps graded neighborhoods for lending, and areas where Black families lived were often marked in red as the worst risk. This practice, called redlining, made it hard to get a home loan there for decades.",
        [
          "Name a specific limit",
          "“The data could be wrong” is too vague. Say who is missing, how old the data are, or which scale hides the detail.",
        ],
      ],
      "Ask who is missing, how old it is, and who made it.",
    ),
  ],
  terms: {
    "Geospatial data": "Data that are tied to a location.",
    Undercount: "A count that misses some people.",
    Redlining:
      "Refusing loans or services to people because of the neighborhood where they live, often because of race.",
    "Census data": "Information from an official count of a population.",
  },
  connections: [
    {
      type: "Today",
      title: "Your phone is a source",
      body: "Phones report where they are. Companies use this to show traffic, and also to learn which stores people visit. The same data can help a city to plan bus routes and can also reveal private habits.",
      transferQuestion:
        "Give one benefit and one risk of a city using location data from phones.",
      feedback:
        "A benefit is that buses can run where and when people travel. A risk is a loss of privacy. Another is that people without phones are missing, so their routes may be overlooked.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
