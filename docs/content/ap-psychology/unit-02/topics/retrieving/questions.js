import { bank as build, question, stimulus, table } from "../../../kit.js";

const divers = stimulus(
  table(
    "Invented data for practice: average number of 36 words recalled by divers",
    ["Learned", "Recalled on land", "Recalled underwater"],
    [
      ["On land", "13.5", "8.6"],
      ["Underwater", "8.4", "11.4"],
    ],
  ),
);

export const bank = build("2.6", [
  question(
    "recall-and-recognition",
    1,
    "easy",
    "Which test question depends most on recall?",
    [
      [
        "Is Paris the capital of France, true or false?",
        "The answer is given, so you only have to recognize it.",
      ],
      [
        "Match each country with its capital.",
        "The capitals are listed, so this is recognition.",
      ],
      ["What is the capital of France?", null],
      [
        "Which is the capital of France: Paris, Lyon, or Nice?",
        "The answer is among the choices, so this is recognition.",
      ],
    ],
    "B",
    "With no choices given, you must produce the answer from memory.",
    "If the answer appears on the page, the task is recognition.",
  ),
  question(
    "matching-conditions",
    1,
    "easy",
    "Kim learned a speech in the auditorium. She remembers it better in the auditorium than at home. Which concept explains this?",
    [
      ["Context-dependent memory", null],
      ["Mood-congruent memory", "Her mood is not mentioned."],
      [
        "State-dependent memory",
        "This concerns her physical state rather than the place.",
      ],
      ["The testing effect", "This concerns the benefit of practicing retrieval."],
    ],
    "C",
    "The place where she learned the speech serves as a retrieval cue.",
    "A place is outside the body, so it is context. A state is inside.",
  ),
  question(
    "retrieval-practice",
    1,
    "medium",
    "Which activity makes the best use of the testing effect?",
    [
      [
        "Rereading the chapter with the main ideas highlighted",
        "This restudies the material without retrieving it.",
      ],
      ["Writing down everything you remember with the book closed", null],
      [
        "Watching a video of the lesson for a second time",
        "This presents the information again and does not make you retrieve it.",
      ],
      [
        "Copying your notes in neater handwriting",
        "Copying does not require you to bring anything to mind.",
      ],
    ],
    "A",
    "Closed-book recall makes you retrieve the information, which strengthens memory for it.",
    "Determine whether the information is in front of you. If it is, you are not retrieving.",
  ),
  question(
    "matching-conditions",
    1,
    "medium",
    "Whenever Greg feels gloomy, he finds himself remembering other disappointments. When he is cheerful, happier memories come to mind. Which concept explains this pattern?",
    [
      [
        "State-dependent memory",
        "This matches a physical state at learning with the same state at retrieval.",
      ],
      ["Context-dependent memory", "No place is involved."],
      ["Proactive interference", "Old learning is not blocking new learning."],
      ["Mood-congruent memory", null],
    ],
    "A",
    "A mood tends to bring back memories that have the same emotional tone.",
    "The match is between his present mood and the tone of the memory, not between two physical states.",
  ),
  question(
    "matching-conditions",
    3,
    "medium",
    "Which of the following statements is best supported by the table?",
    [
      [
        "Divers always recalled more words on land than underwater.",
        "Those who learned underwater recalled more underwater.",
      ],
      [
        "Learning underwater led to better recall overall than learning on land did.",
        "The highest average, 13.5, came from learning on land.",
      ],
      ["Recall was better when the places of learning and testing matched.", null],
      [
        "The place of testing had no effect on recall.",
        "Each group’s average changed with the place of testing.",
      ],
    ],
    "A",
    "Both matching conditions (13.5 and 11.4) are higher than both mismatched ones (8.6 and 8.4).",
    "Compare within each row. The better place depends on where the words were learned.",
    divers,
  ),
  question(
    "matching-conditions",
    2,
    "hard",
    "Researchers want to repeat the diving study but worry that switching places is tiring and could itself lower recall. Which change would best address this?",
    [
      [
        "Have divers who remain in one place briefly leave it and return before the test",
        null,
      ],
      [
        "Test only the divers who both learned and recalled the words while on dry land",
        "This removes the comparison that the study needs.",
      ],
      [
        "Let each diver choose where to be tested",
        "Choices would bring in differences between the groups.",
      ],
      [
        "Use a longer list of words for the divers who switch places",
        "This would add another difference between the groups.",
      ],
    ],
    "C",
    "If every group goes through the same disruption, being tired cannot explain a difference between matched and mismatched conditions.",
    "A good control gives all groups the same experience apart from the variable being tested.",
    divers,
  ),
  question(
    "retrieval-practice",
    1,
    "medium",
    "After a practice quiz, Bella sees that she knows the parts of the neuron but not the types of amnesia. She spends the evening on amnesia. Which concept best describes her judgment about what she knows?",
    [
      ["Mood-congruent memory", "Her mood is not involved."],
      ["Metacognition", null],
      ["Recognition", "She is not identifying an item that is in front of her."],
      ["The recency effect", "This concerns the last items in a list."],
    ],
    "C",
    "Metacognition is awareness of your own thinking, including what you know and do not know.",
    "The quiz used retrieval. The judgment about her own knowledge is metacognition.",
  ),
  question(
    "matching-conditions",
    1,
    "medium",
    "Which is the clearest example of state-dependent memory?",
    [
      [
        "Remembering a joke better when you are back in the cafeteria where you first heard it",
        "The cafeteria is a place, so this is context.",
      ],
      [
        "Remembering sad songs more easily when you are sad",
        "This is a match in emotional tone, so it is mood-congruent.",
      ],
      [
        "Remembering the first name on a list better than the fifth",
        "This is the primacy effect.",
      ],
      [
        "Remembering facts learned after coffee better when you have had coffee again",
        null,
      ],
    ],
    "A",
    "Caffeine changes the body’s physical state, and the state matches at learning and at retrieval.",
    "Identify something that changes the body itself.",
  ),
  question(
    "retrieval-practice",
    4,
    "hard",
    "A class that takes weekly low-stakes quizzes does better on the final exam than a class that does not. The teacher claims that the quizzes improved learning. Which added evidence would support the claim most?",
    [
      [
        "Students in the quizzed class said that they enjoyed the quizzes and found them useful.",
        "Enjoying something does not show that it improved learning.",
      ],
      [
        "The quizzed class met in a brighter and quieter classroom.",
        "This is another possible cause, so it weakens the claim.",
      ],
      [
        "Students had been randomly assigned to the two classes, which were taught in the same way.",
        null,
      ],
      [
        "The quizzed class had earned higher grades in earlier years.",
        "This suggests that the class was already stronger, which weakens the claim.",
      ],
    ],
    "A",
    "Random assignment and identical teaching leave the quizzes as the likely cause of the difference.",
    "Support for a causal claim comes from ruling out other explanations.",
  ),
  question(
    "recall-and-recognition",
    1,
    "hard",
    "Owen rereads his notes, finds that everything looks familiar, and feels ready. On a free-response test he can write very little. Which explanation is most accurate?",
    [
      ["He relied on recognition while studying, but the test required recall.", null],
      [
        "He relied on recall while studying, but the test required recognition.",
        "This is the reverse. Seeing familiar notes is recognition.",
      ],
      [
        "He stored the notes in sensory memory and not in short-term memory.",
        "Reading and understanding notes requires more than sensory memory.",
      ],
      [
        "He had state-dependent memory for the room where he studied.",
        "A room is a context, and the larger problem is how he studied.",
      ],
    ],
    "D",
    "Notes in view act as cues, so material feels known. A free-response question gives no such cues.",
    "A familiar feeling is evidence of recognition only.",
  ),
]);
