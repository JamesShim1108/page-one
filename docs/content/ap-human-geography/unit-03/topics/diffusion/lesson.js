import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.4", {
  summary: "Ideas travel in only a few ways. Name the way, and you can explain the map.",
  minutes: 7,
  learningGoals: ["IMP-3.A Define the types of diffusion."],
  bigIdea: "First ask whether people moved. Then ask who got the idea next.",
  context:
    "Exam questions often describe a case and ask for the type. The reason is worth as much as the name.",
  sections: [
    section(
      "four-ways",
      "How things spread.",
      [
        image(
          "diffusion-types",
          "Four panels. Relocation: people carry a trait from one place to a distant one. Contagious: a trait spreads to all near neighbors in every direction. Hierarchical: a trait jumps from a large city to smaller cities and then to towns. Stimulus: the idea spreads, but it changes shape in the new place.",
          "One panel moves people. The other three move the idea.",
          [
            "In which panel could the trait leave its first home?",
            "Relocation. When people move, they take the trait with them, and it may fade where it began. In the other three, which are kinds of expansion diffusion, it stays strong at the source.",
          ],
        ),
        table(
          "Four types to know",
          ["Type", "How it moves", "Example"],
          [
            [
              "Relocation",
              "People move and bring it",
              "Immigrants bring lion dances to San Francisco",
            ],
            [
              "Contagious",
              "From person to nearby person, in all directions",
              "Islam spreads from town to town along the roads of Arabia",
            ],
            [
              "Hierarchical",
              "From important people or places down to others",
              "A fashion goes from Paris to big cities and then to small towns",
            ],
            [
              "Stimulus",
              "The idea spreads, but its form changes",
              "McDonald’s in India serves burgers with no beef",
            ],
          ],
        ),
      ],
      "Relocation, or expansion: contagious, hierarchical, and stimulus.",
    ),
    section(
      "decide",
      "Which type is it?",
      [
        "Ask three questions in order. Did people move to a new home and bring it? If so, it is relocation. Did it jump from big or powerful to small? If so, it is hierarchical. Did it change to fit the new place? If so, it is stimulus. If it spread to everyone nearby, it is contagious.",
        sort(
          "Name the type",
          "Choose the best label.",
          ["Relocation", "Contagious", "Hierarchical", "Stimulus"],
          [
            [
              "A dance move spreads from friend to friend through a school.",
              1,
              "It passes to whoever is close.",
            ],
            [
              "Settlers from Germany bring their Christmas trees to Pennsylvania.",
              0,
              "The people moved.",
            ],
            [
              "A chain opens in Tokyo first, then in smaller cities, then in towns.",
              2,
              "It moves down the order of cities.",
            ],
            [
              "A noodle maker in Italy hears of Chinese noodles and makes them from local wheat.",
              3,
              "The idea came, and the form changed.",
            ],
            [
              "A king converts, and then his nobles and his people follow.",
              2,
              "It moves from the powerful down.",
            ],
          ],
        ),
        [
          "It can also go up",
          "In reverse hierarchical diffusion, a trait starts in small places or among people with little power and rises. Walmart began in small towns, and tattoos were once common mainly among sailors.",
        ],
      ],
      "People moved? Jumped down? Changed shape? If none, contagious.",
    ),
    section(
      "mixes",
      "Real cases mix.",
      [
        "Most big changes use more than one type. Christianity spread by contagious diffusion from town to town, by hierarchical diffusion when the emperor Constantine favored it, and by relocation when Europeans moved to the Americas.",
        "A video that goes viral is contagious among friends and hierarchical when a celebrity shares it. On the internet, “near” does not mean near on the map. It means connected.",
      ],
      "If two types fit, name one and defend it.",
    ),
  ],
  terms: {
    Diffusion: "The spread of an idea, a trait, or a thing from one place to others.",
    "Relocation diffusion":
      "Spread that happens when people move and take a trait with them.",
    "Expansion diffusion": "Spread outward from a source, where the trait stays strong.",
    "Contagious diffusion": "Spread from person to person to those who are near.",
    "Hierarchical diffusion": "Spread from important people or large places to others.",
    "Stimulus diffusion": "Spread of an idea that changes its form in the new place.",
    Hearth: "The place where a cultural trait begins.",
  },
  connections: [
    {
      type: "Watch it happen",
      title: "Follow one trend",
      body: "Think of a word, a snack, or a style that you did not know two years ago.",
      transferQuestion:
        "Who did you get it from, and where did that person get it? What type is this?",
      feedback:
        "If you saw it first from a famous account, it was hierarchical for you. If a friend passed it on, it was contagious. If your cousin moved here and brought it, it was relocation. And if your school has its own version, some stimulus diffusion was at work.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
