// Original Page One lesson for CED Topic 6.5.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.5", {
  summary:
    "Cheap steel, electric light, and a refrigerated railroad car did more than speed up factories. They changed what people ate, where they lived, and when they worked.",
  minutes: 8,
  goals: [
    "Explain how new technology and resources raised the output of American industry.",
    "Explain the effects of electricity, steel, and communication on daily life.",
    "Compare the technology of this period with that of the market revolution.",
  ],
  bigIdea:
    "Inventions mattered most when they worked as systems. A light bulb needed a power station, and a steel mill needed railroads, coal, and ore.",
  context:
    "For a causation question, do not stop at “it made things faster.” Say what became cheaper or possible, and who was affected.",
  sections: [
    section(
      "steel-and-power",
      "Steel, coal, and electricity",
      ["WXT", "GEO"],
      [
        table(
          "From invention to effect",
          ["Technology", "What it made possible", "Effect"],
          [
            [
              "Bessemer process",
              "Cheap steel in large amounts",
              "Longer railroads, bridges, tall buildings",
            ],
            [
              "Electric power",
              "Light and motors away from a river or a steam engine",
              "Night shifts, streetcars, bright city streets",
            ],
            [
              "Telephone (1876)",
              "Talk over long distances",
              "Offices could be far from factories",
            ],
            [
              "Refrigerated railroad car",
              "Fresh meat shipped from Chicago",
              "Cheaper meat, and a few giant packers",
            ],
          ],
        ),
        "None of this would have been possible without natural resources: iron ore around Lake Superior, coal in Pennsylvania and Alabama, and oil in Pennsylvania and Ohio. Railroads and ships on the Great Lakes brought them together in cities such as Pittsburgh and Cleveland.",
      ],
      "New methods and rich resources let industry make more for less.",
    ),
    section(
      "systems",
      "Edison sells a system",
      ["WXT"],
      [
        "Thomas Edison is remembered for the light bulb, but other people had made electric lamps. His real success was a system. In 1882, his company opened a power station on Pearl Street in New York with generators, underground wires, meters, and lamps that all worked together. His laboratory in New Jersey was a new kind of place, where teams were paid to invent.",
        order(
          "Fresh beef in New York",
          "Put the steps of Gustavus Swift’s system in order.",
          [
            "Ranchers send cattle by rail to the stockyards of Chicago.",
            "Workers on a moving line each make one cut.",
            "Dressed beef is loaded into refrigerated cars.",
            "Swift’s own warehouses in the East sell it to butchers.",
          ],
          "The company controlled each step, so it could charge less than local butchers. This way of organizing a business is the subject of Topic 6.6.",
        ),
      ],
      "The big winners joined inventions into systems.",
    ),
    section(
      "compare",
      "Compared with the market revolution",
      ["WXT", "SOC"],
      [
        sort(
          "Which period?",
          "Match each technology with its time.",
          ["Market revolution, 1800–1848", "Period 6, 1865–1898"],
          [
            ["Erie Canal", 0, "It opened in 1825."],
            [
              "Interchangeable parts for muskets",
              0,
              "Eli Whitney and others promoted the idea early in the century.",
            ],
            [
              "Steel made by the Bessemer process",
              1,
              "It spread in the United States after the Civil War.",
            ],
            ["Telephone", 1, "Alexander Graham Bell received a patent in 1876."],
            [
              "Water-powered textile mills",
              0,
              "Lowell’s mills grew in the 1820s and 1830s.",
            ],
            ["Electric streetcars", 1, "Cities built them from the late 1880s."],
          ],
        ),
        "Both periods lowered the cost of transport and drew people into larger markets. The difference is scale. Canals joined regions, and steel rails and telegraph wires joined a continent. The mills of Lowell had hundreds of workers. By 1900, some steel works had thousands.",
        [
          "Who paid the price?",
          "Skilled workers such as shoemakers and butchers lost control of their work when machines or teams of unskilled workers could do it. This was true in both periods.",
        ],
      ],
      "The same kind of change, on a much larger scale.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Bridge to Topic 6.7",
      title: "Cheaper goods, harder work",
      body: "In 1870, a skilled steelworker decided how fast to work. By 1892, managers at Homestead set the pace with new machines.",
      transferQuestion:
        "How could the same technology raise the nation’s output and weaken its workers?",
      feedback:
        "Machines let a company make more steel with fewer skilled people. Workers who were easy to replace had less power to bargain, so many of them turned to unions.",
      links: [
        { topicId: "apush-6-7", sectionId: "strikes", label: "Go to the great strikes" },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "historical-statistics"],
});
