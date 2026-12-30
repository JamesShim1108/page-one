// Free-response practice in the AP Human Geography format (7 points for each question).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "A temple, a map, and a menu",
    headline: "Use two sources to explain how culture diffuses and changes.",
    kind: "Two stimuli",
    prompt:
      "The first table shows where followers of two religions live. The second describes restaurants of one company in four countries. (The religions, the company, and the data are made up for practice.)",
    blocks: [
      table(
        "Percent of each religion’s followers, by region",
        ["Region", "Religion X", "Religion Y"],
        [
          ["South Asia (hearth of both)", "9", "94"],
          ["East Asia", "38", "1"],
          ["Africa", "21", "1"],
          ["Europe", "17", "2"],
          ["The Americas", "15", "2"],
        ],
      ),
      table(
        "One restaurant company in four countries",
        ["Country", "On the menu", "Year of the first restaurant"],
        [
          ["United States", "Beef burgers", "1955"],
          ["Japan", "Shrimp burgers", "1971"],
          ["India", "Spiced potato burgers, and no beef", "1996"],
          ["Morocco", "Flatbread, and halal meat only", "1992"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the type of religion that Religion X most likely is.",
        points: [["Type", "Earn the point for a universalizing religion."]],
        answer: "Religion X is a universalizing religion.",
        review: ["3.7", "two-kinds", "Two types of religion"],
      },
      {
        id: "b",
        ask: "Describe the evidence in the first table that supports your answer in part (a).",
        points: [
          [
            "Evidence",
            "Earn the point for stating that its followers are spread over many regions and that few live in its hearth, with a number.",
          ],
        ],
        answer:
          "Its followers live in every region in the table, and only 9 percent of them live in South Asia, where it began. A religion that seeks converts spreads widely in this way.",
        review: ["3.7", "hearths", "Where they began, and how they traveled"],
      },
      {
        id: "c",
        ask: "Explain how Religion Y could have reached Europe and the Americas.",
        points: [
          [
            "Relocation",
            "Earn the point for explaining that members migrated and brought the religion with them (relocation diffusion), since it is probably ethnic and does not seek converts.",
          ],
        ],
        answer:
          "Religion Y is probably an ethnic religion, so it did not send missionaries. People from South Asia moved to Europe and the Americas for work and brought their faith with them. This is relocation diffusion.",
        review: ["3.4", "decide", "Which type is it?"],
      },
      {
        id: "d",
        ask: "Identify the type of diffusion shown by the menus in the second table.",
        points: [["Diffusion", "Earn the point for stimulus diffusion."]],
        answer: "The menus show stimulus diffusion.",
        review: ["3.4", "four-ways", "How things spread"],
      },
      {
        id: "e",
        ask: "Explain how the menu in India or Morocco reflects local culture.",
        points: [
          [
            "Local culture",
            "Earn the point for linking a menu item to a belief, such as that many Hindus do not eat beef, or that halal meat follows Muslim law.",
          ],
        ],
        answer:
          "Many people in India are Hindu, and for them the cow is sacred. Therefore, the company sells burgers made of spiced potato and omits beef.",
        review: ["3.8", "blends", "New things from old ones"],
      },
      {
        id: "f",
        ask: "Explain ONE way in which the spread of this company could lead to cultural convergence.",
        points: [
          [
            "Convergence",
            "Earn the point for a cause and an effect, such as that people in many countries begin to eat the same fast food in the same type of building, so that cities look and live more alike.",
          ],
        ],
        answer:
          "When the same restaurant, with the same sign and the same way of eating, opens in Tokyo, Mumbai, and Casablanca, young people in all three cities begin to share a habit. Their streets and their meals become more alike.",
        review: ["3.6", "two-results", "Two results"],
      },
      {
        id: "g",
        ask: "Explain ONE way in which people in a country might respond in order to keep their own culture distinct.",
        points: [
          [
            "Divergence",
            "Earn the point for a response with a link, such as laws that protect local food, festivals of traditional cooking, or teaching children local recipes.",
          ],
        ],
        answer:
          "A town might hold a yearly festival of traditional cooking and teach old recipes in its schools. Children would then learn dishes that the chain does not sell, and the local food culture would remain alive.",
        review: ["3.6", "two-results", "Two results"],
      },
    ],
    alternate:
      "In (c), you could add that rulers once moved workers from one part of an empire to another, as Britain did when it brought Indian workers to Trinidad.",
    errors: [
      "Calling Religion X “ethnic” because it began in one place. Every religion has a hearth.",
      "Omitting numbers in (b) when the table gives them.",
      "Writing “missionaries” in (c). An ethnic religion spreads mainly when its members move.",
      "Stating only “the menus are different” in (e). Link the food to a belief.",
    ],
  }),
  frq(3, 2, {
    title: "What a language leaves behind",
    headline: "Trace the effects of colonial rule on language and landscape.",
    kind: "No stimulus",
    prompt:
      "Many countries were once ruled as colonies. After independence, their languages, religions, and landscapes still show the effects of that time.",
    parts: [
      {
        id: "a",
        ask: "Define the term lingua franca.",
        points: [
          [
            "Definition",
            "Earn the point for a language that people with different first languages share.",
          ],
        ],
        answer:
          "A lingua franca is a language that people with different first languages use to speak with one another.",
        review: ["3.5", "new-languages", "When languages meet"],
      },
      {
        id: "b",
        ask: "Explain ONE reason that a country might keep a colonial language as its official language after independence.",
        points: [
          [
            "Reason",
            "Earn the point for a reason with a link, such as that it favors no local group, or that schools, laws, and trade already use it.",
          ],
        ],
        answer:
          "The country may have dozens of local languages. Choosing one of them could anger the speakers of the others. The colonial language is foreign to everyone, so it does not seem to favor one group.",
        review: ["3.5", "three-forces", "Three forces"],
      },
      {
        id: "c",
        ask: "Describe the difference between a pidgin and a creole.",
        points: [
          [
            "Difference",
            "Earn the point for stating that a pidgin is a simple mix that is nobody’s first language, and a creole is a mix that people grow up speaking.",
          ],
        ],
        answer:
          "A pidgin is a simple mix of languages that people use for trade, and nobody grows up with it. A creole is a mixed language that has become the first language of a community.",
        review: ["3.5", "new-languages", "When languages meet"],
      },
      {
        id: "d",
        ask: "Describe ONE feature of the cultural landscape in a former colony that shows the influence of the colonial power.",
        points: [
          [
            "Landscape",
            "Earn the point for a feature that can be seen, such as a cathedral on a central plaza, place names, or the plan of the streets.",
          ],
        ],
        answer:
          "In many cities of Latin America, a Catholic cathedral stands on a central plaza, and streets run out from it in a grid. The Spanish built towns on this plan.",
        review: ["3.2", "layers", "One place, many layers"],
      },
      {
        id: "e",
        ask: "Explain how syncretism can result from colonial rule.",
        points: [
          [
            "Syncretism",
            "Earn the point for explaining that two cultures that were brought together blended into something new, with an example or a clear process.",
          ],
        ],
        answer:
          "Colonizers brought their religion to people who already had one of their own. In Mexico, people joined Catholic feasts with older ways of honoring the dead, and Day of the Dead came from this blend.",
        review: ["3.8", "blends", "New things from old ones"],
      },
      {
        id: "f",
        ask: "Explain how forced assimilation can cause the loss of a language.",
        points: [
          [
            "Loss of a language",
            "Earn the point for the chain: children are kept from using the language, so they do not learn it well or teach it to their own children.",
          ],
        ],
        answer:
          "In boarding schools, Indigenous children were punished for speaking their languages. Many grew up without them and could not teach them to their own children. After two generations, few speakers were left.",
        review: ["3.8", "chosen-or-forced", "Chosen or forced?"],
      },
      {
        id: "g",
        ask: "Explain ONE way in which modern technology can help to save a language that is in danger.",
        points: [
          [
            "Technology",
            "Earn the point for a technology with a link to new speakers, such as apps or recordings that let children or people who live far away learn it.",
          ],
        ],
        answer:
          "Older speakers can record stories and lessons and put them online. Children in other cities, who have no speakers near them, can then learn the language at home.",
        review: ["3.6", "languages", "The case of language"],
      },
    ],
    alternate:
      "In (d), place names work well as well. Towns called San José or Santa Fe show that Spanish-speaking Catholics named them.",
    errors: [
      "Defining a lingua franca as “the official language.” The two can be the same, but the terms mean different things.",
      "Describing something in (d) that cannot be seen, such as a law.",
      "Confusing syncretism and assimilation. In syncretism, both cultures are still there in the new form.",
      "Writing only “the internet” in (g). Explain who uses it and how it makes new speakers.",
    ],
  }),
];
