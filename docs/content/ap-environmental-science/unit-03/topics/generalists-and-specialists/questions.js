import { bank as build, question, stimulus, table } from "../../../kit.js";

const birds = stimulus(
  table(
    "Diet of two bird species, as a percent of what they eat (data made up for practice)",
    ["Food", "Species A", "Species B"],
    [
      ["Snails", "97", "18"],
      ["Insects", "3", "32"],
      ["Seeds", "0", "27"],
      ["Small fish", "0", "23"],
    ],
  ),
);

export const bank = build("3.1", [
  question(
    "two-strategies",
    1,
    "easy",
    "Which description fits a specialist species?",
    [
      ["It eats many types of food.", "This describes a generalist."],
      ["It lives in many habitats.", "This describes a generalist."],
      ["It adapts easily to change.", "This is typical of a generalist."],
      ["It depends on one type of food.", null],
    ],
    "C",
    "A specialist has a narrow niche, so it relies on a few resources.",
    "Special means particular. Identify “one” or “only.”",
  ),
  question(
    "when-habitats-change",
    1,
    "easy",
    "A forest is turned into farms and houses. Which species is most likely to do well there?",
    [
      ["A raccoon that eats almost anything", null],
      ["An owl that nests only in old trees", "The old trees have been cut down."],
      [
        "A frog that lives only in shaded streams",
        "The shade and the streams may be gone.",
      ],
      [
        "A beetle that eats one type of forest fungus",
        "Its food is likely to disappear with the forest.",
      ],
    ],
    "B",
    "A generalist can find food and shelter in many types of places.",
    "Determine which species still has what it needs after the change.",
  ),
  question(
    "two-strategies",
    5,
    "easy",
    "Based on the table, which of the following statements is best supported?",
    [
      [
        "Species A is a generalist, because it eats snails.",
        "Eating mostly one food is the sign of a specialist.",
      ],
      [
        "Species A and species B are both specialists.",
        "Species B eats four types of food in similar amounts.",
      ],
      ["Species B is a generalist, because it eats many foods.", null],
      [
        "Species B is a specialist, because it eats fish.",
        "Fish constitute less than a quarter of its diet.",
      ],
    ],
    "D",
    "Species B uses four types of food, and no single one constitutes more than 32 percent.",
    "Consider how the diet is spread out, not at any one food.",
    birds,
  ),
  question(
    "when-habitats-change",
    5,
    "medium",
    "Based on the table, what would most likely happen if a pesticide killed most of the snails?",
    [
      [
        "Both populations would fall by the same amount.",
        "Snails are 97 percent of one diet and 18 percent of the other.",
      ],
      ["The population of A would fall much more than that of B.", null],
      [
        "The population of B would fall much more than that of A.",
        "Species B has three other foods.",
      ],
      [
        "Neither population would change.",
        "Species A would lose nearly all of its food.",
      ],
    ],
    "C",
    "Species A depends on snails for nearly all of its food, so it cannot easily switch.",
    "Compare how much each species depends on the resource that is lost.",
    birds,
  ),
  question(
    "when-habitats-change",
    1,
    "medium",
    "In which situation would a specialist be expected to have an advantage over a generalist?",
    [
      [
        "A new predator arrives on an island.",
        "This is a change, which favors generalists.",
      ],
      [
        "A drought changes which plants grow in a valley.",
        "This is a change, which favors generalists.",
      ],
      [
        "A city spreads into a wetland.",
        "This destroys habitat that a specialist may need.",
      ],
      ["A rain forest remains the same for ages.", null],
    ],
    "B",
    "In a stable habitat, a specialist can become very good at using one resource.",
    "Sort the choices into change and no change.",
  ),
  question(
    "when-habitats-change",
    1,
    "medium",
    "Why are many successful invasive species generalists?",
    [
      ["They can use the foods and habitats in a new place.", null],
      [
        "They need the exact habitat that they came from.",
        "Then they would not survive in a new place.",
      ],
      [
        "They have the fewest offspring.",
        "Many invasive species have a large number of offspring.",
      ],
      [
        "They are always larger than native species.",
        "Size does not decide it. Zebra mussels are small.",
      ],
    ],
    "B",
    "A species that arrives in a new place is more likely to survive if it can use whatever it finds there.",
    "Consider the first week in a new place. What would the species have to do?",
  ),
  question(
    "two-strategies",
    3,
    "hard",
    "A report says, “The snail kite, a bird with a curved bill, uses it to pull apple snails from their shells. It rarely eats anything else.” Which inference is best supported?",
    [
      [
        "The snail kite can switch to fish if snails disappear.",
        "The report says that it rarely eats anything else, and its bill suits snails.",
      ],
      [
        "The snail kite is common in cities.",
        "Nothing in the report suggests that it lives in many habitats.",
      ],
      ["Its bill is an adaptation to a narrow niche.", null],
      [
        "The snail kite competes with many species for food.",
        "A specialist often has few competitors for its food.",
      ],
    ],
    "A",
    "The bill suits one type of food, and the bird rarely eats anything else.",
    "Stay with what the report says: the shape of the bill, and the single food.",
  ),
  question(
    "when-habitats-change",
    7,
    "hard",
    "Managers have money to help one of two declining species. The first is a mouse that eats many seeds and lives in fields and forests. The second is a moth whose young eat only one rare plant. Which action would most directly help the moth?",
    [
      [
        "Planting several common types of seed plants",
        "This would help the mouse. The young moths eat only one plant.",
      ],
      ["Protecting and replanting the rare plant", null],
      [
        "Adding shelters in fields and in forests",
        "This would help the mouse more than the moth.",
      ],
      [
        "Moving the moths to a new forest",
        "They would die without the plant that their young eat.",
      ],
    ],
    "D",
    "The moth is a specialist, so its population depends on that one plant.",
    "Find the resource that limits the species, and choose the action that protects it.",
  ),
]);
