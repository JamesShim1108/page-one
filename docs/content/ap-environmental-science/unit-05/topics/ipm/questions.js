import { bank as build, question, stimulus, table } from "../../../kit.js";

const orchard = stimulus(
  table(
    "An apple orchard before and after a change to IPM (made up for practice)",
    ["Year", "Sprays per season", "Fruit damaged", "Cost of pest control ($/ha)"],
    [
      ["2018 (before)", "14", "6%", "620"],
      ["2019 (first year of IPM)", "6", "11%", "710"],
      ["2021", "4", "7%", "540"],
      ["2023", "3", "5%", "460"],
    ],
  ),
);

export const bank = build("5.14", [
  question(
    "tools",
    1,
    "easy",
    "What is integrated pest management?",
    [
      [
        "The use of one strong pesticide on all of the crops of a region",
        "IPM combines methods and limits chemicals.",
      ],
      ["The use of several methods together to control pests", null],
      [
        "The removal of every insect from a farm",
        "The aim is to keep damage low rather than to remove all insects.",
      ],
      ["A ban on all chemicals that kill pests", "IPM allows limited use of them."],
    ],
    "A",
    "“Integrated” means combined. Biological, physical, and limited chemical methods work together.",
    "What does “integrated” mean?",
  ),
  question(
    "tools",
    1,
    "easy",
    "Which is an example of biological control?",
    [
      ["Covering young plants with a net", "This is physical control."],
      ["Spraying a fungicide", "This is chemical control."],
      ["Pulling weeds by hand", "This is physical control as well."],
      ["Releasing ladybugs that eat aphids", null],
    ],
    "A",
    "A living enemy of the pest does the work.",
    "Identify a living thing that attacks the pest.",
  ),
  question(
    "tools",
    1,
    "medium",
    "How does crop rotation control pests?",
    [
      ["It takes away the food of the pest.", null],
      ["It adds a natural poison to the soil.", "No poison is used."],
      ["It makes the crops taste bad.", "The crop is changed rather than its taste."],
      [
        "It moves the pests to a neighbor’s farm.",
        "The pests lose their food and die, and they are not carried away.",
      ],
    ],
    "B",
    "A pest that eats only corn finds beans the next year and cannot feed.",
    "What does an insect that eats only corn do in a field of beans?",
  ),
  question(
    "steps",
    1,
    "medium",
    "What does a farmer who uses IPM do before spraying?",
    [
      ["Sprays a small amount every day as a habit", "This would select for resistance."],
      [
        "Waits until the entire crop has been lost",
        "The goal is to prevent serious damage.",
      ],
      ["Counts the pests", null],
      ["Removes all of the natural predators", "Predators help to control the pests."],
    ],
    "D",
    "A few pests do little harm. Spraying is a last step, when the count is high and other methods have failed.",
    "Watch first, act second.",
  ),
  question(
    "judge",
    1,
    "medium",
    "What is a drawback of IPM?",
    [
      ["It makes pests resistant faster than spraying does.", "It slows resistance."],
      ["It puts more pesticide into streams.", "It puts less."],
      ["It works only on farms that grow no crops.", "It is used on many crops."],
      ["It can be complex and take more labor.", null],
    ],
    "A",
    "Farmers must know the pests, check the fields, and choose among several methods.",
    "What does it ask of the farmer?",
  ),
  question(
    "judge",
    5,
    "medium",
    "What happened in the first year of IPM?",
    [
      ["Sprays, damage, and cost all fell at once.", "Both rose at first."],
      ["Sprays fell, but damage and cost rose.", null],
      ["Sprays rose, and damage fell.", "Sprays fell from 14 to 6, and damage rose."],
      ["Nothing changed in the first year.", "All three measures changed."],
    ],
    "A",
    "Sprays went from 14 to 6. Damage went from 6% to 11%, and cost from $620 to $710. By 2023, both were lower than before.",
    "Compare the first two rows.",
    orchard,
  ),
  question(
    "judge",
    7,
    "hard",
    "A grower says, “IPM is a waste of money.” Which evidence answers this claim best?",
    [
      ["In 2019, the cost rose to $710 per hectare.", "This supports the grower."],
      [
        "There were 14 sprays in each season before 2019.",
        "This does not speak to cost under IPM.",
      ],
      ["By 2023, the cost was $160 per hectare lower than before IPM.", null],
      [
        "In 2019, 11% of the fruit was damaged by insects and disease.",
        "This is evidence against IPM.",
      ],
    ],
    "B",
    "$620 − $460 = $160. The first year cost more, but the later years cost less.",
    "Identify a figure about cost over the long term.",
    orchard,
  ),
  question(
    "judge",
    1,
    "medium",
    "Why does IPM slow the growth of pesticide resistance?",
    [
      ["It selects less for resistant pests.", null],
      [
        "It teaches pests to avoid the crop each year.",
        "Pests do not learn this in a way that they pass on.",
      ],
      ["It uses a new gene in each pest.", "Farmers do not change the genes of pests."],
      ["It kills every pest, so none can breed.", "Some pests always survive."],
    ],
    "D",
    "Each spray favors the pests that can survive it. With fewer sprays, resistant pests have less of an advantage.",
    "What does each spray select for?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "steps",
    1,
    "medium",
    "How does integrated pest management (IPM) treat synthetic pesticides?",
    [
      ["It never uses them.", "This describes organic farming more closely than IPM."],
      ["It uses them in small amounts when other methods are not enough.", null],
      [
        "It uses them first and other methods later.",
        "IPM begins with counting pests and with biological and physical methods.",
      ],
      [
        "It uses them on a fixed schedule each week.",
        "IPM sprays only when the pest count calls for it.",
      ],
    ],
    "A",
    "IPM combines several methods and keeps chemicals for cases in which the others fail.",
    "Do not confuse IPM with organic farming.",
    { bookOnly: true },
  ),
]);
