// Original Page One lesson for CED Topic 8.7.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.7", {
  summary:
    "The Cold War went global. In Guatemala, Iran, and the Congo, the United States had to choose between its fear of communism and its faith in elections.",
  minutes: 8,
  goals: [
    "Explain American policy toward Latin America in the Cold War.",
    "Explain how the end of empires changed the contest.",
    "Explain the debate over nuclear weapons and the military-industrial complex.",
  ],
  bigIdea:
    "As European empires fell, both superpowers looked for friends among new nations. The United States often backed any government that opposed communism, whether or not it was democratic.",
  context:
    "Look for the gap between ideals and actions. It is a rich source of complexity for essays on foreign policy.",
  sections: [
    section(
      "latin-america",
      "Close to home",
      ["WOR"],
      [
        table(
          "Three choices in Latin America",
          ["Country", "What the United States did"],
          [
            [
              "Guatemala, 1954",
              "The CIA helped to overthrow an elected president who had taken land from an American fruit company",
            ],
            [
              "Cuba, 1961",
              "It trained exiles to invade, and they were defeated at the Bay of Pigs",
            ],
            [
              "Chile, 1973",
              "It had worked to weaken an elected Socialist president before the army removed him",
            ],
          ],
        ),
        "President Kennedy also tried aid. His Alliance for Progress promised billions of dollars for schools, housing, and land reform. Much of the money went to governments that did not want reform.",
      ],
      "Fear of communism often outweighed support for democracy.",
    ),
    section(
      "new-nations",
      "New nations",
      ["WOR"],
      [
        "Between 1945 and 1970, dozens of colonies in Asia and Africa became independent. Leaders such as Nehru of India and Nkrumah of Ghana refused to join either side. They were called nonaligned, and both superpowers offered them loans, dams, and weapons.",
        "In the Middle East, oil raised the stakes. In 1953, the CIA helped to remove Iran’s prime minister, who had taken over British oil fields. In 1956, when Britain, France, and Israel attacked Egypt over the Suez Canal, President Eisenhower made them withdraw. He did not want new nations to see the United States as the friend of old empires.",
        sort(
          "What was the motive?",
          "Decide which motive best explains each action.",
          ["Stop communism", "Win friends among new nations"],
          [
            [
              "The Peace Corps sends teachers to Ghana in 1961.",
              1,
              "Volunteers showed another side of the United States.",
            ],
            [
              "The CIA helps to overthrow the government of Guatemala.",
              0,
              "Officials feared Soviet influence near the Panama Canal.",
            ],
            [
              "Eisenhower tells Britain and France to leave Egypt.",
              1,
              "He hoped to keep the trust of Arab nations.",
            ],
            [
              "Congress pays for a line of missile bases in Europe.",
              0,
              "They were aimed at the Soviet Union.",
            ],
          ],
        ),
      ],
      "The end of empires opened a new field for the rivalry.",
    ),
    section(
      "arsenal",
      "The arsenal",
      ["PCE", "WOR"],
      [
        "By 1960, the United States had about 18,000 nuclear weapons. Eisenhower had relied on them because they cost less than a large army. Three days before he left office, the old general gave a warning about what the arms race was doing to the nation itself.",
        [
          "His phrase",
          "He called it the “military-industrial complex”: the armed forces, the companies that sell to them, and the members of Congress whose districts have the jobs. Each has a reason to want more weapons, whether or not they are needed.",
        ],
        "Others protested in the streets. In 1961, about 50,000 women in sixty cities left their homes and jobs for a day to demand an end to nuclear tests. Tests in the open air were banned by treaty in 1963.",
      ],
      "Americans argued over whether the arms race made them safer.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "An older pattern",
      body: "In 1904, Theodore Roosevelt claimed that the United States could act as a police power in Latin America. In the 1930s, Franklin Roosevelt promised to stop.",
      transferQuestion:
        "Was the policy of the 1950s a return to the past, or something new?",
      feedback:
        "It was some of both. The claim of a right to act in the region was old. The reason was new, because the fear was now of communism and not of debts to Europe. The method was new as well: the CIA worked in secret, where the Marines had landed in the open.",
      links: [
        {
          topicId: "apush-7-11",
          sectionId: "alone-but-active",
          label: "Review the interwar years",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8", "eisenhower-1961"],
});
