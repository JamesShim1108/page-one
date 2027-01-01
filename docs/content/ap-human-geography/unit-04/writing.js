// Free-response practice in the AP Human Geography format (7 points for each question).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "A country under strain",
    headline: "Use a table to evaluate whether a state is likely to remain unified.",
    kind: "One stimulus",
    prompt:
      "The table describes the four regions of a country called Marat. The government in the capital, in the Center, is considering whether to give the regions more power. (The country and the data are made up for practice.)",
    blocks: [
      table(
        "The four regions of Marat",
        [
          "Region",
          "Share of the population",
          "Main language",
          "Income (national average = 100)",
          "Vote for regional parties",
        ],
        [
          ["Center", "48%", "Marati", "112", "4%"],
          ["North", "24%", "Marati", "96", "9%"],
          ["Islands", "6%", "Marati", "71", "22%"],
          ["East", "22%", "Orsi", "124", "51%"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Define the term multinational state.",
        points: [
          [
            "Definition",
            "Earn the point for stating that it is a state with more than one nation inside its borders.",
          ],
        ],
        answer:
          "A multinational state is one sovereign state that contains two or more nations.",
        review: ["4.1", "combinations", "How they fit together"],
      },
      {
        id: "b",
        ask: "Identify the region in the table where demands for self-rule are likely to be strongest.",
        points: [["Region", "Earn the point for the East."]],
        answer: "The East.",
        review: ["4.8", "factors", "What pulls a region away"],
      },
      {
        id: "c",
        ask: "Describe TWO pieces of evidence in the table that support your answer in part (b).",
        points: [
          [
            "Evidence",
            "Earn the point for two correct pieces of evidence, such as its own language, its high income, or the 51 percent vote for regional parties.",
          ],
        ],
        answer:
          "The East is the only region where the main language is Orsi. Also, 51 percent of its voters chose regional parties, compared with 4 percent in the Center.",
        review: ["4.8", "factors", "What pulls a region away"],
      },
      {
        id: "d",
        ask: "Explain how physical geography could lead to demands for more power in the Islands.",
        points: [
          [
            "Physical geography",
            "Earn the point for linking distance or water to weak contact with the center and a feeling of being ignored.",
          ],
        ],
        answer:
          "The Islands are separated from the capital by the sea. Travel and services cost more, and the government may seem far away, so people there may think that they could run their own affairs better.",
        review: ["4.8", "factors", "What pulls a region away"],
      },
      {
        id: "e",
        ask: "Explain how changing from a unitary to a federal system could help to keep Marat together.",
        points: [
          [
            "Federal system",
            "Earn the point for explaining that regions could make decisions that fit them, such as on language in schools, and would have less reason to leave.",
          ],
        ],
        answer:
          "In a federal system, the East could run its own schools in Orsi and control some of its taxes, and the constitution would protect these powers. People there might then feel that they did not need independence.",
        review: ["4.7", "choosing", "Why choose one or the other?"],
      },
      {
        id: "f",
        ask: "Explain ONE way in which the same change could weaken the state.",
        points: [
          [
            "Risk",
            "Earn the point for a risk with a link, such as that regional governments give separatist leaders a platform, or that rich regions may keep their taxes, so that poor regions fall behind.",
          ],
        ],
        answer:
          "A parliament in the East would give separatist leaders offices, money, and attention. They could use them to organize a vote on independence.",
        review: ["4.8", "define", "Terms that sound alike"],
      },
      {
        id: "g",
        ask: "Explain how ONE centripetal force, other than a change in the system of government, could unite the people of Marat.",
        points: [
          [
            "Centripetal force",
            "Earn the point for a force with its effect, such as a railway to the Islands and the East, a national team, or a shared holiday.",
          ],
        ],
        answer:
          "A fast railway and cheap ferries could link all four regions. People would trade, study, and marry across regions, and they would see that the state serves them.",
        review: ["4.10", "together", "When it does"],
      },
    ],
    alternate:
      "In (g), any force works if you say how it brings people together. A law that makes both languages official could also earn the point.",
    errors: [
      "Using nation and state as if they were synonymous in (a).",
      "Choosing the Islands in (b) because they are the poorest. The vote and the language point to the East.",
      "Giving only one piece of evidence in (c).",
      "Stating in (e) that federal states are “more democratic.” Explain what regions could decide.",
    ],
  }),
  frq(4, 2, {
    title: "Lines on land and at sea",
    headline: "Explain how boundaries are made, used, and disputed.",
    kind: "No stimulus",
    prompt:
      "Boundaries set the limits of sovereignty. They also shape trade, identity, and conflict.",
    parts: [
      {
        id: "a",
        ask: "Define the term superimposed boundary.",
        points: [
          [
            "Definition",
            "Earn the point for stating that it is placed by an outside power on people who already live there, without regard to their cultures.",
          ],
        ],
        answer:
          "It is a boundary that an outside power draws across an area where people already live, without regard to their cultures.",
        review: ["4.4", "imposed", "Forced, straight, and forgotten"],
      },
      {
        id: "b",
        ask: "Describe the difference between delimiting and demarcating a boundary.",
        points: [
          [
            "Difference",
            "Earn the point for stating that delimiting is drawing it on a map and demarcating is marking it on the ground.",
          ],
        ],
        answer:
          "To delimit a boundary is to draw it on a map. To demarcate it is to mark it on the ground, for example with posts or a wall.",
        review: ["4.5", "steps", "From words to walls"],
      },
      {
        id: "c",
        ask: "Explain how superimposed boundaries have led to conflict within ONE state or region.",
        points: [
          [
            "Conflict",
            "Earn the point for a named place and a link from the boundary to the conflict.",
          ],
        ],
        answer:
          "In Sudan, colonial rule joined a mostly Arab and Muslim north and a south with many other groups in one territory. After independence, they fought for control of one government, and the south left in 2011.",
        review: ["4.2", "empires", "Lines drawn from far away"],
      },
      {
        id: "d",
        ask: "Describe the rights of a coastal state in its exclusive economic zone.",
        points: [
          [
            "EEZ",
            "Earn the point for stating that it controls the resources, such as fish and oil, up to 200 nautical miles from its coast.",
          ],
        ],
        answer:
          "A state controls the fishing, oil, gas, and other resources up to 200 nautical miles from its coast, but foreign ships may still sail through.",
        review: ["4.5", "sea", "Who owns the sea?"],
      },
      {
        id: "e",
        ask: "Explain why states compete to control very small islands.",
        points: [
          [
            "Islands",
            "Earn the point for linking an island to the sea around it and its resources, or to control of shipping lanes or military bases.",
          ],
        ],
        answer:
          "An island can give a state the right to the sea around it, with its fish and gas. This makes a rock with no people worth a great deal.",
        review: ["4.5", "sea", "Who owns the sea?"],
      },
      {
        id: "f",
        ask: "Explain how control of a choke point can give a state political power.",
        points: [
          [
            "Choke point",
            "Earn the point for explaining that much trade has to pass through it, so a state could slow, tax, or block it and influence others.",
          ],
        ],
        answer:
          "Many ships have to pass through a strait because there is no short way around it. A state that controls it could threaten to close it, so countries that depend on that trade would want to stay on good terms with it.",
        review: ["4.3", "squeezed", "Straits and shatterbelts"],
      },
      {
        id: "g",
        ask: "Explain ONE way in which a supranational organization can change how a boundary functions.",
        points: [
          [
            "Changed function",
            "Earn the point for a named or clear change, such as that members remove checks, so that people and goods cross freely.",
          ],
        ],
        answer:
          "Many members of the European Union have stopped checking passports at the borders between them. The lines are still there, but workers and goods cross them as if they were lines between towns.",
        review: ["4.9", "up", "Up, to groups of states"],
      },
    ],
    alternate:
      "In (c), you could write about Kashmir, Nigeria, or the Somali people, who were divided among several colonies.",
    errors: [
      "Stating in (d) that the state is sovereign for 200 nautical miles. It is sovereign for 12.",
      "Confusing delimit and demarcate. To demarcate is to mark the ground.",
      "Naming a conflict in (c) without stating what the boundary had to do with it.",
      "Writing “it is good for trade” in (f). Explain who depends on the passage and what they fear.",
    ],
  }),
];
