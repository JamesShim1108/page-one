import { bank as build, question } from "../../../kit.js";

export const bank = build("3.8", [
  question(
    "tools",
    1,
    "easy",
    "Which action is expansionary fiscal policy?",
    [
      ["The central bank lowers an interest rate.", "This is monetary policy."],
      ["The government cuts income taxes.", null],
      ["The government cuts its purchases of planes.", "This lowers AD."],
      ["The government raises income taxes.", "This is contractionary."],
    ],
    "A",
    "A tax cut raises disposable income and consumption, so AD shifts right.",
    "Who acts, and does AD rise?",
  ),
  question(
    "tools",
    3,
    "easy",
    "An economy has an inflationary gap. Which fiscal policy would help to close it?",
    [
      ["Lower taxes and higher purchases", "Both would make the gap larger."],
      ["Higher transfer payments", "These raise consumption."],
      ["A larger deficit from more spending", "This raises AD."],
      ["Higher taxes or lower purchases", null],
    ],
    "B",
    "Contractionary policy shifts AD to the left, toward full employment.",
    "Should AD rise or fall?",
  ),
  question(
    "lags",
    1,
    "easy",
    "A recession began in January. The government noticed in June, passed a law in October, and began to spend the money in March. What does this demonstrate?",
    [
      ["The lags of fiscal policy", null],
      ["Crowding out", "This concerns interest rates, and you will study it in Unit 5."],
      ["An automatic stabilizer", "This would have worked without a new law."],
      ["The multiplier", "This concerns the size of an effect rather than its timing."],
    ],
    "C",
    "It takes time to see a problem, to decide, and to act.",
    "What is the problem with the dates?",
  ),
  question(
    "size",
    3,
    "medium",
    "The recessionary gap is $240 billion, and the MPC is 0.8. What is the smallest tax cut that could close it?",
    [
      ["$48 billion", "This uses the spending multiplier, 5."],
      ["$240 billion", "This omits the multiplier."],
      ["$60 billion", null],
      ["$960 billion", "This multiplies by 4. Divide."],
    ],
    "A",
    "The tax multiplier is −4 in this case, so 240 ÷ 4 = $60 billion.",
    "Which multiplier corresponds to taxes?",
  ),
  question(
    "graph",
    4,
    "medium",
    "Expansionary fiscal policy closes a recessionary gap. How does the new long-run equilibrium compare with the short-run equilibrium in the gap?",
    [
      [
        "Output is higher, and the price level is lower.",
        "This would follow from a shift of SRAS.",
      ],
      [
        "Output is the same, and the price level is higher.",
        "Output rises to full employment.",
      ],
      ["Output is lower, and the price level is higher.", "Policy moves output up."],
      ["Output and the price level are both higher.", null],
    ],
    "A",
    "AD shifts right along SRAS, up to LRAS.",
    "Which curve does fiscal policy shift?",
  ),
  question(
    "size",
    2,
    "medium",
    "A government can spend $30 billion on bridges or give people $30 billion in tax cuts. Which raises AD more, and why?",
    [
      [
        "The tax cut, because people choose what to buy",
        "Choice does not make the first round larger.",
      ],
      ["The bridges, because all of the money is spent in the first round", null],
      ["They are equal, because the amounts are equal", "Part of the tax cut is saved."],
      [
        "The tax cut, because it reaches more people",
        "The number of people is not relevant here.",
      ],
    ],
    "D",
    "Purchases enter AD directly. A tax cut enters through consumption, after people have saved part of it.",
    "Compare the first rounds.",
  ),
  question(
    "tools",
    3,
    "medium",
    "The government raises transfer payments and keeps its purchases the same. How does this affect AD?",
    [
      [
        "It does not, because transfers are not in GDP.",
        "They are not, but the spending that they allow is.",
      ],
      ["It raises G directly.", "Transfers are not purchases."],
      ["It raises consumption, so AD shifts right.", null],
      [
        "It shifts AD left, because taxes must rise.",
        "The question does not say that taxes change.",
      ],
    ],
    "A",
    "Transfers add to disposable income, and people spend part of them.",
    "Which letter in C + I + G + Xn responds?",
  ),
  question(
    "lags",
    2,
    "hard",
    "A stimulus law passes near the end of a recession, and most of the money is spent two years later, when the economy is at full employment. What is the likely result?",
    [
      ["AD shifts too far, and an inflationary gap opens.", null],
      [
        "Nothing changes, because the recession is over.",
        "The new spending still shifts AD.",
      ],
      [
        "A second recession begins at once.",
        "Higher spending raises output in the short run.",
      ],
      [
        "Output rises permanently, because G is higher.",
        "In the long run, output returns to Yf.",
      ],
    ],
    "D",
    "At full employment, more spending pushes output above Yf and raises prices.",
    "Where is the economy when the money arrives?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "graph",
    3,
    "medium",
    "An economy has an inflationary gap. Which fiscal policy and shift would close it?",
    [
      [
        "Lower taxes shift AD to the left.",
        "Lower taxes raise consumption and shift AD to the right.",
      ],
      ["Higher taxes shift AD to the left.", null],
      [
        "Higher taxes shift SRAS to the right.",
        "In this model, fiscal policy moves AD and not SRAS.",
      ],
      [
        "Higher government purchases shift AD to the right.",
        "This would make the inflationary gap larger.",
      ],
    ],
    "C",
    "Contractionary policy lowers spending, so AD shifts left, back toward full-employment output.",
    "First decide whether spending should rise or fall.",
    { bookOnly: true },
  ),
]);
