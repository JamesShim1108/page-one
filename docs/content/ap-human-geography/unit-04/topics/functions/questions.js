import { bank as build, question, stimulus, image } from "../../../kit.js";

const zones = stimulus(
  image(
    "sea-zones",
    "A side view of a coast and the sea. From the shore outward, the territorial sea reaches 12 nautical miles, the contiguous zone reaches 24, and the exclusive economic zone reaches 200. Beyond that are the high seas. Point A is on land near the shore, point B is in the territorial sea, point C is about halfway across the exclusive economic zone, and point D is on the high seas.",
    "The zones of the sea under the Law of the Sea. Distances are not to scale. Original drawing by Page One.",
  ),
);

export const bank = build("4.5", [
  question(
    "steps",
    1,
    "easy",
    "Which stage in making a boundary puts it on the ground with fences, walls, or stones?",
    [
      ["Definition", "This is when it is described in words, as in a treaty."],
      ["Demarcation", null],
      ["Delimitation", "This is when it is drawn on a map."],
      ["Administration", "This is when it is managed and enforced."],
    ],
    "A",
    "To demarcate is to mark. You can see the result in the landscape.",
    "One of these words has “mark” hidden in it.",
  ),
  question(
    "sea",
    1,
    "easy",
    "How far from its coast does a state’s exclusive economic zone usually extend?",
    [
      ["12 nautical miles", "This is the territorial sea."],
      ["24 nautical miles", "This is the contiguous zone."],
      ["1,000 nautical miles", "This is far too wide."],
      ["200 nautical miles", null],
    ],
    "C",
    "Within it, the state controls fishing, oil, and other resources.",
    "It is the widest of the zones and is about resources.",
  ),
  question(
    "disputes",
    1,
    "easy",
    "Two states agree on where their border is but disagree about how to share an oil field under it. What kind of dispute is this?",
    [
      ["Allocational", null],
      ["Locational", "They agree on where the line is."],
      ["Operational", "This is about how the border works, for example for migrants."],
      ["Definitional", "They agree on what the treaty says."],
    ],
    "B",
    "To allocate is to share out. The dispute is over a resource.",
    "What are they arguing about: the words, the place, the crossing, or the oil?",
  ),
  question(
    "sea",
    1,
    "medium",
    "What may a state do in its territorial sea but not in the rest of its exclusive economic zone?",
    [
      [
        "Catch fish and shellfish there, and sell licenses",
        "The state controls this in the whole zone.",
      ],
      ["Drill for oil and gas under the sea floor", "It may do this in both."],
      ["Apply all of its laws, much as it does on land", null],
      ["Build wind farms and other structures", "It may do this in both."],
    ],
    "A",
    "Within 12 nautical miles, the state is sovereign, though foreign ships may pass through peacefully. Farther out, it has rights only over resources.",
    "One zone is about sovereignty, and the other is about resources.",
  ),
  question(
    "sea",
    2,
    "medium",
    "In the drawing, a fishing boat from another country begins to fish at point C. Is this allowed?",
    [
      [
        "Yes, because it is outside the territorial sea",
        "Fishing is a right of the coastal state farther out than that.",
      ],
      ["Yes, because all of the sea is open to everyone", "Only the high seas are."],
      ["No, because no foreign ship may be there at all", "Ships may sail through."],
      ["No, because the coastal state controls fishing in this zone", null],
    ],
    "C",
    "Point C is in the exclusive economic zone. Foreign ships may sail there but may not fish without permission.",
    "Which zone is point C in? What does the coastal state control there?",
    zones,
  ),
  question(
    "steps",
    1,
    "medium",
    "Put the stages of making a boundary in the usual order.",
    [
      [
        "Demarcate, delimit, define, administer",
        "You have to agree on it before you build it.",
      ],
      ["Define, delimit, demarcate, administer", null],
      [
        "Administer, define, delimit, demarcate",
        "It cannot be managed before it exists.",
      ],
      ["Delimit, define, demarcate, administer", "The words come before the map."],
    ],
    "D",
    "First the words, then the map, then the ground, and then the daily work of running it.",
    "Words, map, ground, and guards.",
  ),
  question(
    "disputes",
    1,
    "hard",
    "Why has China built up small reefs in the South China Sea into islands with runways?",
    [
      ["To give more land to its farmers", "The islands are very small."],
      [
        "To mark the edge of its exclusive economic zone as agreed",
        "Several countries dispute its claims.",
      ],
      ["To strengthen its claims to the sea and its resources", null],
      [
        "To follow a ruling of an international court",
        "In 2016, a tribunal ruled against its claims.",
      ],
    ],
    "A",
    "Control of islands is used to support claims to fishing, oil, gas, and shipping routes. Several neighbors claim the same waters.",
    "What lies around the islands and under them?",
  ),
  question(
    "disputes",
    1,
    "hard",
    "The zone between North and South Korea is about 2.5 miles wide, and no one may live there. How does it function as a boundary?",
    [
      ["It keeps two armies apart, by agreement.", null],
      ["It is a relict boundary.", "It is still in use."],
      ["It is an exclusive economic zone.", "This applies to the sea."],
      [
        "It is an open border with free movement.",
        "It is one of the most closely guarded places in the world.",
      ],
    ],
    "C",
    "It is a demilitarized zone, set up by the armistice of 1953. Policy created it, and not culture, because Koreans live on both sides.",
    "What does “demilitarized” mean?",
  ),
]);
