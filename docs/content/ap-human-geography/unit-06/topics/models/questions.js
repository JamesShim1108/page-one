import { bank as build, question, stimulus, image } from "../../../kit.js";

const models = stimulus(
  image(
    "city-models-plain",
    "Three drawings of a city, seen from above. A has a small center with four rings around it. B has a small center with wedges that run outward from it. C has a small center and several separate areas of different shapes around it, some with centers of their own.",
    "Three models of a city. Original drawing by Page One.",
  ),
);

export const bank = build("6.5", [
  question(
    "american",
    4,
    "easy",
    "Which model is shown in drawing A?",
    [
      ["The sector model", "This has wedges."],
      ["The concentric-zone model", null],
      ["The multiple-nuclei model", "This has several centers."],
      ["The galactic city model", "This has small centers along a ring road."],
    ],
    "A",
    "Ernest Burgess drew it in the 1920s, based on Chicago.",
    "What shape do you see?",
    models,
  ),
  question(
    "american",
    4,
    "easy",
    "Which idea is behind the model in drawing B?",
    [
      ["All land uses are mixed evenly over the city", "Each wedge has its own use."],
      [
        "The poorest people live farthest from the center",
        "The wedges run from the center outward.",
      ],
      ["A city has many centers of the same size", "This drawing has one."],
      ["Land uses spread outward along transport lines", null],
    ],
    "C",
    "Homer Hoyt saw that industry followed railways and that wealthy areas grew outward in wedges.",
    "What could make a land use grow in one direction?",
    models,
  ),
  question(
    "bidrent",
    1,
    "easy",
    "Why are the tallest buildings usually in the central business district?",
    [
      ["Land there is expensive, so builders go up", null],
      ["People prefer to live in the shade", "This is not a reason."],
      ["City law forbids low buildings there", "The primary reason is price."],
      [
        "The ground there is always the hardest",
        "Builders can adapt to many types of ground.",
      ],
    ],
    "B",
    "When an acre costs a fortune, it pays to put 50 floors on it.",
    "What would you do if each square foot of land cost a great deal?",
  ),
  question(
    "american",
    4,
    "medium",
    "Which model best describes a city with an airport district, a university district, and several business centers?",
    [
      ["Drawing A", "It has only one center."],
      ["Drawing B", "It has one center with wedges."],
      ["Drawing C", null],
      ["None of the drawings", "One of them has separate districts."],
    ],
    "A",
    "In the multiple-nuclei model, each activity can form its own center. Airports attract hotels, and universities attract bookshops.",
    "How many centers does the city have?",
    models,
  ),
  question(
    "regions",
    2,
    "medium",
    "In the Latin American city model, where do the wealthiest people usually live?",
    [
      [
        "In the outermost ring, far from the center",
        "The poorest settlements are often there.",
      ],
      [
        "Next to the factories and the rail yards",
        "Few people with a choice live there.",
      ],
      ["Spread evenly through the city", "The model shows a clear pattern."],
      ["Along a spine that leads out from the center", null],
    ],
    "C",
    "The spine has the best shops, parks, and services. This is nearly the reverse of the pattern in many U.S. cities.",
    "Where are the best services in the model?",
  ),
  question(
    "regions",
    1,
    "medium",
    "What makes the Southeast Asian city model different from the others?",
    [
      ["It has no commercial zones at all outside the center", "It has several."],
      ["Its focus is the old port and not a downtown", null],
      [
        "Its center is a mosque or a temple and not a market",
        "This is not the main feature.",
      ],
      ["Its government sits outside the city", "Government has its own zone inside."],
    ],
    "D",
    "Geographer T. G. McGee based it on cities that had grown as colonial ports.",
    "How did colonial powers use these cities?",
  ),
  question(
    "regions",
    1,
    "hard",
    "Why do models of African cities often show three central business districts?",
    [
      [
        "Each one serves a different religion",
        "The three are based on history and trade.",
      ],
      ["A law requires every city to have three", "No law does."],
      ["Colonial, traditional, and market centers all remain", null],
      ["The first two were destroyed in wars and then rebuilt", "They are all in use."],
    ],
    "A",
    "Colonial powers built a new center with a grid beside the older one, and an open-air market grew up between or near them.",
    "Who built each of the centers?",
  ),
  question(
    "american",
    1,
    "hard",
    "Which is the most important limitation of the Burgess model?",
    [
      ["It is based on one city in the 1920s", null],
      ["It includes too many types of transport", "It includes almost none."],
      ["It was made by a person who had never seen a city", "He lived in Chicago."],
      [
        "It uses circles, which do not exist in nature",
        "The shape is only a way to simplify.",
      ],
    ],
    "C",
    "Highways, suburbs, and shopping malls have changed cities since the 1920s.",
    "When and where was the model made?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "bidrent",
    2,
    "medium",
    "According to bid-rent theory, why are houses with large yards usually far from the center of a city?",
    [
      ["Land costs less there, so households can buy more of it.", null],
      [
        "The edge is the easiest place for everyone to reach.",
        "The center is the easiest place to reach.",
      ],
      [
        "Land costs more there, so only large houses pay.",
        "Land costs less as the distance from the center grows.",
      ],
      [
        "Shops and offices bid the most for land at the edge.",
        "They bid the most for land at the center.",
      ],
    ],
    "D",
    "As access falls, the price of land falls, so people can afford space.",
    "Follow the price of land as you move away from the center.",
    { bookOnly: true },
  ),
]);
