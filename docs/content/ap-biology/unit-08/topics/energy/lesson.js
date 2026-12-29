import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.2", {
  summary:
    "Energy passes through an ecosystem once. Atoms go around forever. Nearly every mistake in this topic comes from mixing them up.",
  minutes: 12,
  learningGoals: [
    "8.2.A Describe the strategies organisms use to acquire and use energy.",
    "8.2.B Explain how energy flows and matter cycles through trophic levels.",
    "8.2.C Explain how changes in energy availability affect populations, communities, and ecosystems.",
    "8.2.D Explain how the activities of autotrophs and heterotrophs enable the flow of energy within an ecosystem.",
  ],
  bigIdea: "Energy flows, and matter cycles.",
  context:
    "Unit 3 followed energy through a cell. This lesson follows it through a pond.",
  sections: [
    section(
      "budget",
      "An animal’s energy budget",
      [
        "Everything alive has to pay for growth, repair, and reproduction with energy. If more comes in than goes out, the organism grows, stores fat, and has young. If less comes in, it loses mass, has fewer young, and in the end dies.",
        table(
          "Two ways to have a temperature",
          ["Feature", "Endotherm", "Ectotherm"],
          [
            ["Heat comes from", "its own metabolism", "mostly its surroundings"],
            ["Examples", "birds and mammals", "lizards, fish, insects"],
            ["Food needed", "a lot", "much less"],
            ["When it is cold", "burns more food", "slows down, or moves into the sun"],
          ],
        ),
        "Some organisms change how they reproduce with the season. Water fleas make copies of themselves while food is plentiful. When times are hard, they switch to sex and lay tough eggs that can wait.",
      ],
      "Net gain: growth and offspring. Net loss: shrinking, and in the end death.",
    ),
    section(
      "pyramid",
      "Up the food chain",
      [
        image(
          "energy-pyramid",
          "A pyramid with four blocks. Producers, algae: 8,200. Primary consumers, small animals: 820. Secondary consumers, small fish: 75. Tertiary consumers, bass: 7. The units are kilocalories per square meter each year.",
          "Energy stored in one year at each level of a pond. The blocks are not to scale, and the data are made up for practice. Original drawing by Page One.",
          [
            "What happened to the energy that did not reach the next level?",
            "Most was used by the organisms and left as heat. Some was in parts that were never eaten, or passed out as waste.",
          ],
        ),
        "Only about a tenth is passed on at each step. This is why there are more mice than hawks, and why few food chains have more than four or five links. It also means that a change at the bottom is felt all the way up. If a cloud of ash cuts the sunlight, the bass will have less to eat, though no bass ever used the sun.",
        [
          "Which way do the arrows point?",
          "In a food web, an arrow goes from the one that is eaten to the one that eats it. It shows where the energy goes.",
        ],
      ],
      "About 10% moves up. The rest leaves, mostly as heat.",
    ),
    section(
      "cycles",
      "Atoms go around",
      [
        image(
          "carbon-cycle",
          "Boxes and arrows for the carbon cycle. Carbon dioxide in the air goes to plants by photosynthesis. Plants are eaten by animals. Plants and animals return carbon dioxide by respiration. Both become dead matter, which returns carbon dioxide by decomposition. Fuels return carbon dioxide by burning.",
          "The carbon cycle, in its simplest form. Original drawing by Page One.",
          [
            "Which arrow takes carbon out of the air?",
            "Only photosynthesis. The other three, respiration, decomposition, and burning, put it back.",
          ],
        ),
        table(
          "Four cycles",
          ["Cycle", "Largest store or main source", "Know this"],
          [
            [
              "Water",
              "the oceans",
              "evaporation, condensation, precipitation, transpiration",
            ],
            [
              "Carbon",
              "rock and ocean; living things use the CO₂ in the air",
              "photosynthesis takes it in; respiration, decomposition, and burning give it back",
            ],
            ["Nitrogen", "the air, as N₂", "bacteria do every step in the soil"],
            ["Phosphorus", "rock", "it has no important stage in the air"],
          ],
        ),
        order(
          "Nitrogen comes down to earth",
          "Put the steps in order.",
          [
            "Nitrogen gas is in the air, and plants cannot use it.",
            "Bacteria fix it into ammonia, which becomes ammonium in the soil.",
            "Other bacteria turn ammonium into nitrate.",
            "Plants take in the nitrogen and build proteins.",
            "Animals eat the plants.",
            "Decomposers return the nitrogen to the soil, and other bacteria return some of it to the air.",
          ],
          "Fixation, nitrification, assimilation, ammonification, and denitrification.",
        ),
      ],
      "Know what moves each element, and where it waits.",
    ),
    section(
      "makers",
      "Who starts it all",
      [
        "Autotrophs bring energy into the living world. Most use light. Some use chemicals. At the bottom of the sea, bacteria get energy from hydrogen sulfide that comes out of hot vents, and a whole community of worms and crabs lives on them. This is chemosynthesis, and it needs no light at all.",
        sort(
          "Autotroph or heterotroph?",
          "Sort each organism.",
          ["Autotroph", "Heterotroph"],
          [
            ["Algae in a pond", 0, "They use light."],
            [
              "A mushroom on a dead log",
              1,
              "It takes in food that another organism made.",
            ],
            [
              "A bacterium that gets energy from hydrogen sulfide and makes its own food",
              0,
              "It is chemosynthetic.",
            ],
            [
              "A vulture",
              1,
              "It is a scavenger, which eats animals that are already dead.",
            ],
          ],
        ),
      ],
      "No producers, no ecosystem.",
    ),
  ],
  terms: {
    "Trophic level":
      "A feeding level in an ecosystem, such as producers or primary consumers.",
    Endotherm:
      "An animal that uses heat from its own metabolism to keep its temperature steady.",
    Ectotherm: "An animal whose body temperature depends mostly on its surroundings.",
    "Primary productivity": "The rate at which producers store energy in organic matter.",
    "Nitrogen fixation": "The making of ammonia from nitrogen gas by bacteria.",
    Chemosynthesis: "The making of food with energy from inorganic chemicals.",
    Decomposer: "An organism that gets energy by breaking down dead matter.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Trace a change",
      body: "A disease kills most of the plants in a meadow.",
      transferQuestion: "Predict the effect on the hawks, and give each step.",
      feedback:
        "Fewer plants store less energy. Mice have less to eat, so there are fewer mice. Hawks have less to eat, so they have fewer young, and their number falls. Give every link. “The hawks will die because the food chain is broken” would not be enough.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
