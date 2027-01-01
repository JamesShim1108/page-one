import { bank as build, question, stimulus, table } from "../../../kit.js";

const maze = stimulus(
  table(
    "Mean errors in a maze (data made up for practice)",
    ["Group", "Day 1", "Day 5", "Day 10", "Day 12"],
    [
      ["Food every day", "10", "6", "3", "2"],
      ["Food from day 11", "10", "9", "8", "2"],
      ["Never any food", "10", "9", "8", "8"],
    ],
  ),
);

export const bank = build("3.9", [
  question(
    "observational-learning",
    1,
    "easy",
    "Nia learns to use chopsticks by watching her friend. Of which concept is this an example?",
    [
      ["Classical conditioning", "No signal is paired with another stimulus."],
      ["Latent learning", "She uses the skill immediately, and she had a model to copy."],
      ["Observational learning", null],
      ["Insight learning", "The solution did not appear suddenly in her mind."],
    ],
    "B",
    "She watches a model and copies the behavior.",
    "If there is a model, it is observational learning.",
  ),
  question(
    "cognitive-learning",
    1,
    "easy",
    "After an hour without progress on a puzzle, Hal suddenly sees the entire solution. What does this demonstrate?",
    [
      ["Insight learning", null],
      ["Shaping", "No one rewarded small steps toward the solution."],
      ["Vicarious conditioning", "He did not watch what happened to someone else."],
      ["Habituation", "Habituation is a weaker response to something repeated."],
    ],
    "B",
    "The answer appears all at once, with no reward and no model.",
    "“Suddenly” is the clue. Shaping would be gradual.",
  ),
  question(
    "cognitive-learning",
    1,
    "easy",
    "What is a cognitive map?",
    [
      ["A drawing of the parts of the brain", "The word “map” here refers to a place."],
      [
        "A list of steps to copy from a model",
        "This would be part of observational learning.",
      ],
      [
        "A schedule of rewards for finding the way",
        "A cognitive map can form without rewards.",
      ],
      ["A mental picture of a place", null],
    ],
    "C",
    "It is a picture in the mind of how a place is laid out.",
    "Cognitive means mental. The map is in the head rather than on paper.",
  ),
  question(
    "observational-learning",
    1,
    "medium",
    "Jun sees his brother lose his phone for a week after lying. Jun decides to tell the truth about a broken lamp. What does this demonstrate?",
    [
      [
        "Negative punishment of Jun",
        "Jun’s own phone was not taken away. His brother’s was.",
      ],
      ["Vicarious conditioning", null],
      ["Insight learning", "Jun learned from an event that he saw."],
      ["Spontaneous recovery", "No earlier response has come back."],
    ],
    "A",
    "Jun changes his behavior because of what happened to someone else.",
    "Determine who received the consequence. It was the brother rather than Jun.",
  ),
  question(
    "cognitive-learning",
    3,
    "medium",
    "Based on the table, which group best shows latent learning?",
    [
      [
        "The group that got food every day",
        "This group was rewarded all along, so its learning was not hidden.",
      ],
      [
        "The group that never got food",
        "This group may have learned, but its behavior does not show it.",
      ],
      ["The group that got food from day 11", null],
      [
        "All three groups equally",
        "Only one group suddenly improved when a reward appeared.",
      ],
    ],
    "B",
    "Its errors dropped from 8 to 2 as soon as there was food, so it must have learned the maze earlier.",
    "Identify a sudden drop when the reward begins.",
    maze,
  ),
  question(
    "cognitive-learning",
    2,
    "medium",
    "In the study in the table, why is the group that never received food important?",
    [
      ["It shows how rats behave when no reward is ever given.", null],
      [
        "It proves that rats cannot learn without food.",
        "The other group shows that learning occurred without food.",
      ],
      [
        "It gives the food group more rats to compete with.",
        "The groups do not compete with each other.",
      ],
      [
        "It makes the sample random.",
        "A comparison group does not make a sample random.",
      ],
    ],
    "B",
    "It is a comparison group. Without it, the drop on day 12 might be explained by practice alone.",
    "Determine what would be unclear if the group were missing.",
    maze,
  ),
  question(
    "observational-learning",
    1,
    "medium",
    "A coach wants a nervous 10-year-old to try the high diving board. Based on research on models, whom should the child watch?",
    [
      [
        "A diver who has won an Olympic medal",
        "An expert is a skilled model but is very different from the child.",
      ],
      ["The coach", "An adult is less similar to the child."],
      ["A child who refuses to jump", "This would model avoiding the board."],
      ["A 10-year-old who enjoys diving", null],
    ],
    "A",
    "A model who is similar, and whose behavior leads to something good, is more likely to be copied.",
    "Identify two things: similarity, and a good result.",
  ),
  question(
    "cognitive-learning",
    1,
    "medium",
    "Ruth has been a passenger on the road to the lake many times. The first time she drives there, she makes every turn correctly. Which concept best explains this?",
    [
      [
        "Observational learning of a new skill from a model",
        "She already knew how to drive. What she showed was knowledge of the route.",
      ],
      ["Latent learning", null],
      ["Shaping", "No one rewarded small steps."],
      [
        "Stimulus generalization",
        "She is not responding to something similar to an earlier signal.",
      ],
    ],
    "A",
    "She learned the route earlier, but the learning did not show until she needed it.",
    "Determine when the learning happened and when it was used. A gap between the two points to latent learning.",
  ),
  question(
    "observational-learning",
    4,
    "hard",
    "Which finding would be the strongest evidence that a behavior was learned by watching and not by reward?",
    [
      ["Children copy a new way to open a box with no reward.", null],
      [
        "Children open a box more often when they are given stickers.",
        "Stickers are a reward, so this supports operant conditioning.",
      ],
      ["Children open a box after many tries.", "This suggests trial and error."],
      [
        "Children who are older open a box faster.",
        "This concerns age rather than how they learned.",
      ],
    ],
    "C",
    "The way of opening the box was new, and no reward was given, so the model is the best explanation.",
    "Good evidence rules out the other explanation, which here is reward.",
  ),
  question(
    "cognitive-learning",
    4,
    "hard",
    "Some psychologists once claimed that all learning requires reinforcement. How does latent learning challenge this claim?",
    [
      [
        "It shows that rewards never affect behavior.",
        "In studies of latent learning, a reward brings out the behavior.",
      ],
      [
        "It shows that animals learn more slowly than people.",
        "It does not compare animals with people.",
      ],
      ["It shows that learning can happen without reward.", null],
      [
        "It shows that punishment works better than reward.",
        "Punishment is not part of these studies.",
      ],
    ],
    "A",
    "Rats that explored without food later showed that they knew the maze, so they had learned without reinforcement.",
    "A reward can affect whether learning is shown. The claim was about whether learning occurs at all.",
  ),
]);
