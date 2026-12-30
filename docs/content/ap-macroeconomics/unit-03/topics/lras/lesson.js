import { lesson as build, section, sketch, sort } from "../../../kit.js";

export const lesson = build("3.4", {
  summary:
    "Why the long-run aggregate supply curve is vertical, and how it relates to full employment.",
  minutes: 6,
  learningGoals: ["MOD-2.F Define the long-run aggregate supply curve."],
  bigIdea:
    "In the long run, output depends on resources and technology and not on the price level, so LRAS is vertical at full-employment output.",
  context:
    "SRAS slopes only because wages are slow. This topic waits until they are not.",
  sections: [
    section(
      "vertical",
      "Why it is vertical",
      [
        sketch(
          "Long-run aggregate supply",
          "A vertical line labeled LRAS that stands on the horizontal axis at full-employment output, Y with a subscript f.",
          ["Real GDP", "Price level"],
          [["LRAS", "vertical", 5, { position: "e" }]],
          [["LRAS", null, "", "Yf"]],
        ),
        "In the long run, all wages and prices are flexible. If the price level doubles, wages double too. No firm is better off, so none has a reason to produce more. Output is the same at every price level.",
        "The line stands at full-employment output, often written Yf. There, unemployment is at its natural rate, and cyclical unemployment is zero.",
      ],
      "Same output at any price level.",
    ),
    section(
      "ppc",
      "The PPC in disguise",
      [
        "You have seen this limit before. The PPC shows the most that a country can keep producing with all of its resources in use. So does LRAS.",
        sort(
          "What happens to LRAS?",
          "Ask whether the country’s capacity has changed.",
          ["Shifts right", "Shifts left", "No shift"],
          [
            ["Many skilled workers move to the country.", 0, "There is more labor."],
            [
              "The government sends every family a check.",
              2,
              "This changes spending and shifts AD. Capacity is the same.",
            ],
            ["An earthquake destroys ports and factories.", 1, "There is less capital."],
            ["Firms invest in new machines for ten years.", 0, "There is more capital."],
            [
              "The price level rises by 5%.",
              2,
              "LRAS is vertical, so the price level does not matter.",
            ],
          ],
        ),
        [
          "Which one shifts when oil jumps?",
          "A jump in oil that does not last raises costs for a time. Shift SRAS only. LRAS moves when the resources or the technology of a country change for good.",
        ],
      ],
      "When the PPC moves out, LRAS moves right.",
    ),
  ],
  terms: {
    "Long-run aggregate supply (LRAS)":
      "A vertical line at full-employment output, which shows that long-run output does not depend on the price level.",
    "Full-employment output":
      "Real GDP when unemployment is at its natural rate. Also called potential output, or Yf.",
    "Long run": "A period long enough for all wages and prices to adjust.",
  },
  connections: [
    {
      type: "Draw it",
      title: "Two graphs, one change",
      body: "Exam questions often ask for the same event on two graphs.",
      transferQuestion:
        "A country improves its schools, and in time its workers can do more. Show this on a PPC and on an AD–AS graph.",
      feedback:
        "The PPC shifts outward, and LRAS shifts right. SRAS shifts right too, because more productive workers lower the cost of each unit. All three show economic growth.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
