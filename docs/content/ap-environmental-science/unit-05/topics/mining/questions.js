import { bank as build, question, stimulus, table } from "../../../kit.js";

const copper = stimulus(
  table(
    "One copper mine (made up for practice)",
    [
      "Year",
      "Copper in the ore",
      "Ore for 1 ton of copper (tons)",
      "Energy for 1 ton of copper (GJ)",
    ],
    [
      ["1960", "2.0%", "50", "20"],
      ["1990", "1.0%", "100", "33"],
      ["2020", "0.4%", "?", "72"],
    ],
  ),
);

export const bank = build("5.9", [
  question(
    "words",
    1,
    "easy",
    "What is overburden?",
    [
      ["Metal that is ready to be sold", "This is the product of the mine."],
      ["Soil and rock that lie above an ore", null],
      ["Waste that is left when ore is melted", "This is slag."],
      ["Crushed rock that is left after the mineral is separated", "These are tailings."],
    ],
    "A",
    "It lies “over” the ore and is a “burden,” because it must be moved first.",
    "Take the word apart.",
  ),
  question(
    "words",
    1,
    "medium",
    "Which list gives the order in which a surface mine removes or processes these materials?",
    [
      ["Slag, tailings, ore, overburden", "This order is reversed."],
      [
        "Tailings, ore, overburden, slag",
        "Tailings do not exist until the ore has been processed.",
      ],
      [
        "Ore, overburden, slag, tailings",
        "The overburden must be moved before the ore can be reached.",
      ],
      ["Overburden, ore, tailings, slag", null],
    ],
    "C",
    "First, the overburden is removed. Then the ore is dug out. Separating it leaves tailings, and melting it leaves slag.",
    "What lies on top, and what is made last?",
  ),
  question(
    "kinds",
    1,
    "easy",
    "Which is an advantage of subsurface mining over surface mining?",
    [
      ["It disturbs less of the surface.", null],
      ["It costs much less for each ton of ore.", "It is usually more expensive."],
      ["It reaches only shallow ores.", "It is used for deep ones."],
      ["It is always safer for the workers.", "Tunnels can collapse or fill with gas."],
    ],
    "D",
    "The work is done through tunnels, so most of the plants and soil above can stay.",
    "Where is the digging done?",
  ),
  question(
    "effects",
    1,
    "medium",
    "What causes acid mine drainage?",
    [
      ["Rain that falls on slag turns into salt.", "Salt is not the problem here."],
      [
        "Trucks spill gasoline into streams beside the mine.",
        "This is a different type of pollution.",
      ],
      ["Water and air react with exposed sulfide rock.", null],
      [
        "Miners add acid to the soil in order to help plants.",
        "No one does this on purpose.",
      ],
    ],
    "B",
    "The reaction forms sulfuric acid, which can kill fish and dissolve toxic metals.",
    "What is in the rock that was buried before?",
  ),
  question(
    "effects",
    6,
    "medium",
    "How many tons of ore are needed for 1 ton of copper in 2020?",
    [
      ["40 tons", "This may come from 0.4 × 100."],
      ["400 tons", "This may come from the 0.4 alone. Divide 1 by 0.004."],
      ["200 tons", "This would be correct for ore with 0.5% copper."],
      ["250 tons", null],
    ],
    "A",
    "1 ÷ 0.004 = 250 tons.",
    "Change 0.4% to a decimal, and divide 1 by it.",
    copper,
  ),
  question(
    "effects",
    5,
    "medium",
    "What trend does the table show?",
    [
      [
        "As the ore becomes poorer, each ton of copper takes less energy.",
        "The energy rises from 20 to 72 GJ.",
      ],
      ["As the ore becomes poorer, each ton of copper takes more energy.", null],
      [
        "As the ore becomes richer, each ton of copper takes more energy.",
        "The ore becomes poorer.",
      ],
      ["The energy for each ton of copper does not change.", "It more than triples."],
    ],
    "D",
    "The share of copper falls from 2.0% to 0.4%, and more rock must be dug and crushed for each ton.",
    "Follow the second and fourth columns down.",
    copper,
  ),
  question(
    "kinds",
    1,
    "medium",
    "Why is more coal likely to be mined underground as time goes on?",
    [
      [
        "Coal near the surface forms again each year.",
        "Coal takes millions of years to form.",
      ],
      ["Underground mining is cheaper than surface mining.", "It is more expensive."],
      ["The coal that is easy to reach near the surface is running out.", null],
      [
        "Coal sinks deeper as it becomes older.",
        "It does not move this way on a human time scale.",
      ],
    ],
    "B",
    "Companies take the cheapest coal first. What remains is deeper and costs more to reach.",
    "Which coal would a company mine first?",
  ),
  question(
    "effects",
    7,
    "hard",
    "A coal company has finished with a surface mine. Which plan would do the most to restore the land?",
    [
      ["Put back the rock and topsoil, and plant native species", null],
      [
        "Put a fence around the pit so that no one can fall into it",
        "A fence keeps people out and does not restore the land.",
      ],
      [
        "Build a road through the site so that people can see it",
        "This adds pavement and restores nothing.",
      ],
      [
        "Fill the pit with tailings and leave them uncovered",
        "Bare tailings could release acid and metals into streams.",
      ],
    ],
    "B",
    "Replacing the soil gives plants a place to grow, and their roots then prevent erosion.",
    "Which plan brings back both soil and plants?",
  ),
]);
