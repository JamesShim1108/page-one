import { bank as build, question } from "../../../kit.js";

export const bank = build("1.2", [
  question(
    "questions",
    1,
    "easy",
    "Which three questions does every economic system answer?",
    [
      ["Who works, who rests, and who votes", "These are not about producing goods."],
      ["What to produce, how to produce it, and for whom", null],
      ["How to end scarcity, poverty, and debt", "No system can end scarcity."],
      [
        "When to trade, where to trade, and how much to tax",
        "Some societies do these, but not all.",
      ],
    ],
    "D",
    "Scarcity forces every society to choose goods, methods, and who receives them.",
    "Goods, methods, and people.",
  ),
  question(
    "questions",
    1,
    "easy",
    "Who decides how most resources are used in a command economy?",
    [
      ["Private firms that compete with each other", "This describes a market economy."],
      ["Customers, through what they buy", "Their choices guide a market economy."],
      [
        "Workers, through the jobs that they choose",
        "Free choice of jobs belongs to a labor market.",
      ],
      ["The government, through a central plan", null],
    ],
    "A",
    "A command economy allocates resources by orders and not by prices.",
    "Someone gives the commands.",
  ),
  question(
    "prices",
    1,
    "easy",
    "What coordinates the choices of buyers and sellers in a market economy?",
    [
      ["Prices", null],
      ["A yearly production target", "Targets belong to a plan."],
      ["An agreement among all firms", "Firms in a market act on their own."],
      ["A list of approved goods", "No office approves the goods."],
    ],
    "C",
    "Prices carry information and give people a reason to act on it.",
    "What rises when eggs become harder to get?",
  ),
  question(
    "prices",
    1,
    "medium",
    "A fungus destroys many cacao trees, and the price of chocolate rises. What does the higher price do in a market economy?",
    [
      [
        "It tells growers to plant less, because buyers want less.",
        "A higher price rewards growers who plant more.",
      ],
      [
        "It gives every family the same amount of chocolate.",
        "Prices favor those who are willing to pay.",
      ],
      ["It leads some buyers to switch and some growers to plant more.", null],
      [
        "It has no effect until the government announces it.",
        "Nobody has to announce a price.",
      ],
    ],
    "A",
    "The price passes on the news of the fungus and gives both sides a reason to respond.",
    "How would a buyer react? How would a grower?",
  ),
  question(
    "property",
    1,
    "medium",
    "Farmers in a valley may lose their fields to others at any time, without payment. What is the most likely result?",
    [
      [
        "They plant more orchards, to use the land while they can.",
        "Orchards take years, and the farmers may not have years.",
      ],
      [
        "They work much harder, because they are afraid of losing the land.",
        "Why improve something that someone else will take?",
      ],
      [
        "Nothing changes, because the soil is the same.",
        "The soil is the same, but the incentive is not.",
      ],
      ["They invest less in the land, because others may gain from it.", null],
    ],
    "B",
    "Without property rights, the people who pay for an improvement may not be the ones who benefit.",
    "Would you plant a tree that someone else will pick?",
  ),
  question(
    "questions",
    1,
    "medium",
    "In one country, most firms are private, prices are free, and the state runs schools and railways. What kind of economy is it?",
    [
      [
        "A market economy, because most firms are private",
        "The state also produces services here.",
      ],
      ["A mixed economy, because it uses both methods", null],
      [
        "A traditional economy, because it has schools",
        "Schools have nothing to do with this label.",
      ],
      [
        "A command economy, because the state runs the railways",
        "Most choices here are guided by prices.",
      ],
    ],
    "C",
    "Nearly every real economy combines markets with public ownership and rules.",
    "Can you see both prices and plans?",
  ),
  question(
    "prices",
    1,
    "medium",
    "A city has 500 free camping spots and gives them out by lottery. Which question has the city answered without prices?",
    [
      ["What to produce", "The spots are already there."],
      ["How to produce it", "Nothing is said about how the spots are made."],
      ["For whom it is produced", null],
      ["How much to charge for it", "This is not one of the three basic questions."],
    ],
    "B",
    "The lottery decides who receives the scarce spots.",
    "What does the lottery choose?",
  ),
  question(
    "property",
    1,
    "hard",
    "Two lakes hold the same fish. One belongs to a village that can keep others out. Anyone may fish in the other. Which lake is likely to have more fish in ten years, and why?",
    [
      ["The village’s lake, because its owners gain from saving fish", null],
      [
        "The open lake, because no single owner can fish it empty",
        "Many people without a limit can empty it faster.",
      ],
      [
        "Neither, because the lakes started with the same number",
        "The incentives differ from the first day.",
      ],
      [
        "The open lake, because more people will take care of it",
        "Each person who lets a fish go leaves it for someone else.",
      ],
    ],
    "D",
    "The village keeps what it saves, so its property right gives it a reason to think about the future.",
    "Who gets the fish that is thrown back today?",
  ),
]);
