import { bank as build, question } from "../../../kit.js";

export const bank = build("1.1", [
  question(
    "problem",
    1,
    "easy",
    "Why do economists call a resource scarce?",
    [
      ["It can be found in only a few places.", "Rare and scarce are different ideas."],
      ["People want more uses of it than it can serve.", null],
      [
        "It costs a large amount of money to produce.",
        "A cheap resource can be scarce as well.",
      ],
      ["Its price is too low for all buyers to find it.", "That describes a shortage."],
    ],
    "D",
    "Scarcity is a gap between limited resources and unlimited wants.",
    "Consider a city with one empty lot and three plans for it.",
  ),
  question(
    "factors",
    1,
    "easy",
    "Which of the following is capital for a bakery?",
    [
      [
        "The money in its bank account",
        "Money buys capital, but it does not bake anything.",
      ],
      [
        "The flour that it uses in its bread",
        "Flour is a material that is used up, not a tool.",
      ],
      ["The skill of the baker", "Skill belongs to labor."],
      ["The oven in its kitchen", null],
    ],
    "A",
    "Capital is something that people made in order to make other things.",
    "Which one was built to help make something else?",
  ),
  question(
    "factors",
    1,
    "easy",
    "Which payment do the owners of land receive when others use it?",
    [
      ["Rent", null],
      ["Interest", "This pays for capital."],
      ["Profit", "This goes to the entrepreneur."],
      ["Wages", "These pay for labor."],
    ],
    "C",
    "Each factor has its own payment, and the payment for land is rent.",
    "What does a farmer pay for a field that belongs to someone else?",
  ),
  question(
    "problem",
    1,
    "medium",
    "A drought ends, and the price of lettuce returns to normal. Shops have plenty of it. Is lettuce still scarce?",
    [
      [
        "No, because shops have as much as buyers want at this price.",
        "That means only that there is no shortage.",
      ],
      [
        "No, because lettuce can be grown again each season.",
        "Growing it uses land and water that have other uses.",
      ],
      ["Yes, because growing it uses resources that have other uses.", null],
      [
        "Yes, because the price could rise again.",
        "Scarcity does not depend on future prices.",
      ],
    ],
    "A",
    "A shortage can end, but the land, water, and labor that make lettuce could always do something else.",
    "Tell a shortage from scarcity.",
  ),
  question(
    "free",
    1,
    "medium",
    "Which of these may not be scarce?",
    [
      ["Clean water in a rainy country", "Water in one pipe is not in another."],
      ["An hour of a doctor’s time", "One patient’s hour is not another’s."],
      ["A machine that runs day and night", "It can do only one job at a time."],
      ["The method for multiplying two fractions", null],
    ],
    "B",
    "Established knowledge can be used by everyone at once without running out.",
    "Which one can you use without leaving less for me?",
  ),
  question(
    "problem",
    1,
    "medium",
    "A foundation has enough money for a museum or a hospital wing but not for both. It builds the hospital wing. What is true?",
    [
      [
        "There was no trade-off, because the hospital wing was the better choice.",
        "The best choice has a cost as well.",
      ],
      ["The trade-off was the museum that was not built.", null],
      [
        "The trade-off was the money that the hospital wing cost.",
        "The money matters because of what else it could have bought.",
      ],
      [
        "There was no trade-off, because the money was a gift.",
        "A gift can be used only once.",
      ],
    ],
    "C",
    "Using a scarce resource one way gives up the next best use of it.",
    "What did not happen because of this choice?",
  ),
  question(
    "factors",
    2,
    "medium",
    "Rosa quits her job, uses her savings to buy looms, rents a barn, and hires three weavers. Which list matches her looms, the weavers’ work, and her decision to risk her savings?",
    [
      ["Land, labor, capital", "The looms were made by people, so they are not land."],
      [
        "Labor, capital, entrepreneurship",
        "The looms are tools, and the weavers do the work.",
      ],
      ["Capital, labor, entrepreneurship", null],
      [
        "Capital, entrepreneurship, labor",
        "The weavers are paid workers. Who takes the risk?",
      ],
    ],
    "A",
    "Looms are tools, weaving is work, and the risk belongs to the entrepreneur.",
    "Match them one at a time.",
  ),
  question(
    "free",
    2,
    "hard",
    "A firm’s engineers could work on a new battery or a new engine, but not on both. Once the battery design is finished, any plant of the firm can use it. What is scarce here?",
    [
      ["The engineers’ time only, because it has rival uses", null],
      [
        "Both the engineers’ time and the finished design",
        "One plant’s use of the design takes nothing from another.",
      ],
      [
        "Neither, because the firm owns both of them",
        "Owning something does not remove its other uses.",
      ],
      [
        "The design only, because it was costly to create",
        "After it exists, every plant can use it at once.",
      ],
    ],
    "C",
    "An hour spent on the battery is lost to the engine, but a known design does not run out when it is used.",
    "Which one is used up, and which one can be in two places?",
  ),
]);
