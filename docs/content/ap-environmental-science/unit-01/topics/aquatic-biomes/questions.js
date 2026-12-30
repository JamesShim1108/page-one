import { bank as build, question, stimulus, table } from "../../../kit.js";

const lakes = stimulus(
  table(
    "Invented data for practice: two lakes in the same region",
    ["Measurement", "Lake P", "Lake Q"],
    [
      ["Turbidity (NTU)", "3", "48"],
      ["Depth of photic zone (m)", "14", "2"],
      ["Summer surface temperature (°C)", "17", "17"],
    ],
  ),
);

export const bank = build("1.3", [
  question(
    "fresh-and-salt",
    1,
    "easy",
    "Which aquatic biome forms where a river meets the sea and has a mix of fresh and salt water?",
    [
      ["Estuary", null],
      ["Coral reef", "Coral reefs are in salt water."],
      ["Open ocean", "The open ocean is far from river mouths and is fully salt water."],
      ["Pond", "Ponds are usually freshwater and are not where rivers meet the sea."],
    ],
    "B",
    "Estuaries receive river water with nutrients and mix it with seawater, which makes them very productive.",
    "A reef may be near the coast, but it needs clear salt water.",
  ),
  question(
    "light-and-depth",
    1,
    "easy",
    "Why are there no green plants or algae growing on the deep ocean floor?",
    [
      [
        "The water is too salty.",
        "Marine algae live in water that is just as salty near the surface.",
      ],
      [
        "There is no carbon dioxide in deep water.",
        "Deep water contains dissolved carbon dioxide.",
      ],
      ["There is not enough light for photosynthesis.", null],
      [
        "Animals there eat every plant before it can grow.",
        "The plants cannot grow there in the first place.",
      ],
    ],
    "A",
    "The deep floor is in the aphotic zone, where light does not reach.",
    "What changes most with depth is light rather than salt.",
  ),
  question(
    "light-and-depth",
    5,
    "medium",
    "What best explains the difference in the depth of the photic zone in the two lakes?",
    [
      ["Lake Q is warmer.", "The surface temperatures are the same."],
      ["Lake Q has more suspended particles that block light.", null],
      [
        "Lake P has more particles that reflect light downward.",
        "Lake P has the lower turbidity, so it has fewer particles.",
      ],
      [
        "Lake P receives more sunlight at its surface.",
        "The lakes are in the same region, and nothing shows a difference in sunlight.",
      ],
    ],
    "A",
    "Lake Q’s turbidity is 16 times as high, so light fades within 2 m.",
    "Use the row that differs. Temperature is the same in both lakes.",
    lakes,
  ),
  question(
    "what-controls-life",
    1,
    "medium",
    "A factory releases warm, clean water into a cold stream. How is this most likely to affect the fish?",
    [
      [
        "The fish benefit, because warm water holds more oxygen.",
        "Warm water holds less oxygen.",
      ],
      [
        "The fish are not affected, because the water is clean.",
        "Temperature changes the amount of oxygen even without pollutants.",
      ],
      [
        "The fish are harmed, because warm water is saltier.",
        "Warming a stream does not add salt.",
      ],
      ["The fish may be stressed, because warm water holds less oxygen.", null],
    ],
    "A",
    "As water warms, it can hold less dissolved oxygen, which fish need.",
    "Gases dissolve better in cold water. Consider a warm soda going flat.",
  ),
  question(
    "fresh-and-salt",
    1,
    "medium",
    "Which of the following statements about marine algae is correct?",
    [
      ["They produce much of Earth’s oxygen and absorb carbon dioxide.", null],
      [
        "They live mainly in the deep, dark parts of the ocean.",
        "They need light, so they live near the surface.",
      ],
      [
        "They release carbon dioxide and absorb oxygen overall.",
        "Photosynthesis absorbs carbon dioxide and releases oxygen.",
      ],
      [
        "They matter little to the atmosphere, because they are so small.",
        "Each one is very small, but there are enormous numbers across a huge area.",
      ],
    ],
    "D",
    "Photosynthesis by marine algae supplies a large share of the oxygen in the atmosphere and absorbs CO₂.",
    "Small organisms can have a global effect when there are enough of them.",
  ),
  question(
    "what-controls-life",
    7,
    "medium",
    "A town wants to protect a nearby coral reef. Which action would most directly maintain water clarity?",
    [
      [
        "Limiting the number of boats that can carry passengers",
        "This may reduce damage from anchors but does little about sediment.",
      ],
      [
        "Adding fertilizer to help the algae that live inside the corals",
        "Extra nutrients can cause algae blooms that cloud the water.",
      ],
      ["Planting vegetation along rivers to hold the soil in place", null],
      [
        "Raising the temperature of the water near the reef",
        "Heat stresses corals, and it does not clear the water.",
      ],
    ],
    "B",
    "Roots reduce erosion, so less sediment reaches the reef and turbidity remains low.",
    "Corals depend on algae inside them, but nutrients in the water feed other algae that block light.",
  ),
  question(
    "what-controls-life",
    1,
    "hard",
    "The open ocean covers most of Earth’s surface, but each square meter of it produces little. Why?",
    [
      [
        "The surface receives almost no sunlight.",
        "The surface of the open ocean is well lit.",
      ],
      ["The surface water has few nutrients.", null],
      [
        "The water is too salty for algae to grow.",
        "Many algae are adapted to salt water.",
      ],
      [
        "There are too many animals eating the algae.",
        "Low nutrients limit the growth of algae in the first place.",
      ],
    ],
    "D",
    "Nutrients from dead matter sink out of the sunlit layer, and the open ocean is far from rivers that would add more.",
    "Two things are needed: light and nutrients. The open ocean’s surface has only one of them.",
  ),
  question(
    "light-and-depth",
    4,
    "hard",
    "A student wants to test whether turbidity affects how fast an underwater plant grows. Which design is best?",
    [
      [
        "Grow plants in clear water at 10°C and in cloudy water at 25°C",
        "Temperature also changes, so its effect could not be separated.",
      ],
      [
        "Grow plants only in cloudy water, and measure their growth",
        "There is nothing to compare the growth with.",
      ],
      [
        "Ask people whether they have seen plants in cloudy lakes",
        "This does not measure growth or control anything.",
      ],
      [
        "Grow identical plants in water of several turbidities, and keep everything else the same",
        null,
      ],
    ],
    "A",
    "Only turbidity changes, so a difference in growth can be linked to it.",
    "A fair test changes one factor at a time.",
  ),
]);
