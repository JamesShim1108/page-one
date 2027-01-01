import { bank as build, question, stimulus, table } from "../../../kit.js";

const drawing = stimulus(
  table(
    "Minutes that children chose to draw during free time (data made up for practice)",
    ["Group", "Before the study", "Two weeks after the study"],
    [
      ["Promised a prize for drawing", "15", "8"],
      ["Given a surprise prize", "15", "16"],
      ["No prize", "15", "15"],
    ],
  ),
);

export const bank = build("4.6", [
  question(
    "self-determination",
    1,
    "easy",
    "Hana practices the violin every day because she loves how it feels to play. What type of motivation is this?",
    [
      ["Extrinsic motivation", "This comes from an outside reward or punishment."],
      ["A drive", "A drive comes from a need of the body, such as thirst."],
      ["Intrinsic motivation", null],
      ["An instinct", "An instinct is not learned and is the same in a whole species."],
    ],
    "A",
    "The activity itself is the reward.",
    "Determine what would happen if no one paid or praised her. She would still play.",
  ),
  question(
    "eating-and-belonging",
    1,
    "easy",
    "Which hormone increases before a meal and makes a person feel hungry?",
    [
      ["Ghrelin", null],
      ["Leptin", "Leptin signals that the body has enough."],
      ["Melatonin", "Melatonin is involved in sleep."],
      ["Adrenaline", "Adrenaline prepares the body for action."],
    ],
    "B",
    "Ghrelin increases hunger, and the hypothalamus responds to it.",
    "Ghrelin makes the stomach growl. Leptin allows you to leave the table.",
  ),
  question(
    "self-determination",
    1,
    "easy",
    "Ben must choose between raking leaves and cleaning the garage, and he dislikes both. Which conflict is this?",
    [
      ["Approach-approach", "Both options would have to be attractive."],
      ["Approach-avoidance", "This is one option with a good side and a bad side."],
      [
        "Cognitive dissonance",
        "This is a conflict between thoughts or between a belief and an action.",
      ],
      ["Avoidance-avoidance", null],
    ],
    "B",
    "He has two options and wants to avoid both.",
    "Count the options first, and then decide whether each one is good or bad.",
  ),
  question(
    "arousal",
    1,
    "medium",
    "According to the Yerkes-Dodson law, who will probably perform best?",
    [
      [
        "A new student driver who feels very nervous on the exam",
        "This is a hard task with high arousal.",
      ],
      ["A student who is slightly alert during a difficult math test", null],
      [
        "A student who is tired and half asleep during a difficult math test",
        "Very low arousal hurts performance.",
      ],
      [
        "A student who is in a panic during a difficult math test",
        "Very high arousal hurts performance, above all on hard tasks.",
      ],
    ],
    "A",
    "Hard tasks are done best at a fairly low level of arousal, but not at the lowest.",
    "First ask whether the task is hard or easy. Then find the best level for it.",
  ),
  question(
    "push-and-pull",
    1,
    "medium",
    "After a full meal, Ty sees a warm cookie and eats it. Why is incentive theory a better explanation than drive-reduction theory?",
    [
      [
        "Eating the cookie returned his body to balance.",
        "This is how drive-reduction theory would explain it.",
      ],
      ["Ty has an instinct to eat sweet foods.", "Neither theory concerns instincts."],
      ["He had no need for food, so the cookie itself attracted him.", null],
      [
        "The cookie raised the level of ghrelin before his meal.",
        "The cookie came after the meal.",
      ],
    ],
    "A",
    "There was no hunger to reduce. An outside reward pulled him toward eating.",
    "Drives push from a need inside the body. Here there was no need.",
  ),
  question(
    "self-determination",
    3,
    "medium",
    "All the children in this study liked to draw. What do the results suggest?",
    [
      [
        "Prizes of any kind make children draw more.",
        "The group with a promised prize drew less afterward.",
      ],
      [
        "Children lose interest in drawing after two weeks.",
        "The group with no prize did not change.",
      ],
      [
        "A surprise prize lowers intrinsic motivation.",
        "That group went from 15 to 16 minutes.",
      ],
      ["A promised prize can weaken intrinsic motivation.", null],
    ],
    "C",
    "Only the children who drew in order to obtain a prize drew less when there was no prize, 8 minutes compared with 15.",
    "Compare the promised prize with the surprise. The prize is the same, but the reason for drawing is not.",
    drawing,
  ),
  question(
    "arousal",
    1,
    "medium",
    "Vic quits hobbies as soon as they feel familiar, and he says that quiet weekends drive him crazy. Which part of sensation seeking does this illustrate best?",
    [
      ["Boredom susceptibility", null],
      ["Disinhibition", "This is acting without holding back, often in social settings."],
      ["Thrill or adventure seeking", "Nothing here involves physical risk."],
      [
        "Approach-avoidance",
        "This is a type of conflict rather than a part of sensation seeking.",
      ],
    ],
    "C",
    "He cannot stand repetition and gets bored easily.",
    "The clue is what he runs away from, which is routine, not what he runs toward.",
  ),
  question(
    "eating-and-belonging",
    2,
    "medium",
    "A researcher wants to know whether the size of a group affects how much people eat. Which design tests this best?",
    [
      [
        "Ask people how much they usually eat at parties.",
        "This relies on memory, and nothing is controlled.",
      ],
      [
        "Randomly assign people to eat alone or with five others, and weigh the food eaten.",
        null,
      ],
      [
        "Compare how much food is eaten in the small and the large restaurants of one large city.",
        "Restaurants differ in many ways besides group size.",
      ],
      [
        "Measure the ghrelin of people who are about to eat alone at home.",
        "Group size does not vary, and food is not measured.",
      ],
    ],
    "C",
    "Random assignment to different group sizes, with a clear measure of the food eaten, allows a conclusion about cause.",
    "The question asks about an effect, so look for an experiment.",
  ),
  question(
    "push-and-pull",
    1,
    "hard",
    "Which behavior would be hardest for drive-reduction theory to explain?",
    [
      [
        "Putting on a sweater in a cold room",
        "Being cold is a need that the sweater reduces.",
      ],
      ["Drinking water after a long run", "This reduces thirst."],
      ["Going to sleep after a day of hard work", "This reduces the need for sleep."],
      ["Riding a roller coaster on a calm afternoon", null],
    ],
    "C",
    "The ride increases tension. Drive-reduction theory says that we act to reduce it.",
    "Identify behavior that raises arousal and does not bring the body back to balance.",
  ),
  question(
    "self-determination",
    4,
    "hard",
    "A manager argues, “A small bonus for every idea will make my workers more creative.” Which evidence would best challenge her?",
    [
      [
        "In an experiment, artists who expected pay made work that judges found less creative.",
        null,
      ],
      [
        "Workers say that they would like to receive a small bonus.",
        "Wanting a bonus does not show its effect on creativity.",
      ],
      [
        "The company already has more ideas than it can use this year.",
        "This concerns the number of ideas rather than the effect of a bonus.",
      ],
      [
        "Workers who enjoy their jobs tend to stay longer at the company.",
        "This does not concern rewards for creativity.",
      ],
    ],
    "D",
    "The experiment tests the claim itself, that an expected reward raises creativity, and finds the opposite.",
    "The best challenge measures the same outcome, creativity, under an expected reward.",
  ),
]);
