import { lesson as build, order, section, sketch, sort } from "../../../kit.js";

export const lesson = build("3.7", {
  summary: "How wages and prices adjust in the long run in the absence of policy action.",
  minutes: 9,
  learningGoals: [
    "MOD-2.I Explain how the economy returns to full employment in the long run without any policy.",
  ],
  bigIdea:
    "A gap changes wages, wages shift SRAS, and SRAS moves until output is back at full employment.",
  context: "You can now show a gap. This topic closes it with no help from anyone.",
  sections: [
    section(
      "down",
      "Out of a recessionary gap",
      [
        sketch(
          "A recession that ends by itself",
          "AD has shifted left, and crosses SRAS₁ to the left of LRAS at point 1. SRAS then shifts right to SRAS₂, and the economy moves down along AD to point 2, on LRAS at a lower price level.",
          ["Real GDP", "Price level"],
          [
            ["AD", "down", 8],
            ["SRAS₁", "up", 1.5],
            ["SRAS₂", "up", -2, { color: 2, dashed: true }],
            ["LRAS", "vertical", 5, { position: "w", color: 4 }],
          ],
          [
            ["AD", "SRAS₁", "1", "Y₁", "PL₁", "n"],
            ["AD", "SRAS₂", "2", "Yf", "PL₂", "s"],
          ],
        ),
        "In a recessionary gap, unemployment is high. People compete for few jobs, and in time wages fall, or rise more slowly than before. Cheaper labor shifts SRAS to the right. Output climbs back to Yf, and the price level is lower than when the recession began.",
        order(
          "From recession to recovery",
          "No policy is used.",
          [
            "AD shifts left, and output falls below Yf.",
            "Unemployment rises above the natural rate.",
            "Workers accept lower wages.",
            "Production becomes cheaper.",
            "SRAS shifts right.",
            "Output returns to Yf at a lower price level.",
          ],
          "AD moved once, at the start. After that, only SRAS moves.",
        ),
      ],
      "High unemployment → lower wages → SRAS right.",
    ),
    section(
      "up",
      "Out of an inflationary gap",
      [
        "Now the other way. Output is above Yf, and firms cannot find workers. They offer more pay. Labor costs more, SRAS shifts to the left, and output falls back to Yf. The price level is higher than before.",
        sort(
          "What happens on the way back to full employment?",
          "No policy is used.",
          ["In a recessionary gap", "In an inflationary gap"],
          [
            ["Wages are pushed up.", 1, "Workers are hard to find."],
            ["SRAS shifts right.", 0, "Lower wages make production cheaper."],
            [
              "The price level ends lower than in the gap.",
              0,
              "The economy slides down along AD.",
            ],
            [
              "Unemployment rises back to the natural rate.",
              1,
              "It had been below the natural rate.",
            ],
          ],
        ),
      ],
      "Low unemployment → higher wages → SRAS left.",
    ),
    section(
      "lesson",
      "What lasts and what does not",
      [
        "Put both parts together. AD shifts right, and output rises. In the long run, SRAS shifts left, and output is back where it began. Only the price level has changed. So a shift of AD changes output for a while and prices for good.",
        "Only a shift of LRAS changes output in the long run.",
        [
          "How long is the long run?",
          "The model does not say. Workers resist pay cuts, so the way out of a deep recession can take years. This is the case for acting, and it is the next topic.",
        ],
      ],
      "In the long run, AD changes only prices.",
    ),
  ],
  terms: {
    "Self-adjustment":
      "The return of an economy to full employment through changes in wages and SRAS, without policy.",
    "Flexible wages": "Wages that can rise and fall as the demand for workers changes.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Say wages first",
      body: "The usual question is: “Explain what happens to SRAS in the long run if no policy action is taken.”",
      transferQuestion:
        "An economy has an inflationary gap. Write a two-sentence answer.",
      feedback:
        "Unemployment is below the natural rate, so nominal wages rise. Production costs more, SRAS shifts left, and output returns to full employment at a higher price level.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
