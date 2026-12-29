import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.11", {
  summary:
    "There is enough food for everyone on earth. Hundreds of millions of people are hungry. Both sentences are true.",
  minutes: 9,
  learningGoals: [
    "IMP-5.B Explain challenges and debates related to the changing nature of contemporary agriculture and food-production practices.",
  ],
  bigIdea:
    "The hard questions about food are no longer only how to grow more. They are how to grow it, who gets it, and who pays.",
  context:
    "This topic has a long list of terms. Sort them under three questions, and it becomes manageable.",
  sections: [
    section(
      "innovations",
      "How should we grow it?",
      [
        table(
          "Three innovations and their debates",
          ["Innovation", "People in favor say", "People against say"],
          [
            [
              "Genetically modified crops",
              "larger harvests, and less loss to insects or drought",
              "less biodiversity, and farmers depend on a few seed companies",
            ],
            [
              "Aquaculture",
              "more fish without emptying the ocean",
              "waste and disease can spread to wild fish",
            ],
            [
              "Heavy use of chemicals",
              "more food from less land",
              "polluted water and harm to bees and soil",
            ],
          ],
        ),
        "About half of the fish and shellfish that people eat now comes from farms. As for genetically modified crops, the main scientific reviews have found that those on the market are as safe to eat as others. The debates on the exam are mostly about the environment, cost, and control.",
        "You do not have to choose a side. You have to be able to state one argument for each.",
      ],
      "Know one argument on each side.",
    ),
    section(
      "choices",
      "What do people choose?",
      [
        "Some buyers want to know who grew their food and how. Their choices have changed what farmers produce.",
        sort(
          "Which movement?",
          "Match each case with its movement.",
          [
            "Urban farming",
            "Community-supported agriculture",
            "Fair trade",
            "Organic farming",
            "Value-added crops",
          ],
          [
            [
              "Tomatoes grow on the roof of a school in Detroit.",
              0,
              "Food is grown inside the city.",
            ],
            [
              "In March, 60 families pay a farm. All summer, they get a weekly box.",
              1,
              "They share the harvest and the risk.",
            ],
            [
              "A coffee label promises growers a minimum price.",
              2,
              "Buyers pay more so that farmers earn more.",
            ],
            [
              "A farmer uses compost and no synthetic pesticides.",
              3,
              "Organic rules forbid most synthetic chemicals.",
            ],
            [
              "A farmer turns milk into cheese before she sells it.",
              4,
              "The cheese is worth more than the milk was.",
            ],
          ],
        ),
        "Diets shift too. If many people eat less beef, less land is needed to grow feed. If many people begin to eat quinoa or avocados, farmers in the Andes or in Mexico feel it at once.",
      ],
      "What people buy changes what farmers grow.",
    ),
    section(
      "access",
      "Who gets it?",
      [
        "Food insecurity means not having steady access to enough healthy food. It can happen in a country with a surplus.",
        "A food desert is an area where fresh, affordable food is hard to get. It takes more than distance. A rich suburb five miles from a store is not a food desert if everyone has a car.",
        "Other threats are bad roads and storage, droughts and floods, and the loss of farmland to suburbs. Governments matter as well. When a government pays farmers to grow corn, corn becomes cheap, and it turns up in feed, fuel, and soda. The location of processing plants matters too. Fruit that is canned near the field will not spoil on the way to a distant factory.",
      ],
      "Hunger is mostly about access.",
    ),
  ],
  terms: {
    "Genetically modified organism":
      "A living thing whose genes have been changed in a laboratory to give it a useful trait.",
    Aquaculture: "The farming of fish, shellfish, or water plants.",
    "Food insecurity": "The lack of steady access to enough healthy food.",
    "Food desert":
      "An area where fresh, affordable food is hard to get, often because stores are far away and people lack cars.",
    "Community-supported agriculture":
      "A system in which people pay a farm in advance for a share of its harvest.",
    "Fair trade":
      "A system that promises producers a minimum price and sets rules for how workers are treated.",
    "Organic farming": "Farming without most synthetic fertilizers and pesticides.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Not only distance",
      body: "A map shows two neighborhoods that are each 4 miles from the nearest grocery store.",
      transferQuestion:
        "What else would you need to know before you called either one a food desert?",
      feedback:
        "Whether people there can reach the store, and whether they can afford to shop there. Look for car ownership, bus routes, and income. The number of small shops that sell fresh food would help too.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
