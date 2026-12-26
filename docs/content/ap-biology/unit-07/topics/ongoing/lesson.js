import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.8", {
  summary:
    "You do not need a fossil to see evolution. You need a hospital, a field, or a week with some bacteria.",
  minutes: 7,
  learningGoals: [
    "7.8.A Explain how evolution is an ongoing process in all living organisms.",
  ],
  bigIdea:
    "Evolution did not stop. Where generations are short and pressure is strong, we can watch it.",
  context:
    "It is easy to think of evolution as something that happened. This lesson is about the present tense.",
  sections: [
    section(
      "resistance",
      "The drugs that stop working",
      [
        "In a large population of bacteria, a few may have a mutation that protects them from an antibiotic. Before the drug, this is of little use. After it, they are the only ones left.",
        order(
          "How resistance spreads",
          "Put the events in order.",
          [
            "A few bacteria already have a mutation for resistance.",
            "A patient takes an antibiotic.",
            "The bacteria without the mutation are killed.",
            "The resistant ones reproduce with little competition.",
            "Most of the population is now resistant.",
          ],
          "Notice where the mutation comes: first. The drug did not cause it.",
        ),
        "The same thing happens to insects and pesticides, to weeds and weed killers, and to tumors and chemotherapy. In each case, the treatment removes the ones that it can kill.",
      ],
      "The mutation comes first, and the selection second.",
    ),
    section(
      "watch",
      "Watching it happen",
      [
        "Some bacteria divide every 20 minutes. In a week, that is about 500 generations. For people, 500 generations would take more than 10,000 years. This is why so much of what we know comes from small things.",
        "New diseases are also evolution. A virus with a changed protein on its surface may be able to infect a new kind of host, or slip past an immune system that knew the old one. This is why there is a new flu vaccine nearly every year.",
        sort(
          "Is it evolution?",
          "Is this a change in the genes of a population over generations?",
          ["Yes", "No"],
          [
            [
              "More of the mosquitoes in a town resist a spray each year.",
              0,
              "An allele has become more common.",
            ],
            [
              "A person’s muscles grow with exercise.",
              1,
              "It is one person, and no genes have changed.",
            ],
            [
              "A flu virus with a new surface protein spreads.",
              0,
              "The population of viruses has changed.",
            ],
            [
              "A hare’s coat turns white in winter.",
              1,
              "The same hare has the same genes.",
            ],
          ],
        ),
      ],
      "Count generations and not years.",
    ),
    section(
      "respond",
      "What can be done",
      [
        "If you know how selection works, you can slow it down. Use antibiotics only when they are needed. Use two drugs at once, since few bacteria resist both. Leave part of a field unsprayed, so that insects without resistance go on breeding.",
        table(
          "A question for an investigation (made up for practice)",
          ["Year", "Prescriptions per 100 patients", "Resistant infections"],
          [
            ["2000", "10", "2%"],
            ["2010", "31", "20%"],
            ["2020", "40", "31%"],
          ],
        ),
        "The two rose together. This does not prove that one caused the other. A better study would compare this clinic with others that did not use the drug.",
      ],
      "Weaken the pressure, or make it harder to survive two at once.",
    ),
  ],
  terms: {
    "Antibiotic resistance":
      "The ability of bacteria to survive a drug that once killed them.",
    "Emergent disease":
      "A disease that is new or has recently spread to more hosts or places.",
    Pathogen: "An organism or virus that causes disease.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Propose a better study",
      body: "A question gives you data from one clinic and asks for a new investigation that would test the claim about cause.",
      transferQuestion: "What must your design have?",
      feedback:
        "A comparison. For example: “Choose 20 clinics of similar size. In 10, limit the use of the antibiotic for five years, and in the others, do not. Measure the percentage of resistant infections in both groups each year.” Name the variable that you change, the one that you measure, and the control.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
