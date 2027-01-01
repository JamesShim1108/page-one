import { bank as build, question } from "../../../kit.js";

export const bank = build("6.4", [
  question(
    "reasons",
    3,
    "easy",
    "American music becomes very popular in Japan. What happens to the dollar against the yen?",
    [
      [
        "It depreciates, because the supply of dollars rises.",
        "Japanese buyers need dollars, so demand changes.",
      ],
      ["It appreciates, because the demand for dollars rises.", null],
      [
        "It does not change, because music is a service.",
        "Services are paid for in dollars as well.",
      ],
      ["It depreciates, because the demand for dollars falls.", "Demand rises."],
    ],
    "A",
    "Japanese buyers need dollars to pay for American music.",
    "Who needs which currency?",
  ),
  question(
    "rates",
    2,
    "easy",
    "Real interest rates rise in Britain and nowhere else. What will investors in other countries do?",
    [
      ["Sell their British bonds", "British bonds now pay more."],
      ["Buy fewer pounds", "They need pounds to buy British bonds."],
      ["Move their savings out of Britain", "The return is now higher in Britain."],
      ["Buy more British bonds", null],
    ],
    "B",
    "Higher returns draw in savings, so the demand for pounds rises.",
    "Where is the best return now?",
  ),
  question(
    "policy",
    3,
    "easy",
    "A central bank lowers its interest rates. What usually happens to the country’s currency?",
    [
      ["It depreciates, because its bonds pay less.", null],
      [
        "It does not change, because prices are the same.",
        "Interest rates move currencies as well.",
      ],
      [
        "It appreciates, because firms invest more.",
        "Investment at home is not what sets the currency here.",
      ],
      [
        "It appreciates, because the economy grows.",
        "Lower rates make the country’s assets less attractive.",
      ],
    ],
    "D",
    "Investors look for better returns in other countries.",
    "What do foreign investors do when rates fall?",
  ),
  question(
    "reasons",
    3,
    "medium",
    "Incomes in the United States grow faster than incomes in its trading partners. What happens in the market for dollars?",
    [
      [
        "Demand shifts right, and the dollar appreciates.",
        "This would follow from faster growth abroad.",
      ],
      [
        "Supply shifts left, and the dollar appreciates.",
        "Americans offer more dollars.",
      ],
      ["Supply shifts right, and the dollar depreciates.", null],
      [
        "Demand shifts left, and the dollar appreciates.",
        "Lower demand would make it depreciate.",
      ],
    ],
    "A",
    "Americans buy more imports, and they give up dollars to pay for them.",
    "What do richer Americans buy more of?",
  ),
  question(
    "policy",
    3,
    "medium",
    "The government raises its spending and borrows to pay for it. What happens to interest rates and to the currency?",
    [
      ["Rates fall, and the currency depreciates.", "Borrowing raises interest rates."],
      [
        "Rates fall, and the currency appreciates.",
        "Neither the direction of rates nor the link is correct.",
      ],
      [
        "Rates rise, and the currency depreciates.",
        "Higher rates draw in foreign investors.",
      ],
      ["Rates rise, and the currency appreciates.", null],
    ],
    "B",
    "The deficit raises the real interest rate, and foreign investors want the currency.",
    "Start in the loanable funds market.",
  ),
  question(
    "reasons",
    3,
    "medium",
    "A country imposes a high tariff on imported cars. What happens to its currency?",
    [
      [
        "It depreciates, because its people buy fewer imports.",
        "They now offer less of their currency, which raises its price.",
      ],
      ["It appreciates, because less of it is supplied.", null],
      [
        "It does not change, because a tariff is a tax.",
        "The tax changes how much is imported.",
      ],
      [
        "It depreciates, because foreigners are angry.",
        "The model does not include this.",
      ],
    ],
    "C",
    "With fewer imports, people need less foreign money, so they offer less of their own.",
    "Do people now need more or less foreign money?",
  ),
  question(
    "reasons",
    3,
    "medium",
    "Prices in Turkey rise much faster than prices in Germany. What happens to the lira against the euro?",
    [
      [
        "It appreciates, because prices in lira are higher.",
        "Higher prices make Turkish goods less attractive.",
      ],
      [
        "It appreciates, because the supply of lira falls.",
        "Turks buy more foreign goods, so supply rises.",
      ],
      ["It depreciates, because fewer people want lira.", null],
      [
        "It remains the same, because prices are not currencies.",
        "Prices change what people want to buy and where.",
      ],
    ],
    "A",
    "Turkish goods look expensive to Germans, and German goods look cheap to Turks.",
    "Whose goods are now a better deal?",
  ),
  question(
    "policy",
    3,
    "hard",
    "A country’s central bank raises interest rates while its government cuts a large deficit. What can be concluded about the currency?",
    [
      ["The direction is unclear without more information.", null],
      ["It surely depreciates.", "The central bank pushes interest rates up."],
      ["It cannot change.", "It would remain the same only if the effects were equal."],
      ["It surely appreciates.", "The smaller deficit pushes interest rates down."],
    ],
    "B",
    "One policy raises interest rates, and the other lowers them. The currency follows the larger effect.",
    "Take one policy at a time.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "rates",
    3,
    "medium",
    "Real interest rates fall in the United States and stay the same in Japan. What happens to the dollar, and why?",
    [
      [
        "It appreciates, because borrowing in the United States is cheaper.",
        "Cheaper borrowing does not attract foreign savings. A higher return does.",
      ],
      ["It depreciates, because investors buy fewer U.S. bonds.", null],
      [
        "It depreciates, because Japanese investors buy more U.S. bonds.",
        "They would buy fewer, because the return has fallen.",
      ],
      [
        "It does not change, because only trade in goods moves a currency.",
        "Trade in bonds moves currencies too, and it can do so within seconds.",
      ],
    ],
    "A",
    "Demand for dollars falls and the supply of dollars rises as money moves to the higher return.",
    "Capital goes where the real return is higher.",
    { bookOnly: true },
  ),
]);
