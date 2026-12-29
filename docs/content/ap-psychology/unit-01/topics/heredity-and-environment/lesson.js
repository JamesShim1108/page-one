import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "How genes and experience work together to shape behavior and mental processes, and how twin, family, and adoption studies try to separate them.",
  minutes: 12,
  learningGoals: [
    "1.1.A Explain the relationship between heredity and environment in shaping behavior and mental processes.",
  ],
  bigIdea:
    "Almost no trait comes from genes alone or experience alone. Psychologists ask how much differences between people relate to each one, and how the two work together.",
  context:
    "Every unit of this course returns to this question. Intelligence, personality, attachment, and disorders are all shaped by both biology and experience.",
  sections: [
    section(
      "nature-and-nurture",
      "Nature and nurture work together.",
      [
        "Heredity, or nature, is the set of traits and tendencies passed from parents to children through genes. Environment, or nurture, is everything outside the genes: family, school, culture, food, illness, friends, and even conditions before birth.",
        "The useful question is not which one wins. Think of height. Genes set a range, and childhood nutrition affects where in that range a person ends up. A child with genes for great height who is badly undernourished may still be short. Behavior and mental processes usually work the same way.",
        [
          "Watch the wording",
          "A genetic predisposition raises the chance of a trait. It does not guarantee it. On the exam, be suspicious of any choice that says genes “determine” a behavior.",
        ],
        sort(
          "Nature or nurture?",
          "Each case points mainly to one influence. Decide which one the evidence in the sentence supports.",
          ["Heredity", "Environment"],
          [
            [
              "Identical twins raised in different homes have similar levels of shyness.",
              0,
              "They share genes but not a home, so the similarity points to heredity.",
            ],
            [
              "Unrelated children adopted into one home develop similar table manners.",
              1,
              "They share a home but not genes, so the similarity points to environment.",
            ],
            [
              "Reading scores rise in a town after the library doubles its hours.",
              1,
              "The town's genes did not change. Its surroundings did.",
            ],
            [
              "Adopted children resemble their biological parents in activity level.",
              0,
              "They did not grow up with those parents, so shared genes are the likely link.",
            ],
            [
              "Two identical twins speak different languages.",
              1,
              "Their genes match, so a difference between them must come from experience.",
            ],
          ],
        ),
      ],
      "Heredity gives tendencies, environment shapes how they develop, and most behavior reflects both.",
    ),
    section(
      "evolutionary-perspective",
      "The evolutionary perspective looks at survival and reproduction.",
      [
        "The evolutionary perspective explains behavior and mental processes through natural selection. Inherited tendencies that helped ancestors survive and reproduce were more likely to be passed on, so they became more common over many generations.",
        "For example, people learn to fear snakes and heights more easily than they learn to fear electrical outlets. Outlets may be the greater danger in a modern home, but snakes and heights threatened human ancestors for far longer.",
        "This perspective has also been misused. Eugenics was a movement that claimed society could be improved by controlling who had children. It treated complex traits as if they were simple and inherited, ignored environment, and was used to justify discrimination and forced sterilization. Psychologists reject it as bad science and as a serious ethical violation.",
        [
          "Common mistake",
          "Natural selection acts across generations. One person getting used to the cold is adjusting, not evolving.",
        ],
      ],
      "Evolutionary psychologists ask how an inherited tendency may have helped ancestors survive and reproduce. Eugenics is a discredited misuse of that idea.",
    ),
    section(
      "twin-family-adoption",
      "Twin, family, and adoption studies separate the influences.",
      [
        "Researchers cannot assign children to parents or genes, so they study families in which shared genes and shared surroundings come in different amounts.",
        table(
          "Three designs and the logic behind them",
          ["Design", "Who is compared", "What a pattern suggests"],
          [
            [
              "Twin study",
              "Identical twins (nearly the same genes) and fraternal twins (about half, like any siblings)",
              "If identical twins are more alike on a trait, heredity plays a role.",
            ],
            [
              "Family study",
              "Relatives at different distances, such as siblings and cousins",
              "If closer relatives are more alike, genes may matter, but closer relatives also share more surroundings.",
            ],
            [
              "Adoption study",
              "Adopted children with their biological and adoptive parents",
              "Similarity to biological parents points to heredity. Similarity to adoptive parents points to environment.",
            ],
          ],
        ),
        "Suppose identical twins match on a disorder 50 percent of the time and fraternal twins match 15 percent of the time. The gap suggests a genetic influence. The other lesson is just as important: identical twins do not match 100 percent of the time, so genes cannot be the whole story.",
        [
          "Limits to name",
          "These studies are not experiments, because nobody is randomly assigned to genes or homes. Identical twins may also be treated more alike than fraternal twins, which can make heredity look stronger than it is.",
        ],
      ],
      "Compare who shares genes with who shares a home. Any difference between identical twins must come from something other than their genes.",
    ),
  ],
  terms: {
    Heredity: "Traits and tendencies passed from parents to children through genes.",
    Environment:
      "Everything outside the genes that influences a person, such as family, culture, and illness.",
    "Genetic predisposition":
      "An inherited tendency that raises the chance of a trait without guaranteeing it.",
    "Natural selection":
      "The process by which inherited traits that help survival and reproduction become more common over generations.",
    Eugenics:
      "A discredited movement that tried to control who had children, in the false belief that this would improve society.",
    "Twin study":
      "Research that compares identical and fraternal twins to estimate the influence of heredity.",
    "Adoption study":
      "Research that compares adopted children with their biological and adoptive families.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "The same logic explains disorders",
      body: "Unit 5 uses the idea that a person can inherit a vulnerability that becomes a disorder only when stress is added. That is nature and nurture working together.",
      transferQuestion:
        "One identical twin develops a disorder and the other does not. What does this show?",
      feedback:
        "Genes alone did not cause it. The twins share nearly all their genes, so some difference in experience must have mattered.",
    },
  ],
  sourceIds: ["fiveable-unit-1", "albert-topics"],
});
