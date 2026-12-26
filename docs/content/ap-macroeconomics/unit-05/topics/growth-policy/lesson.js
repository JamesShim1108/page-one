import { lesson as build, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("5.7", {
  summary:
    "A government cannot order an economy to grow. It can build the road and pay for the school.",
  minutes: 7,
  learningGoals: [
    "POL-4.A Explain public policies that aim at long-run growth, and define supply-side fiscal policies.",
  ],
  bigIdea:
    "Policies raise long-run growth when they raise productivity or the number of people who work, and this shows up as a shift of LRAS.",
  context:
    "You know what makes output per worker rise. This topic asks what a government can do about it.",
  sections: [
    section(
      "policies",
      "What a government can do",
      [
        table(
          "Policies and what they change",
          ["Policy", "What it raises"],
          [
            ["Build roads, ports, power lines, and networks", "Physical capital"],
            ["Pay for schools, training, and health", "Human capital"],
            ["Pay for research, and protect patents", "Technology"],
            [
              "Make child care cheaper, or training easier to get",
              "The number of people who work",
            ],
            [
              "Run smaller deficits at full employment",
              "Private investment, because there is less crowding out",
            ],
          ],
        ),
        sort(
          "Does it aim at long-run growth or at a short-run gap?",
          "Ask whether it changes what the country is able to produce.",
          ["Long-run growth", "Short-run gap"],
          [
            [
              "A ten-year program of research on batteries",
              0,
              "Better technology raises capacity.",
            ],
            ["A check for every household in a recession", 1, "It raises spending now."],
            [
              "Free training for workers whose skills are out of date",
              0,
              "It raises human capital and lowers structural unemployment.",
            ],
            [
              "Lower interest rates to end a recession",
              1,
              "It moves AD toward full employment.",
            ],
            [
              "High-speed internet for rural towns",
              0,
              "It is infrastructure, which makes workers more productive.",
            ],
          ],
        ),
      ],
      "Productivity, or more people at work.",
    ),
    section(
      "supply-side",
      "Supply-side fiscal policy",
      [
        "Supply-side policies change what people have a reason to do. A lower tax on wages may lead some people to work more. A lower tax on profits, or a tax credit for new machines, may lead firms to invest more.",
        "Such a tax cut shifts more than one curve. AD shifts right at once, because people and firms have more to spend. Later, if people work and invest more, SRAS and LRAS shift right too.",
        sketch(
          "A tax cut that also raises investment",
          "AD shifts right from AD₁ to AD₂, and LRAS shifts right from LRAS₁ to LRAS₂. SRAS shifts right as well, from SRAS₁ to SRAS₂.",
          ["Real GDP", "Price level"],
          [
            ["AD₁", "down", 7.6, { position: "sw" }],
            ["AD₂", "down", 10.4, { color: 2, dashed: true }],
            ["SRAS₁", "up", 0.4],
            ["SRAS₂", "up", -1.6, { color: 2, dashed: true }],
            ["LRAS₁", "vertical", 3.6],
            ["LRAS₂", "vertical", 6, { color: 2, dashed: true }],
          ],
          [
            ["AD₁", "SRAS₁", "", "Y₁", "PL₁", "w"],
            ["AD₂", "SRAS₂", "", "Y₂", "", "e"],
          ],
        ),
        [
          "How large is the effect?",
          "Economists agree on the direction and argue about the size. A tax cut also lowers revenue, and if the deficit grows, crowding out works against it.",
        ],
      ],
      "Incentives shift supply as well as demand.",
    ),
    section(
      "check",
      "Which graph shows it?",
      [
        "Growth is an outward shift of the PPC or a rightward shift of LRAS. A shift of AD alone raises output only until wages adjust. If a question says long-run growth, do not answer with AD.",
      ],
      "Growth: LRAS or PPC, not AD.",
    ),
  ],
  terms: {
    Infrastructure:
      "Roads, ports, power lines, and other basic systems that an economy uses.",
    "Supply-side fiscal policy":
      "Changes in taxes or rules that give people and firms more reason to work, save, and invest.",
  },
  connections: [
    {
      type: "Work it out",
      title: "One bridge, two effects",
      body: "A government borrows $10 billion to build a bridge.",
      transferQuestion:
        "What does this do in the short run? What does it do in the long run? What could work against it?",
      feedback:
        "In the short run, G rises, and AD shifts right. In the long run, the bridge is physical capital: goods move faster, productivity rises, and LRAS shifts right. Borrowing raises the real interest rate, so some private investment is crowded out.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
