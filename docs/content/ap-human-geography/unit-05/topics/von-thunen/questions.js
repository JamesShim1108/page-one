import { bank as build, question, stimulus, image } from "../../../kit.js";

const rings = stimulus(
  image(
    "rings-plain",
    "A city at the center of four rings, numbered 1 to 4 from the inside out.",
    "Von Thünen’s model. Original drawing by Page One.",
  ),
);

export const bank = build("5.8", [
  question(
    "rings",
    1,
    "easy",
    "In von Thünen’s model, what matters most in deciding where each crop is grown?",
    [
      ["The beliefs of the farmers", "The model omits culture."],
      ["The cost of moving it to market", null],
      ["The amount of rain that falls", "The model assumes the same climate everywhere."],
      ["The size of each farmer’s family", "The model does not use this."],
    ],
    "A",
    "He imagined one city on a flat plain, where only distance from the market differed.",
    "He held everything the same except for distance.",
  ),
  question(
    "rings",
    2,
    "easy",
    "Which activity is in the ring closest to the city?",
    [
      ["Ranching for beef", "Animals can walk to market, so this is in the outer ring."],
      ["Grain for bread", "It is light and keeps well, so it can be grown farther out."],
      ["Forest for firewood", "This is the second ring."],
      ["Dairy and vegetables", null],
    ],
    "C",
    "Milk and lettuce spoil quickly, so before refrigeration they had to be produced nearby.",
    "What spoils first?",
  ),
  question(
    "rings",
    1,
    "easy",
    "Why did von Thünen place forests in the second ring, close to the city?",
    [
      ["Wood was heavy and was needed every day", null],
      ["Trees grow well only on land near cities", "Trees grow in many places."],
      ["Wild animals would protect the city", "This is not a part of the model."],
      ["People wanted a place to walk", "In 1826, this was not the reason."],
    ],
    "B",
    "People used it for heat, cooking, and building. Hauling it by cart was expensive.",
    "What did people burn to remain warm?",
  ),
  question(
    "rings",
    4,
    "medium",
    "In the drawing, what is grown in ring 3?",
    [
      ["Milk and vegetables", "These are in ring 1."],
      ["Wood for fuel and building", "This is in ring 2."],
      ["Wheat and other grains", null],
      ["Cattle and other livestock", "These are in ring 4."],
    ],
    "A",
    "Grain is lighter than wood and does not spoil like milk, so it can come from farther away.",
    "Which product can wait, and can be moved cheaply?",
    rings,
  ),
  question(
    "limits",
    2,
    "medium",
    "Which invention has done the most to weaken the pattern in the inner ring?",
    [
      [
        "The steel plow with a curved blade",
        "It changed how land is worked but not what can be moved.",
      ],
      ["Cheap barbed wire for fences", "It changed ranching in the outer ring."],
      ["The windmill", "It brought water to dry land."],
      ["The refrigerated truck", null],
    ],
    "C",
    "Milk and strawberries can now travel for days without spoiling.",
    "Why was the first ring close to the city?",
  ),
  question(
    "limits",
    2,
    "medium",
    "Which region of farming fits the model least well?",
    [
      ["Dairy farms just outside a city", "This fits ring 1."],
      ["Orange groves in Florida, far from most buyers", null],
      ["Grain fields between dairies and ranches", "This fits ring 3."],
      ["Cattle ranches far from any city", "This fits ring 4."],
    ],
    "D",
    "Oranges need a warm climate. The model assumes that the climate is the same everywhere.",
    "Which one depends on climate more than on distance?",
  ),
  question(
    "scales",
    5,
    "hard",
    "How could the model be applied to the United States as a whole?",
    [
      ["Each farm could be seen as a city", "Farms are not the market."],
      ["Alaska could be seen as the first ring of the model", "It is the farthest away."],
      ["The cities of the Northeast could be seen as the market", null],
      [
        "Each state could be seen as a separate plain",
        "This would be a smaller scale of analysis.",
      ],
    ],
    "A",
    "Dairy farms are common in New York and Wisconsin, grain farther west, and ranches farther still. The fit is rough but visible.",
    "Where was the largest group of buyers? What lies at greater distances from it?",
  ),
  question(
    "limits",
    1,
    "hard",
    "If the model does not match the real world exactly, why is it still useful?",
    [
      ["It shows what distance alone would do", null],
      ["It correctly names the crops of every region", "It does not."],
      [
        "It proves that culture does not affect farming",
        "It leaves culture out and proves nothing about it.",
      ],
      ["It is the only model that geographers have", "They have many."],
    ],
    "C",
    "When a real place differs from the model, you know to look for another cause, such as climate, policy, or technology.",
    "What can you learn by leaving everything out except for one factor?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "scales",
    2,
    "medium",
    "Why do vineyards often not fit the rings of the von Thünen model?",
    [
      [
        "Wine has to be sold on the day that it is made.",
        "Wine keeps for years, so it does not have to be made near the market.",
      ],
      [
        "Vineyards need more land for each dollar earned than ranches do.",
        "Ranching uses the most land for each dollar. Vineyards use little.",
      ],
      [
        "Grapes cost nothing to transport.",
        "They do cost something to transport, but other factors matter more.",
      ],
      ["They depend on climate and soil more than on distance to market.", null],
    ],
    "A",
    "The model assumes that the land is the same everywhere. Specialty crops grow where conditions suit them.",
    "Ask which assumption of the model fails.",
    { bookOnly: true },
  ),
]);
