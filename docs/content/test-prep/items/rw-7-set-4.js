// Fourth Reading and Writing set: inferences and cross-text connections, the two
// reading skills with the fewest questions. Passages are public domain.
import { COMPLETES, passageItems } from "../rw-kit.js";

const item = passageItems("tp-rw-s4");

export const items = [
  item(
    "001",
    "inferences",
    "medium",
    "darwin-beetle",
    COMPLETES,
    "C",
    [
      [
        "they had hidden on the ship before it sailed.",
        "The text says that the beetle “flew on board,” so it did not start on the ship.",
      ],
      ["they voluntarily took flight.", null],
      [
        "they were carried out by a storm.",
        "The text says that the days had been “fine and calm.”",
      ],
      [
        "they had been following the ship for food.",
        "Nothing in the text mentions food or a reason to follow the ship.",
      ],
    ],
    "Calm weather rules out the wind as the reason that the insects were so far from land. What remains is that they flew there by themselves.",
  ),
  item(
    "002",
    "inferences",
    "medium",
    "darwin-agouti",
    COMPLETES,
    "A",
    [
      [
        "more difficult to hunt there formerly than at present.",
        "Many were shot in a single day, which suggests that they were easy to find.",
      ],
      [
        "as numerous there formerly as at present.",
        "The text says that the animal is no longer found that far south, so its numbers changed.",
      ],
      [
        "larger and slower there formerly than at present.",
        "The text discusses where the animal lives and how many there were, not its size.",
      ],
      ["more abundant there formerly than at present.", null],
    ],
    "An early traveler described the animals as numerous and shot many in one day. Darwin contrasts this with the present, so there must have been more of them in the past.",
  ),
  item(
    "003",
    "inferences",
    "easy",
    "darwin-islands",
    COMPLETES,
    "B",
    [
      ["possess a damp climate and a tolerably luxuriant vegetation.", null],
      [
        "receive no moisture and support even fewer plants than the coast.",
        "Low clouds would bring moisture to high ground, so this reverses the contrast.",
      ],
      [
        "stay covered in snow for most of the year.",
        "The text never says that the islands are cold.",
      ],
      [
        "are too steep for travelers to reach.",
        "The text is about climate and not about travel.",
      ],
    ],
    "Little rain falls, but the clouds hang low. High ground sits in those clouds, so it should be damp and green while the lower parts are sterile.",
  ),
  item(
    "004",
    "inferences",
    "hard",
    "maeterlinck-queen",
    COMPLETES,
    "D",
    [
      [
        "a frightened queen will never accept food from the workers.",
        "In the text, the queen “eagerly accepts the food.”",
      ],
      [
        "a hive that loses its queen will soon fail.",
        "The text shows a hive accepting a new queen and does not describe a hive that fails.",
      ],
      ["the bees are not capable of recognising their queen.", null],
      [
        "the bees welcome any insect that enters their hive.",
        "The text describes only a queen who acts with assurance, so this claim is too broad.",
      ],
    ],
    "The workers welcome a stranger as if she were their old queen. If they could tell their own queen from another, they would not be fooled.",
  ),
  item(
    "005",
    "inferences",
    "hard",
    "dubois-cotton",
    COMPLETES,
    "A",
    [
      [
        "he prefers cotton to every other crop.",
        "The text says that the landlord and the merchant require cotton, so the choice is not a preference.",
      ],
      [
        "he has never learned to grow cotton well.",
        "The text says that cotton is a crop that the tenants know how to raise.",
      ],
      [
        "he can earn more by selling to other merchants.",
        "The text does not mention other merchants or better prices.",
      ],
      ["he cannot under this system.", null],
    ],
    "The landlord takes rent only in cotton, and the merchant lends only against cotton. A tenant who planted something else could not pay either one, so he has no real choice.",
  ),
  item(
    "006",
    "inferences",
    "hard",
    "ball-moon",
    COMPLETES,
    "B",
    [
      ["the average distance of the same body is also nearly constant.", null],
      [
        "the average distance of the same body is slowly increasing.",
        "If the distance grew, the moon would appear to shrink, but its apparent size stays about the same.",
      ],
      [
        "the true size of the same body is far greater than it appears.",
        "The text links apparent size to distance and draws no conclusion about true size.",
      ],
      [
        "the apparent size of the stars is also nearly constant.",
        "The text is reasoning about the moon alone.",
      ],
    ],
    "The text shows that the moon would look smaller if it moved away and larger if it came near. Since its apparent size hardly changes, its distance must hardly change.",
  ),
  item(
    "007",
    "cross-text",
    "medium",
    { passageIds: ["tp-p-darwin-gestures", "tp-p-james-cheerful"] },
    "Based on the texts, on which point would the authors of both texts most likely agree?",
    "D",
    [
      [
        "People who feel afraid should be told that nothing can be done about it.",
        "Both authors describe ways in which a person’s behavior changes a feeling.",
      ],
      [
        "Actors feel emotions less strongly than other people do.",
        "Neither text compares actors with other people.",
      ],
      ["Behaving as if one feels an emotion can help bring that emotion about.", null],
      [
        "Feelings always come first, and actions only follow from them.",
        "Text 2 rejects this order, and Text 1 says that acting out an emotion can arouse it.",
      ],
    ],
    "Text 1 says that “even the simulation of an emotion tends to arouse it.” Text 2 advises people to act “as if cheerfulness were already there.” Both say that action can produce feeling.",
  ),
  item(
    "008",
    "cross-text",
    "hard",
    { passageIds: ["tp-p-james-secret", "tp-p-dubois-card"] },
    "Based on the texts, how would the author of Text 1 most likely interpret the behavior of the “tall newcomer” in Text 2?",
    "C",
    [
      [
        "As proof that children judge one another more fairly than adults do",
        "The refusal is not fair, and Text 1 makes no contrast between children and adults.",
      ],
      [
        "As a judgment made without understanding what the other person thinks and feels",
        null,
      ],
      [
        "As a sign that she understood the narrator’s feelings but chose to ignore them",
        "Text 1 says that people fail to take an interest in the inner lives of others, not that they understand them.",
      ],
      [
        "As a reasonable decision based on her own ideals",
        "Text 1 calls such judgments of other people’s worth unjust and false.",
      ],
    ],
    "Text 1 argues that people are too absorbed in themselves to see what others feel, so their judgments are unjust. In Text 2, the girl refuses the card “with a glance” and learns nothing about a boy who is like her in “heart and life and longing.”",
  ),
];
