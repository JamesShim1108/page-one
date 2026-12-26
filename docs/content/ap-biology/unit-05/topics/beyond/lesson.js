import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "Pink flowers, blood type AB, color blindness, and genes that refuse to separate. Mendel’s ratios fail in ways that tell you something.",
  minutes: 12,
  learningGoals: [
    "5.4.A Explain deviations from Mendel’s model of the inheritance of traits.",
  ],
  bigIdea:
    "When the numbers do not fit 3:1 or 9:3:3:1, do not throw them out. Ask which of Mendel’s assumptions was wrong.",
  context:
    "Mendel was lucky, or careful, in his choice of traits. Each had two clear forms, and one of them hid the other.",
  sections: [
    section(
      "blend",
      "When neither allele wins",
      [
        "Cross a red snapdragon with a white one, and you get pink. Neither allele can hide the other, and the heterozygote comes out in between. This is incomplete dominance. Cross two of the pink ones, and you get 1 red, 2 pink, and 1 white. The genotype ratio and the phenotype ratio are now the same.",
        "Blood type AB is different. The red blood cells carry A markers and B markers, both at full strength. This is codominance. Nothing has been blended.",
        sort(
          "Blended or both?",
          "Sort each heterozygote.",
          ["Incomplete dominance", "Codominance"],
          [
            [
              "A chicken with some black feathers and some white ones",
              1,
              "Both colors can be seen.",
            ],
            [
              "A pink four-o’clock flower from red and white parents",
              0,
              "The color is in between.",
            ],
            [
              "A person with both M and N markers on their red blood cells",
              1,
              "Both markers are made.",
            ],
            [
              "A horse with a coat between two parents’ shades",
              0,
              "It is in the middle.",
            ],
          ],
        ),
      ],
      "In between, or both at once?",
    ),
    section(
      "linked",
      "Genes that travel together",
      [
        "Two genes on the same chromosome are linked. If they are close together, they usually go into the same gamete, and independent assortment does not hold. Only a crossover between them can separate them.",
        table(
          "A test cross with linked genes (1,000 offspring; made up for practice)",
          ["Offspring", "Number", "Type"],
          [
            ["Gray, long wings", "410", "like a parent"],
            ["Black, short wings", "410", "like a parent"],
            ["Gray, short wings", "90", "recombinant"],
            ["Black, long wings", "90", "recombinant"],
          ],
        ),
        "If the genes had been on different chromosomes, you would see about 250 of each. Here, two groups are large and two are small. The small groups are the recombinants. Add them, divide by the total, and multiply by 100: (90 + 90) ÷ 1,000 = 18%. The genes are 18 map units apart.",
        "The largest distance is always between the two genes on the outside. If A to B is 5, B to C is 12, and A to C is 17, then B is in the middle.",
      ],
      "Rare groups over the total, times 100, gives map units.",
    ),
    section(
      "xlinked",
      "Genes on the X",
      [
        "A human male has one X, from his mother, and one Y, from his father. The Y carries very few genes. So if a male gets a recessive allele on his X, nothing is there to hide it. This is why red-green color blindness is much more common in men.",
        table(
          "A carrier mother (XᴺXⁿ) and a father with normal vision (XᴺY)",
          ["Egg or sperm", "Xᴺ", "Y"],
          [
            ["Xᴺ", "XᴺXᴺ daughter, normal", "XᴺY son, normal"],
            ["Xⁿ", "XᴺXⁿ daughter, carrier", "XⁿY son, color-blind"],
          ],
        ),
        "Half of the sons will be color-blind, and so will one quarter of all the children. Read the question to see which one it wants.",
        [
          "The father’s trail",
          "A father gives his X to every daughter and to none of his sons. If a father and his son both have an X-linked trait, the son got it from his mother.",
        ],
        "Not every animal does it this way. In birds, the female has two different sex chromosomes, ZW. In bees, males come from eggs that were never fertilized.",
      ],
      "A son’s X always comes from his mother.",
    ),
    section(
      "mother",
      "One gene, many effects, and genes outside the nucleus",
      [
        "Sometimes one gene affects several traits. This is pleiotropy. A single change in the gene for hemoglobin can cause pain, tiredness, and damage to the spleen. Since there is only one gene, these effects are never separated.",
        "Mitochondria and chloroplasts have DNA of their own. In animals, they come from the egg. A mother with a trait in her mitochondrial DNA passes it to all of her children. A father passes it to none. Plants usually do the same: chloroplasts come in the ovule and not in the pollen.",
        table(
          "What broke the ratio?",
          ["What you see", "Think of"],
          [
            ["The heterozygote is in between", "incomplete dominance"],
            ["Two large groups and two small ones", "linked genes"],
            ["Different results in sons and daughters", "a sex-linked gene"],
            ["Every child is like the mother", "mitochondrial or chloroplast DNA"],
            [
              "Several traits that always go together",
              "pleiotropy, or genes that are very close",
            ],
          ],
        ),
      ],
      "If all of the children take after the mother, look outside the nucleus.",
    ),
  ],
  terms: {
    "Incomplete dominance":
      "A pattern in which the heterozygote falls between the two homozygotes.",
    Codominance:
      "A pattern in which both alleles are fully expressed in the heterozygote.",
    "Linked genes": "Genes on the same chromosome that tend to be inherited together.",
    "Map unit": "A distance between genes equal to 1% recombination.",
    "Sex-linked": "Carried on a sex chromosome.",
    Pleiotropy: "The effect of one gene on several traits.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use the ratio to find the pattern",
      body: "Two plants with pale yellow flowers are crossed. The offspring are 26 deep yellow, 49 pale yellow, and 25 white.",
      transferQuestion: "Which pattern of inheritance fits, and what are the parents?",
      feedback:
        "Incomplete dominance. The ratio is close to 1:2:1, and the middle group is the largest. Both parents are heterozygous. Under complete dominance, there would be only two groups, close to 75 and 25.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
