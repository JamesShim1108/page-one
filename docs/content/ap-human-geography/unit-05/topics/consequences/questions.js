import { bank as build, question, stimulus, table } from "../../../kit.js";

const diet = stimulus(
  table(
    "Food in one country, per person each year (made up for practice)",
    ["Year", "Income (dollars)", "Grain (kg)", "Meat (kg)"],
    [
      ["1980", "400", "220", "15"],
      ["2000", "2,900", "185", "42"],
      ["2020", "10,400", "150", "60"],
    ],
  ),
);

export const bank = build("5.10", [
  question(
    "land",
    2,
    "easy",
    "What is desertification?",
    [
      ["The planting of trees at the edge of a desert", "This is a way to fight it."],
      ["The change of dry but usable land into desert", null],
      ["The growth of a city into a dry region", "This is urban growth."],
      ["The movement of herders from place to place", "This is nomadism."],
    ],
    "A",
    "Overgrazing, cutting trees for fuel, and drought are common causes. The Sahel in Africa is an example.",
    "What is land “becoming” when This occurs?",
  ),
  question(
    "changing",
    4,
    "easy",
    "Farmers in the mountains cut wide steps into a steep slope and plant rice on them. What is the primary purpose?",
    [
      [
        "To make the farm look more beautiful",
        "They may be beautiful, but this is not the purpose.",
      ],
      ["To keep neighbors from entering the fields", "Steps would not do this."],
      ["To let the rich soil wash down to the valley floor", "They do the reverse."],
      ["To make flat fields and hold soil and water", null],
    ],
    "C",
    "Terraces are found in the Philippines, China, and Peru.",
    "What would rain do to bare soil on a steep hill?",
  ),
  question(
    "land",
    1,
    "easy",
    "What happens when fertilizer washes from fields into a lake?",
    [
      ["Algae grow, and fish may die from lack of oxygen", null],
      ["The water becomes colder and clearer", "It usually turns green."],
      [
        "Nothing, because fertilizer is natural",
        "Even natural fertilizer can cause harm.",
      ],
      [
        "The lake becomes too salty for fish",
        "Salt is a problem of irrigation in dry land.",
      ],
    ],
    "B",
    "When the algae die, bacteria use up the oxygen as they break them down.",
    "Fertilizer helps plants to grow. What grows in a lake?",
  ),
  question(
    "land",
    2,
    "medium",
    "Cotton farming took so much water from two rivers that the Aral Sea nearly disappeared. Which practice caused this?",
    [
      ["Terracing", "This shapes hillsides."],
      ["Slash and burn", "This clears forest."],
      ["Irrigation", null],
      ["Pastoral nomadism", "This moves herds of animals."],
    ],
    "A",
    "The rivers that fed the sea were turned aside to water dry land in Central Asia.",
    "How does water get from a river to a cotton field?",
  ),
  question(
    "changing",
    2,
    "medium",
    "Slash-and-burn farming was sustainable for centuries. Why can it now cause lasting damage?",
    [
      ["The ash from fires has become poisonous", "Ash still feeds the soil."],
      ["Farmers no longer know how to use it", "Knowledge is not the main problem."],
      ["Rain forests no longer have any trees", "Many still do."],
      ["More people means less time for the land to rest", null],
    ],
    "C",
    "When a plot is cleared again after 5 years rather than 20, the soil and the forest cannot recover.",
    "What does the method need, apart from fire?",
  ),
  question(
    "society",
    2,
    "medium",
    "What does the table suggest about the country?",
    [
      [
        "People eat much more grain than they did in 1980",
        "Grain went down from 220 to 150 kilograms.",
      ],
      ["As incomes rose, people ate more meat", null],
      ["Most people have become vegetarian", "They eat about four times as much meat."],
      [
        "Diets have not changed in 40 years",
        "The amounts of meat and grain both changed.",
      ],
    ],
    "D",
    "Meat went from 15 to 60 kilograms per person. More land is then needed to grow feed for animals.",
    "Read the income column and the meat column together.",
    diet,
  ),
  question(
    "society",
    1,
    "hard",
    "How can a change from food crops to export crops affect women in a farming village?",
    [
      ["It always gives women the money from the new crop", "Often, men control it."],
      [
        "It has no effect, because women do not farm",
        "In many regions, they do much of the work.",
      ],
      ["It may leave them less land for the family’s food", null],
      ["It ends all of the work that women do at home", "Work at home continues."],
    ],
    "A",
    "In many places, women grow the food and men sell the cash crops. When cash crops spread, the best land may be taken for them.",
    "Who usually grows the family’s food, and where will she grow it now?",
  ),
  question(
    "land",
    5,
    "hard",
    "Which is an example of a conservation effort on farmland?",
    [
      ["Planting rows of trees to slow the wind", null],
      ["Adding more fertilizer to tired soil", "This can pollute the water."],
      ["Plowing straight up and down a hill", "This lets water carry the soil away."],
      ["Draining a wetland to plant corn", "This destroys a habitat."],
    ],
    "C",
    "Shelterbelts keep the soil from blowing away. They were planted on the Great Plains after the Dust Bowl.",
    "Which one protects the soil or the water?",
  ),
]);
