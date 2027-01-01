import { bank as build, question } from "../../../kit.js";

export const bank = build("4.3", [
  question(
    "squeezed",
    1,
    "easy",
    "What is a choke point?",
    [
      [
        "A region where several cultures meet and often clash",
        "This might be a shatterbelt.",
      ],
      ["A narrow passage that is important for travel or trade", null],
      [
        "A border that has been closed because of a dispute",
        "This concerns policy rather than shape.",
      ],
      [
        "A city whose streets carry too much traffic",
        "The term is used for much larger routes.",
      ],
    ],
    "A",
    "Whoever controls a choke point can affect the trade of many countries.",
    "Picture the neck of a bottle.",
  ),
  question(
    "squeezed",
    1,
    "easy",
    "Which of the following is a choke point?",
    [
      ["The Sahara", "This is a large desert."],
      ["The Great Plains", "This is a wide, open region."],
      ["The middle of the Pacific Ocean", "Ships can pass anywhere."],
      ["The Strait of Hormuz", null],
    ],
    "B",
    "The strait joins the Persian Gulf to the open sea, and a large share of the world’s oil passes through it.",
    "Which one is narrow and hard to avoid?",
  ),
  question(
    "land",
    1,
    "easy",
    "What is territoriality?",
    [
      ["The connection of people and their culture to the land", null],
      ["The study of land, rock, and the forces that shape them", "This is geology."],
      ["The drawing of straight borders on a map", "These are geometric boundaries."],
      ["The number of people who live in a given area", "This is density."],
    ],
    "C",
    "It leads people to claim a place, mark it, and defend it.",
    "How do people feel about the place that they call their own?",
  ),
  question(
    "control",
    1,
    "medium",
    "A company from a rich country owns most of the mines in a poorer, independent country, and its loans shape that country’s laws. Of which concept is this an example?",
    [
      ["Colonialism", "The country is independent and has its own government."],
      ["Devolution", "No power has moved to regions within a state."],
      ["Neocolonialism", null],
      ["Self-determination", "The people’s choices are being limited."],
    ],
    "A",
    "In neocolonialism, control is economic or political rather than by direct rule.",
    "“Neo” means new. How is it like the old kind, and how does it differ?",
  ),
  question(
    "squeezed",
    1,
    "medium",
    "Which description fits a shatterbelt?",
    [
      [
        "A strip of land along a border where no one may live",
        "Shatterbelts are often crowded.",
      ],
      [
        "A region that is united by one language and one religion",
        "Shatterbelts are usually divided.",
      ],
      [
        "A mountain range that forms a border between two states",
        "This is a physical boundary.",
      ],
      ["A region squeezed between stronger powers", null],
    ],
    "C",
    "Eastern Europe during the Cold War is a common example. Outside powers compete there, and borders change.",
    "What breaks when it is squeezed from two sides?",
  ),
  question(
    "control",
    2,
    "medium",
    "Which of the following statements best shows political power expressed through control of a resource?",
    [
      [
        "A city paints its buses green and names them after rivers.",
        "This is not about control of a resource.",
      ],
      ["A state on a river builds a dam and limits the flow downstream.", null],
      [
        "A town holds an election for mayor and four council seats.",
        "This concerns government within a town.",
      ],
      [
        "A country has many tall mountains along its northern coast.",
        "This is a physical feature.",
      ],
    ],
    "D",
    "The state upstream can affect farming, drinking water, and politics in the states below it.",
    "Which one gives one group power over another?",
  ),
  question(
    "squeezed",
    5,
    "hard",
    "A ship blocks the Suez Canal for six days. Which effect shows the importance of a choke point at the global scale?",
    [
      ["Local fishermen sell fewer fish.", "This is a local effect."],
      [
        "The Egyptian government opens an office to study the event.",
        "This is a national effect.",
      ],
      ["Factories in several countries wait for parts.", null],
      ["People nearby come to look at the ship.", "This is a local effect."],
    ],
    "A",
    "About a tenth of world trade passes through the canal, so a delay there is felt far away.",
    "Which effect is felt by people who live thousands of miles away?",
  ),
  question(
    "land",
    1,
    "hard",
    "Which action is the best example of territoriality?",
    [
      ["A people put up signs in their own language around their homeland.", null],
      [
        "A bank in the capital lends money to a farmer in the north.",
        "No claim to a place is involved.",
      ],
      [
        "A country signs a trade agreement with three of its neighbors.",
        "This concerns exchange.",
      ],
      [
        "A family moves to another country to find work.",
        "They are leaving a place rather than claiming one.",
      ],
    ],
    "C",
    "The signs mark a place as belonging to a group and its culture.",
    "Which one says, “This place is ours”?",
  ),
]);
