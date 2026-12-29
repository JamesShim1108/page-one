// Original Page One lesson for CED Topic 7.3.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.3", {
  summary:
    "A war of four months over Cuba ended with American rule in the Philippines, on the other side of the world. How did that happen?",
  minutes: 8,
  goals: [
    "Explain why the United States went to war with Spain.",
    "Describe the territory it gained.",
    "Explain why a second and longer war followed in the Philippines.",
  ],
  bigIdea:
    "The United States fought Spain in the name of Cuban freedom and came out of the war with colonies. Filipinos who had expected independence fought back.",
  context:
    "The CED asks for the effects of the war more than for its battles. Learn the three effects: island territories, a larger part in Asia, and the war in the Philippines.",
  sections: [
    section(
      "why-war",
      "Why war with Spain?",
      ["WOR"],
      [
        order(
          "The road to war",
          "Put the events in order.",
          [
            "Cubans rise up against Spanish rule.",
            "American newspapers print stories of Spanish cruelty.",
            "The battleship Maine blows up in Havana harbor.",
            "Congress declares war and promises not to annex Cuba.",
            "Spain signs a treaty in Paris.",
          ],
          "The revolt began in 1895. Everything else on the list happened by the end of 1898.",
        ),
        "Newspapers owned by William Randolph Hearst and Joseph Pulitzer competed for readers with shocking and often exaggerated reports. This was called yellow journalism. Most of them blamed Spain for the Maine. The true cause has never been settled, and later studies pointed to an accident on board.",
        "Business mattered as well. Americans had money in Cuban sugar, and the fighting was destroying it.",
      ],
      "Sympathy for Cuba, sensational news, and business interests led to war.",
    ),
    section(
      "territories",
      "What the nation gained",
      ["WOR", "GEO"],
      [
        table(
          "After the treaty",
          ["Place", "What happened"],
          [
            ["Puerto Rico and Guam", "Became American territories, and still are"],
            ["The Philippines", "Bought from Spain for $20 million"],
            [
              "Cuba",
              "Independent in name, but the Platt Amendment let American troops return",
            ],
            ["Hawaii", "Annexed by Congress during the war, as a separate step"],
          ],
        ),
        "The Supreme Court decided in the Insular Cases that people in the new territories did not have all of the rights in the Constitution. The flag had moved farther than the law.",
      ],
      "The nation now ruled people who were not citizens.",
    ),
    section(
      "philippines",
      "The longer war",
      ["WOR"],
      [
        "Emilio Aguinaldo had led Filipinos against Spain, and he believed that the Americans had come to help. When the treaty gave his country to the United States, his army turned on its former ally in February 1899.",
        sort(
          "Two wars",
          "Decide which war each fact describes.",
          ["War with Spain", "War in the Philippines"],
          [
            [
              "It lasted about four months.",
              0,
              "Fighting ran from late April to August 1898.",
            ],
            [
              "More than 4,000 Americans died in it.",
              1,
              "Most deaths in the shorter war were from disease, and they were fewer.",
            ],
            [
              "It began over a revolt in Cuba.",
              0,
              "Congress demanded that Spain leave the island.",
            ],
            [
              "Civilians were moved into guarded camps.",
              1,
              "Americans had condemned Spain for doing the same in Cuba.",
            ],
            [
              "It is far less well known today.",
              1,
              "It does not fit easily with a story about freedom.",
            ],
          ],
        ),
        "The war cost the lives of about 20,000 Filipino soldiers, and perhaps 200,000 civilians died from violence, hunger, and disease. The Philippines became independent in 1946.",
      ],
      "The army crushed a movement for independence.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Cause and effect at a distance",
      body: "After 1898, the United States had a colony near China. In 1899 and 1900, Secretary of State John Hay asked other powers to keep China’s trade open to all.",
      transferQuestion: "How could a war over Cuba lead to a new policy toward China?",
      feedback:
        "The treaty gave the United States a base in Asia, and with it a reason to care about who controlled trade there. The Open Door policy followed from that new position. A good causation answer explains each link and does not jump from the first event to the last.",
      links: [
        {
          topicId: "apush-6-12",
          sectionId: "overseas",
          label: "Review the search for markets",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7"],
});
