import { bank as build, question, stimulus, table } from "../../../kit.js";

const valleys = stimulus(
  table(
    "Two similar valleys in the year after one was clearcut (made up for practice)",
    ["Measure", "Forested valley", "Clearcut valley"],
    [
      ["Water flowing out (cm of rain)", "60", "84"],
      ["Sediment in the stream (kg/ha)", "25", "350"],
      ["Highest stream temperature (°C)", "16", "23"],
    ],
  ),
);

export const bank = build("5.2", [
  question(
    "what",
    1,
    "easy",
    "What is clearcutting?",
    [
      [
        "The removal of trees that are dead or diseased",
        "This leaves most of the forest standing.",
      ],
      ["The cutting of nearly all of the trees in an area at once", null],
      [
        "The burning of brush on the forest floor under controlled conditions",
        "This is a prescribed burn.",
      ],
      ["The planting of new trees after a fire", "This is reforestation."],
    ],
    "C",
    "Everything is cut at the same time, which is what separates clearcutting from selective cutting.",
    "Consider the word “clear.”",
  ),
  question(
    "what",
    1,
    "easy",
    "Why do logging companies often choose to clearcut?",
    [
      ["It protects the habitat of forest animals.", "It destroys most of that habitat."],
      [
        "It leaves the oldest trees standing.",
        "All of the trees are cut, old ones as well.",
      ],
      ["It keeps streams cool.", "Streams become warmer."],
      ["It is the cheapest way to harvest the wood.", null],
    ],
    "A",
    "The machines come once, cut everything, and leave, so each log costs less.",
    "Consider money.",
  ),
  question(
    "effects",
    1,
    "medium",
    "Why does the temperature of a stream rise after the forest around it is clearcut?",
    [
      ["More sunlight reaches the water.", null],
      [
        "Tree roots no longer cool the stream from below.",
        "Roots do not cool water. Leaves shade it.",
      ],
      [
        "The stream flows faster and heats itself.",
        "Faster flow does not warm a stream in this way.",
      ],
      ["Bare soil releases hot water into the stream.", "The heat comes from sunlight."],
    ],
    "C",
    "Leaves block much of the sunlight. Without them, the sun warms the water and the soil directly.",
    "What did the leaves do for the stream?",
  ),
  question(
    "floods",
    1,
    "medium",
    "How does clearcutting a hillside affect floods in the valley below?",
    [
      [
        "Floods decrease, because bare soil absorbs more water.",
        "Rain packs bare soil down, and more of it runs off.",
      ],
      [
        "Floods stop, because the stream dries up.",
        "More water reaches the stream after a storm.",
      ],
      ["Floods increase, because less rain is absorbed.", null],
      [
        "Floods are not affected, because rainfall remains the same.",
        "The rain is the same, but more of it runs off.",
      ],
    ],
    "A",
    "Trees slow the rain, and roots help it to soak in. Without them, more water runs off at once.",
    "Where does the rain go when there are no roots or leaves?",
  ),
  question(
    "effects",
    5,
    "medium",
    "Which of the following conclusions do the data support?",
    [
      ["Clearcutting made the stream cleaner.", "Sediment rose from 25 to 350 kg/ha."],
      [
        "Clearcutting had no effect on temperature.",
        "The highest temperature rose by 7°C.",
      ],
      ["Clearcutting reduced the flow of the stream.", "The flow rose from 60 to 84 cm."],
      ["Clearcutting increased runoff and erosion.", null],
    ],
    "A",
    "More water flowed out, and it carried 14 times as much sediment.",
    "Compare the two columns, row by row.",
    valleys,
  ),
  question(
    "effects",
    6,
    "medium",
    "What is the percent difference in the water that flowed out of the clearcut valley, compared with the forested one?",
    [
      ["24% more", "24 cm is the difference, and it must be divided by 60."],
      ["40% more", null],
      ["71% more", "This is 60 ÷ 84, which is a different comparison."],
      ["29% more", "This divides by 84, but the comparison is with the forested valley."],
    ],
    "A",
    "(84 − 60) ÷ 60 × 100 = 40%.",
    "Divide the difference by the value for the forested valley.",
    valleys,
  ),
  question(
    "effects",
    2,
    "hard",
    "A trout stream has fewer fish a year after the forest beside it was cut. Which chain explains this best?",
    [
      [
        "Less shade → warmer water → more dissolved oxygen → fewer trout",
        "Warm water holds less oxygen rather than more.",
      ],
      [
        "More shade → colder water → more dissolved oxygen → fewer trout",
        "Cutting trees removes shade, and trout do well in cold water with a large amount of oxygen.",
      ],
      ["Less shade → warmer water → less dissolved oxygen → fewer trout", null],
      [
        "Less sediment → clearer water → more algae → fewer trout",
        "Clearcutting adds sediment, so the water is cloudy.",
      ],
    ],
    "A",
    "Trout need cold water that is rich in oxygen. Warm water holds less oxygen than cold water does.",
    "How does temperature change the amount of oxygen that water can hold?",
  ),
  question(
    "effects",
    1,
    "medium",
    "How does cutting and burning a forest contribute to climate change?",
    [
      ["It releases the carbon dioxide that trees stored.", null],
      [
        "It adds shade, which cools the surface of the planet.",
        "Shade is lost, and this is not the main link to climate.",
      ],
      [
        "It releases oxygen, which traps heat near the ground.",
        "Oxygen does not trap heat in this way.",
      ],
      [
        "It destroys ozone in the upper atmosphere.",
        "Ozone loss comes from other chemicals and is a different problem.",
      ],
    ],
    "B",
    "Trees store carbon. Burning them returns it to the air, and they are no longer there to absorb more.",
    "What element constitutes much of the mass of wood?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "floods",
    7,
    "medium",
    "A company wants to harvest timber on a hillside above a town and keep the flood risk low. Which method is best?",
    [
      ["Selective cutting, which leaves some trees to hold the soil", null],
      [
        "Clearcutting, which gives the rain more bare soil to soak into",
        "Bare soil absorbs less rain, so more water runs off.",
      ],
      [
        "Clearcutting, which costs the company less",
        "The cost is lower, but the flood risk is higher.",
      ],
      [
        "Burning the slope first and then cutting",
        "Burning removes the cover that slows the water.",
      ],
    ],
    "B",
    "The trees that remain slow the rain and hold the soil, so less water reaches the town at once.",
    "Ask what is left on the hillside after the harvest.",
    { bookOnly: true },
  ),
]);
