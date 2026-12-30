import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.7", {
  summary:
    "How the angle of sunlight and the tilt of Earth’s axis produce climate zones and seasons.",
  minutes: 8,
  learningGoals: ["ENG-2.A Explain how the sun’s energy affects the Earth’s surface."],
  bigIdea:
    "The angle of sunlight decides how much energy each square meter receives. Earth’s tilt changes that angle through the year.",
  context:
    "The winds of Topic 4.5 begin with uneven heating. This topic explains where the unevenness comes from.",
  sections: [
    section(
      "angle",
      "Direct light and slanted light.",
      [
        "Insolation is incoming solar radiation, the sun’s energy that reaches a surface. It is Earth’s main source of energy, and it depends on latitude and season.",
        "Shine a flashlight straight down on a table, and it makes a small bright circle. Tilt it, and the same light spreads over a larger area and looks dimmer. Sunlight does the same. Near the equator it arrives almost straight down. Near the poles it arrives at a low angle, so each square meter receives less energy.",
        "Slanted light also passes through more of the atmosphere, where more of it is scattered and absorbed.",
        table(
          "Two reasons that the poles are cold",
          ["Reason", "Equator", "Poles"],
          [
            [
              "Angle of sunlight",
              "Close to 90°, so it is concentrated",
              "Low, so it is spread out",
            ],
            [
              "Reflection",
              "Dark sea and forest absorb light",
              "Ice and snow reflect light",
            ],
          ],
        ),
      ],
      "The more direct the light, the more energy for each square meter.",
    ),
    section(
      "tilt",
      "The tilt makes the seasons.",
      [
        "Earth’s axis is tilted by about 23.5°. As Earth moves around the sun, the axis always points the same way in space. In June the Northern Hemisphere leans toward the sun. Its light is more direct and its days are longer, so it is summer there. At the same time it is winter in the Southern Hemisphere.",
        graph(
          "Hours of daylight during the year",
          "A smooth curve that is 12 hours in March and September. At a latitude of 40° north it rises to about 15 hours in June and falls to about 9 hours in December. A slider changes the latitude.",
          [0, 365],
          [0, 24],
          {
            ticks: {
              x: [
                { at: 80, label: "Mar" },
                { at: 172, label: "Jun" },
                { at: 266, label: "Sep" },
                { at: 355, label: "Dec" },
              ],
              y: 4,
            },
            axisLabels: { x: "month", y: "hours of daylight" },
            sliders: [
              {
                name: "p",
                label: "Latitude in degrees (south is negative)",
                min: -65,
                max: 65,
                step: 5,
                value: 40,
              },
            ],
            functions: [
              {
                expr: "(24/pi)*acos(-tan(p*pi/180)*tan(0.409*sin(2*pi*(x - 80)/365)))",
              },
            ],
          },
        ),
        "Move the latitude to 0. At the equator, every day has about 12 hours of light. Move it to a negative number, and summer and winter change places.",
        [
          "It is not the distance",
          "Earth is closest to the sun in early January, when it is winter in the Northern Hemisphere. If distance caused the seasons, both hemispheres would have summer at the same time.",
        ],
        sort(
          "Which season is it?",
          "Decide what the Northern Hemisphere is experiencing.",
          ["Northern summer", "Northern winter", "Spring or fall"],
          [
            [
              "The North Pole leans toward the sun.",
              0,
              "Light is more direct, and days are longer.",
            ],
            ["The sun is directly above 23.5° S.", 1, "This is the December solstice."],
            [
              "Day and night are equal everywhere.",
              2,
              "This is an equinox. Neither pole leans toward the sun.",
            ],
            [
              "It is winter in Australia.",
              0,
              "The seasons are opposite in the two hemispheres.",
            ],
          ],
        ),
      ],
      "Tilt changes the angle of the light and the length of the day.",
    ),
  ],
  terms: {
    Insolation: "Incoming solar radiation that reaches a surface.",
    "Axial tilt": "The angle of Earth’s axis, about 23.5°.",
    Solstice: "The day with the most or the fewest hours of daylight.",
    Equinox: "A day on which day and night are about equal everywhere.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two effects of one cause",
      body: "A complete explanation of summer names the tilt and both of its effects: sunlight arrives at a more direct angle, and the days are longer. Do not mention the distance from the sun.",
      transferQuestion:
        "On December 21, which receives more insolation at noon: a point at 23.5° N or a point at 23.5° S? Why?",
      feedback:
        "The point at 23.5° S. The sun is directly above it on that day, so its light arrives straight down.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
