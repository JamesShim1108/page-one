import { bank as build, question } from "../../../kit.js";

export const bank = build("2.10", [
  question(
    "push-pull",
    1,
    "easy",
    "Which is a push factor?",
    [
      ["Good schools in the new city", "Schools draw people to a place."],
      [
        "Relatives who already live abroad",
        "Family draws people to the place where they are.",
      ],
      ["High wages in another country", "Good pay is a pull."],
      ["A long drought at home", null],
    ],
    "B",
    "It is a reason to leave.",
    "Determine which end of the trip it describes.",
  ),
  question(
    "in-between",
    1,
    "easy",
    "A family sets out for a large city but settles in a town along the way, because the father finds work there. Which migration concept does the job represent?",
    [
      [
        "An intervening obstacle",
        "An obstacle makes the trip harder. The job is welcome.",
      ],
      ["An intervening opportunity", null],
      ["A push factor", "This would be at the place that they left."],
      ["A counterflow", "This is a stream of people who move the other way."],
    ],
    "A",
    "It is something good that stops them before they reach the city.",
    "Both terms describe things along the way. Is this one good or bad for them?",
  ),
  question(
    "push-pull",
    1,
    "easy",
    "People leave a country because its government has banned their religion. What type of push factor is this?",
    [
      ["Cultural and political", null],
      ["Economic and demographic", "The reason is not money or numbers of people."],
      ["Environmental and economic", "The land and jobs are not the reason."],
      ["Demographic and environmental", "Neither ages nor climate is the reason."],
    ],
    "D",
    "Religion is part of culture, and the ban comes from the government.",
    "One factor can belong to two kinds.",
  ),
  question(
    "in-between",
    1,
    "medium",
    "Which is an example of an intervening obstacle?",
    [
      ["A factory that closed in the hometown", "This is a push factor."],
      ["A letter from a friend who found a good job", "This is a pull."],
      ["A visa that costs more than a year’s pay", null],
      [
        "A small town with cheap land beside the route",
        "This is an intervening opportunity.",
      ],
    ],
    "D",
    "It stands between the person and the place that he or she wants to reach.",
    "Identify something that blocks the way.",
  ),
  question(
    "explain",
    2,
    "medium",
    "Millions of people have moved from the countryside of China to its coastal cities since 1980. Which pair explains this best?",
    [
      [
        "Push: cold winters in the cities. Pull: factory work in the villages",
        "The places are reversed, and climate is not the primary cause.",
      ],
      ["Push: low farm incomes. Pull: factory work in the cities", null],
      [
        "Push: factory work in the cities. Pull: low farm incomes",
        "The two labels are reversed.",
      ],
      [
        "Push: too few people in the villages. Pull: too many people in the cities",
        "Neither of these would lead a person to move.",
      ],
    ],
    "C",
    "Farms paid little, and new factories on the coast offered steady wages.",
    "Check that the push belongs to the village and the pull to the city.",
  ),
  question(
    "push-pull",
    1,
    "medium",
    "Rising seas flood farmland on a low island, and families move to the mainland. Which factor is this?",
    [
      [
        "An economic and social pull factor",
        "The flood is at the origin rather than at the destination.",
      ],
      ["A cultural push factor", "The cause is not a way of life or a belief."],
      ["A political pull factor", "No government is involved."],
      ["An environmental push factor", null],
    ],
    "A",
    "A change in the natural world drives people away from their homes.",
    "Find the type of cause, and then the direction.",
  ),
  question(
    "explain",
    1,
    "hard",
    "Which response gives the most complete explanation of a migration?",
    [
      [
        "Many people moved from Ireland to the United States in the 1840s.",
        "This is a fact with no cause.",
      ],
      [
        "The Irish left because of push factors and pull factors in both places.",
        "This names no factor.",
      ],
      [
        "The Irish left because life was hard, and they wanted something better.",
        "This is too general to earn credit.",
      ],
      [
        "The potato crop failed, so Irish families faced hunger and left for cities with jobs.",
        null,
      ],
    ],
    "C",
    "It names a push, says how it led people to leave, and gives a pull.",
    "Identify a specific cause and a clear link to the move.",
  ),
  question(
    "in-between",
    5,
    "hard",
    "Wages are ten times higher in a rich country than in a poor one, but most people in the poor country never move there. Which explanation is most accurate?",
    [
      [
        "Obstacles such as cost, visas, and family ties outweigh the pull for most people.",
        null,
      ],
      [
        "People in poor countries do not know that wages are higher anywhere else.",
        "Most know very well.",
      ],
      [
        "Higher wages are a push factor, so they drive people away from the rich country.",
        "They are a pull factor at the destination.",
      ],
      [
        "Migration occurs only inside countries and never between two of them.",
        "Both kinds are common.",
      ],
    ],
    "B",
    "A strong pull is not enough. A person must also be able to go and be willing to leave.",
    "Consider everything that lies between wanting to move and moving.",
  ),
]);
