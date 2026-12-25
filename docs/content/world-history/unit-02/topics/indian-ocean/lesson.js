import { routeMap } from "../../../../maps/index.js";

export const lesson = {
  schemaVersion: 1,
  id: "world-2-3",
  unitId: "world-2",
  code: "2.3",
  title: "Exchange in the Indian Ocean",
  period: "c. 1200–1450",
  status: "ready",
  summary:
    "How monsoon knowledge, maritime technology, port cities, and diasporas connected East Africa, Asia, and the Middle East.",
  courseId: "world",
  order: 3,
  minutes: 12,
  learningGoals: [
    "Explain how environmental knowledge and maritime technology expanded Indian Ocean exchange.",
    "Explain how trade supported states, ports, and diasporic communities.",
    "Analyze cultural exchange as a two-way process shaped by merchants and local societies.",
  ],
  bigIdea:
    "Indian Ocean exchange grew because sailors combined environmental knowledge with technology, while port states and diasporic communities turned seasonal contact into durable networks.",
  context:
    "Indian Ocean sailors and merchants had traded for centuries before 1200. In the postclassical period, established routes intensified as states, ports, technologies, and demand linked coastal regions from East Africa to East Asia.",
  sections: [
    {
      id: "monsoon-navigation",
      title: "Reading the ocean’s seasons",
      conceptTitle: "Reading the ocean’s seasons",
      lenses: ["In", "T"],
      blocks: [
        routeMap({
          title: "The Indian Ocean network, c. 1200–1450",
          caption:
            "Major ports and the sea routes that joined them. Routes are approximate. Coastlines: Natural Earth, public domain.",
          alt: "Map of the Indian Ocean with sea routes linking East Africa, Arabia, India, Southeast Asia, and China.",
          view: [30, -16, 126, 36],
          routes: [
            {
              label: "East Africa to Arabia and India",
              sea: true,
              points: [
                [39.5, -9],
                [43, -1],
                [52, 9],
                [60, 15],
                [72, 20.5],
                [72.6, 22.3],
              ],
            },
            {
              label: "Red Sea and Gulf to India",
              sea: true,
              points: [
                [45, 12.8],
                [54, 14],
                [65, 12],
                [75.8, 11.3],
              ],
            },
            {
              label: "Persian Gulf to India",
              sea: true,
              points: [
                [56.5, 27.1],
                [62, 23],
                [70, 17],
                [75.8, 11.3],
              ],
            },
            {
              label: "India to China",
              sea: true,
              points: [
                [75.8, 11.3],
                [78, 6],
                [88, 5.6],
                [96, 5.5],
                [102.3, 2.2],
                [105, 3],
                [110, 11],
                [115, 20],
                [118.6, 24.9],
              ],
            },
          ],
          places: [
            {
              name: "Kilwa",
              at: [39.5, -9],
              clue: "This Swahili city-state grew rich by selling gold and ivory from inland Africa.",
            },
            {
              name: "Aden",
              at: [45, 12.8],
              side: "left",
              clue: "Ships stopped at this port near the mouth of the Red Sea, the way to Egypt and the Mediterranean.",
            },
            {
              name: "Hormuz",
              at: [56.5, 27.1],
              side: "left",
              clue: "This port guarded the entrance to the Persian Gulf.",
            },
            {
              name: "Cambay",
              at: [72.6, 22.3],
              clue: "Merchants came to this port in Gujarat for cotton cloth.",
            },
            {
              name: "Calicut",
              at: [75.8, 11.3],
              clue: "This port on India’s southwest coast was known for pepper.",
            },
            {
              name: "Malacca",
              at: [102.3, 2.2],
              side: "below",
              clue: "From about 1400, this city controlled the narrow strait between the Indian Ocean and the South China Sea.",
            },
            {
              name: "Quanzhou",
              at: [118.6, 24.9],
              side: "left",
              clue: "This Chinese port shipped porcelain and silk and was home to many Muslim merchants.",
            },
          ],
        }),
        {
          type: "paragraph",
          text: "Monsoon winds reverse direction seasonally in much of the Indian Ocean. Sailors who understood these patterns could plan departures and returns rather than treat wind as random. Some merchants waited in port for favorable conditions, making port cities places of extended contact.",
        },
        {
          type: "paragraph",
          text: "Dhows, lateen sails, stern rudders, larger ships, and the magnetic compass supported navigation. The astrolabe helped navigators estimate latitude. These technologies did not work alone: experienced pilots combined instruments with local knowledge of winds, stars, currents, and coastlines.",
        },
        {
          type: "paragraph",
          text: "Environmental knowledge shaped the route itself. A seasonal system could make a particular port or strait valuable because ships needed to wait, resupply, repair, and exchange cargo. Geography therefore influenced both commerce and community formation.",
        },
      ],
      takeaway:
        "The Indian Ocean was navigable through learned seasonal patterns combined with maritime technology.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-3", "class-indian-ocean"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 3 pages",
        },
        {
          sourceId: "ced-topic-2-3",
          locator: "Official CED Topic 3",
        },
      ],
    },
    {
      id: "ports-products",
      title: "Specialized goods and port markets",
      conceptTitle: "Specialized goods and port markets",
      lenses: ["E"],
      blocks: [
        {
          type: "paragraph",
          text: "Different regions supplied different goods. East African ports participated in exchanges involving gold, ivory, animal products, and enslaved people; India was known for cotton textiles, pepper, steel, and craft production; Southeast Asian islands supplied spices; China exported silk and porcelain; Southwest Asian merchants connected many markets.",
        },
        {
          type: "paragraph",
          text: "Ports such as Calicut, Hormuz, Malacca, Kilwa, and Mombasa gained importance because they linked routes and offered services. A port’s influence depended on its harbor, location, political arrangements, merchants, and relationships with inland producers.",
        },
        {
          type: "paragraph",
          text: "Trade did not mean that each region only produced one good or that every merchant was from the place where a good originated. Intermediaries, brokers, sailors, and local authorities shaped how goods reached consumers.",
        },
      ],
      takeaway:
        "Specialization encouraged exchange, while ports and intermediaries connected production to broader markets.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-3", "class-indian-ocean"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 3 pages",
        },
        {
          sourceId: "ced-topic-2-3",
          locator: "Official CED Topic 3",
        },
      ],
    },
    {
      id: "diaspora-communities",
      title: "Communities across the water",
      conceptTitle: "Communities across the water",
      lenses: ["S", "C"],
      blocks: [
        {
          type: "paragraph",
          text: "Merchants sometimes settled in foreign ports because seasonal winds kept them there for months or because trade made residence profitable. Arab and Persian communities developed along the East African coast; Chinese merchant communities appeared in Southeast Asia; Malay communities participated widely across the basin.",
        },
        {
          type: "paragraph",
          text: "Diasporic communities created trust networks, language connections, religious institutions, and family relationships. Intermarriage often connected merchants to local societies. New communities influenced local customs, while local languages, foods, architecture, and practices shaped the settlers.",
        },
        {
          type: "paragraph",
          text: "Islam spread in several coastal regions through merchants, intermarriage, political patronage, and teachers. Conversion was uneven, and cultural exchange was not the same as complete replacement of existing traditions.",
        },
      ],
      takeaway:
        "Diasporas made seasonal trade socially durable and produced two-way cultural change.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-3", "class-indian-ocean"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 3 pages",
        },
        {
          sourceId: "ced-topic-2-3",
          locator: "Official CED Topic 3",
        },
      ],
    },
    {
      id: "states-revenue",
      title: "Trade could build states",
      conceptTitle: "Trade could build states",
      lenses: ["P", "E"],
      blocks: [
        {
          type: "paragraph",
          text: "Rulers sought revenue from customs, port fees, and control of strategic passages. Malacca grew powerful partly because it could tax ships using the Strait of Malacca and protect traffic with naval forces. Gujarat and Swahili city-states also benefited from commercial geography.",
        },
        {
          type: "paragraph",
          text: "Trade-based states did not all look alike. Some were city-states, some were regional kingdoms, and some controlled only a port and its hinterland. A shared ocean connected them without creating one Indian Ocean empire.",
        },
        {
          type: "paragraph",
          text: "State support could protect trade, but political conflict could redirect routes. Merchants changed ports when fees, piracy, warfare, or rulers made a route less attractive. Economic networks responded to political choices.",
        },
      ],
      takeaway:
        "Trade revenue encouraged rulers to protect ports and passages, but power remained regional and changeable.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-3", "class-indian-ocean"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 3 pages",
        },
        {
          sourceId: "ced-topic-2-3",
          locator: "Official CED Topic 3",
        },
      ],
    },
    {
      id: "zheng-he",
      title: "Ming voyages and state power",
      conceptTitle: "Ming voyages and state power",
      lenses: ["P", "T"],
      blocks: [
        {
          type: "paragraph",
          text: "Between 1405 and 1433, Ming admiral Zheng He led several large expeditions across the Indian Ocean. The voyages displayed Ming power, exchanged gifts, sought recognition and tribute, and expanded knowledge of maritime regions. They operated within older networks rather than creating the ocean trade from nothing.",
        },
        {
          type: "paragraph",
          text: "The voyages connected court diplomacy to commercial and cultural contact. They could bring prestige and foreign products to the Ming court, while the fleet’s size demonstrated state capacity. Later rulers reduced this expensive program; the decision did not erase existing private and regional exchange.",
        },
        {
          type: "paragraph",
          text: "When using Zheng He as evidence, specify the claim. The voyages show state-sponsored maritime diplomacy and interregional contact; they do not prove that China controlled every port or that all ocean trade depended on the Ming fleet.",
        },
      ],
      takeaway:
        "Zheng He demonstrates how a state could use an existing trade network for diplomacy without owning the entire network.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-3", "class-indian-ocean"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 3 pages",
        },
        {
          sourceId: "ced-topic-2-3",
          locator: "Official CED Topic 3",
        },
      ],
    },
  ],
  readingGuide: {
    objectives: "E, F, G",
    readingLabel:
      "AMSCO Unit 2, Topic 2.3; use the supplied class reading alongside these original notes",
    lenses: ["In", "S", "P", "E", "C", "T"],
    prompts: [
      {
        id: "world-2-3-reading-01",
        prompt: "Why did sailors sometimes stay in ports for months?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.3, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-3"],
      },
      {
        id: "world-2-3-reading-02",
        prompt: "Explain one way a port’s geography could become political power.",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.3, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-3"],
      },
      {
        id: "world-2-3-reading-03",
        prompt:
          "How did diasporic communities change both the merchants and the places where they settled?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.3, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-3"],
      },
      {
        id: "world-2-3-reading-04",
        prompt:
          "Compare a state’s role in Malacca with a merchant community’s role in a port.",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.3, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-3"],
      },
      {
        id: "world-2-3-reading-05",
        prompt: "What can Zheng He’s voyages prove, and what can they not prove?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.3, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-3"],
      },
    ],
  },
  vocabulary: [],
  connections: [
    {
      id: "c1",
      type: "Unit 1 bridge",
      title: "South and Southeast Asian states shaped maritime exchange",
      body: "Unit 1 introduces regional states and religious diversity in South and Southeast Asia. Topic 2.3 adds the economic mechanism: ports, specialized production, monsoon timing, and customs revenue linked those societies to a wider ocean.",
      transferQuestion:
        "What evidence would you use to test the relationship described in South and Southeast Asian states shaped maritime exchange?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-1-3",
          sectionId: "asia-sea",
          label: "Review South and Southeast Asian sea routes",
        },
      ],
    },
    {
      id: "c2",
      type: "Within Unit 2",
      title: "Maritime and desert routes solve different problems",
      body: "Topic 2.4 shows how camel caravans and oases supported desert movement. Indian Ocean sailors instead relied on seasonal winds, ports, and ships. Both networks depended on environmental knowledge, but the knowledge was different.",
      transferQuestion:
        "What evidence would you use to test the relationship described in Maritime and desert routes solve different problems?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-2-4",
          sectionId: "desert-logistics",
          label: "Compare environmental constraints",
        },
      ],
    },
    {
      id: "c3",
      type: "Within Unit 2",
      title: "Diaspora makes culture local and mobile at once",
      body: "Topic 2.5 studies diffusion. Indian Ocean diasporas show why diffusion was not a one-way export: merchants brought traditions and also adopted local languages, family ties, foodways, and artistic forms.",
      transferQuestion:
        "What evidence would you use to test the relationship described in Diaspora makes culture local and mobile at once?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-2-5",
          sectionId: "diffusion-not-uniformity",
          label: "Review diaspora and adaptation",
        },
      ],
    },
  ],
  sourceIds: ["ced", "ced-topic-2-3", "amsco-unit-2", "class-indian-ocean"],
};
