// Free-response practice in the AP Human Geography format (7 points for each question).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "Two countries, two futures",
    headline: "Use rates and ages to compare a young country with an old one.",
    kind: "One stimulus",
    prompt:
      "The table gives data for two countries. (The countries and the data are made up for practice.)",
    blocks: [
      table(
        "Two populations",
        ["Measure", "Mora", "Nelle"],
        [
          ["Births per 1,000 people", "38", "8"],
          ["Deaths per 1,000 people", "8", "12"],
          ["Total fertility rate", "5.0", "1.3"],
          ["Percent under age 15", "44", "12"],
          ["Percent aged 65 and over", "3", "28"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the stage of the demographic transition model that best fits Mora.",
        points: [["Stage", "Earn the point for stage 2."]],
        answer: "Mora is in stage 2.",
        review: ["2.5", "which-stage", "Find the stage from the data"],
      },
      {
        id: "b",
        ask: "Explain ONE reason that Mora’s death rate is low although it is not a wealthy country.",
        points: [
          [
            "Reason",
            "Earn the point for a reason with a link, such as vaccines or clean water that prevent deaths, or a young population in which few people are old enough to die of old age.",
          ],
        ],
        answer:
          "Vaccines and clean water, some of them paid for by other countries, prevent many deaths from infectious disease. Mora does not have to be rich for these to work.",
        review: ["2.4", "causes", "What moves the rates"],
      },
      {
        id: "c",
        ask: "Describe the shape of the population pyramid that Nelle would have.",
        points: [
          [
            "Shape",
            "Earn the point for a pyramid with a base that is narrower than the middle, or a constrictive pyramid that is described.",
          ],
        ],
        answer:
          "Nelle’s pyramid would have a narrow base and wider bars in the middle and near the top, because it has few children and many older people.",
        review: ["2.3", "how-to-read", "How to read a pyramid"],
      },
      {
        id: "d",
        ask: "Explain how more schooling for girls could change Mora’s total fertility rate.",
        points: [
          [
            "Schooling and fertility",
            "Earn the point for explaining that schooling leads to later marriage, jobs, or knowledge of birth control, so women have fewer children.",
          ],
        ],
        answer:
          "Girls who remain in school longer tend to marry later and are more likely to find paid work. They have fewer years in which to have children and more reason to have a small family, so the fertility rate would fall.",
        review: ["2.8", "fertility", "Why fertility falls"],
      },
      {
        id: "e",
        ask: "Explain ONE economic consequence of Nelle’s age structure.",
        points: [
          [
            "Economic consequence",
            "Earn the point for a consequence with a link, such as fewer workers for each retired person, which raises taxes or the cost of pensions.",
          ],
        ],
        answer:
          "Nelle has many retired people and few young ones who will start to work. Fewer workers have to pay for the pensions and health care of more retired people, so taxes may rise.",
        review: ["2.9", "effects", "Effects of an aging population"],
      },
      {
        id: "f",
        ask: "Describe ONE pronatalist policy that Nelle’s government could adopt.",
        points: [
          [
            "Policy",
            "Earn the point for a policy that encourages births, such as payments to parents, paid leave, or cheap child care.",
          ],
        ],
        answer:
          "The government could pay for child care, so that parents could go back to work without losing much of their income.",
        review: ["2.7", "three-kinds", "Three types of policies"],
      },
      {
        id: "g",
        ask: "Explain ONE reason that people might migrate from Mora to Nelle.",
        points: [
          [
            "Migration",
            "Earn the point for linking the two, such as too few jobs for Mora’s many young adults and a shortage of workers in Nelle.",
          ],
        ],
        answer:
          "Mora has a great many young people, and there may not be enough jobs for them. Nelle does not have enough workers, so it may offer better pay. The first is a push factor, and the second is a pull factor.",
        review: ["2.10", "push-pull", "Push and pull"],
      },
    ],
    alternate:
      "In (e), you could write about health care instead. Older people need more care, so the government would have to spend more on hospitals and less on other things.",
    errors: [
      "Choosing stage 3 for Mora. Its birth rate has not begun to fall.",
      "Stating only “it would be upside down” in (c). Explain what the base and the top look like, and why.",
      "Writing “girls learn that small families are better” in (d). Link schooling to marriage, work, or birth control.",
      "Giving a push factor with no pull in (g). A push does not explain why people choose Nelle.",
    ],
  }),
  frq(2, 2, {
    title: "Will there be enough?",
    headline:
      "Evaluate historical and contemporary arguments about population and resources.",
    kind: "No stimulus",
    prompt:
      "In 1798, Thomas Malthus argued that population would grow faster than the supply of food. The world’s population has since grown from about 1 billion to more than 8 billion.",
    parts: [
      {
        id: "a",
        ask: "Define the term carrying capacity.",
        points: [
          [
            "Definition",
            "Earn the point for the number of people that an environment can support without lasting damage.",
          ],
        ],
        answer:
          "Carrying capacity is the number of people that an environment can support without being damaged in a lasting way.",
        review: ["2.2", "environment", "What density does to the land"],
      },
      {
        id: "b",
        ask: "Explain ONE reason that Malthus’s prediction has not come true for the world as a whole.",
        points: [
          [
            "Reason",
            "Earn the point for a reason with a link, such as new seeds, machines, or fertilizer that raised harvests, or falling birth rates.",
          ],
        ],
        answer:
          "Farming improved far more than he expected. New seeds, fertilizer, and machines let farmers grow much more on each acre, so the food supply has grown faster than the population.",
        review: ["2.6", "critics", "What happened instead"],
      },
      {
        id: "c",
        ask: "Describe ONE way in which a neo-Malthusian argument differs from that of Malthus.",
        points: [
          [
            "Difference",
            "Earn the point for stating that neo-Malthusians look at more resources, such as water, energy, or forests, or at damage to the environment, and not only at food.",
          ],
        ],
        answer:
          "Malthus wrote about food. Neo-Malthusians say that a growing population will also use up fresh water, energy, and forests.",
        review: ["2.6", "today", "Is he still useful?"],
      },
      {
        id: "d",
        ask: "Explain how Ester Boserup’s theory challenges that of Malthus.",
        points: [
          [
            "Boserup",
            "Earn the point for explaining that a growing population leads people to find better ways of farming, so the food supply rises with need.",
          ],
        ],
        answer:
          "Malthus thought that the food supply sets a limit on population. Boserup argued that when a population grows, the need for food leads people to invent better ways of farming. Therefore, growth can raise the food supply.",
        review: ["2.6", "critics", "What happened instead"],
      },
      {
        id: "e",
        ask: "Explain how physiological density can show pressure on the land better than arithmetic density can.",
        points: [
          [
            "Density",
            "Earn the point for explaining that physiological density counts only arable land, so it shows how many people each piece of farmland must support.",
          ],
        ],
        answer:
          "Arithmetic density divides by all of the land, including deserts and mountains where nothing grows. Physiological density divides only by farmland, so it shows how many people each acre of farmland has to feed.",
        review: ["2.1", "three-densities", "Three ways to measure crowding"],
      },
      {
        id: "f",
        ask: "Explain ONE way in which an antinatalist policy could reduce pressure on resources.",
        points: [
          [
            "Policy and resources",
            "Earn the point for explaining that fewer births slow population growth, so the demand for food, water, or land grows more slowly.",
          ],
        ],
        answer:
          "If a government gives free birth control and promotes small families, fewer children are born. The population grows more slowly, so the demand for food and water does as well.",
        review: ["2.7", "three-kinds", "Three types of policies"],
      },
      {
        id: "g",
        ask: "Explain ONE limit of the policy that you described in part (f).",
        points: [
          [
            "Limit",
            "Earn the point for a limit with a link, such as an aging population with too few workers, or people in rich countries who use far more resources than others.",
          ],
        ],
        answer:
          "It may do little if people use more and more. A small population in a wealthy country can use more energy and water than a large one in a poor country, so fewer births alone may not protect resources.",
        review: ["2.7", "write-it", "How to answer a policy question"],
      },
    ],
    alternate:
      "In (g), you could write about aging. If births fall quickly, there will be too few young workers in 30 years to support the many people who have retired.",
    errors: [
      "Defining carrying capacity as the number of people who live in a place now.",
      "Stating only “technology” in (b). Name a type of technology and what it did.",
      "Confusing Boserup and Malthus. She thought that need leads to better farming.",
      "Dividing by the wrong type of land in (e). “Physiological” means arable land.",
    ],
  }),
];
