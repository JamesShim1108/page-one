import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "Why large islands near a mainland support more species, and why island species are vulnerable to extinction.",
  minutes: 10,
  learningGoals: [
    "ERT-2.D Describe island biogeography.",
    "ERT-2.E Describe the role of island biogeography in evolution.",
  ],
  bigIdea:
    "The number of species on an island depends on how many arrive and how many die out. Size and distance affect both.",
  context:
    "Islands are simple enough to study as natural experiments. The same ideas apply to a park surrounded by city.",
  sections: [
    section(
      "size-and-distance",
      "Bigger and closer means more species.",
      [
        "Islands are colonized by species that arrive from somewhere else. Seeds float or blow in, birds fly, and some animals drift on mats of plants.",
        "An island close to the mainland is easier to reach, so new species arrive more often. A large island has more habitats and more food. It can support larger populations, so fewer species die out there.",
        graph(
          "Species on an island",
          "A curve of species number against island area. It rises quickly at first and then more slowly. A slider increases the distance from the mainland, which lowers the whole curve.",
          [0, 100],
          [0, 80],
          {
            axisLabels: { x: "area", y: "species" },
            ticks: { x: 20, y: 20 },
            sliders: [
              {
                name: "d",
                label: "Distance from the mainland",
                min: 0,
                max: 4,
                step: 1,
                value: 0,
              },
            ],
            functions: [{ expr: "24*x^0.25*(1 - 0.17*d)" }],
          },
        ),
        "The curve shows the pattern and not real data. Move the slider: at any size, a more distant island has fewer species.",
        sort(
          "More or fewer species?",
          "Compare each island with an average island in the same ocean.",
          ["More species expected", "Fewer species expected"],
          [
            [
              "A large island 5 km from the coast",
              0,
              "It is easy to reach and has room for large populations.",
            ],
            [
              "A small island 900 km from the coast",
              1,
              "Few species arrive, and small populations die out easily.",
            ],
            [
              "An island with mountains, streams, and beaches",
              0,
              "More kinds of habitat can support more species.",
            ],
            [
              "A forest fragment in the middle of farmland, far from other forest",
              1,
              "It works like a small, distant island.",
            ],
          ],
        ),
      ],
      "Distance limits arrivals. Size limits extinctions.",
    ),
    section(
      "evolution-on-islands",
      "Islands produce specialists.",
      [
        "Resources on an island are limited, so species often evolve to use one resource very well. In Hawaii, one kind of finch gave rise to more than 50 species of honeycreepers. Some have long curved bills for nectar, and others have short strong bills for seeds.",
        "Many island species are endemic, which means that they live nowhere else.",
        "This makes them easy to lose. When people bring a generalist such as a rat, a pig, or a cat, it can outcompete or eat species that evolved without such competitors or predators. On Guam, the brown tree snake arrived by accident after World War II and wiped out most of the island’s native forest birds.",
        table(
          "Specialist and invasive generalist",
          ["Trait", "Island specialist", "Invasive generalist"],
          [
            ["Food", "One or a few kinds", "Almost anything"],
            ["Reproduction", "Often slow", "Often fast"],
            ["Defenses", "Few, because it had few predators", "Many"],
          ],
        ),
      ],
      "Limited resources favor specialists, and specialists do poorly against invasive generalists.",
    ),
  ],
  terms: {
    "Island biogeography":
      "The study of the relationships and distribution of organisms on islands.",
    Colonize: "To arrive in a new place and establish a population.",
    "Endemic species": "A species found in only one place.",
    "Invasive species":
      "A species brought to a new place where it spreads and causes harm.",
    "Habitat fragment":
      "A piece of habitat cut off from other pieces, which acts like an island.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Parks are islands too",
      body: "A nature reserve surrounded by roads and farms follows the same rules. Planners can choose one large reserve over several small ones, and can add corridors, strips of habitat that connect reserves, so that animals can move between them.",
      transferQuestion:
        "How does a wildlife corridor make a small reserve more like an island near the mainland?",
      feedback:
        "It makes arrival easier. New individuals and species can move in, which raises species number and brings new genes.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
