import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.1", {
  summary: "Why the area under a rate graph tells you how much something changed.",
  minutes: 10,
  learningGoals: [
    "CHA-4.A Interpret the meaning of areas associated with the graph of a rate of change in context.",
  ],
  bigIdea:
    "A derivative turns an amount into a rate. Accumulation goes the other way: the area between a rate graph and the axis is the change in the amount.",
  context:
    "Your phone shows how fast you are walking, and you want to know how far you went. If you know the rate at every moment, you already have enough information.",
  sections: [
    section(
      "area-as-change",
      "Rate times time is an amount, and it is also an area.",
      [
        "Suppose water runs into a tub at a steady 5 gallons per minute for 4 minutes. The amount added is 5 × 4 = 20 gallons. On a graph of the rate, 5 is the height and 4 is the width, so 20 is also the area of a rectangle.",
        "The same idea works when the rate changes. The area between the rate graph and the time axis is the amount that accumulates. When the graph is made of lines or circles, you can find the area with geometry.",
        graph(
          "Move b to collect more area",
          "The line r(t) = 6 − 2t falls from 6 at t = 0, crosses the axis at t = 3, and reaches −6 at t = 6. The region between the line and the axis is shaded from 0 to b, in one color above the axis and another color below it.",
          [-0.5, 6.8],
          [-7, 7],
          {
            ticks: { x: 1, y: 2 },
            axisLabels: { x: "t", y: "r(t)" },
            sliders: [
              {
                name: "b",
                label: "Minutes so far",
                min: 0.5,
                max: 6,
                step: 0.5,
                value: 2,
              },
            ],
            regions: [
              { expr: "6 - 2x", from: 0, to: "(b + 3 - abs(b - 3)) / 2" },
              { expr: "6 - 2x", from: 3, to: "(b + 3 + abs(b - 3)) / 2", color: 3 },
            ],
            functions: [{ expr: "6 - 2x", domain: [0, 6] }],
            points: [
              { at: ["b", 0] },
              {
                mark: false,
                at: [2.6, 5],
                label: "net change = {6b - b^2} gallons",
                position: "e",
              },
            ],
          },
        ),
        "Here water runs in at r(t) = 6 − 2t gallons per minute. For the first 3 minutes the rate is positive, so the total grows. After that the rate is negative, because water is draining, and the total shrinks. At t = 6 the tub is back where it started.",
      ],
      "The area between a rate graph and the axis is the change in the amount.",
    ),
    section(
      "sign-and-units",
      "Area below the axis counts as a loss.",
      [
        "Area is never negative in geometry. In accumulation, though, we attach a sign to each region. Above the axis, the rate is positive and the amount goes up. Below the axis, the rate is negative and the amount goes down.",
        "To get the units, multiply the units of the rate by the units of the input. The time unit cancels, and what remains is the unit of the amount.",
        table(
          "What the area means",
          ["Rate on the y-axis", "Input on the x-axis", "Area gives"],
          [
            ["gallons per minute", "minutes", "gallons added or removed"],
            ["meters per second", "seconds", "meters of displacement"],
            ["people per hour", "hours", "change in the number of people"],
            ["grams per centimeter", "centimeters", "grams of mass"],
          ],
        ),
        sort(
          "Amount or change in the amount?",
          "A pool holds 500 liters at t = 0. R(t) is the rate, in liters per hour, at which water enters. Sort each statement.",
          ["The area tells you this", "You need more information"],
          [
            [
              "How much water entered from t = 0 to t = 3",
              0,
              "That is the change in the amount from 0 to 3.",
            ],
            [
              "How the volume at t = 5 compares with the volume at t = 2",
              0,
              "The area from 2 to 5 is the difference.",
            ],
            [
              "How fast the rate R is changing at t = 1",
              1,
              "That is the slope of the graph of R, and area does not give a slope.",
            ],
            [
              "The volume at t = 3, if the first line of this problem is erased",
              1,
              "Without the starting 500 liters, you know only the change.",
            ],
          ],
        ),
        [
          "Change is not the same as total",
          "Area gives the change. To find the amount at the end, add the change to the amount at the start.",
        ],
      ],
      "Final amount = starting amount + net area under the rate graph.",
    ),
  ],
  terms: {
    "Accumulation of change":
      "The total change in an amount, found by adding up its rate of change over an interval.",
    "Net change":
      "The final amount minus the starting amount. Increases count as positive and decreases as negative.",
    "Signed area":
      "Area that counts as positive above the horizontal axis and negative below it.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say all four things",
      body: "When a question asks for the meaning of an area, a complete answer names the quantity, the units, the interval, and the fact that it is a change. For example: “The area is the change in the volume of water in the tub, in gallons, from t = 0 to t = 2 minutes.”",
      transferQuestion:
        "W(t) is the rate, in pounds per week, at which a puppy gains weight, where t is in weeks. What does the area under W from t = 4 to t = 10 mean?",
      feedback:
        "It is the number of pounds that the puppy gained from week 4 to week 10. It is not the puppy’s weight at week 10.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
