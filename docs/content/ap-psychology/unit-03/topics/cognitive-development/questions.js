import { bank as build, question, stimulus, table } from "../../../kit.js";

const clay = stimulus(
  table(
    "Children who said that a rolled-out piece of clay had “the same amount” as before (data made up for practice)",
    ["Age", "4", "6", "8", "10"],
    [["Percent", "12", "45", "83", "95"]],
  ),
);

export const bank = build("3.4", [
  question(
    "piagets-stages",
    1,
    "easy",
    "A baby watches a toy being covered with a cloth and then pulls the cloth away to find it. What has the baby developed?",
    [
      ["Conservation", "Conservation concerns amounts that change shape."],
      ["Egocentrism", "This is difficulty taking another person’s point of view."],
      ["Formal operational thought", "This is abstract thinking and comes much later."],
      ["Object permanence", null],
    ],
    "A",
    "The baby knows that the toy still exists, although it is out of sight.",
    "Object permanence is about whether a thing still exists. Conservation is about how much there is.",
  ),
  question(
    "schemas",
    1,
    "easy",
    "A toddler who knows the word “car” points to a truck and says “car.” Of which concept is this an example?",
    [
      ["Assimilation", null],
      [
        "Accommodation",
        "The child has not changed the category. The truck was placed in the old one.",
      ],
      ["Scaffolding", "No one is giving help that fades."],
      ["Animism", "The child does not say that the truck has feelings."],
    ],
    "B",
    "The child fits something new into a schema that already exists.",
    "If the schema remains the same, it is assimilation. If it changes, it is accommodation.",
  ),
  question(
    "vygotsky",
    1,
    "easy",
    "A teacher gives detailed hints at first and then fewer hints as a student improves. What is the teacher doing?",
    [
      ["Assimilating", "This is something a learner does with new information."],
      ["Conserving", "Conservation is an understanding about amounts."],
      ["Scaffolding", null],
      ["Imprinting", "This is seen in some young animals."],
    ],
    "A",
    "Scaffolding is support that fits the learner and is taken away as skill grows.",
    "The sign of scaffolding is help that fades.",
  ),
  question(
    "piagets-stages",
    1,
    "medium",
    "During a phone call, Grandma asks four-year-old Max whether he is wearing a hat. Max nods. Which characteristic of Piaget’s preoperational stage does this illustrate?",
    [
      ["Animism", "Max does not say that an object has feelings."],
      ["Egocentrism", null],
      ["Lack of conservation", "No amount is changing shape here."],
      ["Lack of object permanence", "This is resolved in the sensorimotor stage."],
    ],
    "A",
    "Max does not realize that his grandmother cannot see him, so he has trouble with her point of view.",
    "Egocentrism is about viewpoint. It does not mean that Max is selfish.",
  ),
  question(
    "schemas",
    1,
    "medium",
    "Priya thought that all birds could fly. After reading about penguins, she decides that some birds cannot. Which process does this illustrate?",
    [
      [
        "Assimilation",
        "Her idea of a bird changed. Assimilation would leave it the same.",
      ],
      ["Animism", "This is a belief that objects have feelings."],
      ["Object permanence", "This concerns things that are out of sight."],
      ["Accommodation", null],
    ],
    "A",
    "She changed her schema for birds to fit new information.",
    "Determine whether the category itself is different after the experience.",
  ),
  question(
    "piagets-stages",
    3,
    "medium",
    "Based on the table, which of the following statements is best supported?",
    [
      [
        "No four-year-olds understand conservation.",
        "Twelve percent of them gave the correct answer.",
      ],
      [
        "All children understand conservation by age 8.",
        "At age 8, 17 percent still did not.",
      ],
      ["Conservation becomes more common between ages 4 and 10.", null],
      [
        "Children learn conservation suddenly at age 7.",
        "The percentages rise gradually with age.",
      ],
    ],
    "D",
    "The percentage rises at every age in the table, from 12 to 95.",
    "Read the numbers rather than the theory. The rise is gradual, although Piaget described separate stages.",
    clay,
  ),
  question(
    "vygotsky",
    1,
    "medium",
    "Sam can add two-digit numbers alone. He can multiply with a tutor’s help, and he cannot do algebra even with help. Which is in his zone of proximal development?",
    [
      ["Adding two-digit numbers", "He can already do this alone."],
      ["Multiplying", null],
      ["Algebra", "He cannot do this even with help."],
      ["Both adding and algebra", "One is too easy, and the other is too hard."],
    ],
    "C",
    "The zone holds tasks that a learner can do with help but not yet alone.",
    "The hardest task is not the best one. The zone is just past what the learner can do alone.",
  ),
  question(
    "adulthood",
    1,
    "medium",
    "Compared with her performance at age 25, a healthy 75-year-old is most likely to do about as well on a test of",
    [
      ["vocabulary.", null],
      [
        "speed in solving new puzzles.",
        "This is fluid intelligence, which tends to decline.",
      ],
      ["reaction time.", "Reaction time slows with age."],
      [
        "remembering a list of random numbers quickly.",
        "Tasks that need speed and new material usually become harder.",
      ],
    ],
    "B",
    "Vocabulary is part of crystallized intelligence, which remains fairly stable.",
    "Crystallized means built up over years. Fluid means quick and new.",
  ),
  question(
    "piagets-stages",
    1,
    "hard",
    "A child says that a row of five coins has more coins when it is spread out. When it is pushed together again, she says that the numbers are equal. Which two concepts has she not mastered?",
    [
      [
        "Object permanence and scaffolding",
        "She knows that the coins exist, and scaffolding is something that a helper provides.",
      ],
      ["Animism and theory of mind", "Neither one concerns number."],
      [
        "Assimilation and accommodation",
        "These are processes that people use at every age.",
      ],
      ["Conservation and reversibility", null],
    ],
    "C",
    "She thinks that spreading out the row changes the number, and she does not use the fact that it can be pushed back.",
    "Two ideas are missing: the amount remains the same, and the action can be undone.",
  ),
  question(
    "piagets-stages",
    4,
    "hard",
    "Later researchers found that babies look longer when a hidden object seems to have vanished, at ages younger than Piaget had proposed. How does this affect his theory?",
    [
      [
        "It shows that object permanence never develops.",
        "Longer looking suggests that babies expected the object to be there.",
      ],
      ["It suggests that he underestimated what young babies understand.", null],
      [
        "It proves that the order of his stages is reversed.",
        "The finding concerns timing rather than the order.",
      ],
      [
        "It shows that babies learn only from other people.",
        "The finding does not compare ways of learning.",
      ],
    ],
    "C",
    "If babies are surprised by a vanished object, they may understand object permanence earlier than he thought.",
    "Match the size of the claim to the evidence. The ages may be wrong even if the order is correct.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "adulthood",
    1,
    "medium",
    "A healthy 70-year-old does a new type of logic puzzle more slowly than she did at 30. What best explains the change?",
    [
      [
        "Older adults can no longer learn.",
        "Learning continues. Quick reasoning about new problems slows.",
      ],
      [
        "Crystallized intelligence tends to decline with age.",
        "Crystallized intelligence is stored knowledge, which stays fairly stable.",
      ],
      [
        "Dementia is a normal part of aging.",
        "Dementia is a group of disorders, and it is not a normal part of aging.",
      ],
      ["Fluid intelligence tends to decline with age.", null],
    ],
    "B",
    "Quick reasoning about new problems is fluid intelligence, which tends to fall through adulthood.",
    "Ask whether the task needs stored knowledge or quick reasoning.",
    { bookOnly: true },
  ),
]);
