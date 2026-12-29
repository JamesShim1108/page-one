import { routeMap } from "../../../../maps/index.js";

export const lesson = {
  schemaVersion: 1,
  id: "world-2-1",
  unitId: "world-2",
  code: "2.1",
  title: "The Silk Roads",
  period: "c. 1200–1450",
  status: "ready",
  summary:
    "How demand, political stability, and commercial tools expanded connected overland exchange after 1200.",
  courseId: "world",
  order: 1,
  minutes: 11,
  learningGoals: [
    "Explain why exchange on the Silk Roads grew after 1200.",
    "Connect caravanserai, credit, and money economies to the volume and range of trade.",
    "Explain why trading cities such as Kashgar and Samarkand grew at useful points in the network.",
  ],
  bigIdea:
    "The Silk Roads were a connected set of routes whose growth depended on demand, safer movement, and institutions that reduced the risks of long-distance exchange.",
  context:
    "Long-distance exchange existed before 1200. After the decline of some classical empires, later states, merchants, and technologies helped revive and enlarge older routes across Central Asia and beyond.",
  sections: [
    {
      id: "network-geography",
      title: "A network, not one road",
      conceptTitle: "A network, not one road",
      lenses: ["In", "E"],
      blocks: [
        routeMap({
          title: "The Silk Roads, c. 1200",
          caption:
            "Main overland routes and stops. Routes are approximate and changed over time. Coastlines: Natural Earth, public domain.",
          alt: "Map of Asia and the eastern Mediterranean with overland routes from Chang’an to Constantinople.",
          view: [20, 12, 128, 56],
          routes: [
            {
              label: "Northern route around the Taklamakan Desert",
              points: [
                [108.9, 34.3],
                [103.8, 36.1],
                [94.7, 40.1],
                [87, 42.6],
                [76, 39.5],
                [67, 39.7],
                [58, 37],
                [51.4, 35.7],
                [44.4, 33.3],
                [37.2, 36.2],
                [29, 41],
              ],
            },
            {
              label: "Southern route around the Taklamakan Desert",
              points: [
                [94.7, 40.1],
                [88, 38.6],
                [80, 37.1],
                [76, 39.5],
              ],
            },
          ],
          places: [
            {
              name: "Chang’an",
              at: [108.9, 34.3],
              side: "below",
              clue: "This Chinese city, now called Xi’an, stood at the eastern end of the overland routes.",
            },
            {
              name: "Dunhuang",
              at: [94.7, 40.1],
              clue: "At this oasis on the edge of a great desert, the road split into northern and southern branches.",
            },
            {
              name: "Kashgar",
              at: [76, 39.5],
              clue: "The desert branches met again at this oasis, below the high Pamir Mountains.",
            },
            {
              name: "Samarkand",
              at: [67, 39.7],
              side: "below",
              clue: "This Central Asian city grew rich where caravans from China, India, and Persia met.",
            },
            {
              name: "Baghdad",
              at: [44.4, 33.3],
              side: "below",
              clue: "This Abbasid capital was a center of trade and learning until the Mongols sacked it in 1258.",
            },
            {
              name: "Constantinople",
              at: [29, 41],
              clue: "Goods reached the Mediterranean through this Byzantine capital between two seas.",
            },
          ],
        }),
        {
          type: "paragraph",
          text: "The name Silk Roads describes linked routes across deserts, mountain passes, river valleys, and cities. A shipment could change hands many times; few merchants traveled the entire distance between East Asia and the Mediterranean. This relay pattern allowed local specialists to operate within a wider network.",
        },
        {
          type: "paragraph",
          text: "Oases and river valleys mattered because they supplied water, food, animals, workshops, and information. Kashgar stood near routes between the Taklamakan region, Central Asia, and South Asia. Samarkand connected Central Asian routes and became a place where merchants, artisans, and scholars met.",
        },
        {
          type: "paragraph",
          text: "The geography created limits as well as opportunities. A route could expand only when people could organize security, supplies, and reliable exchanges across difficult terrain. A map of routes therefore shows relationships among places, not a single line that moved every product directly from producer to consumer.",
        },
      ],
      takeaway:
        "The Silk Roads were a chain of connected regional routes supported by useful nodes and environmental knowledge.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-1", "class-tang-song-mongols"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 1 pages",
        },
        {
          sourceId: "ced-topic-2-1",
          locator: "Official CED Topic 1",
        },
      ],
    },
    {
      id: "trade-growth",
      title: "Why exchange grew after 1200",
      conceptTitle: "Why exchange grew after 1200",
      lenses: ["E", "P"],
      blocks: [
        {
          type: "paragraph",
          text: "Demand for luxury goods increased among wealthy consumers in Afro-Eurasia. Chinese silk and porcelain, Persian and Indian textiles, spices, horses, and precious materials moved through overlapping markets. Demand encouraged producers and merchants to expand output, but it did not make every region produce the same things.",
        },
        {
          type: "paragraph",
          text: "Political conditions also mattered. States and empires could protect roads, police bandits, tax commerce, and keep markets open. The Mongol Empire later unified large portions of Eurasia under related authorities, but the Silk Roads did not begin with the Mongols and did not disappear when Mongol political control weakened.",
        },
        {
          type: "paragraph",
          text: "Transportation and commercial practices lowered some risks. Caravans traveled together, camel saddles carried useful loads, and caravanserai offered places to rest people and animals. Each innovation changed the practical cost of travel, helping existing demand become a larger volume of exchange.",
        },
      ],
      takeaway:
        "Growth came from interacting causes: demand, production, political protection, transport, and commercial institutions.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-1", "class-tang-song-mongols"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 1 pages",
        },
        {
          sourceId: "ced-topic-2-1",
          locator: "Official CED Topic 1",
        },
      ],
    },
    {
      id: "commercial-practices",
      title: "Making exchange easier to manage",
      conceptTitle: "Making exchange easier to manage",
      lenses: ["E", "T"],
      blocks: [
        {
          type: "paragraph",
          text: "Caravanserai were roadside inns where travelers could rest, water animals, store goods, and meet other merchants. They did not remove every danger, but a chain of dependable stopping places made overland travel more practical. Their value came from supporting repeated movement, not from being markets for every good.",
        },
        {
          type: "paragraph",
          text: "Credit reduced the need to carry bulky or vulnerable coin over long distances. Chinese flying cash allowed a merchant to deposit value in one place and withdraw it elsewhere. Bills of exchange later served a related purpose in other commercial settings: a document could promise payment at a stated time or location.",
        },
        {
          type: "paragraph",
          text: "Paper money, credit, and banking were related but not identical. Currency is used to pay; credit is a promise or arrangement that moves payment through time or space. Together, these practices made more transactions possible, especially when merchants trusted institutions and partners.",
        },
      ],
      takeaway:
        "Commercial tools expanded trade by reducing carrying costs, timing problems, and some risks of payment.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-1", "class-tang-song-mongols"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 1 pages",
        },
        {
          sourceId: "ced-topic-2-1",
          locator: "Official CED Topic 1",
        },
      ],
    },
    {
      id: "cities-production",
      title: "Cities and production at the nodes",
      conceptTitle: "Cities and production at the nodes",
      lenses: ["E", "S"],
      blocks: [
        {
          type: "paragraph",
          text: "Trading cities grew where routes crossed, water was available, and rulers or local elites could support markets. Kashgar and Samarkand supplied food, water, crafts, lodging, and information. Their importance came from services as well as from the goods produced nearby.",
        },
        {
          type: "paragraph",
          text: "Demand encouraged Chinese, Persian, and Indian artisans to increase production of textiles and porcelain. China also expanded iron and steel manufacture. These were not modern factories: production still relied on households, workshops, specialized labor, and state or private organization.",
        },
        {
          type: "paragraph",
          text: "Urban growth connected economic and cultural change. A city that attracted merchants could also attract scholars, religious communities, translators, and artisans. The same network that moved goods created places where ideas and people met.",
        },
      ],
      takeaway:
        "Trading cities were the network’s service nodes, and rising demand encouraged specialized production around them.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-1", "class-tang-song-mongols"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 1 pages",
        },
        {
          sourceId: "ced-topic-2-1",
          locator: "Official CED Topic 1",
        },
      ],
    },
    {
      id: "exchange-limits",
      title: "What the network did not guarantee",
      conceptTitle: "What the network did not guarantee",
      lenses: ["E", "In"],
      blocks: [
        {
          type: "paragraph",
          text: "The Silk Roads moved valuable goods and ideas, but travel remained expensive, slow, and vulnerable to war, weather, disease, and political change. Luxury goods were especially suited to overland exchange because their value justified transport costs. Heavy, cheap goods were less likely to travel the full route.",
        },
        {
          type: "paragraph",
          text: "Merchants often depended on intermediaries who knew local languages, laws, prices, and routes. This made the network more resilient, but it also meant that information and profits were unevenly distributed. A connected system could still contain unequal power and exploitation.",
        },
        {
          type: "paragraph",
          text: "Connectivity also moved unintended consequences. Travelers and animals carried pathogens, and political or military expansion could increase contact. The later environmental and cultural effects of exchange should be traced to particular mechanisms rather than treated as automatic results of every trade journey.",
        },
      ],
      takeaway:
        "Networks increase contact while preserving unequal access, local variation, and serious risks.",
      sourceIds: ["amsco-unit-2", "ced-topic-2-1", "class-tang-song-mongols"],
      sourceLocators: [
        {
          sourceId: "amsco-unit-2",
          locator: "Supplied AMSCO Unit 2 Topic 1 pages",
        },
        {
          sourceId: "ced-topic-2-1",
          locator: "Official CED Topic 1",
        },
      ],
    },
  ],
  readingGuide: {
    objectives: "A",
    readingLabel:
      "AMSCO Unit 2, Topic 2.1; use the supplied class reading alongside these original notes",
    lenses: ["In", "S", "P", "E", "T"],
    prompts: [
      {
        id: "world-2-1-reading-01",
        prompt:
          "Trace the sequence from demand for luxury goods to the growth of a city on the Silk Roads.",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.1, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-1"],
      },
      {
        id: "world-2-1-reading-02",
        prompt:
          "Why is a caravanserai a commercial institution rather than simply a place to sleep?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.1, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-1"],
      },
      {
        id: "world-2-1-reading-03",
        prompt: "Compare credit with currency. What problem does each solve?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.1, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-1"],
      },
      {
        id: "world-2-1-reading-04",
        prompt:
          "Give one reason the phrase “one road from China to Europe” is misleading.",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.1, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-1"],
      },
      {
        id: "world-2-1-reading-05",
        prompt:
          "How could a network increase cultural contact while leaving power unequal?",
        model:
          "A strong response should explain the mechanism in the prompt, name a supported example from Topic 2.1, and qualify the claim where the evidence varies.",
        feedback:
          "Name the process, connect it to a concrete place or group, and explain why the evidence supports the claim.",
        sourceIds: ["ced", "ced-topic-2-1"],
      },
    ],
  },
  vocabulary: [],
  connections: [
    {
      id: "c1",
      type: "Unit 1 bridge",
      title: "Song commercialization and export production",
      body: "Unit 1 explains how Song agricultural and manufacturing growth created goods and markets. Topic 2.1 extends that idea: production mattered internationally when transport, demand, and commercial institutions connected it to distant buyers.",
      transferQuestion:
        "What evidence would you use to test the relationship described in Song commercialization and export production?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-1-1",
          sectionId: "economy",
          label: "Review Song commercialization",
        },
      ],
    },
    {
      id: "c2",
      type: "Within Unit 2",
      title: "Political security changes economic possibility",
      body: "The Mongol Empire in Topic 2.2 did not invent the Silk Roads, but its control over large areas could reduce some barriers to travel. Compare the political condition with the commercial tools in this lesson: both change the risks merchants calculate.",
      transferQuestion:
        "What evidence would you use to test the relationship described in Political security changes economic possibility?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-2-2",
          sectionId: "trade-communication",
          label: "Review Mongol exchange conditions",
        },
      ],
    },
    {
      id: "c3",
      type: "Comparison",
      title: "Land routes favor valuable, portable goods",
      body: "Topic 2.7 asks why goods and technologies differed among networks. The Silk Roads’ deserts and passes made high-value, lower-bulk goods especially practical, while maritime routes could carry different cargoes at larger scale.",
      transferQuestion:
        "What evidence would you use to test the relationship described in Land routes favor valuable, portable goods?",
      feedback:
        "A strong transfer answer names a concrete example, identifies both sides of the relationship, and explains the mechanism rather than repeating the title.",
      links: [
        {
          topicId: "world-2-7",
          sectionId: "route-differences",
          label: "Compare transport constraints",
        },
      ],
    },
  ],
  sourceIds: [
    "ced",
    "ced-topic-2-1",
    "amsco-unit-2",
    "amsco-unit-1",
    "class-tang-song-mongols",
  ],
};
