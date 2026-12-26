import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.6", {
  summary:
    "Rocks, bones, and proteins are studied by different people with different tools. They tell the same story.",
  minutes: 8,
  learningGoals: [
    "7.6.A Describe the types of data that provide evidence for evolution.",
    "7.6.B Explain how morphological, biochemical, and geological data provide evidence that organisms have changed over time.",
  ],
  bigIdea: "The case for evolution is strong because separate kinds of evidence agree.",
  context: "You have seen how populations change. Here is how we know that they have.",
  sections: [
    section(
      "fossils",
      "Fossils and their dates",
      [
        "In rock that has not been disturbed, the lower layers are older. This gives the order. To get an age in years, scientists use isotopes, which decay at a steady rate.",
        table(
          "Carbon-14 (half-life of about 5,700 years)",
          ["What is left", "Half-lives", "Age"],
          [
            ["100%", "0", "0"],
            ["50%", "1", "5,700 years"],
            ["25%", "2", "11,400 years"],
            ["12.5%", "3", "17,100 years"],
          ],
        ),
        "Carbon-14 is useful for things up to about 50,000 years old. For older rock, scientists use isotopes that decay much more slowly.",
        "Fossils can also show steps between groups. A fish from about 375 million years ago has sturdy fins with bones like those of a wrist. It comes from before the first known animals with four legs, just where you would expect to find it.",
      ],
      "Lower is older. Half-lives give the years.",
    ),
    section(
      "bodies",
      "The same bones",
      [
        "Your arm, a bat’s wing, and a whale’s flipper do very different things. Inside, they have the same bones in the same order. These are homologous structures. No engineer would design them in this way. They make sense if all three animals inherited the plan from one ancestor.",
        "Vestigial structures are leftovers. Some whales have small hip bones and no legs. Some snakes do too.",
        sort(
          "Homologous or not?",
          "Do the two structures show common ancestry of this feature?",
          ["Homologous", "Similar for another reason"],
          [
            [
              "A human arm and a dog’s front leg",
              0,
              "They have the same bones in the same order.",
            ],
            [
              "A bird’s wing and a butterfly’s wing",
              1,
              "Both are used to fly, but they are built differently.",
            ],
            [
              "A bat’s wing and a whale’s flipper",
              0,
              "The jobs differ, and the bones match.",
            ],
            [
              "A shark’s fin and a dolphin’s flipper",
              1,
              "The shape suits the water. The bones are not alike.",
            ],
          ],
        ),
      ],
      "Look at the plan and not the job.",
    ),
    section(
      "sequences",
      "The same sentences",
      [
        "The strongest evidence is in DNA and protein. Cytochrome c works in the electron transport chain, so nearly all eukaryotes have it. Compare its amino acids.",
        table(
          "Differences from human cytochrome c (approximate)",
          ["Animal", "Amino acids that differ, of about 104"],
          [
            ["Rhesus monkey", "1"],
            ["Chicken", "13"],
            ["Tuna", "21"],
            ["Fruit fly", "29"],
          ],
        ),
        "The fewer the differences, the more recent the common ancestor. The order here is the same one that you would get from bones or from fossils. This did not have to happen. It is what makes the case so strong.",
      ],
      "Fewer differences, closer relatives.",
    ),
  ],
  terms: {
    "Homologous structures":
      "Structures with the same basic plan because of common ancestry.",
    "Vestigial structure":
      "A structure that has lost most or all of the use that it had in an ancestor.",
    "Half-life": "The time that it takes for half of a sample of an isotope to decay.",
    Extant: "Still living, and not extinct.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Why molecules win arguments",
      body: "Two plants look alike, but their DNA is very different. A third looks different and has DNA close to that of the first.",
      transferQuestion: "Which two are closest, and why trust the DNA?",
      feedback:
        "The first and the third. Similar looks can come from living in similar places. DNA gives thousands of positions to compare, and it is very unlikely that so many would match by chance.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
