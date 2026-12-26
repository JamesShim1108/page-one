import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.5", {
  summary:
    "About 70 percent of the freshwater that people use goes to farms. How much reaches the roots depends on how it is delivered.",
  minutes: 9,
  learningGoals: [
    "EIN-2.E Describe different methods of irrigation.",
    "EIN-2.F Describe the benefits and drawbacks of different methods of irrigation.",
  ],
  bigIdea:
    "The methods that waste the least water cost the most. Too much water can ruin a field in two ways, by drowning it and by salting it.",
  context:
    "Students miss questions on this topic more than on most others. Two pairs cause the trouble: flood and furrow, and waterlogging and salinization.",
  sections: [
    section(
      "methods",
      "Four methods",
      [
        image(
          "irrigation",
          "Four panels. Furrow: water in ditches between rows, about 1/3 lost. Flood: water covers the field, about 20 percent lost. Spray: nozzles above the plants, 1/4 or less lost. Drip: a hose at the roots, about 5 percent lost. Red drops show the water that is lost.",
          "Red drops are lost to evaporation and runoff. Drawing by Page One, with figures from the course description.",
          [
            "Which method would you choose for a poor farm beside a large river? For a rich farm in a desert?",
            "Furrow or flood would suit the first, because they are cheap and water is plentiful. Drip would suit the second, because each liter matters and the farm can pay for it.",
          ],
        ),
        table(
          "The trade-off",
          ["Method", "For", "Against"],
          [
            ["Furrow", "cheap", "about 1/3 of the water is lost"],
            ["Flood", "simple, with about 20% lost", "can cause waterlogging"],
            ["Spray", "1/4 or less is lost", "costs more, and pumps need energy"],
            ["Drip", "only about 5% is lost", "most expensive, so it is not used often"],
          ],
        ),
        "To find the water that reaches the crop, multiply by the share that is not lost. If a farm pumps 12,000 L through a drip system, 12,000 × 0.95 = 11,400 L reaches the roots.",
      ],
      "Drip saves the most water and costs the most money.",
    ),
    section(
      "harm",
      "Drowned or salted",
      [
        table(
          "Two problems that look alike",
          ["Compare", "Waterlogging", "Salinization"],
          [
            [
              "Cause",
              "too much water stays in the soil and raises the water table",
              "water evaporates and leaves its salt behind",
            ],
            ["Harm", "roots cannot get oxygen", "salty soil becomes toxic to plants"],
            [
              "Clue in a question",
              "“soggy,” “poor drainage,” “roots”",
              "“dry climate,” “white crust,” “evaporates”",
            ],
          ],
        ),
        sort(
          "Which problem is it?",
          "Sort each clue.",
          ["Waterlogging", "Salinization"],
          [
            [
              "A white crust forms on a field in a desert.",
              1,
              "The crust is salt that stayed when the water evaporated.",
            ],
            [
              "The roots of corn rot because the air spaces in the soil are full of water.",
              0,
              "The roots have no oxygen.",
            ],
            [
              "The water table rises to 20 cm below the surface.",
              0,
              "Water now fills the zone where the roots grow.",
            ],
            [
              "Groundwater with minerals is used for 40 years where little rain falls.",
              1,
              "There is too little rain to wash the salt down and away.",
            ],
          ],
        ),
      ],
      "Waterlogging takes the air away. Salinization leaves the salt.",
    ),
    section(
      "aquifer",
      "Water from under the ground",
      [
        image(
          "crop-circles",
          "A satellite image of hundreds of round fields packed side by side. Some are bright red and others are pale.",
          "Fields near Garden City, Kansas. In this false-color image, red circles are growing crops. NASA/GSFC/Landsat, public domain.",
          [
            "Why are the fields round?",
            "Each one is watered by a long pipe that turns around a pump at the center, like the hand of a clock.",
          ],
        ),
        "Many of these farms pump from the Ogallala Aquifer, which lies under parts of eight states. In much of it, farms take water out faster than rain replaces it, so the water table falls and the pumps must go deeper. Water that took thousands of years to collect can be used in a few decades.",
      ],
      "An aquifer is a savings account. Check who is making deposits.",
    ),
  ],
  terms: {
    "Drip irrigation":
      "Watering through hoses with small holes that release water at the roots.",
    "Flood irrigation": "Watering by covering a whole field with water.",
    "Furrow irrigation": "Watering by filling ditches between the rows of a crop.",
    "Spray irrigation": "Watering by pumping water through nozzles over a field.",
    Waterlogging: "The filling of soil with so much water that roots cannot get oxygen.",
    Salinization: "The buildup of salt in soil as water evaporates.",
    Aquifer: "A layer of rock or sediment underground that holds water.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "A solution with a cost",
      body: "A farm in a dry valley switches from furrow to drip irrigation.",
      transferQuestion:
        "Give one environmental advantage and one disadvantage of the change.",
      feedback:
        "Drip loses only about 5% of its water, compared with about 1/3 for furrow, so the farm takes less from the river or aquifer. But the system is expensive, and its plastic hoses have to be replaced, which makes waste. An economic cost is a fair disadvantage unless the question asks for an environmental one.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5", "princeton-7", "nasa-circles"],
});
