import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.5", {
  summary:
    "Most people spend most of the day indoors. Some of the most dangerous air is there with them.",
  minutes: 7,
  learningGoals: [
    "STB-2.E Identify indoor air pollutants.",
    "STB-2.F Describe the effects of indoor air pollutants.",
  ],
  bigIdea:
    "Indoor pollutants come from nature, from materials, and from combustion. Radon and carbon monoxide are the two to know best.",
  context:
    "Sort each pollutant by its source. The exam likes to ask about radon, because people often guess where it comes from.",
  sections: [
    section(
      "three",
      "Three kinds of source",
      [
        table(
          "What is in the house",
          ["Natural", "Made by people", "From burning"],
          [
            ["radon", "formaldehyde in furniture and carpet", "carbon monoxide"],
            ["mold", "asbestos in old insulation", "nitrogen oxides"],
            ["dust", "lead in old paint", "particulates and tobacco smoke"],
          ],
        ),
        sort(
          "Which kind of source?",
          "Sort each pollutant.",
          ["Natural", "Made by people", "From burning"],
          [
            [
              "Radon in a basement",
              0,
              "It comes from the decay of uranium in rock and soil.",
            ],
            [
              "Fumes from a new carpet",
              1,
              "Carpets can release VOCs such as formaldehyde.",
            ],
            [
              "Carbon monoxide from a broken furnace",
              2,
              "It forms when fuel burns with too little oxygen.",
            ],
            ["Mold behind a wet wall", 0, "Mold is a living thing."],
            ["Chips of old paint with lead", 1, "Lead was once added to paint."],
          ],
        ),
      ],
      "Nature, materials, and fire.",
    ),
    section(
      "radon",
      "Radon",
      [
        image(
          "radon-house",
          "A house in cross section over soil and rock. 1: rock that holds uranium. 2: the space under the floor of the basement, where arrows lead inside. 3: a basement with many radon atoms and fewer upstairs. 4: a pipe that carries gas from under the floor to the air above the roof.",
          "How radon enters a house. Original drawing by Page One.",
          [
            "Follow the numbers. What does the pipe at 4 do?",
            "Uranium in the rock (1) decays to radon gas, which enters through cracks (2) and collects in the basement (3). The pipe (4) carries the gas from under the floor to the outside, so less gets in.",
          ],
        ),
        "Radon-222 is a radioactive gas with no color or smell. It can also enter with water from a well. It is the second leading cause of lung cancer in America, after smoking. A cheap test shows whether a house has too much.",
      ],
      "Uranium in rock, gas in the basement, cancer in the lungs.",
    ),
    section(
      "co",
      "Carbon monoxide and particles",
      [
        "Carbon monoxide is an asphyxiant. It binds to red blood cells in the place of oxygen, so the body suffocates though the person is breathing. It also has no color or smell, so homes need a detector.",
        "Asbestos is a mineral fiber that was once used in insulation. Its fibers lodge in the lungs and can cause cancer many years later. In developing countries, smoke from cooking indoors with wood or dung is one of the largest causes of illness.",
      ],
      "CO blocks oxygen. Asbestos and smoke scar the lungs.",
    ),
  ],
  terms: {
    "Radon-222": "A radioactive gas from the decay of uranium in rock and soil.",
    Asphyxiant: "A substance that keeps the body from getting oxygen.",
    Asbestos: "A mineral fiber, once used in insulation, that can cause cancer.",
    Formaldehyde:
      "A VOC that is released from some furniture, carpets, and building materials.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Propose a solution",
      body: "A test finds high levels of radon in the basement of a school.",
      transferQuestion: "Describe one way to lower the level, and explain how it works.",
      feedback:
        "Seal the cracks in the floor so that less gas can enter. Or put in a pipe and a fan that draw the gas from under the floor and release it above the roof. “Test for radon” does not lower the level.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7", "princeton-9"],
});
