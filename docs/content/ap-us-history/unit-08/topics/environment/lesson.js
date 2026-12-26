// Original Page One lesson for CED Topic 8.13.
import { image, order, section, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.13", {
  summary:
    "In 1969, a river in Cleveland caught fire. Four years later, drivers sat in lines for blocks to buy gasoline. Both events changed what government does.",
  minutes: 8,
  goals: [
    "Explain why the environmental movement grew.",
    "Name the main federal actions of the early 1970s.",
    "Explain how oil shaped American policy in the Middle East and at home.",
  ],
  bigIdea:
    "Accidents and new science built public support for federal rules on pollution. At the same time, oil crises showed how much the economy depended on a distant and unstable region.",
  context:
    "This topic is often paired with the Progressives. Be ready to compare conservation around 1905 with environmentalism around 1970.",
  sections: [
    section(
      "movement",
      "A movement is born",
      ["GEO", "PCE"],
      [
        image(
          "blue-marble",
          "The whole round Earth against black space. White clouds swirl over blue oceans. Africa and the Arabian Peninsula are at the top, and the white of Antarctica is at the bottom.",
          "Earth from Apollo 17, December 7, 1972. Photograph by the crew, NASA.",
          [
            "Why might this photograph have mattered to people who cared about the environment?",
            "It shows one small world with no borders and nowhere else to go. Pictures of the whole Earth became a symbol of the movement. It is also a good example of a source made for one purpose and used for another.",
          ],
        ),
        "Rachel Carson, a scientist and a gifted writer, published Silent Spring in 1962. She showed that pesticides such as DDT did not go away. They built up in water, birds, and people. Chemical companies attacked her, and the public listened to her. Then came disasters that no one could miss: oil on the beaches of Santa Barbara, smog that hid whole cities, and a burning river.",
        table(
          "Three years of federal action",
          ["Year", "Action"],
          [
            [
              "1970",
              "The first Earth Day, the Environmental Protection Agency, and the Clean Air Act",
            ],
            ["1972", "The Clean Water Act, and a ban on most uses of DDT"],
            ["1973", "The Endangered Species Act"],
          ],
        ),
        "Large majorities of both parties voted for these laws, and President Nixon signed most of them. He vetoed the Clean Water Act because of its cost, and Congress passed it over his veto.",
      ],
      "Science and disaster led to strong laws with support from both parties.",
    ),
    section(
      "oil",
      "Oil",
      ["GEO", "WOR", "WXT"],
      [
        order(
          "The first oil shock",
          "Put the events in order.",
          [
            "Egypt and Syria attack Israel in October 1973.",
            "The United States sends weapons to Israel.",
            "Arab oil producers stop selling oil to the United States.",
            "The price of oil goes up about four times.",
            "Congress sets a national speed limit to save fuel.",
          ],
          "Each event led to the next. It is a good example of how foreign policy can reach a gas station.",
        ),
        "A second shock came in 1979, after a revolution in Iran. President Carter put solar panels on the White House, created the Department of Energy, and asked Americans to turn down the heat. In 1980, he said that the United States would use force, if it had to, to keep the Persian Gulf open.",
        "Nuclear power had seemed to be an answer. In March 1979, a reactor at Three Mile Island in Pennsylvania partly melted. Few new plants were ordered for decades.",
      ],
      "Oil tied the economy to the Middle East, and led to the first national energy policies.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Pinchot, Muir, and Carson",
      body: "Around 1905, Gifford Pinchot wanted forests to be used with care, and John Muir wanted wild places left alone. In 1962, Rachel Carson wrote about poison in ordinary towns.",
      transferQuestion: "How had the main concern changed?",
      feedback:
        "The earlier movement worried about running out of resources and losing beautiful places, most of them far from cities. The later one worried about human health where people lived. Both asked the federal government to act, and that is the continuity.",
      links: [
        {
          topicId: "apush-7-4",
          sectionId: "nature",
          label: "Review conservation and preservation",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8", "nixon-1970"],
});
