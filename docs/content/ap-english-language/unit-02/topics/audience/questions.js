import { bank as build, excerpts, question, stimulus } from "../../../kit.js";

const atlanta = stimulus(excerpts.washingtonAtlanta);
const library = stimulus(excerpts.draftLibrary);

export const bank = build("2.1", [
  question(
    "appeals",
    1,
    "easy",
    "“I have flown planes for 22 years, and I would not board this one.” Which appeal is the strongest here?",
    [
      ["Logos", "No data or chain of reasoning is given."],
      ["Ethos", null],
      ["Pathos", "It may cause fear, but it works because of who is speaking."],
      ["Exigence", "This is part of the rhetorical situation rather than an appeal."],
    ],
    "C",
    "The years of experience give us a reason to trust the speaker.",
    "Take away “for 22 years,” and see what is left.",
  ),
  question(
    "know-them",
    1,
    "easy",
    "What is common ground in an argument?",
    [
      [
        "A fact that nobody has heard before",
        "New facts may help, but this is not what the term means.",
      ],
      ["The place where a speech is given", "This belongs to the context."],
      [
        "The weakest point of the case that the other side makes",
        "This is something to attack rather than to share.",
      ],
      ["A belief that the writer and the audience share", null],
    ],
    "C",
    "It gives the argument a place to start that no one will reject.",
    "“Common” means shared.",
  ),
  question(
    "know-them",
    2,
    "easy",
    "A student wants a store owner to put up a bicycle rack. Which reason best addresses the owner’s needs?",
    [
      ["More customers will be able to stop and shop.", null],
      [
        "Bicycles are fun to ride on sunny afternoons.",
        "This matters to riders rather than to a store.",
      ],
      ["The student has always wanted a place to park.", "This is the student’s need."],
      [
        "Bicycles were invented in the nineteenth century.",
        "This is a fact with no link to the owner.",
      ],
    ],
    "C",
    "A store owner needs sales, so the reason must lead there.",
    "Determine what the audience wants, not what the writer wants.",
  ),
  question(
    "watch-one",
    1,
    "medium",
    "Why does Washington mention that Black workers have worked “without strikes and labour wars”?",
    [
      ["To show that he plans to lead a strike", "He offers the reverse as a promise."],
      [
        "To complain that they have been paid too little",
        "He does not raise the subject of pay here.",
      ],
      ["To appeal to employers who want steady, peaceful labor", null],
      [
        "To remind the audience of a strike in which he took part",
        "Nothing suggests that he did.",
      ],
    ],
    "B",
    "Employers in the 1890s feared strikes, so he names a benefit that they would value.",
    "Determine what this audience was worried about.",
    atlanta,
  ),
  question(
    "watch-one",
    1,
    "medium",
    "What is the main effect of the images of nursing children and sitting by sick-beds?",
    [
      [
        "They prove that Washington was trained as a doctor.",
        "He speaks of what his people have done.",
      ],
      [
        "They warn the audience about the spread of disease.",
        "Illness is mentioned only to show care.",
      ],
      [
        "They show that the audience has been unkind to its own families.",
        "This would insult the people whom he hopes to win over.",
      ],
      ["They call up feelings of trust and debt toward Black Southerners.", null],
    ],
    "B",
    "Listeners may remember people who cared for their own families, and feel that loyalty should be returned.",
    "Name the feeling, and then what it might lead them to do.",
    atlanta,
  ),
  question(
    "watch-one",
    1,
    "medium",
    "The phrase “a devotion that no foreigner can approach” suggests that Washington believes which of the following about his audience?",
    [
      [
        "Many of its members have recently come from other countries.",
        "Then the phrase would offend them.",
      ],
      ["Some of its members distrust immigrant workers.", null],
      ["Most of its members have never hired anyone.", "He speaks to them as employers."],
      [
        "All of its members already agree with him.",
        "He is working hard to persuade them.",
      ],
    ],
    "C",
    "He sets Black Southerners, whom the audience knows, against strangers, whom it may fear.",
    "A comparison shows what a writer thinks the audience prefers.",
    atlanta,
  ),
  question(
    "know-them",
    2,
    "medium",
    "Which sentence of the draft best answers the council’s main worry?",
    [
      ["Sentence 3", null],
      ["Sentence 1", "This names the subject and gives no reason."],
      ["Sentence 2", "This concerns the writer’s feelings."],
      ["Sentence 5", "This does not matter to the council’s decision."],
    ],
    "C",
    "If more people come on Sundays than on weekdays, then the money for Sundays is well spent.",
    "The council worries about cost. Which sentence helps it to judge what it gets for the money?",
    library,
  ),
  question(
    "know-them",
    2,
    "medium",
    "Why is sentence 4 a poor choice for this audience?",
    [
      ["It uses words that the council will not understand.", "The words are simple."],
      ["It gives too many numbers and dates for a short letter.", "It gives none."],
      ["It accuses the people whom the writer wants to persuade.", null],
      ["It does not make clear how the writer feels.", "It makes this very clear."],
    ],
    "D",
    "People who feel insulted defend themselves and stop listening.",
    "Read it as if you were on the council.",
    library,
  ),
  question(
    "appeals",
    2,
    "hard",
    "The writer wants to revise sentence 4 so that it appeals to a value the council shares. Which is best?",
    [
      [
        "Everyone knows that closing the library is wrong.",
        "This claims agreement instead of building it.",
      ],
      ["We all want children to have a safe place to go on Sunday.", null],
      [
        "The council should be ashamed of even thinking about closing it.",
        "This is another attack.",
      ],
      [
        "I will be very upset if the library is closed on Sundays.",
        "This concerns the writer’s own feelings.",
      ],
    ],
    "D",
    "“We all want” puts the writer and the council on the same side.",
    "Identify common ground.",
    library,
  ),
  question(
    "watch-one",
    1,
    "hard",
    "Which sentence would be the best commentary on the passage in a rhetorical analysis?",
    [
      [
        "Washington uses ethos, pathos, and logos to appeal to the audience.",
        "This could be said of nearly any speech.",
      ],
      [
        "Washington was born into slavery and later became the head of a school.",
        "This is background.",
      ],
      [
        "Washington should not have flattered people who denied his rights.",
        "This judges him and does not explain how the speech works.",
      ],
      [
        "By recalling shared grief, Washington asks listeners to see workers as family.",
        null,
      ],
    ],
    "A",
    "It names a choice, says what it does to this audience, and links it to his purpose.",
    "Identify a choice and an effect on particular people.",
    atlanta,
  ),
]);
