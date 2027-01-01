import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.4", {
  summary:
    "The major spatial concepts, including location, place, flows, distance decay, and time-space compression.",
  minutes: 8,
  learningGoals: [
    "1.4 (PSO-1.A) Define major geographic concepts that illustrate spatial relationships.",
  ],
  bigIdea:
    "Things that are near each other usually affect each other more. Technology changes what “near” means.",
  context:
    "These are the working words of the course. You will use them in every unit, so learn to use them by name.",
  sections: [
    section(
      "where",
      "Where is it?",
      [
        "Absolute location is an exact position, such as 30° N, 98° W or a street address. It does not change. Relative location says where a place is compared with others, such as “an hour south of Dallas.” It can change when roads, jobs, or neighbors change.",
        table(
          "Site and situation",
          ["Word", "Meaning", "New Orleans, for example"],
          [
            [
              "Site",
              "The physical features of the place itself",
              "Low, wet land beside a river",
            ],
            [
              "Situation",
              "Its position compared with other places",
              "Near the mouth of the Mississippi, so trade passes through",
            ],
          ],
        ),
        "New Orleans has a difficult site and an excellent situation. That is why a city grew there in spite of the floods.",
      ],
      "Absolute: exact. Relative: compared with others.",
    ),
    section(
      "space-and-place",
      "Space and place.",
      [
        "Space is the area between and around things, which can be measured. A place is a location with meaning. A bare field is space. The field where your town holds its fair is a place.",
        "People feel attached to places. Geographers call this a sense of place. When every airport and shopping street looks the same, a place can lose what made it different. That is called placelessness.",
        "Pattern is the arrangement of things in space, such as clustered, dispersed, or linear.",
      ],
      "Space plus meaning makes a place.",
    ),
    section(
      "flows",
      "Flows, distance, and time.",
      [
        "Flows are movements of people, goods, money, or ideas between places. In general, the farther apart two places are, the less they interact. This is distance decay. You probably know more people on your own street than on a street ten miles away.",
        "Technology weakens distance decay. A letter from London to New York once took weeks, and a message now takes less than a second. This is time-space compression: places seem closer because it takes less time to connect them.",
        [
          "The miles did not change",
          "Time-space compression shrinks relative distance, which is time and cost. Absolute distance stays the same.",
        ],
        sort(
          "Which concept?",
          "Choose the idea that fits best.",
          [
            "Distance decay",
            "Time-space compression",
            "Relative location",
            "Sense of place",
          ],
          [
            [
              "Fewer customers come to a store from farther away.",
              0,
              "Interaction falls as distance grows.",
            ],
            [
              "Jets cut the trip across an ocean from days to hours.",
              1,
              "The time between places shrinks.",
            ],
            [
              "“The library is across from the post office.”",
              2,
              "It describes a location by what is near it.",
            ],
            [
              "People come back each year to the same beach town because it feels like home.",
              3,
              "The place has meaning for them.",
            ],
            [
              "Friends on two continents talk by video every day.",
              1,
              "Technology makes the distance matter less.",
            ],
          ],
        ),
      ],
      "Distance usually weakens links. Technology brings places closer in time.",
    ),
  ],
  terms: {
    "Absolute location": "An exact position, such as latitude and longitude.",
    "Relative location": "A position described by its relation to other places.",
    Site: "The physical characteristics of a place.",
    Situation: "The location of a place compared with other places.",
    Space: "The area between and around things, which can be measured.",
    Place: "A location that has meaning because of its physical and human features.",
    "Sense of place": "The strong feelings and meaning that people attach to a place.",
    Flow: "The movement of people, goods, money, or ideas between places.",
    "Distance decay":
      "The tendency for interaction between places to fall as distance grows.",
    "Time-space compression":
      "The reduction in the time it takes to connect places, which makes them seem closer.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "The same words all year",
      body: "Distance decay will explain why most people migrate short distances (Unit 2). Time-space compression will explain how a song or a style spreads in a day (Unit 3). Site and situation will explain where cities grow (Unit 6).",
      transferQuestion:
        "Online shopping has weakened distance decay for some goods. Name a business for which distance still matters a great deal, and say why.",
      feedback:
        "One example is a barber. The customer has to be there in person, so most people choose one close to home or work.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
