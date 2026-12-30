import { bank as build, question } from "../../../kit.js";

export const bank = build("3.2", [
  question(
    "what-you-see",
    1,
    "easy",
    "What is a cultural landscape?",
    [
      ["A painting of mountains or fields", "This is a landscape in art."],
      ["Land that no one has ever changed", "This is a natural landscape."],
      ["A map of the climate of a region", "This shows weather rather than people."],
      ["The mark that people leave on land", null],
    ],
    "A",
    "Farms, signs, churches, and street plans are all part of it.",
    "What would not be there without people?",
  ),
  question(
    "layers",
    1,
    "easy",
    "Which term describes groups that follow one another in a place and each leave marks on it?",
    [
      ["Cultural relativism", "This is a way of studying a culture."],
      ["Sequent occupance", null],
      ["Time-space compression", "This concerns distance and technology."],
      ["Contagious diffusion", "This is a way that ideas spread."],
    ],
    "D",
    "“Sequent” means following. “Occupance” means living in a place.",
    "Consider a sequence of occupants.",
  ),
  question(
    "what-you-see",
    1,
    "easy",
    "What is a toponym?",
    [
      ["A place name", null],
      ["A tall building", "This is unrelated to names."],
      ["A sacred river", "It may have a toponym, but the word means the name."],
      ["A map symbol", "This is part of a legend."],
    ],
    "D",
    "“Los Angeles” and “Cairo, Illinois” are toponyms.",
    "“-onym” means name, as in “synonym.”",
  ),
  question(
    "layers",
    4,
    "medium",
    "A photograph shows a Roman arch, a medieval church, and an office tower on one street. What does it best illustrate?",
    [
      ["A region with no cultural landscape", "The street is full of cultural features."],
      [
        "The spread of one religion around the world",
        "Only one of the three is religious.",
      ],
      ["Many times leaving marks in one place", null],
      ["A government rule that all buildings must match", "They clearly do not."],
    ],
    "B",
    "The three buildings are layers of the city’s past.",
    "How many centuries can you see?",
  ),
  question(
    "beliefs",
    1,
    "medium",
    "A company wants to build a ski lift on a mountain that a Native nation holds sacred. What is the source of the conflict?",
    [
      ["The two sides see the same land differently.", null],
      [
        "The two sides disagree about where the mountain is.",
        "Its location is not in doubt.",
      ],
      ["The mountain is too low for snow.", "Then there would be no plan for a lift."],
      [
        "The nation wants to build a lift of its own.",
        "The nation wants to protect the place.",
      ],
    ],
    "D",
    "The company sees a resource. The nation sees a holy place.",
    "What does the mountain mean to each side?",
  ),
  question(
    "what-you-see",
    2,
    "medium",
    "In part of Louisiana, farm lots are long and thin, and each one touches the river. What best explains the pattern?",
    [
      [
        "The soil is poor everywhere except on hills.",
        "The lots run to the river rather than to hills.",
      ],
      ["English law required square farms.", "These lots are not square."],
      ["Modern highways were built before the farms.", "The farms came first."],
      ["French settlers gave each farm a share of the river.", null],
    ],
    "B",
    "The river was the main road, so each family needed to reach it. This is the French long-lot system.",
    "Why would every farmer want to touch the river?",
  ),
  question(
    "beliefs",
    1,
    "hard",
    "Which is the best explanation, and not only a description, of a cultural landscape?",
    [
      [
        "The neighborhood has many shops with bright signs in Korean.",
        "This says what is there rather than why.",
      ],
      [
        "The neighborhood is busy, colorful, and popular with visitors.",
        "This gives an impression.",
      ],
      [
        "The shops have Korean signs because immigrants settled together near work and served one another.",
        null,
      ],
      [
        "The neighborhood is two miles from the center of the city, next to a park and a railway line.",
        "This gives its location.",
      ],
    ],
    "A",
    "It names the people and the process that produced what we see.",
    "Identify “because.”",
  ),
  question(
    "layers",
    1,
    "hard",
    "A country changes the names of streets that honored its former colonial rulers. What does this demonstrate about toponyms?",
    [
      ["They never change once they are on a map.", "These have changed."],
      ["They express who holds power and what a society wants to remember.", null],
      [
        "They have no link to culture or politics.",
        "The change was made for political reasons.",
      ],
      [
        "They are chosen only for the convenience of drivers and people who deliver the mail.",
        "New names are less convenient at first.",
      ],
    ],
    "D",
    "A new name is a statement about the past and about who belongs.",
    "Why would anyone go to the trouble?",
  ),
]);
