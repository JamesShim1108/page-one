import { lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("5.6", {
  summary:
    "A spray that kills 99 percent of the insects has one more effect. It chooses the parents of the next generation.",
  minutes: 7,
  learningGoals: [
    "EIN-2.G Describe the benefits and drawbacks of different methods of pest control.",
  ],
  bigIdea:
    "Pesticides raise yields by cutting damage, but each use selects for the pests that survive it.",
  context:
    "This topic applies natural selection to a farm. The key is what happens to the population, and not to one insect.",
  sections: [
    section(
      "kinds",
      "Names and targets",
      [
        table(
          "What each one kills",
          ["Chemical", "Target"],
          [
            ["Herbicide", "weeds"],
            ["Insecticide", "insects"],
            ["Fungicide", "fungi"],
            ["Rodenticide", "rats and mice"],
          ],
        ),
        "All of these are pesticides. They protect crops, raise yields, and work fast. But they can also kill helpful species, such as bees and the spiders that eat pests, and they can wash into streams or stay on food.",
      ],
      "Less damage, higher yields, and some innocent victims.",
    ),
    section(
      "resistance",
      "How resistance begins",
      [
        order(
          "From spray to resistance",
          "Put the steps in order.",
          [
            "A few insects already have a gene that lets them survive the poison.",
            "A farmer sprays the field.",
            "Most of the insects die, but those with the gene live.",
            "The survivors breed and pass on the gene.",
            "After several generations, most of the insects are resistant.",
          ],
          "The gene was there before the spray. The spray only changed how common it is.",
        ),
        [
          "Insects do not get used to it",
          "“The bugs became immune because they were sprayed so often” loses the point. No single insect changes. The population changes, because the insects that can survive leave more offspring.",
        ],
        "A farmer whose spray no longer works may use more of it, or a stronger one. The new spray selects again. This cycle is called the pesticide treadmill: the farmer keeps running and stays in the same place.",
      ],
      "The spray selects. The survivors breed.",
    ),
    section(
      "gmo",
      "Crops that fight back",
      [
        "Genetic engineers can put a gene for resistance into the crop itself. Bt corn carries a gene from a soil bacterium and makes a protein that kills certain caterpillars. Farmers who plant it can spray less.",
        "There is a cost here too. When many farms plant the same engineered seed, the crop loses genetic diversity. If a new disease can kill one plant, it can kill them all. And caterpillars can become resistant to Bt, just as they can to a spray.",
      ],
      "Less spraying, but less variety.",
    ),
  ],
  terms: {
    Pesticide: "A chemical that is used to kill organisms that people do not want.",
    "Pesticide resistance":
      "The ability of a pest population to survive a pesticide that once killed it.",
    "Artificial selection": "Selection that is caused by the actions of people.",
    "Pesticide treadmill":
      "The cycle in which pests become resistant and farmers need more or stronger pesticides.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Three sentences for resistance",
      body: "“Describe how the use of an insecticide can lead to a resistant population” appears often in free-response questions.",
      transferQuestion: "Write an answer in three sentences.",
      feedback:
        "Before spraying, a few insects have a genetic trait that lets them survive the insecticide. The spray kills most of the others, so the survivors make up more of those that breed. They pass the trait to their offspring, and over many generations, most of the population is resistant.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5", "princeton-7"],
});
