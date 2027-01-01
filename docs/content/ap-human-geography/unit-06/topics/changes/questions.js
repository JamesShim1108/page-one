import { bank as build, question } from "../../../kit.js";

export const bank = build("6.10", [
  question(
    "housing",
    1,
    "easy",
    "What was redlining?",
    [
      [
        "Painting lines on city streets to slow down the traffic",
        "The lines were on maps.",
      ],
      ["Refusing loans in certain areas, often because of race", null],
      [
        "Drawing the borders of voting districts to help one party",
        "This is redistricting.",
      ],
      ["Setting aside land for a new railway", "This is not related."],
    ],
    "A",
    "Maps from the 1930s marked many Black neighborhoods in red. Families there could not obtain loans to buy or repair homes.",
    "Who drew the lines, and what did they then refuse to do?",
  ),
  question(
    "renewal",
    1,
    "easy",
    "What is gentrification?",
    [
      ["The clearing of a forest to build a new suburb", "This is suburban growth."],
      ["The movement of factories to another country", "This is offshoring."],
      ["The building of a wall around a new housing area", "This is a gated community."],
      ["The arrival of wealthier people in a poorer area", null],
    ],
    "C",
    "Buildings are repaired, and new shops open. Many of the earlier residents may no longer be able to pay the rent.",
    "Who moves in, and what happens to the rent?",
  ),
  question(
    "informal",
    1,
    "easy",
    "What is a squatter settlement?",
    [
      ["Homes on land that the builders do not own", null],
      [
        "A suburb with very large homes behind a wall",
        "The people there own their homes.",
      ],
      [
        "A public housing project with many tall towers",
        "The government owns this land.",
      ],
      ["An army camp at the edge of a city", "This is a military base."],
    ],
    "B",
    "Many have no sewers or safe power at first. They are often in disamenity zones, such as steep hillsides.",
    "Who owns the land that the homes stand on?",
  ),
  question(
    "housing",
    1,
    "medium",
    "In the 1950s, some real estate agents frightened white families into selling cheaply by saying that Black families were moving in. The agents then sold the homes at a high price. What is this called?",
    [
      ["Redlining", "This is the refusal of loans."],
      ["Inclusionary zoning", "This requires some affordable homes."],
      ["Blockbusting", null],
      ["Infilling", "This is building on empty lots."],
    ],
    "A",
    "The agents profited from fear twice, and whole blocks changed quickly.",
    "What was “broken up,” block by block?",
  ),
  question(
    "renewal",
    2,
    "medium",
    "Which policy is intended to preserve affordable housing in a gentrifying neighborhood?",
    [
      ["Blockbusting", "This was a dishonest way to make money."],
      ["Urban renewal by clearing old housing", "This often removed affordable homes."],
      ["A lower speed limit on the main street", "This does not affect rents."],
      ["Inclusionary zoning", null],
    ],
    "C",
    "A developer has to offer some of the new units at a lower price.",
    "Which word means that people are not left out?",
  ),
  question(
    "government",
    1,
    "medium",
    "A river is polluted, and four towns, a county, and a state agency each say that another one should fix it. What does this demonstrate?",
    [
      ["The benefits of a unitary government", "Here, power is split into many parts."],
      ["The fragmentation of government", null],
      ["A lack of any government at all", "There are six of them."],
      ["A failed state", "Each government still works."],
    ],
    "D",
    "When power is divided among many bodies, problems that cross their borders are difficult to solve.",
    "How many groups share the responsibility?",
  ),
  question(
    "housing",
    5,
    "hard",
    "Many areas that were redlined in the 1930s still have lower home values and fewer trees than others. What does this suggest?",
    [
      [
        "Trees cannot grow in some parts of a city",
        "They could if they were planted there.",
      ],
      ["Redlining is still required by U.S. law", "It was banned in 1968."],
      ["A policy can shape a city long after it has ended", null],
      [
        "Home values depend only on the age and size of a house",
        "Location and history matter as well.",
      ],
    ],
    "A",
    "Families who could not buy homes could not build wealth or attract investment, and the effects have lasted.",
    "How long ago was the policy, and what can be seen today?",
  ),
  question(
    "renewal",
    2,
    "hard",
    "Which of the following statements about gentrification would earn credit for looking at both sides?",
    [
      ["It brings investment and services but can force out some residents", null],
      [
        "It is bad, since rents go up and many families must leave",
        "This gives only one side as well.",
      ],
      ["It has no effect on the people who live there", "It has a large effect."],
      [
        "It is good, since old buildings are repaired and new shops open",
        "This gives only one side.",
      ],
    ],
    "C",
    "On the exam, give a benefit, a cost, and, if you can, a real neighborhood.",
    "Identify the word “but.”",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "informal",
    2,
    "medium",
    "A city gives the residents of a squatter settlement legal title to their land. What is the most likely effect?",
    [
      [
        "More homes are built without permission on the same plots.",
        "Residents with a title now have permission and a reason to protect their plot.",
      ],
      ["Residents spend more on improving their homes.", null],
      [
        "Residents leave, because the land is now worth less.",
        "A legal title usually makes land worth more.",
      ],
      [
        "The settlement is no longer at risk of landslides.",
        "A title changes the law, not the slope of the hill.",
      ],
    ],
    "C",
    "A family that is sure that it can stay is more likely to invest in its house.",
    "Ask what changes when a family no longer fears removal.",
    { bookOnly: true },
  ),
  question(
    "government",
    2,
    "medium",
    "A bus line stops at each town’s border, because every town runs its own transit. Which step would deal with the cause of the problem?",
    [
      ["Create one regional transit agency for all the towns", null],
      [
        "Give each town more money for its own buses",
        "The lines would still stop at each border.",
      ],
      [
        "Divide the largest city into several towns",
        "This would add more borders and more agencies.",
      ],
      [
        "Ask riders to pay a separate fare in each town",
        "This accepts the divided system and does not change it.",
      ],
    ],
    "B",
    "The problem is fragmentation. A regional body can plan across borders.",
    "Ask which step reduces the number of separate decisions.",
    { bookOnly: true },
  ),
]);
