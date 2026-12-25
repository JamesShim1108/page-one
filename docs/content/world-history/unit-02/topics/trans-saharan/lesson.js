import { routeMap } from "../../../../maps/index.js";

export const lesson = {
  schemaVersion: 1,
  id: "world-2-4",
  unitId: "world-2",
  code: "2.4",
  title: "Trans-Saharan Trade Routes",
  period: "c. 1200–1450",
  status: "ready",
  summary:
    "How camel logistics, gold and salt exchange, and West African states expanded a difficult but durable network.",
  courseId: "world",
  order: 4,
  minutes: 11,
  learningGoals: [
    "Explain why camel transport and caravan organization increased trans-Saharan trade.",
    "Explain how Mali and other states gained power from commerce.",
    "Use traveler accounts carefully as evidence about trade and cultural interaction.",
  ],
  bigIdea:
    "Trans-Saharan trade expanded when camel technology, caravan organization, and political control made movement across an arid environment more practical and profitable.",
  context:
    "The Sahara was never a complete barrier. Pastoralists, oasis communities, and merchants had crossed parts of it before 1200, but larger states and improved caravan organization increased the volume and regularity of exchange.",
  sections: [
    {
      id: "desert-logistics",
      title: "Crossing an arid environment",
      conceptTitle: "Crossing an arid environment",
      lenses: ["In", "T"],
      blocks: [
        routeMap({
          title: "Trans-Saharan routes, c. 1200–1450",
          caption:
            "Caravan routes across the Sahara. Routes are approximate and depended on wells. Coastlines: Natural Earth, public domain.",
          alt: "Map of North and West Africa with caravan routes between the Mediterranean and the Niger River.",
          view: [-19, 4, 40, 38],
          routes: [
            {
              label: "Western route",
              points: [
                [-4.3, 31.3],
                [-6, 27],
                [-5, 23.6],
                [-4, 20],
                [-3, 16.8],
                [-4.6, 13.9],
              ],
            },
            {
              label: "Niger River towns",
              points: [
                [-3, 16.8],
                [0, 16.3],
              ],
            },
            {
              label: "Route to Egypt",
              points: [
                [0, 16.3],
                [6, 20.5],
                [11, 25],
                [20, 29],
                [31.2, 30],
              ],
            },
          ],
          places: [
            {
              name: "Sijilmasa",
              at: [-4.3, 31.3],
              clue: "Caravans gathered at this Moroccan oasis town before the long crossing south.",
            },
            {
              name: "Taghaza",
              at: [-5, 23.6],
              clue: "Workers at this desert mine cut slabs of salt that were traded for gold.",
            },
            {
              name: "Timbuktu",
              at: [-3, 16.8],
              side: "left",
              clue: "This city near the great bend of the Niger River became known for its scholars and books.",
            },
            {
              name: "Gao",
              at: [0, 16.3],
              clue: "This Niger River city later became the capital of the Songhai Empire.",
            },
            {
              name: "Djenné",
              at: [-4.6, 13.9],
              side: "left",
              clue: "Gold and farm goods from the south passed through this town on a branch of the Niger.",
            },
            {
              name: "Cairo",
              at: [31.2, 30],
              side: "left",
              clue: "Mansa Musa spent so much gold in this city in 1324 that its price fell.",
            },
          ],
        }),
        {
          type: "paragraph",
          text: "The Sahara contains immense stretches of desert separated by oases and routes with limited water. Camels could travel long distances, tolerate heat, and carry heavy loads. Their usefulness depended on handlers who knew grazing, wells, timing, and route conditions.",
        },
        {
          type: "paragraph",
          text: "Different saddle designs served different purposes. A load-bearing saddle could carry substantial goods, while other designs supported riding, visibility, or control. A technology changes an economy only when people have the skills and organization to use it.",
        },
        {
          type: "paragraph",
          text: "Caravans grouped merchants, animals, guides, guards, and supplies. The caravan system reduced some risks through cooperation, but it did not make the desert easy or eliminate the need for careful planning.",
        },
      ],
      takeaway:
        "Trade grew when camel capacity and human knowledge made repeated desert crossings manageable.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-4", "class-trans-saharan"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 4 pages",
        },
        {
          sourceId: "ced-topic-2-4",
          locator: "Official CED Topic 4",
        },
      ],
    },
    {
      id: "goods-intermediaries",
      title: "Gold, salt, and intermediaries",
      conceptTitle: "Gold, salt, and intermediaries",
      lenses: ["E", "S"],
      blocks: [
        {
          type: "paragraph",
          text: "West African gold moved north, while salt from Saharan sources moved south. Merchants also exchanged textiles, horses, books, ivory, and other goods. Gold and salt are useful examples, but the network included many participants and products.",
        },
        {
          type: "paragraph",
          text: "Trade depended on intermediaries who connected mines, oases, caravan cities, and agricultural regions. People living along routes supplied food, animals, storage, translation, and information. The network was therefore more than a direct exchange between two distant endpoints.",
        },
        {
          type: "paragraph",
          text: "Trade in enslaved people also occurred in trans-Saharan systems. Historical study should identify coercion and human loss clearly rather than treat people as ordinary cargo. The existence of commercial exchange does not make all exchanges morally or socially equivalent.",
        },
      ],
      takeaway:
        "The network depended on specialized environments and intermediaries, and it included both ordinary goods and coercive systems.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-4", "class-trans-saharan"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 4 pages",
        },
        {
          sourceId: "ced-topic-2-4",
          locator: "Official CED Topic 4",
        },
      ],
    },
    {
      id: "mali-state-trade",
      title: "Mali and the political economy of trade",
      conceptTitle: "Mali and the political economy of trade",
      lenses: ["P", "E"],
      blocks: [
        {
          type: "paragraph",
          text: "Mali rose in West Africa during the thirteenth century and gained revenue from gold and other trade. Rulers could tax commerce, protect routes, and use wealth to support armies, cities, and administration. Agriculture remained essential; trade did not replace farming for most people.",
        },
        {
          type: "paragraph",
          text: "Timbuktu and Gao became important centers of trade and Islamic learning. Their significance came from their position in networks and from institutions that attracted merchants and scholars. Cities grew through connections among desert routes, rivers, and surrounding production.",
        },
        {
          type: "paragraph",
          text: "State expansion brought more people and resources into a shared economy, but political authority was not unlimited. Rival states, local communities, environmental conditions, and succession disputes shaped the network’s future.",
        },
      ],
      takeaway:
        "Mali shows how rulers could turn commercial geography into revenue and political power without controlling every exchange directly.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-4", "class-trans-saharan"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 4 pages",
        },
        {
          sourceId: "ced-topic-2-4",
          locator: "Official CED Topic 4",
        },
      ],
    },
    {
      id: "musa-learning",
      title: "Mansa Musa, pilgrimage, and patronage",
      conceptTitle: "Mansa Musa, pilgrimage, and patronage",
      lenses: ["C", "P"],
      blocks: [
        {
          type: "paragraph",
          text: "Mansa Musa’s pilgrimage to Mecca in 1324–1325 displayed Mali’s wealth and connected its ruler to the wider Islamic world. The journey was religious, diplomatic, and political at the same time. It made Mali more visible to observers outside West Africa.",
        },
        {
          type: "paragraph",
          text: "Mansa Musa supported mosques, scholars, and Islamic learning after returning. His patronage strengthened institutions in cities such as Timbuktu, while many people in the region continued local religious practices. A ruler’s religious policy did not instantly transform every community.",
        },
        {
          type: "paragraph",
          text: "Use the pilgrimage as evidence of political and cultural connection, not as proof that Islam first arrived in West Africa with Mansa Musa. Muslim merchants and communities had been present earlier, and African actors shaped how Islam developed locally.",
        },
      ],
      takeaway:
        "Mansa Musa used a trade-based state and religious patronage to connect West Africa to wider networks while local traditions continued.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-4", "class-trans-saharan"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 4 pages",
        },
        {
          sourceId: "ced-topic-2-4",
          locator: "Official CED Topic 4",
        },
      ],
    },
    {
      id: "accounts-local-life",
      title: "Reading traveler accounts",
      conceptTitle: "Reading traveler accounts",
      lenses: ["C", "S"],
      blocks: [
        {
          type: "paragraph",
          text: "Ibn Battuta’s descriptions of West African cities offer evidence about trade, hospitality, religious practice, gender expectations, and political order. They also reflect one traveler’s purpose, cultural assumptions, route, memory, and audience.",
        },
        {
          type: "paragraph",
          text: "A careful historian separates observation from judgment. A passage may support a claim about what the traveler saw or was told; it cannot automatically describe every community in West Africa. Compare the account with archaeological, political, and economic evidence when making a wider claim.",
        },
        {
          type: "paragraph",
          text: "The classroom journey activity is a learning simulation, not a literal record of one person’s trip. Dates and passages must remain attached to their actual authors and settings.",
        },
      ],
      takeaway:
        "Traveler accounts are valuable but partial evidence: source, situation, purpose, and representativeness matter.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-4", "class-trans-saharan"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 4 pages",
        },
        {
          sourceId: "ced-topic-2-4",
          locator: "Official CED Topic 4",
        },
      ],
    },
  ],
  readingGuide: {
    objectives: "H, I",
    readingLabel:
      "AMSCO Unit 2, Topic 2.4; use the supplied class reading alongside these original notes",
    lenses: ["In", "S", "P", "E", "C", "T"],
    prompts: [
      {
        id: "world-2-4-reading-01",
        prompt: "Why was a load-bearing saddle economically important?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.4, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-4"],
      },
      {
        id: "world-2-4-reading-02",
        prompt: "Explain how intermediaries made the Sahara network possible.",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.4, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-4"],
      },
      {
        id: "world-2-4-reading-03",
        prompt: "How did Mali gain from trade while remaining dependent on agriculture?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.4, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-4"],
      },
      {
        id: "world-2-4-reading-04",
        prompt:
          "What political and religious purposes could Mansa Musa’s pilgrimage serve?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.4, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-4"],
      },
      {
        id: "world-2-4-reading-05",
        prompt:
          "What is one claim Ibn Battuta can support and one claim he cannot support alone?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.4, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-4"],
      },
    ],
  },
  vocabulary: [],
  connections: [
    {
      id: "c1",
      type: "Unit 1 bridge",
      title: "Mali’s foundations become a trade system",
      body: "Unit 1 introduces African states and their agricultural and political foundations. Topic 2.4 connects those foundations to camel caravans, gold, salt, taxation, urban growth, and Islamic scholarship.",
      transferQuestion:
        "What evidence would you use to test the relationship described in Mali’s foundations become a trade system?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-1-5",
          sectionId: "africa-mali",
          label: "Review Mali foundations",
        },
      ],
    },
    {
      id: "c2",
      type: "Within Unit 2",
      title: "Inland networks and maritime networks both use intermediaries",
      body: "Indian Ocean ports connect producers and sailors across water; Saharan caravan cities connect producers and travelers across desert. Comparing intermediaries helps explain why neither network was a simple two-ended exchange.",
      transferQuestion:
        "What evidence would you use to test the relationship described in Inland networks and maritime networks both use intermediaries?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-2-3",
          sectionId: "ports-products",
          label: "Compare inland and maritime exchange",
        },
      ],
    },
    {
      id: "c3",
      type: "Within Unit 2",
      title: "Trade can move faith without erasing local practice",
      body: "Topic 2.5 asks how Islam, Buddhism, and other traditions changed through connectivity. Mali demonstrates religious patronage and Islamic learning alongside continued local traditions and African political agency.",
      transferQuestion:
        "What evidence would you use to test the relationship described in Trade can move faith without erasing local practice?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-2-5",
          sectionId: "beliefs-adaptation",
          label: "Review pilgrimage and local traditions",
        },
      ],
    },
  ],
  sourceIds: ["ced", "ced-topic-2-4", "amsco-unit-2", "class-trans-saharan"],
};
