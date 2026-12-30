import { bank as build, question, stimulus, table } from "../../../kit.js";

const field = stimulus(
  table(
    "Plant community on an abandoned farm field (invented data for practice)",
    ["Years since farming stopped", "Plant species", "Biomass (tons per hectare)"],
    [
      ["1", "9", "2"],
      ["10", "24", "18"],
      ["40", "41", "120"],
      ["100", "46", "290"],
    ],
  ),
);

export const bank = build("2.7", [
  question(
    "two-types",
    1,
    "easy",
    "Which event would lead to primary succession?",
    [
      [
        "A fire burns a pine forest",
        "Fire burns the plants but leaves the soil, so this leads to secondary succession.",
      ],
      [
        "A farmer stops plowing a field",
        "The soil remains, so this leads to secondary succession.",
      ],
      ["A lava flow cools into solid rock", null],
      [
        "A storm blows down trees in a park",
        "The fallen trees leave soil behind, so this leads to secondary succession.",
      ],
    ],
    "A",
    "Primary succession begins where there is no soil, such as on new rock.",
    "Determine what is left on the ground rather than how much was destroyed.",
  ),
  question(
    "stages",
    1,
    "easy",
    "Which organisms are most likely to be pioneer species on bare rock?",
    [
      ["Lichens and mosses", null],
      ["Oak and maple trees", "These need deep soil and arrive late."],
      [
        "Shrubs and berry bushes",
        "These need soil that earlier species helped to build.",
      ],
      ["Deer and rabbits", "Animals need plants to eat first."],
    ],
    "C",
    "Lichens can live on rock without soil. They release acids that help to break it down.",
    "Pioneers must be able to live without soil.",
  ),
  question(
    "stages",
    5,
    "medium",
    "Which of the following conclusions do the data in the table support?",
    [
      [
        "Species richness fell as biomass increased.",
        "Both increased over the 100 years.",
      ],
      [
        "Biomass increased at a steady rate each year.",
        "It grew slowly at first and faster later.",
      ],
      [
        "The number of species doubled between year 40 and year 100.",
        "It went from 41 to 46.",
      ],
      ["Both species richness and biomass increased over the 100 years.", null],
    ],
    "B",
    "The number of species rose from 9 to 46, and the biomass rose from 2 to 290 tons per hectare.",
    "“Increased” is supported. “At a steady rate” needs equal changes in equal times.",
    field,
  ),
  question(
    "two-types",
    1,
    "medium",
    "Which type of succession does the table show, and what evidence supports this conclusion?",
    [
      [
        "Primary, because the land had no trees at the start",
        "The type depends on soil rather than on trees.",
      ],
      ["Secondary, because the field had soil when farming stopped", null],
      [
        "Primary, because it took 100 years",
        "The length of time does not define the type.",
      ],
      [
        "Secondary, because people caused the disturbance",
        "Either type can follow a natural or a human disturbance.",
      ],
    ],
    "D",
    "Farm fields have soil, so plants could grow in the first year.",
    "The cause of the disturbance does not decide the type. Whether soil remains does.",
    field,
  ),
  question(
    "keystone-and-indicator",
    1,
    "medium",
    "Prairie dogs dig burrows that many other animals use, and their grazing keeps the grass short for birds. When prairie dogs are removed, dozens of species decline. What are prairie dogs in this ecosystem?",
    [
      ["An indicator species", "They do more than reveal conditions. They create them."],
      ["A pioneer species", "They are not the first to colonize bare ground."],
      ["A keystone species", null],
      ["An invasive species", "They are native, and other species benefit from them."],
    ],
    "A",
    "Their activities shape the entire community, so losing them affects many other species.",
    "An indicator shows a change. A keystone species causes one when it is removed.",
  ),
  question(
    "keystone-and-indicator",
    1,
    "medium",
    "A team finds many mayfly larvae, which cannot survive in water with little oxygen. What can the team conclude?",
    [
      ["The stream probably has good water quality.", null],
      [
        "Mayflies are the only species in the stream.",
        "Finding one type of larva does not rule out others.",
      ],
      [
        "The stream has recently been polluted.",
        "Pollution that lowers oxygen would kill the larvae.",
      ],
      [
        "The stream is going through primary succession.",
        "The larvae show the condition of the water rather than a stage of succession.",
      ],
    ],
    "C",
    "Mayfly larvae are an indicator species. Their presence suggests clean water with plenty of oxygen.",
    "The presence of a sensitive species is a good sign. Its absence would be a warning.",
  ),
  question(
    "stages",
    1,
    "hard",
    "Why do shade-tolerant trees often replace sun-loving trees late in succession?",
    [
      [
        "Sun-loving trees use up all of the soil",
        "Soil usually becomes deeper during succession.",
      ],
      [
        "Shade-tolerant trees release acids that break down rock",
        "This describes lichens early in primary succession.",
      ],
      [
        "Sun-loving trees change into shade-tolerant trees as they age",
        "A tree does not change its species.",
      ],
      [
        "Seedlings of sun-loving trees cannot grow in the shade that the adults make",
        null,
      ],
    ],
    "A",
    "The first trees shade the ground. Their own seedlings do poorly there, and shade-tolerant seedlings do well.",
    "Consider the seedlings. Each stage changes the conditions for the next generation.",
  ),
  question(
    "keystone-and-indicator",
    7,
    "hard",
    "Sea urchins have eaten most of a kelp forest since sea otters disappeared. Which plan would be most likely to restore the kelp for the long term?",
    [
      [
        "Plant new kelp each year without changing anything else",
        "The urchins would eat the new kelp.",
      ],
      ["Bring sea otters back to the area and protect them", null],
      [
        "Add fertilizer to help the kelp grow faster",
        "Fertilizer does not reduce the number of urchins and could cause algal blooms.",
      ],
      [
        "Introduce a new species that also eats kelp",
        "This would increase the loss of kelp.",
      ],
    ],
    "A",
    "Otters eat urchins. Bringing back the keystone species deals with the cause and not only with the symptom.",
    "Planting treats the result. The otters restore the control on the urchins.",
  ),
]);
