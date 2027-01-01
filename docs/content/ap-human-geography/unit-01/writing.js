// Free-response practice in the AP Human Geography format (7 points for each question).
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "One country, two stories",
    headline: "Interpret data at three scales, and explain what each one conceals.",
    kind: "One stimulus",
    prompt:
      "The table shows the share of adults who can read in one country. The government uses these data to decide where to build schools. (The country and the data are made up for practice.)",
    blocks: [
      table(
        "Adults who can read, by place",
        ["Place", "Percent of adults"],
        [
          ["Whole country", "84"],
          ["Eastern region", "93"],
          ["Western region", "71"],
          ["Western region: main port city", "92"],
          ["Western region: mountain villages", "52"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Identify the place in the table with the lowest share of adults who can read.",
        points: [
          [
            "Lowest value",
            "Earn the point for the mountain villages in the western region.",
          ],
        ],
        answer: "The mountain villages of the western region have the lowest share, 52%.",
        review: ["1.6", "what-changes", "What a different scale shows"],
      },
      {
        id: "b",
        ask: "Define the term scale of analysis.",
        points: [
          [
            "Definition",
            "Earn the point for the level at which data are grouped or studied, such as local, regional, national, or global.",
          ],
        ],
        answer:
          "Scale of analysis is the level at which data are grouped and studied, such as local, regional, national, or global.",
        review: ["1.6", "four-scales", "Four scales"],
      },
      {
        id: "c",
        ask: "Explain how the data for the western region as a whole could mislead a planner.",
        points: [
          [
            "Hidden variation",
            "Earn the point for explaining that the 71% average hides the difference between the port city (92%) and the mountain villages (52%).",
          ],
        ],
        answer:
          "The regional figure, 71%, is an average. It hides a large difference between the port city, at 92%, and the villages, at 52%. A planner who saw only 71% might build schools in the city, where they are needed less.",
        review: ["1.6", "what-changes", "What a different scale shows"],
      },
      {
        id: "d",
        ask: "Describe ONE type of thematic map that could show these data for every district in the country.",
        points: [
          [
            "Map type",
            "Earn the point for a suitable map with a description, such as a choropleth map in which each district is shaded by its percent.",
          ],
        ],
        answer:
          "A choropleth map could show the data. Each district would be shaded, with darker colors for a higher percent of adults who can read.",
        review: ["1.1", "two-types", "Reference and thematic maps"],
      },
      {
        id: "e",
        ask: "Explain how distance decay could help to account for the low percent in the mountain villages.",
        points: [
          [
            "Distance decay",
            "Earn the point for explaining that the villages are far from cities or schools, so people interact with them less, for example because children cannot easily travel to a school.",
          ],
        ],
        answer:
          "Interaction falls as distance grows. The villages are probably far from towns with schools, so fewer children attend, and fewer teachers are willing to travel there. As a result, fewer adults have learned to read.",
        review: ["1.4", "flows", "Flows, distance, and time"],
      },
      {
        id: "f",
        ask: "Explain ONE limitation of using these data to decide where to build new schools.",
        points: [
          [
            "Limitation",
            "Earn the point for a specific limit, such as that the data describe adults and not children, may be old, or do not show how many people live in each place.",
          ],
        ],
        answer:
          "The data describe adults and not children. A place where few adults can read may already have new schools, so the table does not show where children lack a school today.",
        review: ["1.3", "limits", "When the data are wrong or incomplete"],
      },
      {
        id: "g",
        ask: "Explain ONE geographic effect that new schools could have on the mountain villages.",
        points: [
          [
            "Effect on the place",
            "Earn the point for an effect on the place, with a reason, such as fewer families moving away or more young adults leaving for jobs in the city.",
          ],
        ],
        answer:
          "Fewer families might move to the city, because their children could go to school close to home. The villages could then keep more of their population.",
        review: ["1.3", "effects", "From a number to a change on the ground"],
      },
    ],
    alternate:
      "In (g), an answer in the other direction also earns the point. Young people with more schooling might leave the villages for better jobs in the port city, so the villages could lose people.",
    errors: [
      "Defining map scale in part (b). Scale of analysis is about the level of the data.",
      "Repeating numbers in part (c) without stating what the average hides.",
      "Writing “the data could be wrong” in part (f). Name a specific limit.",
      "Stopping at “more people will read” in part (g). A geographic effect says what changes about the place.",
    ],
  }),
  frq(1, 2, {
    title: "A city in a dry place",
    headline: "Use site, situation, and possibilism to explain a growing city.",
    kind: "No stimulus",
    prompt:
      "Some large cities have grown in deserts, where little food can be grown without help and summers are very hot. Their growth has depended on technology and on links with other places.",
    parts: [
      {
        id: "a",
        ask: "Define the term possibilism.",
        points: [
          [
            "Definition",
            "Earn the point for the idea that the environment sets limits but that people can choose and adapt within them, using culture or technology.",
          ],
        ],
        answer:
          "Possibilism is the theory that the environment sets some limits, but people can adapt and choose how to live within them by using culture and technology.",
        review: ["1.5", "two-theories", "Two theories"],
      },
      {
        id: "b",
        ask: "Explain how a large city in a desert supports possibilism.",
        points: [
          [
            "Support",
            "Earn the point for explaining how a technology, such as canals, pumps, or air conditioning, lets people go past the limits of a dry or hot place.",
          ],
        ],
        answer:
          "The desert offers little water and extreme heat. People bring water through canals and cool their buildings with air conditioning. Therefore, the environment limits them but does not decide if a large city can exist.",
        review: ["1.5", "two-theories", "Two theories"],
      },
      {
        id: "c",
        ask: "Explain ONE reason that geographers have rejected environmental determinism.",
        points: [
          [
            "Reason",
            "Earn the point for a reason, such as that it ignores human choice, that places with similar environments have developed differently, or that it was used to justify colonialism and racism.",
          ],
        ],
        answer:
          "It ignores human choice. Societies in similar environments have developed in very different ways, so the environment alone cannot explain how people live.",
        review: ["1.5", "two-theories", "Two theories"],
      },
      {
        id: "d",
        ask: "Describe the difference between the site and the situation of a city.",
        points: [
          [
            "Difference",
            "Earn the point for stating that site is the physical character of the place itself and that situation is its location compared with other places.",
          ],
        ],
        answer:
          "Site is the physical character of the place itself, such as its land, water, and climate. Situation is its location compared with other places, such as its position on a trade route.",
        review: ["1.4", "where", "Where is it?"],
      },
      {
        id: "e",
        ask: "Explain how a good situation could help a desert city to grow.",
        points: [
          [
            "Situation",
            "Earn the point for linking a position or connection, such as a port, a highway, or an air route, to growth in trade, jobs, or people.",
          ],
        ],
        answer:
          "If the city lies between two large markets, airlines and shipping companies may use it as a stop. This brings trade and jobs, and people move there to work, even though the site is dry.",
        review: ["1.4", "where", "Where is it?"],
      },
      {
        id: "f",
        ask: "Explain ONE way in which time-space compression has made it easier for people to live in such a city.",
        points: [
          [
            "Time-space compression",
            "Earn the point for explaining how faster transport or communication links the city to distant places, such as food that is flown in or work that is done online.",
          ],
        ],
        answer:
          "Fast ships, trucks, and planes can bring fresh food from far away in a short time. Because distant farms now seem closer, the city does not have to grow its own food.",
        review: ["1.4", "flows", "Flows, distance, and time"],
      },
      {
        id: "g",
        ask: "Explain ONE way in which the growth of a desert city may not be sustainable.",
        points: [
          [
            "Sustainability",
            "Earn the point for explaining how the city could use a resource, usually water, faster than it is replaced, so that less is left for the future.",
          ],
        ],
        answer:
          "The city may pump water from under the ground faster than rain can replace it. If this goes on, wells will run dry, and people in the future will not be able to meet their needs.",
        review: ["1.5", "sustainability", "Will it last?"],
      },
    ],
    alternate:
      "In (g), energy is also a good answer. Cooling a large city takes a great deal of electricity, and if it comes from oil or gas, the city depends on a resource that will not be replaced.",
    errors: [
      "Confusing the two theories. Determinism says that nature controls. Possibilism says that nature limits.",
      "Giving only the name of a technology in part (b). Explain how it gets around the limit.",
      "Reversing site and situation in part (d).",
      "Stating in part (f) that places have moved closer. The miles are the same, and the time is shorter.",
    ],
  }),
];
