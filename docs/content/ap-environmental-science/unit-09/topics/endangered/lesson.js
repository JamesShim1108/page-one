import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("9.9", {
  summary:
    "The dodo could not fly, had no fear, and lived on one island. Each of these would have been enough to worry about.",
  minutes: 6,
  learningGoals: [
    "EIN-4.B Explain how species become endangered and strategies to combat the problem.",
  ],
  bigIdea:
    "Species with narrow needs and slow growth are lost first. Those that can adapt or move have a better chance.",
  context:
    "Two species can face the same change, and only one may be lost. Be ready to say why.",
  sections: [
    section(
      "risk",
      "Who is most at risk",
      [
        table(
          "Four risk factors",
          ["Factor", "Example"],
          [
            ["Hunted heavily", "rhinos, for their horns"],
            ["Limited diet", "giant pandas eat mostly bamboo"],
            ["Outcompeted by invasive species", "native mussels in the Great Lakes"],
            ["Needs a specific, limited habitat", "a fish that lives in one spring"],
          ],
        ),
        sort(
          "Higher risk or lower risk?",
          "The climate of a region becomes drier.",
          ["Higher risk", "Lower risk"],
          [
            [
              "A frog that breeds in a single mountain pond",
              0,
              "If the pond dries, it has nowhere else to go.",
            ],
            [
              "A coyote, which eats almost anything",
              1,
              "It is a generalist and can move.",
            ],
            [
              "A butterfly whose caterpillars eat one kind of plant",
              0,
              "If the plant dies out, so does the butterfly.",
            ],
            [
              "A bird that can fly to a wetter valley",
              1,
              "It can move to a new habitat.",
            ],
          ],
        ),
      ],
      "Narrow diet, small range, slow to breed, hunted.",
    ),
    section(
      "pressure",
      "Selective pressure",
      [
        "A selective pressure is anything that changes which individuals survive and breed. Drought, predators, and hunters are examples. When elephants are hunted for their tusks, those that are born without tusks survive more often. In some places, tuskless elephants have become common.",
        "Members of a species, and different species, compete for food, territory, mates, and shelter. When a resource becomes scarce, the losers of this competition may disappear.",
      ],
      "The pressure decides who breeds.",
    ),
    section(
      "protect",
      "How to protect them",
      [
        table(
          "Strategies and how they work",
          ["Strategy", "How it helps", "Limit"],
          [
            [
              "Laws against poaching",
              "fewer animals are killed",
              "guards and courts are needed",
            ],
            [
              "Protected habitat",
              "the species keeps its food and shelter",
              "land is expensive",
            ],
            [
              "Laws such as the U.S. Endangered Species Act (1973)",
              "stop projects that would destroy a listed species",
              "work only in one country",
            ],
            [
              "CITES, a treaty",
              "limits trade in listed species between countries",
              "smugglers may ignore it",
            ],
            [
              "Breeding in zoos",
              "adds young animals",
              "does not bring back lost habitat",
            ],
          ],
        ),
      ],
      "Stop the killing, save the home, pass the law.",
    ),
  ],
  terms: {
    "Endangered species": "A species that is in danger of extinction.",
    Extinction: "The death of the last member of a species.",
    "Selective pressure":
      "Any factor that affects which individuals survive and reproduce.",
    Poaching: "Illegal hunting.",
    CITES: "A treaty that controls international trade in endangered plants and animals.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read the trend",
      body: "Species A has 400 adults, and its number has grown for 20 years. Species B has 9,000 adults, and its number has halved every 5 years.",
      transferQuestion: "Which one needs help more urgently?",
      feedback:
        "Species B. In 20 more years, it would be halved four times: 9,000 → 4,500 → 2,250 → 1,125 → about 560. Species A is small but growing. Look at the trend and the threats, and not only at the number.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9", "princeton-10"],
});
