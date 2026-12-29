import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.2", {
  summary:
    "A phone passes through five kinds of work before it reaches your hand. Where each kind takes place is not an accident.",
  minutes: 10,
  learningGoals: [
    "SPS-7.B Explain the spatial patterns of industrial production and development.",
  ],
  bigIdea:
    "As countries grow richer, their workers move from fields to factories to offices. Factories go where the total cost is lowest.",
  context:
    "Two sets of ideas share this topic: what kind of work people do, and where factories are built.",
  sections: [
    section(
      "sectors",
      "Five sectors",
      [
        table(
          "Follow a phone",
          ["Sector", "What it does", "In the life of a phone"],
          [
            ["Primary", "takes resources from nature", "mining lithium for the battery"],
            ["Secondary", "makes things", "putting the phone together"],
            ["Tertiary", "provides services", "selling or repairing it"],
            ["Quaternary", "works with knowledge", "designing the chip"],
            ["Quinary", "makes the top decisions", "running the company"],
          ],
        ),
        sort(
          "Which sector?",
          "Sort each worker.",
          ["Primary", "Secondary", "Tertiary", "Quaternary"],
          [
            ["A logger in Oregon", 0, "Wood comes straight from nature."],
            ["A nurse", 2, "Nursing is a service."],
            ["A worker who sews shirts", 1, "Cloth is turned into a product."],
            [
              "A scientist who studies new ways to mine copper",
              3,
              "The work is research, though the subject is mining.",
            ],
            ["A bus driver", 2, "Transport is a service."],
          ],
        ),
        "The share of workers in each sector tells you a good deal about a country. In much of the periphery, most people farm. In the semiperiphery, factories employ many. In the core, most people work in services and with information.",
      ],
      "Take it, make it, sell it, study it, direct it.",
    ),
    section(
      "weber",
      "Where to put the factory",
      [
        image(
          "weber",
          "Two triangles, each with a market at the top and two raw materials at the bottom corners. In the first, labeled bulk-reducing, the factory is close to raw material 1. In the second, labeled bulk-gaining, the factory is close to the market. Thicker lines show heavier loads.",
          "Weber’s least cost theory. Thicker lines carry heavier loads. Original drawing by Page One.",
          [
            "Why is the factory in a different place in each triangle?",
            "It sits closer to the heaviest load. Ore is heavy, so it should travel a short way. Full bottles are heavy, so they should travel a short way too.",
          ],
        ),
        "In 1909, Alfred Weber said that a factory should be where its total cost is lowest. He looked at three costs.",
        table(
          "Weber’s three costs",
          ["Cost", "The question"],
          [
            ["Transport", "Is the raw material or the product heavier to move?"],
            ["Labor", "Would cheaper workers make up for a longer trip?"],
            ["Agglomeration", "Would it save money to be near similar firms?"],
          ],
        ),
        "If a product is lighter than what goes into it, as copper is, the industry is bulk-reducing, and the factory should be near the raw material. If the product is heavier or takes up more space, as bottled drinks do, it is bulk-gaining, and the factory should be near the market.",
      ],
      "Move the heavy thing the shorter distance.",
    ),
    section(
      "containers",
      "The box that changed the map",
      [
        "A break-of-bulk point is a place where goods move from one kind of transport to another, such as a port. Each change once cost days of labor. In the 1950s, companies began to pack goods in steel boxes of the same size. A crane can lift a box from a ship to a truck in a minute or two.",
        "Shipping became so cheap that labor began to matter more than distance. A company could design in California, buy parts in five countries, and assemble in a sixth. Many factories moved from the core to the semiperiphery and periphery.",
      ],
      "Cheap transport lets cheap labor decide.",
    ),
  ],
  terms: {
    "Primary sector":
      "Work that takes resources directly from nature, such as farming, fishing, and mining.",
    "Secondary sector": "Work that turns raw materials into products.",
    "Tertiary sector":
      "Work that provides services, such as selling, teaching, and transport.",
    "Quaternary sector": "Work with knowledge and information, such as research.",
    "Quinary sector":
      "Work at the highest level of decision making, such as leading a government or large company.",
    "Least cost theory":
      "Weber’s theory that a factory should be where the total cost of transport, labor, and agglomeration is lowest.",
    "Break-of-bulk point":
      "A place where goods move from one kind of transport to another.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Bulk, and then location",
      body: "A company makes potato chips. Bags of chips are light but take up far more space than the potatoes.",
      transferQuestion:
        "Should the factory be near the farms or near the shoppers? Use a term from this lesson.",
      feedback:
        "Near the shoppers. Chips are bulk-gaining, because the bags are filled mostly with air and take up more room than the potatoes. Trucks full of potatoes carry more than trucks full of chips. Bulk can mean volume as well as weight.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
