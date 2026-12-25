import { bank as build, question, stimulus, table } from "../../../kit.js";

const islands = stimulus(
  table(
    "Bird species on four islands (invented data for practice)",
    ["Island", "Area (km²)", "Distance from mainland (km)", "Bird species"],
    [
      ["P", "800", "20", "62"],
      ["Q", "800", "400", "31"],
      ["R", "50", "20", "24"],
      ["S", "50", "400", "9"],
    ],
  ),
);

export const bank = build("2.3", [
  question(
    "size-and-distance",
    1,
    "easy",
    "Which island would you expect to have the most species?",
    [
      [
        "Small and far from the mainland",
        "Few species arrive, and small populations die out easily.",
      ],
      [
        "Small and near the mainland",
        "Species arrive often, but the small area supports few of them.",
      ],
      ["Large and far from the mainland", "It has room, but fewer species reach it."],
      ["Large and near the mainland", null],
    ],
    "B",
    "A near island is easy to reach, and a large island can support more populations.",
    "Two factors help here, so look for the island that has both.",
  ),
  question(
    "evolution-on-islands",
    1,
    "easy",
    "Why are many island species specialists?",
    [
      ["With few resources, using one of them well helps", null],
      [
        "Islands have more kinds of food than continents do",
        "Islands usually have fewer kinds of food.",
      ],
      [
        "Generalists cannot survive in warm climates",
        "Generalists live in all climates.",
      ],
      [
        "Specialists are the only species that can cross the ocean",
        "Species that arrive may be generalists. They become specialized later.",
      ],
    ],
    "D",
    "When resources are limited, species that use a particular one very well can avoid competition.",
    "The specialization evolves after arrival. It is not what allowed the species to cross.",
  ),
  question(
    "size-and-distance",
    5,
    "medium",
    "Which pair of islands in the table best shows the effect of distance alone?",
    [
      ["P and S", "Both the area and the distance differ."],
      [
        "P and R",
        "These have the same distance and different areas, so they show the effect of size.",
      ],
      ["P and Q", null],
      ["Q and R", "Both the area and the distance differ."],
    ],
    "B",
    "P and Q have the same area, 800 km², and different distances, so the difference in species can be linked to distance.",
    "To see the effect of one variable, hold the other one constant.",
    islands,
  ),
  question(
    "size-and-distance",
    5,
    "medium",
    "Which conclusion is supported by the table?",
    [
      [
        "Distance has no effect on the number of species.",
        "Q has half as many species as P, although they are the same size.",
      ],
      ["At equal distances, larger islands have more.", null],
      [
        "Small islands always have fewer than 10 species.",
        "Island R is small and has 24.",
      ],
      [
        "The farthest islands have the most species.",
        "Q and S have fewer species than islands of the same size that are nearer.",
      ],
    ],
    "D",
    "Compare P with R (62 and 24) and Q with S (31 and 9). In each pair, the larger island has more species.",
    "Check a claim about size by comparing islands at the same distance.",
    islands,
  ),
  question(
    "evolution-on-islands",
    1,
    "medium",
    "Rats arrive by ship on an island where birds nest on the ground. Why are the birds likely to decline?",
    [
      [
        "The rats are specialists that eat only birds.",
        "Rats are generalists that eat many things.",
      ],
      [
        "The birds will move to another island at once.",
        "Many island birds cannot fly far or have nowhere to go.",
      ],
      ["The birds have few defenses against predators.", null],
      [
        "The rats will bring new species of birds with them.",
        "The problem is what the rats eat and not what they bring.",
      ],
    ],
    "A",
    "Birds that nested safely on the ground for thousands of years have no behavior that protects their eggs from rats.",
    "The danger comes from a generalist meeting species that have never faced one.",
  ),
  question(
    "evolution-on-islands",
    7,
    "medium",
    "Which step would best protect endemic species on a remote island?",
    [
      ["Inspect ships and planes for rats, snakes, and seeds before they land", null],
      [
        "Introduce a predator to control the island’s insects",
        "A new predator could attack the endemic species too.",
      ],
      [
        "Move the endemic species to a zoo and open the island to farming",
        "The species would lose their habitat.",
      ],
      [
        "Bring in similar species from the mainland to raise species richness",
        "New species could compete with the endemic ones.",
      ],
    ],
    "D",
    "Keeping invasive species out is easier and cheaper than removing them later.",
    "A higher count of species is not the goal. Protecting species found nowhere else is.",
  ),
  question(
    "size-and-distance",
    1,
    "hard",
    "A nature reserve surrounded by farmland loses species over 30 years. Which idea from island biogeography best explains this?",
    [
      [
        "Farmland increases the area of the reserve.",
        "The farms are a barrier and not extra habitat.",
      ],
      [
        "The reserve is an island where volcanic soil limits growth.",
        "Nothing suggests volcanic soil.",
      ],
      [
        "Specialists arrive from the farms and replace generalists.",
        "Farmland tends to favor generalists.",
      ],
      [
        "The reserve is like a small, isolated island, so species die out faster than they arrive.",
        null,
      ],
    ],
    "B",
    "Farmland works like water around an island. Few new species reach the reserve, and small populations die out.",
    "The theory applies to any patch of habitat that is cut off from others.",
  ),
  question(
    "size-and-distance",
    6,
    "hard",
    "Biologists list 48 plant species on an island. Ten years later, 9 of these have died out and 6 new ones have arrived. How many species are on the island, and what is the percent change?",
    [
      ["45 species, a decrease of 3%", "The number fell by 3 species, which is not 3%."],
      ["45 species, a decrease of 6.25%", null],
      ["39 species, a decrease of 18.75%", "This leaves out the 6 species that arrived."],
      [
        "54 species, an increase of 12.5%",
        "This leaves out the 9 species that died out.",
      ],
    ],
    "A",
    "48 − 9 + 6 = 45. The change is −3/48 = −0.0625, or −6.25%.",
    "Find the net change, and then divide by the starting number.",
  ),
]);
