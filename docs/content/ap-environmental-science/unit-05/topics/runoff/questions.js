import { bank as build, question, stimulus, table } from "../../../kit.js";

const lots = stimulus(
  table(
    "Runoff from two parking lots of equal size, side by side (made up for practice)",
    ["Rain in the storm (cm)", "Traditional pavement (m³)", "Permeable pavement (m³)"],
    [
      ["1", "9", "0"],
      ["2", "18", "2"],
      ["4", "37", "11"],
      ["8", "76", "48"],
    ],
  ),
);

export const bank = build("5.13", [
  question(
    "methods",
    1,
    "easy",
    "How does permeable pavement reduce runoff?",
    [
      ["It heats the water so that it boils away.", "It does not heat water that much."],
      ["It lets water pass through it.", null],
      ["It stores water on its surface like a pool.", "Water passes through it."],
      ["It sends water to the street faster.", "This would increase runoff."],
    ],
    "C",
    "Gaps in the material let rain infiltrate, as it does in open soil.",
    "What does “permeable” mean?",
  ),
  question(
    "methods",
    1,
    "easy",
    "Which change would increase infiltration in a city?",
    [
      ["Replacing a park with a shopping center", "This adds pavement and roofs."],
      ["Widening a road to make room for more cars", "More pavement means more runoff."],
      ["Paving a dirt path that leads through a park", "The dirt let some water in."],
      ["Planting trees in part of a parking lot", null],
    ],
    "A",
    "Roots open the soil, and leaves slow the rain, so more water soaks in.",
    "Which one replaces pavement with soil and plants?",
  ),
  question(
    "methods",
    1,
    "medium",
    "How does better public transport help to reduce urban runoff?",
    [
      ["Fewer cars need fewer parking lots.", null],
      [
        "Trains run faster than cars when it rains.",
        "This has nothing to do with runoff.",
      ],
      ["Buses soak up rain with their tires.", "They do not."],
      ["Passengers carry water away from the city on their coats.", "They do not."],
    ],
    "C",
    "The link is indirect. Less space for cars leaves more space for soil and plants.",
    "What does a city need when everyone drives?",
  ),
  question(
    "methods",
    1,
    "medium",
    "Why does “building up, not out” reduce runoff?",
    [
      ["Tall buildings stop rain from falling.", "The rain still falls."],
      [
        "Tall buildings have roofs made of soil.",
        "A few do, but this is not the reason.",
      ],
      ["The same number of homes covers less ground.", null],
      ["Rain evaporates before it reaches the street.", "Most of it does not."],
    ],
    "B",
    "One tower has one roof. Forty houses have forty roofs, driveways, and streets.",
    "Compare the roof area of one tower with that of many houses.",
  ),
  question(
    "test",
    4,
    "medium",
    "Which is the control in this study?",
    [
      [
        "The amount of rain in each storm",
        "This changes from storm to storm for both lots.",
      ],
      ["The lot with permeable pavement", "This is the treatment that is being tested."],
      ["The volume of runoff", "This is the dependent variable."],
      ["The lot with traditional pavement", null],
    ],
    "A",
    "The usual pavement shows what would happen without the change.",
    "Which lot shows the normal situation?",
    lots,
  ),
  question(
    "test",
    4,
    "medium",
    "Why did the researchers put the two lots side by side?",
    [
      ["To make the study cost more", "Researchers try to avoid extra cost."],
      ["To give both lots the same rain", null],
      [
        "To double the amount of rain",
        "The place of a lot does not change how much rain falls.",
      ],
      ["To let water flow from one lot to the other", "This would spoil the results."],
    ],
    "A",
    "The storms were the same for both, so a difference in runoff came from the pavement.",
    "What has to be the same for a fair test?",
    lots,
  ),
  question(
    "test",
    6,
    "medium",
    "By what percent did permeable pavement reduce runoff in the 4 cm storm?",
    [
      ["26%", "This is 37 − 11. It must be divided by 37."],
      ["30%", "This is 11 ÷ 37, the share that is left."],
      ["70%", null],
      ["236%", "This divides by 11, but the comparison is with 37."],
    ],
    "A",
    "(37 − 11) ÷ 37 × 100 ≈ 70%.",
    "Divide the reduction by the runoff from the traditional pavement.",
    lots,
  ),
  question(
    "test",
    5,
    "hard",
    "What do the data suggest about permeable pavement in very large storms?",
    [
      ["It helps, but it stops a smaller share.", null],
      [
        "It produces more runoff than traditional pavement.",
        "In every storm, it had less.",
      ],
      ["It has no effect on runoff in any storm.", "It cut runoff in every storm."],
      [
        "It works better as storms get larger.",
        "The share that it stops falls from 100% to about 37%.",
      ],
    ],
    "D",
    "In the 8 cm storm, it cut runoff from 76 to 48 m³, about 37%. In the 2 cm storm, it cut it by about 89%. The soil below can fill up.",
    "Find the percent reduction for a small storm and for the largest one.",
    lots,
  ),
]);
