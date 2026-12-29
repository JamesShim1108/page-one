import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.7", {
  summary:
    "The oldest fuel is still the main one for billions of people who cook over a fire.",
  minutes: 6,
  learningGoals: [
    "ENG-3.I Describe the effects of the use of biomass in power generation on the environment.",
  ],
  bigIdea:
    "Biomass is cheap and can be regrown, but it still makes smoke and carbon dioxide, and it can cost a forest.",
  context:
    "The words “carbon neutral” cause many mistakes here. Learn when they are fair and when they are not.",
  sections: [
    section(
      "what",
      "What counts as biomass",
      [
        "Biomass is material from living things that is used for energy: wood, charcoal, crop waste, dung, and the ethanol that is made from corn or sugarcane. It is easy to find and costs little, so about two billion people cook with it.",
        table(
          "What burning biomass releases",
          ["Substance", "Why it matters"],
          [
            ["Carbon dioxide", "a greenhouse gas"],
            ["Carbon monoxide", "a poison, most dangerous indoors"],
            ["Nitrogen oxides", "help to form smog"],
            ["Particulates", "tiny bits that damage lungs"],
            ["Volatile organic compounds", "also help to form smog"],
          ],
        ),
        "When people cut trees faster than they grow, forests shrink. Women and children often walk farther each year to find wood.",
      ],
      "Cheap heat, with smoke and lost trees.",
    ),
    section(
      "neutral",
      "Is it carbon neutral?",
      [
        "A tree takes in carbon dioxide as it grows. When it burns, the same carbon goes back to the air. If a new tree grows in its place, the total does not change. This is what people mean by carbon neutral.",
        "Coal is different. Its carbon left the air hundreds of millions of years ago, so burning it adds carbon that was not part of today’s cycle.",
        sort(
          "New carbon, or carbon that was in the air not long ago?",
          "Sort each fuel.",
          ["Adds ancient carbon", "Returns recent carbon"],
          [
            [
              "Gasoline from crude oil",
              0,
              "The carbon was buried for millions of years.",
            ],
            [
              "Wood from a tree that was planted 30 years ago",
              1,
              "The tree took the carbon from the air in the past 30 years.",
            ],
            [
              "Ethanol from this year’s corn",
              1,
              "The corn took in the carbon last summer.",
            ],
            ["Anthracite", 0, "It is coal, a fossil fuel."],
          ],
        ),
        [
          "Add the conditions",
          "“Biomass is carbon neutral” is true only if plants regrow as fast as they are burned, and only for the burning itself. Trucks, tractors, and fertilizer use fossil fuels. And neutral carbon does not mean clean air.",
        ],
      ],
      "Neutral only if it grows back.",
    ),
    section(
      "ethanol",
      "Fuel from a field",
      [
        "Ethanol can take the place of some gasoline. But it takes energy to grow corn, make fertilizer, and distill the alcohol. The energy returned on the energy invested is low. It also uses land that could grow food.",
        "To compare fuels, divide the energy that you get by the energy that you put in. If it takes 100 MJ to make ethanol that holds 130 MJ, the ratio is 130 ÷ 100 = 1.3. For many oil wells, the ratio is 10 or more.",
      ],
      "A great deal of work for a little extra energy.",
    ),
  ],
  terms: {
    Biomass: "Material from living things that is used as a source of energy.",
    Ethanol:
      "An alcohol made from crops such as corn that can be burned in place of gasoline.",
    "Carbon neutral": "Adding no more carbon dioxide to the air than is taken out.",
    "Energy return on energy investment (EROEI)":
      "The energy that a fuel provides divided by the energy that is used to produce it.",
  },
  connections: [
    {
      type: "Case study",
      title: "A better stove",
      body: "In many homes, people cook over an open fire. A closed stove with a chimney uses about half as much wood.",
      transferQuestion: "Describe one benefit for health and one for the forest.",
      feedback:
        "The chimney carries smoke out of the house, so people breathe in fewer particulates and less carbon monoxide. Because the stove needs less wood, fewer trees are cut.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
