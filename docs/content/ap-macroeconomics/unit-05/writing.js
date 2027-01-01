// Free-response practice in the AP Macroeconomics format: one long question and one short one.
// Countries and numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(5, 1, {
    title: "A boom in Lindow",
    headline: "Represent one economy on three graphs, in the short run and the long run.",
    kind: "Long question",
    prompt:
      "The economy of Lindow is in long-run equilibrium with inflation of 2% and a natural rate of unemployment of 5%. Then the government greatly increases its purchases and borrows to pay for them. (The country and the numbers are made up for practice.)",
    parts: [
      {
        id: "a1",
        ask: "What happens to real GDP and to the price level in the short run? Explain with the AD–AS model.",
        points: [
          ["Shift", "Earn the point for AD shifts right."],
          ["Results", "Earn the point for real GDP and the price level both rise."],
        ],
        answer:
          "G rises, so AD shifts right. The economy moves up along SRAS, and real GDP and the price level both rise.",
        review: ["5.1", "same", "Pushing together"],
      },
      {
        id: "b1",
        ask: "Describe a correctly labeled graph of the short-run and long-run Phillips curves. Mark the starting point A and the new short-run point B.",
        points: [
          [
            "Curves",
            "Earn the point for unemployment on the horizontal axis, inflation on the vertical axis, a downward-sloping SRPC, and a vertical LRPC at 5%.",
          ],
          [
            "Points",
            "Earn the point for A where the curves cross, at 5% and 2%, and B on the same SRPC, up and to the left of A.",
          ],
        ],
        answer:
          "The horizontal axis is the unemployment rate, and the vertical axis is the inflation rate. LRPC is vertical at 5%. SRPC slopes down and crosses it at A, where inflation is 2%. Point B is on the same SRPC, up and to the left, with unemployment below 5% and inflation above 2%.",
        review: ["5.2", "moves", "Slide or shift?"],
      },
      {
        id: "c1",
        ask: "What happens to the real interest rate? Explain with the loanable funds market.",
        points: [
          [
            "Real interest rate",
            "Earn the point for it rises, because the government’s borrowing shifts the demand for loanable funds right.",
          ],
        ],
        answer:
          "It rises. The government borrows to cover its deficit, so the demand for loanable funds shifts right.",
        review: ["5.5", "chain", "The chain"],
      },
      {
        id: "c2",
        ask: "Explain what the change in (c) (i) does to private investment.",
        points: [
          [
            "Investment",
            "Earn the point for it falls, because borrowing costs firms more.",
          ],
        ],
        answer:
          "It falls. At a higher real interest rate, some projects no longer pay for themselves. This is crowding out.",
        review: ["5.5", "chain", "The chain"],
      },
      {
        id: "c3",
        ask: "Explain what this could do to Lindow’s economic growth in the long run.",
        points: [
          [
            "Growth",
            "Earn the point for it could be slower, because less investment means less capital.",
          ],
        ],
        answer:
          "Growth could be slower. With less investment, the capital stock grows more slowly, and so does productivity.",
        review: ["5.5", "long", "In the long run"],
      },
      {
        id: "d1",
        ask: "Suppose that no further policy is used. What happens to the short-run Phillips curve over time? Explain.",
        points: [
          [
            "Shift with a reason",
            "Earn the point for SRPC shifts right, because people expect more inflation and wages rise.",
          ],
        ],
        answer:
          "SRPC shifts right. People begin to expect higher inflation, and wages rise.",
        review: ["5.2", "long", "Why the trade-off does not last"],
      },
      {
        id: "d2",
        ask: "What is the unemployment rate in the new long-run equilibrium?",
        points: [["Unemployment", "Earn the point for 5%, the natural rate."]],
        answer: "It is 5%, the natural rate.",
        review: ["5.2", "long", "Why the trade-off does not last"],
      },
      {
        id: "e1",
        ask: "The central bank wants to bring inflation down at once. Should it raise or lower interest rates?",
        points: [["Policy", "Earn the point for raise them."]],
        answer: "It should raise interest rates.",
        review: ["5.1", "rates", "What happens to interest rates"],
      },
    ],
    alternate:
      "In (c) (i), you may show the deficit as a fall in public saving, so that supply shifts left. The real interest rate still rises.",
    errors: [
      "Shifting SRPC in (b). A change in AD moves the economy along it.",
      "Using the nominal rate or the money market in (c).",
      "Stopping at “investment falls” in (c) (iii). Go on to capital and growth.",
      "Stating in (d) (ii) that unemployment remains low. In the long run, it returns to the natural rate.",
    ],
  }),
  frq(5, 2, {
    title: "Money and prices in Garda",
    headline: "Use the equation of exchange, and explain the limits of monetary policy.",
    kind: "Short question",
    prompt:
      "In Garda, the money supply is $400 billion, the price level is 1.5, and real GDP is $800 billion. The economy is at full employment, and velocity is constant. (The country and the numbers are made up for practice.)",
    parts: [
      {
        id: "a1",
        ask: "Calculate nominal GDP.",
        points: [["Nominal GDP", "Earn the point for $1,200 billion, from 1.5 × 800."]],
        answer: "1.5 × 800 = $1,200 billion.",
        review: ["5.3", "equation", "The equation of exchange"],
      },
      {
        id: "a2",
        ask: "Calculate velocity. Show your work.",
        points: [["Velocity", "Earn the point for 3, with the work shown: 1,200 ÷ 400."]],
        answer: "1,200 ÷ 400 = 3.",
        review: ["5.3", "equation", "The equation of exchange"],
      },
      {
        id: "b1",
        ask: "The money supply grows by 6% a year, and real GDP grows by 2% a year. What is the long-run rate of inflation?",
        points: [["Inflation", "Earn the point for about 4%, from 6 − 2."]],
        answer: "About 6 − 2 = 4% a year.",
        review: ["5.3", "theory", "From an equation to a theory"],
      },
      {
        id: "c1",
        ask: "A minister wants the central bank to raise money growth to 12% so that real GDP will grow faster. What will this do to real GDP in the long run? Explain.",
        points: [
          [
            "Long-run effect",
            "Earn the point for nothing, because real GDP depends on resources and technology, and only prices change.",
          ],
        ],
        answer:
          "Nothing. In the long run, real GDP depends on resources and technology. Faster money growth only raises inflation, to about 10%.",
        review: ["5.3", "neutral", "Money is neutral, in time"],
      },
      {
        id: "d1",
        ask: "Name one policy that could raise Garda’s growth of real GDP per person, and explain how it works.",
        points: [
          [
            "Policy with a reason",
            "Earn the point for a policy that raises physical capital, human capital, technology, or work, with a link to productivity or LRAS.",
          ],
        ],
        answer:
          "The government could pay for more training. Human capital rises, each worker produces more, and LRAS shifts right.",
        review: ["5.7", "policies", "What a government can do"],
      },
    ],
    alternate:
      "In (d), infrastructure, research, or a tax credit for investment earns the point if you say what it does to productivity.",
    errors: [
      "Using real GDP in place of nominal GDP to find velocity.",
      "Adding the growth rates in (b).",
      "Naming a policy in (d) that only shifts AD, such as a one-time tax refund.",
    ],
  }),
];
