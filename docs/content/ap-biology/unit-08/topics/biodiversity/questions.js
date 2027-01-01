import { bank as build, question, stimulus, table } from "../../../kit.js";

const prairie = stimulus(
  table(
    "Loss of plant biomass in plots in one field during a drought (data made up for practice)",
    ["Number of species planted", "Biomass lost (%)"],
    [
      ["1", "78"],
      ["4", "55"],
      ["8", "36"],
      ["16", "21"],
    ],
  ),
);
const tidepool = stimulus(
  table(
    "Species found on two similar areas of rocky shore after several years (data made up for practice, after a study by R. Paine)",
    ["Area", "Number of species", "Rock covered by mussels (%)"],
    [
      ["Sea stars left alone", "15", "28"],
      ["Sea stars removed", "8", "90"],
    ],
  ),
);

export const bank = build("8.6", [
  question(
    "keystone",
    1,
    "easy",
    "What is a keystone species?",
    [
      ["The most common species in an ecosystem", "Many keystone species are rare."],
      ["A species with a large effect for its numbers", null],
      [
        "A species that was brought from somewhere else",
        "This is an introduced species.",
      ],
      ["The largest animal in an ecosystem", "Size is not what defines it."],
    ],
    "A",
    "Remove it, and the entire community changes, though it may be only a small part of the total.",
    "In a stone arch, one stone in the middle holds up the rest.",
  ),
  question(
    "resilience",
    1,
    "easy",
    "Which ecosystem is likely to recover best from a new disease of plants?",
    [
      ["A field with one type of corn", "If the corn is hit, little is left."],
      ["A lawn with one type of grass", "One disease could kill it all."],
      ["An orchard with one type of apple", "All of the trees have the same weaknesses."],
      ["A meadow with 60 types of plants", null],
    ],
    "C",
    "When one kind is lost, others can take over its role.",
    "Where would the loss of one species matter least?",
  ),
  question(
    "parts",
    1,
    "easy",
    "Which change would affect nearly every other species in a lake?",
    [
      ["The loss of most of the algae", null],
      ["The arrival of one more duck", "One bird has little effect."],
      ["A slight change in the color of a fish", "This would not affect most species."],
      ["The loss of one of five types of small snail", "Others could take its place."],
    ],
    "B",
    "Algae are the main producers. Nearly all of the energy in the lake enters through them.",
    "Which one holds up the entire food web?",
  ),
  question(
    "resilience",
    5,
    "medium",
    "Describe the relationship shown in the table.",
    [
      [
        "Plots with more species lost more of their biomass.",
        "The loss fell from 78% to 21%.",
      ],
      ["The number of species had no effect.", "The loss changed a great deal."],
      ["Plots with more species lost less biomass.", null],
      ["All of the plots lost the same amount.", "The numbers differ."],
    ],
    "A",
    "With 1 species, 78% was lost. With 16, 21% was lost.",
    "As the first column increases, what does the second do?",
    prairie,
  ),
  question(
    "resilience",
    6,
    "medium",
    "What is the best explanation for this pattern?",
    [
      ["Drought does not harm plants in groups.", "All of the plots lost some biomass."],
      [
        "Plots with many species got more rain than the other plots.",
        "They were in the same field.",
      ],
      [
        "One species always lives longer than many.",
        "The plot with one species did worst.",
      ],
      ["More species make it likelier that some resist drought.", null],
    ],
    "B",
    "Species differ. In a varied plot, a few that cope with dry soil can grow while others fail.",
    "Which plot is most likely to include a plant with deep roots?",
    prairie,
  ),
  question(
    "keystone",
    6,
    "medium",
    "When wolves were gone from Yellowstone, elk ate most of the young willows along streams, and beavers, which use willows, became rare. After wolves returned in 1995, willows grew back in some places. What does this suggest?",
    [
      ["Wolves eat willows.", "They eat meat."],
      ["Wolves can affect plants by way of the elk.", null],
      ["Elk and beavers are the same species.", "They are not."],
      ["Beavers hunt elk.", "Beavers eat plants."],
    ],
    "C",
    "Wolves reduce the number of elk and change where they feed. This has effects on the plants and on the animals that use them.",
    "Follow the chain: wolves, elk, willows, beavers.",
  ),
  question(
    "parts",
    1,
    "medium",
    "Why are corals essential to the diversity of a reef?",
    [
      ["They are the top predators.", "They are not."],
      [
        "They produce the salt in the sea.",
        "Salt comes mostly from rock that has worn away on land.",
      ],
      ["They build the place where many others live.", null],
      ["They keep new species from arriving.", "They make room for many species."],
    ],
    "A",
    "Thousands of species find shelter and food on a reef. When corals die, their homes go as well.",
    "What would be left if the corals were gone?",
  ),
  question(
    "keystone",
    3,
    "hard",
    "What is the best control for the removal of sea stars from an area of rock?",
    [
      ["A similar area where the sea stars are left alone", null],
      ["An area where all of the animals are removed", "This tests something else."],
      ["The same area ten years later", "Many other things may have changed."],
      ["An area with a different type of rock", "This would add a second difference."],
    ],
    "B",
    "The two areas should differ only in the sea stars. Then any difference in the number of species can be linked to them.",
    "What would have happened if no one had touched anything?",
    tidepool,
  ),
  question(
    "keystone",
    5,
    "hard",
    "What do the data suggest about the sea star?",
    [
      [
        "It lowers the number of species by eating them.",
        "The number fell when it was removed.",
      ],
      ["It keeps one species from taking over.", null],
      ["It is the main producer.", "It is an animal."],
      ["It has no effect on the community.", "The change was large."],
    ],
    "A",
    "Without sea stars, the number of species fell from 15 to 8, as mussels, their favorite prey, covered the rock.",
    "What did the mussels do when no one was eating them?",
    tidepool,
  ),
  question(
    "parts",
    6,
    "hard",
    "A town wants to protect a pond by adding a fish that eats mosquitoes. A biologist is worried. What is the best reason for concern?",
    [
      ["Fish cannot live in ponds.", "Many can."],
      ["Mosquitoes are the main producers in a pond.", "They are consumers."],
      ["Adding a species always raises diversity permanently.", "It may lower it."],
      ["The fish may eat or crowd out other species as well.", null],
    ],
    "C",
    "Adding a part to an ecosystem can change it as much as taking one away. The effects are difficult to predict.",
    "Will the fish eat only mosquitoes?",
  ),
]);
