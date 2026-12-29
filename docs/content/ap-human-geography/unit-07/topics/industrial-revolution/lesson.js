import { lesson as build, order, section } from "../../../kit.js";

export const lesson = build("7.1", {
  summary:
    "In 1750, most cloth was made in cottages. A century later, one mill could make more in a day than a village did in a year.",
  minutes: 7,
  learningGoals: [
    "SPS-7.A Explain how the Industrial Revolution facilitated the growth and diffusion of industrialization.",
  ],
  bigIdea:
    "Industry began where new machines met coal, iron, and ports. It then changed where people lived, what classes they belonged to, and who ruled whom.",
  context:
    "This is the last unit. It ties the others together: population, farming, cities, and empires all come back.",
  sections: [
    section(
      "began",
      "Why Britain?",
      [
        "Before the factories, families spun and wove at home. This was the cottage industry. New spinning and weaving machines were too large and too expensive for a cottage, and they needed water or steam to run. So the work moved to the machines, and the workers followed.",
        "Britain had coal to burn and iron to build with, often close together and near the sea. It also had banks, colonies, inventors, and a growing population that was better fed after the changes on its farms.",
        "From there, industry spread to Belgium, Germany, and the northeastern United States in the 1800s, and later to Russia and Japan. This was diffusion, and it was slow. Britain even passed laws to keep its machines and its skilled workers at home.",
      ],
      "New machines, plus coal, iron, and ports.",
    ),
    section(
      "society",
      "What it did to people",
      [
        order(
          "One change leads to the next",
          "Put the chain in order.",
          [
            "Farms produce more food with fewer workers.",
            "The population grows, and many people look for work.",
            "Factories open in towns near coal and ports.",
            "Workers move to the towns, which grow into cities.",
            "A new middle class and a large working class appear.",
          ],
          "You have already seen the first two steps in Units 2 and 5.",
        ),
        "At first, factory work was often dirty, dangerous, and badly paid, and children did it too. Over time, wages rose, goods became cheaper, and people lived longer. Both halves of this story are true, and an “explain” question may ask for either.",
      ],
      "New jobs, new cities, new classes.",
    ),
    section(
      "empire",
      "What it did to the world",
      [
        "Factories are hungry. They need cotton, rubber, copper, and palm oil, and then they need people to buy what they make. European investors looked abroad for both, and governments often followed with soldiers. This is one of the main causes of the empires that you studied in Unit 4.",
        "India shows the effect. In 1750, it was a leading maker of cotton cloth. A century later, it mostly exported raw cotton and bought cloth from British mills. The factory did not only make Britain rich. It changed what India did for a living.",
        [
          "Uneven is the key word",
          "The course description says that industrialization raised standards of living and led to uneven development. Try to use both halves in an answer.",
        ],
      ],
      "Raw materials in, finished goods out.",
    ),
  ],
  terms: {
    "Industrial Revolution":
      "The change from making goods by hand at home to making them with machines in factories, which began in Britain in the 1700s.",
    Industrialization: "The growth of industry in a country or a region.",
    "Cottage industry":
      "The making of goods by families at home, by hand or with simple machines.",
    "Uneven development": "Great differences in wealth and services between places.",
  },
  connections: [
    {
      type: "Course link",
      title: "Unit 4 in one chain",
      body: "British mills needed far more cotton than Britain could grow.",
      transferQuestion:
        "Write a chain of cause and effect that leads from this fact to a border drawn in Africa or Asia.",
      feedback:
        "Mills needed cotton, so investors wanted land where it would grow and people to buy the cloth. Britain took control of such places to protect this trade. Its officials then drew boundaries to separate their colonies from those of rivals, often without regard to the people there.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
