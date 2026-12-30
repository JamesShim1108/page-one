import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "How generalist and specialist species differ in their ability to survive change.",
  minutes: 6,
  learningGoals: [
    "ERT-3.A Identify differences between generalist and specialist species.",
  ],
  bigIdea:
    "A specialist does very well as long as its conditions last. A generalist does reasonably well almost anywhere.",
  context:
    "Topic 2.4 was about the range of conditions that a species can stand. This topic asks how wide a range of foods and places a species uses.",
  sections: [
    section(
      "two-strategies",
      "Broad niche or narrow niche.",
      [
        "A niche is the way that a species lives: what it eats, where it lives, and when it is active. A generalist has a broad niche. A specialist has a narrow one.",
        table(
          "Compare the two",
          ["Trait", "Generalist", "Specialist"],
          [
            ["Food", "Many kinds", "One or a few kinds"],
            ["Habitat", "Many places", "Particular places"],
            ["Does best when", "Conditions change", "Conditions stay the same"],
            ["Examples", "Raccoon, white-tailed deer, cockroach", "Giant panda, koala"],
          ],
        ),
        sort(
          "Generalist or specialist?",
          "Use the description to decide.",
          ["Generalist", "Specialist"],
          [
            [
              "A bird that eats only the seeds of one kind of pine",
              1,
              "It depends on one food.",
            ],
            [
              "A fox that lives in forests, deserts, and cities",
              0,
              "It uses many habitats.",
            ],
            [
              "A fish that feeds on algae, insects, and small fish",
              0,
              "It eats many kinds of food.",
            ],
            [
              "A butterfly that lays its eggs on a single species of plant",
              1,
              "Its young depend on that plant.",
            ],
          ],
        ),
        [
          "It is a range and not a switch",
          "Most species fall somewhere between the two ends. Compare two species with each other: which one has the broader niche?",
        ],
      ],
      "Generalist: broad niche. Specialist: narrow niche.",
    ),
    section(
      "when-habitats-change",
      "What happens when a habitat changes.",
      [
        "In a stable habitat, a specialist has the advantage. It is very good at using its one resource, and few other species compete for it.",
        "When the habitat changes, the advantage goes to the generalist. If the bamboo in a forest dies, giant pandas have almost nothing else to eat. If the acorns fail one autumn, raccoons eat something else.",
        "This is why habitat loss, climate change, and invasive species threaten specialists the most. Many invasive species are generalists.",
      ],
      "Stable habitat: specialists do well. Changing habitat: generalists do well.",
    ),
  ],
  terms: {
    Niche: "The way that a species lives, including its food, habitat, and habits.",
    "Generalist species": "A species that uses many foods and habitats.",
    "Specialist species": "A species that depends on a few foods or habitats.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain with the resource",
      body: "“It is a specialist” names a category. To explain, name the resource that the species depends on, say what happens to that resource, and say why the species cannot switch.",
      transferQuestion:
        "A disease kills most of the eucalyptus trees in a region. Why are koalas affected more than possums, which eat many plants?",
      feedback:
        "Koalas eat almost only eucalyptus leaves, so they lose nearly all of their food. Possums can eat other plants.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
