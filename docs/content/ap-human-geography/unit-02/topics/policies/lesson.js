import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.7", {
  summary:
    "Governments try to raise births, lower births, or choose who moves in. The results often surprise them.",
  minutes: 6,
  learningGoals: [
    "2.7 (SPS-2.A) Explain the intent and effects of population and immigration policies on population size and composition.",
  ],
  bigIdea:
    "A policy can change how many children people have. It cannot control everything that follows.",
  context:
    "A policy question asks for a goal and an effect. The best answers know the difference between what was meant and what happened.",
  sections: [
    section(
      "three-kinds",
      "Three kinds of policies.",
      [
        table(
          "What each one tries to do",
          ["Policy", "Goal", "Tools"],
          [
            ["Pronatalist", "More births", "Payments, paid leave, cheap child care"],
            ["Antinatalist", "Fewer births", "Free birth control, advertising, fines"],
            [
              "Immigration",
              "Change who moves in, and how many",
              "Quotas, visas, points for skills",
            ],
          ],
        ),
        sort(
          "Which kind of policy?",
          "Look at the goal.",
          ["Pronatalist", "Antinatalist", "Immigration"],
          [
            ["Parents receive a payment for a third child.", 0, "It rewards births."],
            [
              "Clinics give out free birth control and run posters for small families.",
              1,
              "It aims at fewer births.",
            ],
            ["Nurses from abroad can get visas quickly.", 2, "It changes who moves in."],
            [
              "Parents may share a year of paid leave.",
              0,
              "It makes having a child easier.",
            ],
            [
              "Only a fixed number of people may enter from each country.",
              2,
              "It limits who moves in.",
            ],
          ],
        ),
      ],
      "“Pro” is for births, and “anti” is against them.",
    ),
    section(
      "china",
      "The best-known case.",
      [
        "From about 1980 until 2015, China limited most city couples to one child. Families that broke the rule could be fined, and some women were forced to end pregnancies. The birth rate fell, though it had already been falling before the policy began.",
        table(
          "What China meant, and what it got",
          ["Intended", "Not intended"],
          [
            ["Fewer births", "A shortage of girls, because many families wanted a son"],
            [
              "Less pressure on food and land",
              "Too few young workers to support many older people",
            ],
            [
              "Faster economic growth",
              "Only children who must care for two parents and four grandparents",
            ],
          ],
        ),
        "China allowed two children in 2016 and three in 2021. The birth rate kept falling. A policy can push a society that is moving, but it is hard to turn it around.",
      ],
      "It is easier to push births down than to bring them back up.",
    ),
    section(
      "write-it",
      "How to answer a policy question.",
      [
        "Give four things: the kind of policy, its goal, one effect that was intended, and one that was not.",
        "“France pays benefits to families with children. This is a pronatalist policy, and its goal is a higher birth rate. An intended effect is that some couples can afford a second or third child. An effect that was not intended is that the payments cost the government a great deal.”",
        [
          "Name the change in composition",
          "Policies change more than size. An antinatalist policy makes a population older. An immigration policy that seeks workers makes it younger.",
        ],
      ],
      "Kind, goal, intended effect, unintended effect.",
    ),
  ],
  terms: {
    "Pronatalist policy":
      "A government policy that encourages people to have more children.",
    "Antinatalist policy":
      "A government policy that encourages people to have fewer children.",
    "Immigration policy":
      "A government policy that affects who may move into a country, and how many.",
    "Unintended effect": "A result that the people who made a policy did not plan.",
  },
  connections: [
    {
      type: "Compare",
      title: "Two ways to grow",
      body: "Two countries have low birth rates and too few workers. One pays parents to have children. The other lets in more young workers from abroad.",
      transferQuestion: "Which will have more workers in five years, and why?",
      feedback:
        "The second. Migrants can start work at once. A baby who is born because of a payment will not work for about 20 years, and until then, the country also has to pay for schools.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
