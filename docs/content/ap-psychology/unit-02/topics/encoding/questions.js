import { bank as build, question, stimulus, table } from "../../../kit.js";

const spacing = stimulus(
  table(
    "Invented data for practice: 120 students randomly assigned to study the same 30 terms for a total of 60 minutes",
    ["Study schedule", "Score right after studying", "Score two weeks later"],
    [
      ["One 60-minute session", "85%", "38%"],
      ["Four 15-minute sessions over 8 days", "82%", "64%"],
    ],
  ),
);

export const bank = build("2.4", [
  question(
    "make-it-meaningful",
    1,
    "easy",
    "To learn a grocery list, Paul pictures milk on his front step, eggs on the sofa, and bread on the stairs. Which mnemonic device is he using?",
    [
      ["Chunking", "He is not combining several items into one unit."],
      ["An acronym", "He is not making a word from first letters."],
      ["The method of loci", null],
      ["Maintenance rehearsal", "He is not repeating the list repeatedly."],
    ],
    "A",
    "The method of loci places each item at a spot along a familiar route.",
    "“Loci” means places. Identify locations.",
  ),
  question(
    "spacing",
    1,
    "easy",
    "Which study plan makes the best use of the spacing effect?",
    [
      [
        "Studying for four hours on the night before the test",
        "This is massed practice.",
      ],
      ["Studying for 30 minutes on each of eight days", null],
      [
        "Reading the chapter twice in a row on one day",
        "Both readings are in one session.",
      ],
      [
        "Studying for four hours on the day after the test",
        "Studying after the test cannot help with that test.",
      ],
    ],
    "A",
    "Distributed practice divides the time over several days, which improves long-term memory.",
    "Both plans total four hours. What differs is how the time is divided.",
  ),
  question(
    "serial-position",
    1,
    "medium",
    "A teacher introduces 20 students, one after another. A minute later, a visitor remembers the first few names but not the last few. Another visitor, asked at once, remembers the last few names best. Which effect does the second visitor show?",
    [
      ["The primacy effect", "This is better memory for the first items."],
      ["The spacing effect", "This concerns spreading practice over time."],
      ["The method of loci", "No one tied the names to places."],
      ["The recency effect", null],
    ],
    "A",
    "Asked immediately, the visitor still has the last names in short-term memory.",
    "Recent means last. Primary means first.",
  ),
  question(
    "make-it-meaningful",
    1,
    "medium",
    "Which example best shows chunking?",
    [
      ["Remembering 1-4-9-2-1-7-7-6 as the years 1492 and 1776", null],
      [
        "Repeating a phone number until you can write it down",
        "This is maintenance rehearsal.",
      ],
      [
        "Studying a list in the morning and again in the evening",
        "This is distributed practice.",
      ],
      [
        "Remembering the first word on a list better than the tenth",
        "This is the primacy effect.",
      ],
    ],
    "B",
    "Eight separate digits become two meaningful units.",
    "Repeating keeps the items separate. Chunking makes fewer, larger items.",
  ),
  question(
    "spacing",
    3,
    "medium",
    "Based on the table, which of the following statements is best supported?",
    [
      [
        "Studying in one session produced higher scores at both times",
        "Two weeks later, the one-session group scored 26 percentage points lower.",
      ],
      ["The schedules gave similar scores at first but not later", null],
      [
        "Students who spaced their study spent more total time on the terms",
        "Both groups studied for a total of 60 minutes.",
      ],
      [
        "The spaced group forgot nothing over the two weeks",
        "Its average fell from 82% to 64%.",
      ],
    ],
    "A",
    "The groups differed by only 3 points immediately after studying and by 26 points two weeks later.",
    "Read both columns. The advantage of one session is small and does not last.",
    spacing,
  ),
  question(
    "spacing",
    2,
    "hard",
    "Why did the researchers give both groups 60 minutes of total study time?",
    [
      [
        "To make sure that every student would learn all 30 of the terms",
        "Neither group scored 100%, and learning everything was not the goal.",
      ],
      [
        "To make the results apply to all students everywhere",
        "That depends on who was in the sample.",
      ],
      [
        "To turn the study into a correlational one",
        "Random assignment to schedules makes it an experiment.",
      ],
      ["To rule out study time as the cause of a difference", null],
    ],
    "A",
    "If one group had studied longer, the difference could come from time rather than from spacing. Holding time constant removes that confounding variable.",
    "The point of the control is to leave only one difference between the groups.",
    spacing,
  ),
  question(
    "serial-position",
    1,
    "medium",
    "Why does the recency effect usually disappear when people count backward for 30 seconds before they recall a list?",
    [
      [
        "The first items replace the last ones in long-term memory",
        "Items at the beginning do not replace those at the end.",
      ],
      [
        "Counting moves the last items into long-term memory",
        "This would make the effect stronger.",
      ],
      ["The last items fade from short-term memory before they are recalled", null],
      [
        "The items in the middle of the list get extra rehearsal while people count",
        "Counting keeps people from rehearsing any of the items.",
      ],
    ],
    "B",
    "The last items are only in short-term memory. Counting blocks rehearsal, so they are lost.",
    "The primacy effect survives a delay because those items are already in long-term memory.",
  ),
  question(
    "make-it-meaningful",
    1,
    "medium",
    "A biology student sorts 40 terms under “cells,” “genetics,” and “evolution,” with smaller headings under each. How does this help encoding?",
    [
      ["It ties each term to related ideas in a hierarchy.", null],
      [
        "It spreads the student’s practice out over several different days.",
        "Nothing is said about the schedule.",
      ],
      [
        "It makes every term the first item in its list.",
        "Only one term can be first under each heading.",
      ],
      [
        "It moves the terms into sensory memory.",
        "Sensory memory comes before encoding.",
      ],
    ],
    "C",
    "Hierarchies link items to meaningful categories, and the categories can later serve as cues.",
    "The gain comes from meaning and organization rather than from position on a list.",
  ),
  question(
    "spacing",
    4,
    "hard",
    "A student says, “I cram because I remember everything right after I study.” Which response uses the best evidence and reasoning?",
    [
      [
        "Cramming is wrong because teachers do not recommend it.",
        "This appeals to authority and gives no evidence.",
      ],
      [
        "Cramming never works, because no one can learn anything in one session.",
        "People do learn in one session. The problem is how much they keep.",
      ],
      [
        "Recall immediately after studying is misleading, because it fades quickly after cramming.",
        null,
      ],
      [
        "Everyone learns in a different way, so no method of study can be better than any other one.",
        "Studies of the spacing effect show a benefit for people in general.",
      ],
    ],
    "B",
    "The student’s evidence is real but comes from the wrong time. Research measures memory after a delay, when spacing wins.",
    "The best response accepts the observation and explains why it does not support the conclusion.",
  ),
  question(
    "serial-position",
    1,
    "hard",
    "A speaker wants the audience to remember one key point a week later. Based on the serial position effect, where should the point go, and why?",
    [
      [
        "At the end, because the last points in a speech are kept in long-term memory",
        "The advantage of the last items comes from short-term memory and fades.",
      ],
      [
        "At the beginning, because early points are more likely to reach long-term memory",
        null,
      ],
      [
        "In the middle, because the points around it act as cues",
        "Items in the middle are remembered least.",
      ],
      [
        "Anywhere, because position matters only for lists of words",
        "Position affects many types of ordered information.",
      ],
    ],
    "A",
    "Primacy lasts after a delay, because early items are more likely to have been stored in long-term memory.",
    "Both ends help at first. Only the beginning still helps after a week.",
  ),
]);
