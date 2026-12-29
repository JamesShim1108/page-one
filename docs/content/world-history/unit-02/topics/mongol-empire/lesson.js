import { order } from "../../../../activities.js";

export const lesson = {
  schemaVersion: 1,
  id: "world-2-2",
  unitId: "world-2",
  code: "2.2",
  title: "The Mongol Empire and the Making of the Modern World",
  period: "c. 1200–1450",
  status: "ready",
  summary:
    "How steppe state building created the largest contiguous empire and reshaped trade, communication, and cultural transfer.",
  courseId: "world",
  order: 2,
  minutes: 12,
  learningGoals: [
    "Explain how Chinggis Khan and his successors built and administered a large empire.",
    "Explain how Mongol expansion affected trade and communication.",
    "Evaluate the Mongol Empire as both a force of conquest and a force that connected regions.",
  ],
  bigIdea:
    "Mongol expansion joined conquest, administration, and mobility: it caused immense destruction in some places while also drawing more peoples into connected systems of exchange.",
  context:
    "The Mongols emerged from the Inner Asian steppe, where pastoral mobility, horse culture, and competition among groups shaped political organization. Their expansion occurred within a Eurasia already connected by trade and diplomacy.",
  sections: [
    {
      id: "state-building",
      title: "Building power from the steppe",
      conceptTitle: "Building power from the steppe",
      lenses: ["P", "T"],
      blocks: [
        {
          type: "paragraph",
          text: "Temüjin, later known as Chinggis Khan, built authority by defeating rivals, creating alliances, and organizing followers into a disciplined military and political structure. Steppe leaders drew on existing traditions while rewarding loyalty and ability.",
        },
        {
          type: "paragraph",
          text: "Mounted mobility gave Mongol armies speed and range. Scouts, remounts, intelligence, and coordinated units allowed them to attack across great distances. Military success was not only a result of horses; it depended on organization, communication, and the incorporation of expertise from conquered peoples.",
        },
        {
          type: "paragraph",
          text: "Conquest brought new populations, resources, and administrators into the empire. The state could be flexible in local practice while demanding loyalty, tribute, and obedience. This combination helped the Mongols expand faster than many settled governments expected.",
        },
      ],
      takeaway:
        "Mongol state building combined steppe institutions, military organization, alliances, and adaptation.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-2", "class-tang-song-mongols"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 2 pages",
        },
        {
          sourceId: "ced-topic-2-2",
          locator: "Official CED Topic 2",
        },
      ],
    },
    {
      id: "khanates-rule",
      title: "One empire, several khanates",
      conceptTitle: "One empire, several khanates",
      lenses: ["P"],
      blocks: [
        {
          type: "paragraph",
          text: "After Chinggis Khan’s death, the empire was governed through several khanates associated with different branches of the ruling family. The Golden Horde dominated much of the western steppe and influenced Rus; the Chagatai realm occupied Central Asia; the Ilkhanate ruled much of Iran and Iraq; and the Yuan dynasty governed China.",
        },
        {
          type: "paragraph",
          text: "Political fragmentation did not immediately erase connections. Rulers shared dynastic ties and often relied on related systems of tribute, communication, and exchange. At the same time, local conditions and rivalries produced different policies and different experiences of Mongol rule.",
        },
        {
          type: "paragraph",
          text: "Kublai Khan’s Yuan government adopted many Chinese administrative practices while maintaining a Mongol ruling identity. The Yuan example shows that conquest could produce institutional borrowing, hierarchy, and resistance at the same time.",
        },
        order(
          "The growth of Mongol rule",
          "Tap the events in the order they happened.",
          [
            "Temüjin defeats his rivals and is named Chinggis Khan",
            "Chinggis Khan dies, and his heirs keep expanding the empire",
            "Mongol armies sack Baghdad",
            "Kublai Khan founds the Yuan dynasty in China",
          ],
          "The dates are 1206, 1227, 1258, and 1271. Conquest came first, and rule through separate khanates grew out of it.",
        ),
      ],
      takeaway:
        "The empire divided into khanates, but political division and interregional connection could coexist.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-2", "class-tang-song-mongols"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 2 pages",
        },
        {
          sourceId: "ced-topic-2-2",
          locator: "Official CED Topic 2",
        },
      ],
    },
    {
      id: "trade-communication",
      title: "The conditions of exchange",
      conceptTitle: "The conditions of exchange",
      lenses: ["P", "E"],
      blocks: [
        {
          type: "paragraph",
          text: "Mongol authorities protected important routes, punished some banditry, maintained relay stations, and facilitated official travel. Merchants, diplomats, missionaries, and envoys could move between regions with connections that were more secure than during periods of intense fragmentation.",
        },
        {
          type: "paragraph",
          text: "These policies helped expand communication across Eurasia, but security was uneven and depended on political control. The phrase Pax Mongolica describes a period of relative stability in parts of the empire; it should not hide the violence that created and maintained that order.",
        },
        {
          type: "paragraph",
          text: "Trade growth also helped states collect revenue and obtain information. A ruler who protected roads could profit from customs and gain access to foreign goods and technical knowledge. Exchange was therefore tied to governance rather than separate from it.",
        },
      ],
      takeaway:
        "Empire could facilitate communication when administration and security reduced barriers, even though conquest caused coercion and loss.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-2", "class-tang-song-mongols"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 2 pages",
        },
        {
          sourceId: "ced-topic-2-2",
          locator: "Official CED Topic 2",
        },
      ],
    },
    {
      id: "cultural-transfer",
      title: "Ideas moved with people",
      conceptTitle: "Ideas moved with people",
      lenses: ["C", "T"],
      blocks: [
        {
          type: "paragraph",
          text: "Interregional contact under Mongol rule helped move technologies and knowledge. Chinese gunpowder practices, paper, and printing knowledge interacted with Islamic and European traditions. Greco-Islamic medical learning and mathematical knowledge could travel through scholars, translators, merchants, and officials.",
        },
        {
          type: "paragraph",
          text: "The Uyghur script was adapted for Mongol administration, showing how rulers borrowed an existing writing system. Transfer does not mean that one society simply handed a finished invention to another; users selected, translated, modified, and applied knowledge in new settings.",
        },
        {
          type: "paragraph",
          text: "Travelers such as Marco Polo and other envoys recorded observations about distant courts and cities. Their accounts provide evidence of contact but also reflect purpose, audience, memory, and the limits of one visitor’s perspective.",
        },
      ],
      takeaway:
        "Cultural transfer was a process of adoption and adaptation carried by people and institutions.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-2", "class-tang-song-mongols"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 2 pages",
        },
        {
          sourceId: "ced-topic-2-2",
          locator: "Official CED Topic 2",
        },
      ],
    },
    {
      id: "costs-continuities",
      title: "Conquest and connection together",
      conceptTitle: "Conquest and connection together",
      lenses: ["P", "In"],
      blocks: [
        {
          type: "paragraph",
          text: "Mongol expansion killed people, destroyed settlements, displaced communities, and extracted tribute. These costs were not an accidental footnote; they were part of how the empire gained resources and authority. Local groups responded in different ways, from accommodation to revolt.",
        },
        {
          type: "paragraph",
          text: "The empire also created conditions for broader exchange and left administrative patterns that later rulers could use. Some states adopted centralized practices or continued routes after Mongol political power declined. Continuity and change must be evaluated region by region.",
        },
        {
          type: "paragraph",
          text: "Disease also moved along intensified routes. The spread of plague was connected to mobility, trade, and environmental conditions, not to a single Mongol decision or an inevitable outcome of commerce. This distinction helps explain both agency and unintended consequences.",
        },
      ],
      takeaway:
        "A strong historical argument can explain Mongol destruction and Mongol-enabled connectivity without reducing one to the other.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-2", "class-tang-song-mongols"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 2 pages",
        },
        {
          sourceId: "ced-topic-2-2",
          locator: "Official CED Topic 2",
        },
      ],
    },
  ],
  readingGuide: {
    objectives: "B, C, D",
    readingLabel:
      "AMSCO Unit 2, Topic 2.2; use the supplied class reading alongside these original notes",
    lenses: ["In", "P", "E", "C", "T"],
    prompts: [
      {
        id: "world-2-2-reading-01",
        prompt:
          "What combination of military and administrative factors helped the Mongols expand?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.2, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-2"],
      },
      {
        id: "world-2-2-reading-02",
        prompt: "Why can khanate division coexist with continued exchange?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.2, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-2"],
      },
      {
        id: "world-2-2-reading-03",
        prompt:
          "How did the Mongols facilitate trade without making the period peaceful for everyone?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.2, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-2"],
      },
      {
        id: "world-2-2-reading-04",
        prompt:
          "Choose one cultural transfer and explain why “diffusion” is more accurate than “invention by one empire.”",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.2, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-2"],
      },
      {
        id: "world-2-2-reading-05",
        prompt:
          "How should a historian balance evidence of destruction with evidence of connection?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.2, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-2"],
      },
    ],
  },
  vocabulary: [],
  connections: [
    {
      id: "c1",
      type: "Unit 1 bridge",
      title: "The fall of Baghdad did not end Islamic intellectual life",
      body: "Unit 1’s Dar al-Islam material gives background on Abbasid authority and scholarship. Topic 2.2 asks students to distinguish a political conquest from the survival and movement of institutions, scholars, and knowledge.",
      transferQuestion:
        "What evidence would you use to test the relationship described in The fall of Baghdad did not end Islamic intellectual life?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-1-2",
          sectionId: "islam-states",
          label: "Review political change and continuity",
        },
      ],
    },
    {
      id: "c2",
      type: "Within Unit 2",
      title: "Security makes the Silk Roads more usable",
      body: "The commercial practices in Topic 2.1 reduce transaction and travel problems. Mongol roads, relays, and enforcement address a related problem at the state level: whether merchants can move through a politically divided landscape.",
      transferQuestion:
        "What evidence would you use to test the relationship described in Security makes the Silk Roads more usable?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-2-1",
          sectionId: "commercial-practices",
          label: "Review commercial institutions",
        },
      ],
    },
    {
      id: "c3",
      type: "Within Unit 2",
      title: "Connectivity carries both culture and pathogens",
      body: "Topic 2.5 follows cultural and scientific transfers, while Topic 2.6 follows crops and disease. The same movement of people creates different outcomes depending on what is being carried and how societies respond.",
      transferQuestion:
        "What evidence would you use to test the relationship described in Connectivity carries both culture and pathogens?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-2-5",
          sectionId: "knowledge-technology",
          label: "Review cultural transfer",
        },
      ],
    },
  ],
  sourceIds: ["ced", "ced-topic-2-2", "amsco-unit-2", "class-tang-song-mongols"],
};
