import { bank as build, question, stimulus, table } from "../../../kit.js";

const teens = stimulus(
  table(
    "Teenagers’ party compared with their parents’ party (made up for practice)",
    ["Teenagers whose parents are", "Same party", "Other party", "No party"],
    [
      ["Democrats", "66%", "9%", "25%"],
      ["Republicans", "68%", "10%", "22%"],
      ["In different parties", "—", "—", "49%"],
    ],
  ),
);

export const bank = build("4.2", [
  question(
    "agents",
    1,
    "easy",
    "What does political socialization mean?",
    [
      [
        "Meeting other voters at a party event",
        "This is a social event, not the process of forming views.",
      ],
      ["Government ownership of major industries", "This describes socialism."],
      ["The process of forming political beliefs", null],
      [
        "Posting about candidates on social media",
        "This may shape views, but it is only one part of the process.",
      ],
    ],
    "D",
    "People form their beliefs over time through family, school, peers, media, and groups.",
    "It names a process that lasts a lifetime, and not one activity.",
  ),
  question(
    "agents",
    1,
    "easy",
    "Which agent usually has the strongest effect on a young child’s political views?",
    [
      ["Family", null],
      ["Coworkers", "Young children have none."],
      ["Political parties", "They reach most people later, and often through family."],
      ["News media", "Most young children do not follow the news."],
    ],
    "D",
    "Families come first and shape how children see leaders and government.",
    "Consider who is there from the beginning.",
  ),
  question(
    "tendency",
    3,
    "easy",
    "What does the table show?",
    [
      [
        "All teenagers belong to the same party as their parents.",
        "About a third do not.",
      ],
      [
        "Most teenagers choose the party that their parents oppose.",
        "Only about 10% do.",
      ],
      [
        "Teenagers with Republican parents are the most likely to have no party.",
        "They are the least likely, at 22%.",
      ],
      ["About two-thirds of teenagers share their parents’ party.", null],
    ],
    "A",
    "The figures are 66% and 68%.",
    "Two-thirds is most, but it is not all.",
    teens,
  ),
  question(
    "tendency",
    3,
    "medium",
    "Which of the following claims do the data best support?",
    [
      [
        "Parents have no effect if they talk about politics often.",
        "The table does not measure how often they talk.",
      ],
      ["Teenagers whose parents disagree more often have no party.", null],
      [
        "Schools are a stronger influence than parents are.",
        "The table has no data on schools.",
      ],
      [
        "Teenagers will keep the same party for the rest of their lives.",
        "The table shows one moment only.",
      ],
    ],
    "D",
    "Without a party when parents differ: 49%. When parents agree, it is 25% or 22%.",
    "Compare the last column across the rows.",
    teens,
  ),
  question(
    "agents",
    1,
    "medium",
    "An app shows a user more and more videos that match the views she has now. What effect on her views is most likely?",
    [
      ["They will move toward the center.", "She sees less that would pull her there."],
      [
        "They will come to match her parents’ views.",
        "Nothing in the case concerns her parents.",
      ],
      ["They will become stronger.", null],
      ["They will change to the opposite views.", "She rarely sees the other side."],
    ],
    "A",
    "Media that repeat a person’s views tend to strengthen them.",
    "Determine what she is no longer seeing.",
  ),
  question(
    "globalization",
    1,
    "medium",
    "Which is the best example of globalization affecting American political culture?",
    [
      ["A county moves its polling place to a larger school.", "This is a local change."],
      [
        "American students plan a climate march after they follow one led by students in Europe.",
        null,
      ],
      [
        "A state legislature raises the speed limit on its highways.",
        "Nothing crosses a border here.",
      ],
      [
        "A daughter joins the same party that her mother and grandmother belong to.",
        "This is family socialization.",
      ],
    ],
    "D",
    "An idea from another country shaped how Americans took part in politics.",
    "Identify an idea that crosses a national border.",
  ),
  question(
    "tendency",
    1,
    "hard",
    "A study finds that people who attend college tend to change their views more than people of the same age who do not. Which of the following conclusions is most careful?",
    [
      ["College may shape views, but the two groups may have differed before.", null],
      [
        "College professors cause every one of their students to change party by graduation.",
        "The study shows a tendency, and it names no cause.",
      ],
      [
        "People who do not attend college never change their political views.",
        "They change less often, not never.",
      ],
      [
        "Family has no effect on the views of anyone who has gone to college.",
        "The study did not test this.",
      ],
    ],
    "B",
    "A link between two things is not proof that one caused the other.",
    "Watch for “every,” “never,” and “no effect.”",
  ),
  question(
    "agents",
    5,
    "hard",
    "Which evidence would best support the claim that schools shape political beliefs apart from family?",
    [
      [
        "Many students say that they enjoy their history class.",
        "Enjoying a class is not a change in belief.",
      ],
      [
        "Children of voters are more likely to vote as adults.",
        "This supports the role of family.",
      ],
      [
        "Most public schools require a course in government.",
        "This shows that the course exists, not that it has an effect.",
      ],
      [
        "Students from homes with no voters vote more often if they took a civics course.",
        null,
      ],
    ],
    "C",
    "These students did not learn to vote at home, so the course is a likely cause.",
    "Find the choice that holds family steady and changes only the schooling.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "globalization",
    1,
    "medium",
    "Which example shows American political culture influencing another country?",
    [
      [
        "American voters learn about a climate policy from Denmark.",
        "Here the influence runs from another country to the United States.",
      ],
      [
        "An American city opens a market for food from many countries.",
        "This also brings ideas and goods into the United States.",
      ],
      [
        "A state changes its own voting hours.",
        "This happens inside the United States and involves no other country.",
      ],
      ["Protesters abroad quote the Declaration of Independence.", null],
    ],
    "A",
    "The language of rights in American documents has spread abroad. Globalization carries ideas in both directions.",
    "Ask in which direction the idea travels.",
    { bookOnly: true },
  ),
]);
