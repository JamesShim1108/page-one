import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.4", {
  summary:
    "How cognitive abilities change throughout life, according to major theories of development.",
  minutes: 12,
  learningGoals: [
    "3.4.A Explain how theories of cognitive development apply to behavior and mental processes.",
  ],
  bigIdea:
    "Children do not simply know less than adults. According to Piaget, they think in a different way at each stage.",
  context:
    "Topic 2.2 introduced schemas. Here you see where schemas come from, and how a child’s thinking grows with experience and with other people.",
  sections: [
    section(
      "schemas",
      "Building and changing schemas.",
      [
        "Jean Piaget proposed that children build schemas, which are mental frameworks for organizing what they know. New experiences change schemas in two ways.",
        "Assimilation fits something new into a schema you already have. A toddler who has a pet dog sees a horse and says “dog.” Accommodation changes the schema, or makes a new one, to fit the new thing. When she learns the word “horse,” she has two categories.",
        sort(
          "Assimilation or accommodation?",
          "Decide whether the person keeps the old schema or changes it.",
          ["Assimilation", "Accommodation"],
          [
            [
              "A child calls every round fruit an apple.",
              0,
              "New fruit is placed in the old category.",
            ],
            [
              "A child learns that whales are mammals and not fish.",
              1,
              "The categories themselves change.",
            ],
            [
              "A driver used to a car learns to steer a boat, which turns more slowly.",
              1,
              "The old way of steering has to change.",
            ],
            [
              "A guitar player picks up a ukulele and strums it in the same way.",
              0,
              "The old schema works without a change.",
            ],
          ],
        ),
      ],
      "Assimilation adds to a schema. Accommodation changes the schema.",
    ),
    section(
      "piagets-stages",
      "Piaget’s four stages.",
      [
        {
          type: "image",
          assetId: "psych-conservation",
          caption: "A conservation task, drawn by Page One.",
          look: {
            ask: "Cover the right side. What would a five-year-old say about the tall glass?",
            answer:
              "Most would say that it has more water, because the level is higher. They look at one feature, the height, and miss that the glass is narrower.",
          },
          alt: "Two identical glasses hold the same amount of water. The water from one glass is poured into a tall, thin glass, where the level is higher. A label says that the amount is the same.",
        },
        table(
          "Stages of cognitive development",
          ["Stage", "Usual age", "What is new or missing"],
          [
            [
              "Sensorimotor",
              "Birth to about 2",
              "Learns by sensing and moving. Object permanence develops: things still exist when they are out of sight.",
            ],
            [
              "Preoperational",
              "About 2 to 7",
              "Uses words and pretends. Does not yet understand conservation or reversibility. Shows egocentrism and animism.",
            ],
            [
              "Concrete operational",
              "About 7 to 11",
              "Thinks logically about real things. Understands conservation. Has trouble with abstract ideas.",
            ],
            [
              "Formal operational",
              "About 12 and up",
              "Thinks about abstract and hypothetical ideas. Not everyone reaches this stage.",
            ],
          ],
        ),
        "Conservation is knowing that an amount stays the same when its shape changes. Most five-year-olds say that the tall glass in the picture has more water. They also have trouble with reversibility: they do not think of pouring the water back.",
        "Egocentrism is difficulty seeing things from another person’s point of view. It does not mean selfishness. A child who nods during a phone call assumes that the listener can see. Animism is the belief that objects have feelings, as when a child says that the sun is tired.",
        "During the preoperational stage, children also begin to develop a theory of mind, the understanding that other people have their own thoughts, which may be wrong.",
        order(
          "Which comes first?",
          "Put these abilities in the order in which Piaget said they appear.",
          [
            "Looks for a toy that is hidden under a blanket",
            "Pretends that a banana is a telephone",
            "Knows that flattening a ball of clay does not change how much clay there is",
            "Reasons about what would happen if there were no gravity",
          ],
          "These show object permanence, symbols, conservation, and hypothetical thinking, one from each stage.",
        ),
      ],
      "Object permanence, then symbols, then conservation, then abstract thinking.",
    ),
    section(
      "vygotsky",
      "Vygotsky: learning with other people.",
      [
        "Lev Vygotsky put more weight on other people and on culture. The zone of proximal development is the range of tasks that a learner cannot do alone but can do with help. Teaching works best inside this zone.",
        "Scaffolding is help that fits the learner and is taken away as the learner improves. A parent holds the back of a bicycle, then touches it lightly, and then lets go.",
        [
          "Compare the two",
          "Piaget saw a child as a scientist who discovers things. Vygotsky saw a child as an apprentice who learns beside someone more skilled.",
        ],
      ],
      "The zone is what you can do with help. Scaffolding is the help, and it fades.",
    ),
    section(
      "adulthood",
      "Thinking in adulthood.",
      [
        "Crystallized intelligence, which is knowledge and vocabulary, stays fairly stable through adulthood. Fluid intelligence, which is quick reasoning about new problems, tends to decline.",
        "Dementia is a group of disorders in which memory and thinking decline enough to interfere with daily life. It is not a normal part of aging.",
      ],
      "With age, fluid ability tends to fall, and crystallized ability holds steady.",
    ),
  ],
  terms: {
    Assimilation: "Fitting new information into an existing schema.",
    Accommodation: "Changing a schema, or making a new one, to fit new information.",
    "Object permanence": "Knowing that things exist even when they cannot be seen.",
    Conservation: "Knowing that an amount stays the same when its shape changes.",
    Reversibility: "Knowing that an action can be undone.",
    Egocentrism: "Difficulty seeing things from another person’s point of view.",
    Animism: "The belief that objects have feelings and thoughts.",
    "Theory of mind":
      "Understanding that other people have their own thoughts and beliefs.",
    "Zone of proximal development":
      "Tasks that a learner can do with help but not yet alone.",
    Scaffolding: "Help that fits the learner and is taken away as skill grows.",
    Dementia: "A decline in memory and thinking that interferes with daily life.",
  },
  connections: [
    {
      type: "Learn better",
      title: "Find your own zone",
      body: "Practice helps most when it is neither too easy nor far too hard. If you get every question right, move up a level. If you miss nearly all of them, use a worked example first. The example is your scaffold.",
      transferQuestion:
        "A student can solve a problem only while looking at a worked example. Is it in the zone of proximal development?",
      feedback:
        "Yes. The student can do it with support and not yet alone. The next step is to try one with part of the example covered.",
    },
  ],
  sourceIds: ["fiveable-unit-3", "fiveable-3-4", "albert-unit-3"],
});
