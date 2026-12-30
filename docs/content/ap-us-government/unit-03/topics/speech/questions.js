import { bank as build, question, quote } from "../../../kit.js";

const fortas = quote(
  "It can hardly be argued that either students or teachers shed their constitutional rights to freedom of speech or expression at the schoolhouse gate.",
  "Justice Abe Fortas, for the Court, Tinker v. Des Moines (1969)",
);

export const bank = build("3.3", [
  question(
    "what-counts",
    1,
    "easy",
    "Which is an example of symbolic speech?",
    [
      ["Giving a long talk at a town meeting", "This is speech in words."],
      ["Printing a letter in a newspaper", "This is written speech."],
      ["Wearing an armband to protest a war", null],
      ["Lying about a neighbor to his employer", "This is defamation."],
    ],
    "B",
    "The armband sends a message without words.",
    "Look for an action rather than for words.",
  ),
  question(
    "required-cases",
    2,
    "easy",
    "What test came from Schenck v. United States?",
    [
      ["Substantial disruption", "This is from Tinker."],
      ["Clear and present danger", null],
      ["Separate but equal", "This is from Plessy v. Ferguson."],
      ["Prior restraint", "This concerns stopping the press before it publishes."],
    ],
    "A",
    "The Court said that words that are safe in peace may be dangerous in war.",
    "The case was about leaflets in wartime.",
  ),
  question(
    "limits",
    1,
    "easy",
    "A city says that no march may begin before 7 a.m. What type of rule is this?",
    [
      ["A time, place, and manner rule", null],
      ["A rule against defamation of the city", "Nobody is accused of lying."],
      [
        "A ban on symbolic speech in public",
        "Marches may still be held later in the day.",
      ],
      ["An act of prior restraint on the press", "No newspaper is involved."],
    ],
    "C",
    "It limits when people march and treats every message the same.",
    "Does the rule care what the signs say?",
  ),
  question(
    "required-cases",
    4,
    "medium",
    "Which of the following conclusions follows from this statement?",
    [
      [
        "Schools may never punish a student for speech.",
        "The Court allowed schools to act against real disruption.",
      ],
      [
        "Teachers have more freedom of speech than students.",
        "The statement puts them together.",
      ],
      [
        "Students lose their rights when they enter a school.",
        "This is what the Court denies.",
      ],
      ["Students at a public school have some freedom of speech.", null],
    ],
    "A",
    "Rights are not left “at the schoolhouse gate.”",
    "“Shed” means take off, as one takes off a coat.",
    fortas,
  ),
  question(
    "limits",
    1,
    "medium",
    "Which law would most likely violate the First Amendment?",
    [
      [
        "A law that limits noise near hospitals at night",
        "It does not depend on the message.",
      ],
      [
        "A law that allows people to sue over harmful lies about them",
        "Defamation is not protected.",
      ],
      ["A law that bans signs critical of the governor", null],
      [
        "A law that requires a permit for any parade on a main street",
        "It treats all parades the same.",
      ],
    ],
    "D",
    "It depends on the message, and criticism of officials is what the amendment protects most.",
    "Which one would let a friendly sign stay up?",
  ),
  question(
    "required-cases",
    2,
    "medium",
    "Why did the students in Tinker win and Charles Schenck lose?",
    [
      [
        "The armbands caused no real disruption, while the leaflets were seen as a danger in wartime.",
        null,
      ],
      [
        "The students used words, while Schenck used only symbols.",
        "It was the reverse.",
      ],
      ["The students were citizens, while Schenck was not.", "This was not the reason."],
      [
        "The Court had been abolished and replaced between the two cases by a new one.",
        "It is the same Court with different members.",
      ],
    ],
    "B",
    "In each case, the Court asked how much harm the speech would do.",
    "Compare the harm that the Court saw in each.",
  ),
  question(
    "required-cases",
    2,
    "hard",
    "A public school suspends students who shouted through a fire drill to protest a rule. The students cite Tinker. What is the school’s best reply?",
    [
      [
        "Tinker applies only to students who wear armbands.",
        "The rule covers student expression in general.",
      ],
      [
        "Tinker does not apply, because a fire drill is not a class.",
        "Student rights do not depend on the hour of the day.",
      ],
      [
        "Tinker was overturned by Schenck, so students have no rights.",
        "Schenck came fifty years earlier.",
      ],
      ["Tinker allows schools to act when speech disrupts them.", null],
    ],
    "B",
    "The armbands were silent. Shouting in a drill could put people in danger and stop the school from doing its work.",
    "What was the condition in the Tinker rule?",
  ),
  question(
    "what-counts",
    5,
    "hard",
    "Which piece of evidence best supports the claim that the Court protects speech that most people dislike?",
    [
      [
        "The Court let the government punish Schenck for his leaflets.",
        "This shows the Court limiting speech.",
      ],
      ["The Court ruled that burning a flag in protest is protected.", null],
      [
        "The Court let schools punish a banner that seemed to praise drugs.",
        "This is a limit on speech.",
      ],
      [
        "The Court has allowed cities to limit loud noise at night near people’s homes.",
        "This limits the manner of speech and does not turn on what people dislike.",
      ],
    ],
    "A",
    "In Texas v. Johnson, the Court said that the government may not ban an idea because it is offensive.",
    "Identify a case in which the unpopular speaker won.",
  ),
]);
