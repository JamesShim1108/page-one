import { bank as build, question, stimulus, table } from "../../../kit.js";

const faces = stimulus(
  table(
    "Percent of faces named correctly, when guessing alone would give about 17% (data made up for practice)",
    ["Participants", "Faces from Country A", "Faces from Country B"],
    [
      ["From Country A", "85%", "66%"],
      ["From Country B", "62%", "83%"],
    ],
  ),
);

export const bank = build("4.7", [
  question(
    "culture",
    1,
    "easy",
    "In one family, children learn that it is rude to show anger at the dinner table. What have they learned?",
    [
      ["An elicitor", "An elicitor is an event that brings out an emotion."],
      ["A display rule", null],
      [
        "The facial-feedback hypothesis",
        "This concerns expressions that affect feelings.",
      ],
      ["A self-fulfilling prophecy", "This is a belief that makes itself come true."],
    ],
    "A",
    "It is a norm about when an emotion may be shown.",
    "The rule is about showing anger rather than about feeling it.",
  ),
  question(
    "broaden-and-build",
    1,
    "easy",
    "According to the broaden-and-build theory, what do positive emotions do?",
    [
      [
        "They focus attention on one threat.",
        "This is what negative emotions such as fear do.",
      ],
      ["They return the body to balance.", "This concerns drive reduction."],
      ["They widen thinking and help build lasting resources.", null],
      [
        "They are shown in the same way in all cultures.",
        "The theory is not about how emotions are shown.",
      ],
    ],
    "A",
    "Joy and interest lead people to explore, and exploring builds skills and relationships.",
    "The name gives both parts: first broaden, and then build.",
  ),
  question(
    "body-and-mind",
    1,
    "easy",
    "A student holds a smile while reading a dull text and then rates it as a little more fun. Which idea does this support?",
    [
      ["The facial-feedback hypothesis", null],
      ["Display rules", "No norm about showing emotion is involved."],
      [
        "The broaden-and-build theory",
        "The information provided does not show wider thinking or new resources.",
      ],
      ["The bystander effect", "This concerns helping when others are present."],
    ],
    "B",
    "The expression on the face seems to have changed the feeling.",
    "The direction is from face to feeling.",
  ),
  question(
    "body-and-mind",
    1,
    "medium",
    "Lena’s car slides on ice. Her heart pounds, and she notices it. Only then does she feel afraid. Which idea about emotion does this order fit best?",
    [
      [
        "The body’s reaction and the feeling happen at the same moment.",
        "Here the feeling comes after the body’s reaction.",
      ],
      [
        "The feeling comes first and causes the body’s reaction.",
        "Here the pounding heart comes first.",
      ],
      [
        "The feeling does not depend on the body in any way.",
        "She feels afraid after she notices her heart.",
      ],
      ["The body’s reaction comes first and leads to the feeling.", null],
    ],
    "A",
    "The order is event, body, and then feeling.",
    "Underline the words that show time, such as “only then.”",
  ),
  question(
    "body-and-mind",
    1,
    "medium",
    "After running up the stairs, Sol’s heart is beating fast. He sees a friend smiling at him and decides that he must be excited to see her. Which idea does this illustrate?",
    [
      ["An emotion depends on a bodily reaction and on how a person labels it.", null],
      [
        "An emotion is an instinct that is the same in every member of a species.",
        "Sol’s feeling depended on how he explained his heartbeat.",
      ],
      [
        "An emotion is a feeling that comes before any reaction of the body.",
        "His heart was already beating fast.",
      ],
      [
        "An emotion is a display rule that a person learns from a culture.",
        "Display rules are about showing emotion.",
      ],
    ],
    "C",
    "His heart was fast because of the stairs, but he used the situation to give the feeling a name.",
    "Identify the moment when the person explains the body’s reaction. That is the label.",
  ),
  question(
    "culture",
    3,
    "medium",
    "Which of the following conclusions do the results in the table support?",
    [
      [
        "Emotions are expressed in the same way everywhere.",
        "Accuracy was lower for faces from the other country.",
      ],
      [
        "People cannot read the emotions of people from another country.",
        "They were correct 62% and 66% of the time, far better than guessing.",
      ],
      ["Recognition is partly shared and partly shaped by culture.", null],
      [
        "People from Country A are better at reading faces than people from Country B.",
        "Each group was better with its own country’s faces.",
      ],
    ],
    "A",
    "Both groups did much better than chance with foreign faces, but both did best with their own.",
    "Two facts must fit: better than 17%, and better with one’s own group.",
    faces,
  ),
  question(
    "culture",
    1,
    "medium",
    "A compliment in front of the entire class makes one student proud and another embarrassed, because they grew up with different ideas about standing out. What differs here?",
    [
      [
        "The display rule for pride",
        "The two students feel different emotions and do not only show them differently.",
      ],
      ["The emotion that the event brings out", null],
      ["Their ability to recognize a facial expression", "No one is reading a face."],
      [
        "The way in which pride broadens thinking",
        "The question does not describe thinking or resources.",
      ],
    ],
    "A",
    "The same event is an elicitor of pride for one student and of embarrassment for the other.",
    "Determine whether the feeling itself is different or only its expression.",
  ),
  question(
    "broaden-and-build",
    2,
    "medium",
    "To test the broaden part of the broaden-and-build theory, researchers show people a joyful, a frightening, or a neutral film. What should they measure next?",
    [
      ["How many different ideas each person lists for the next hour", null],
      [
        "How often each person has watched a film in the past year",
        "This does not measure thinking after the emotion.",
      ],
      [
        "Whether each person recognizes fear in a photograph of a face",
        "This concerns recognizing emotion.",
      ],
      [
        "How much each person liked the actors who were in the film",
        "Liking the actors does not show wider thinking.",
      ],
    ],
    "C",
    "If positive emotions broaden thinking, the joyful group should come up with a wider range of ideas.",
    "The dependent variable must match the claim, which is about the range of thoughts.",
  ),
  question(
    "body-and-mind",
    2,
    "hard",
    "In one study of facial feedback, participants held a pen in their teeth, which formed a smile, and rated cartoons. A repeat by many laboratories did not find the effect. What is the best response of the scientific community?",
    [
      [
        "Accept the first study, because it was published first.",
        "Being first does not make a result correct.",
      ],
      [
        "Accept only the studies in which the effect was found.",
        "This would be confirmation bias.",
      ],
      [
        "Decide that faces can never affect feelings.",
        "One set of failures under certain conditions does not prove this.",
      ],
      ["Study when, if ever, the effect appears, and report mixed results.", null],
    ],
    "C",
    "Replication is how science checks itself. When results disagree, researchers look for the conditions that matter and describe the evidence honestly.",
    "Avoid both extremes: “proved” and “impossible.”",
  ),
  question(
    "culture",
    4,
    "hard",
    "A writer claims, “The basic emotions look the same in every culture.” Which finding is the strongest evidence against the claim?",
    [
      [
        "Many people smile when they receive a gift that they like.",
        "This would support the claim.",
      ],
      [
        "In a remote community, most people sorted photos of fearful faces with angry ones.",
        null,
      ],
      [
        "Actors are better than other people at showing an emotion on purpose.",
        "This concerns skill rather than culture.",
      ],
      [
        "Children cry more often than adults do in nearly every place studied.",
        "This concerns age, and the pattern is the same across places.",
      ],
    ],
    "C",
    "If fear looked the same everywhere, people in any community should recognize it. Different sorting suggests that the expression is not universal.",
    "Evidence against a universal claim is a culture in which it does not hold.",
  ),
]);
