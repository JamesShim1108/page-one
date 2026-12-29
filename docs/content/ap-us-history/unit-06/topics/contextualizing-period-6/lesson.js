// Original Page One lesson for CED Topic 6.1.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.1", {
  summary:
    "In one lifetime, a nation of farms became the largest industrial economy in the world. See what made it possible, and how to use it as context.",
  minutes: 9,
  goals: [
    "Explain the developments before 1865 that made fast industrial growth possible.",
    "Explain how industry, migration, and new ideas were connected between 1865 and 1898.",
    "Write a context statement that leads to a claim about the period.",
  ],
  bigIdea:
    "Industrial capitalism grew fast after the Civil War because technology, resources, workers, and friendly government policies came together. Nearly every other story of the period is a response to that growth.",
  context:
    "The exam gives a point for contextualization in the DBQ and in the long essay. Describe something broader than the prompt, in more than a phrase, and connect it to your argument.",
  sections: [
    section(
      "before-1865",
      "What was already in place",
      ["WXT", "PCE"],
      [
        "The period did not start from nothing. The market revolution had already joined regions with canals and railroads. During the Civil War, a Congress without Southern members passed laws that Northern businesses had wanted for years: a higher tariff, national banks, the Homestead Act, and land and loans for a railroad to the Pacific.",
        table(
          "Railroads and steel, 1865–1890",
          ["Year", "Miles of railroad", "Steel, in tons"],
          [
            ["1865", "35,085", "15,000"],
            ["1870", "52,922", "77,000"],
            ["1880", "93,262", "1,397,000"],
            ["1890", "166,703", "4,779,000"],
          ],
        ),
        "The two columns are linked. Railroads bought most of the early steel for rails, and the same railroads carried the coal and ore that made more of it. The figures are from the Census Bureau’s Historical Statistics of the United States.",
      ],
      "Wartime laws, railroads, and resources were ready when the war ended.",
    ),
    section(
      "three-changes",
      "Three changes that move together",
      ["WXT", "MIG", "SOC"],
      [
        "The CED sorts the period into three key concepts. Each one pushes the others.",
        sort(
          "Which part of the story?",
          "Match each development with the change that it belongs to.",
          ["Industry", "Migration", "Ideas and politics"],
          [
            [
              "Rockefeller’s companies refine most of the nation’s oil.",
              0,
              "Large businesses joined together to control a market.",
            ],
            [
              "Families leave Italy and Russia for factory work in New York.",
              1,
              "Jobs in cities pulled people across the Atlantic.",
            ],
            [
              "Writers argue that great wealth is the natural reward of the fittest.",
              2,
              "A new theory defended the social order.",
            ],
            [
              "Settlers, miners, and railroad crews move onto the Great Plains.",
              1,
              "People moved west for land and work.",
            ],
            [
              "Farmers form a new party and call for control of railroads.",
              2,
              "Hard times led to a fight over the role of government.",
            ],
            [
              "Mills use the Bessemer process to make cheap steel.",
              0,
              "New technology raised output.",
            ],
          ],
        ),
        "Follow one chain. Factories needed workers, so cities grew. Crowded cities needed services, so political machines and reformers both stepped in. Falling prices helped shoppers and hurt farmers, so farmers organized.",
      ],
      "Industry, migration, and debate each caused changes in the others.",
    ),
    section(
      "writing-context",
      "Turning it into context",
      ["PCE", "WXT"],
      [
        "A context statement has three jobs: it names a broader development, gives a specific detail, and says how it leads to your topic.",
        order(
          "Build a context paragraph",
          "Put the sentences in an order that leads to a claim about labor unions.",
          [
            "During the Civil War, Congress raised the tariff and gave land to railroads.",
            "After the war, these policies helped railroads and steel companies to grow into giant corporations.",
            "In such firms, one worker had little power to bargain over wages or hours.",
            "As a result, workers in the 1870s and 1880s turned to unions and strikes.",
          ],
          "Each sentence gets closer to the topic, and the last one could lead straight to a thesis.",
        ),
        [
          "Common trap",
          "One phrase, such as “after the Civil War,” is not context. The rubric asks you to describe a broader development, and that takes a few sentences.",
        ],
      ],
      "Name it, give a detail, and tie it to your claim.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Bridge to Topic 6.2",
      title: "From wartime laws to the Plains",
      body: "The Homestead Act and the Pacific Railway Act were both passed in 1862, in the middle of the war.",
      transferQuestion:
        "How could you use these two laws as context for an essay about the settlement of the West after 1877?",
      feedback:
        "They show that the national government was already encouraging settlement before 1877. The land and the railroads that they provided made it possible for later migrants to reach the Plains and to sell what they grew.",
      links: [
        {
          topicId: "apush-5-9",
          sectionId: "wartime-policies",
          label: "Review wartime policies",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "historical-statistics"],
});
