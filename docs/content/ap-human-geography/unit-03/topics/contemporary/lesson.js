import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.6", {
  summary:
    "How communication technology and globalization affect the diffusion of culture.",
  minutes: 6,
  learningGoals: [
    "SPS-3.A Explain how historical processes impact current cultural patterns.",
  ],
  bigIdea:
    "Connection can make places more alike, and it can also make people hold on harder to what is theirs.",
  context:
    "The common mistake is to write only about places becoming the same. The exam wants both sides.",
  sections: [
    section(
      "smaller-world",
      "A smaller world.",
      [
        "In the 1500s, news took months to cross the Atlantic. Now it takes less than a second. When travel and messages become faster, places seem closer. Geographers call this time-space compression.",
        table(
          "What drives diffusion today",
          ["Force", "What it does"],
          [
            ["Media and the internet", "Send songs, styles, and news everywhere at once"],
            ["Globalization of business", "Opens the same shops in many countries"],
            ["Urbanization", "Brings people from many cultures into the same streets"],
            ["Migration", "Carries traits with people, as it always has"],
          ],
        ),
      ],
      "The map has not shrunk. The time has.",
    ),
    section(
      "two-results",
      "Two results.",
      [
        table(
          "The same internet, two effects",
          ["Question", "Cultural convergence", "Cultural divergence"],
          [
            [
              "What happens",
              "Cultures become more alike",
              "Cultures become more distinct",
            ],
            [
              "Why",
              "They share media, shops, and languages",
              "People protect their identity, or live apart",
            ],
            [
              "Example",
              "Teenagers in Seoul, Lagos, and Lima know the same songs",
              "Wales teaches Welsh in its schools, and more young people speak it",
            ],
          ],
        ),
        sort(
          "Convergence or divergence?",
          "Choose the effect.",
          ["Convergence", "Divergence"],
          [
            [
              "The same coffee shop opens in 80 countries.",
              0,
              "Streets begin to look alike.",
            ],
            [
              "A region starts a radio station in its own small language.",
              1,
              "It keeps its culture distinct.",
            ],
            [
              "English words appear in Japanese advertisements.",
              0,
              "The languages share more.",
            ],
            [
              "A community limits its use of phones and television to protect its way of life.",
              1,
              "It keeps outside culture away.",
            ],
          ],
        ),
      ],
      "Write about both, and tie each to a technology or a choice.",
    ),
    section(
      "languages",
      "The case of language.",
      [
        "About 7,000 languages are spoken today. Close to half of them are at risk. When jobs and schools use a big language, parents may stop teaching a small one. English has spread through business, science, and the internet, as Latin once did through an empire.",
        "The same tools can help small languages. Speakers of Hawaiian, Māori, and Welsh use schools, apps, and videos to teach them. In Hawaii, there were fewer than 50 children who spoke Hawaiian in the early 1980s, and there are thousands now.",
        [
          "Placelessness",
          "When one airport or shopping street looks like any other, geographers call it placeless. It has lost what made it different.",
        ],
      ],
      "A tool that spreads English can also save Hawaiian.",
    ),
  ],
  terms: {
    "Time-space compression":
      "The way that faster travel and messages make places seem closer.",
    "Cultural convergence": "The process by which cultures become more alike.",
    "Cultural divergence": "The process by which a culture becomes or stays distinct.",
    Placelessness: "The loss of what makes a place different from others.",
    Globalization:
      "The growing connection of the world’s people, businesses, and cultures.",
  },
  connections: [
    {
      type: "Write now",
      title: "One technology, two effects",
      body: "Choose a technology that you use every day.",
      transferQuestion:
        "Write one sentence that shows it causing convergence and one that shows it causing divergence.",
      feedback:
        "For video apps: “They cause convergence because teenagers in many countries copy the same dances within days. They cause divergence because a small community can post lessons in its own language and reach speakers who have moved far away.” Each sentence has a cause and an effect.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
