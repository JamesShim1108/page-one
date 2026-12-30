import { bank as build, question } from "../../../kit.js";

export const bank = build("3.1", [
  question(
    "attitudes",
    1,
    "easy",
    "What is ethnocentrism?",
    [
      ["Studying a culture on its own terms", "This is cultural relativism."],
      ["Moving from one culture to another", "This is migration."],
      ["Judging a culture by the standards of your own", null],
      ["Blending two cultures into a new one", "This is syncretism."],
    ],
    "A",
    "The judge’s own culture stands at the center.",
    "“Centr-” means center. Who is at the center?",
  ),
  question(
    "traits",
    1,
    "easy",
    "Which is an example of material culture?",
    [
      ["A belief about luck", "This is an idea."],
      ["A greeting between friends", "This is a behavior."],
      ["A rule about marriage", "This is a way that people organize themselves."],
      ["A woven basket", null],
    ],
    "B",
    "It is a thing that people make and use.",
    "Which one could you hold?",
  ),
  question(
    "folk-popular",
    1,
    "easy",
    "Which is typical of popular culture?",
    [
      ["It spreads quickly over wide areas.", null],
      ["It is found in small, isolated groups.", "This is typical of folk culture."],
      [
        "It changes little from one century to the next.",
        "Folk culture is slow to change.",
      ],
      ["It is passed on mainly by grandparents.", "This is typical of folk culture."],
    ],
    "B",
    "Media can carry a song or a style around the world in days.",
    "How does a popular song travel?",
  ),
  question(
    "attitudes",
    1,
    "medium",
    "A geographer studies a village where brides leave home to live with their husbands’ families. Which of the following statements shows cultural relativism?",
    [
      [
        "“This custom is backward and should end.”",
        "This judges it by an outside standard.",
      ],
      ["“People in my country are more advanced.”", "This is ethnocentrism."],
      ["“I will find out what this custom means to them.”", null],
      [
        "“Every culture has the same rules about marriage.”",
        "This is false, and it ignores the custom.",
      ],
    ],
    "D",
    "She asks about its meaning in its own setting before she judges it.",
    "Which one asks and does not judge?",
  ),
  question(
    "traits",
    1,
    "medium",
    "In one culture, land belongs to the entire family and is never sold. What type of trait is the belief that land is sacred?",
    [
      ["An artifact", "An artifact is a thing that people make."],
      ["A mentifact", null],
      ["A region", "A region is an area with something in common."],
      ["A form of pollution", "This is unrelated to beliefs."],
    ],
    "D",
    "It is an idea. The rule that the family owns the land together would be a sociofact.",
    "Is it a thing, a way to organize people, or an idea?",
  ),
  question(
    "folk-popular",
    2,
    "medium",
    "House styles in a mountain region differ from valley to valley but have changed little in 200 years. New suburbs across a country look alike but change every ten years. What does this demonstrate?",
    [
      ["Folk culture varies over space, and popular culture varies over time.", null],
      [
        "Popular culture varies over space, and folk culture varies over time.",
        "This reverses the pattern.",
      ],
      ["Both types of culture vary in the same way.", "The two examples differ."],
      [
        "Neither type of culture can be seen in buildings.",
        "Both are seen in houses here.",
      ],
    ],
    "B",
    "The mountain houses are folk culture. The suburbs are popular culture.",
    "Ask of each one: does it change with place, or with years?",
  ),
  question(
    "folk-popular",
    1,
    "hard",
    "A company begins to sell a village’s traditional cloth around the world. Which outcome is most likely?",
    [
      [
        "The cloth will become impossible to copy.",
        "Wide sales make copying more likely.",
      ],
      [
        "The cloth will no longer have any link to the village.",
        "Its origin is part of what the company sells.",
      ],
      [
        "Other cultures will stop making their own cloth.",
        "One product would not do this.",
      ],
      ["The cloth will change to suit buyers who live far away.", null],
    ],
    "B",
    "When folk culture enters a world market, it is often changed to please outsiders. Geographers call this commodification.",
    "Who decides what the cloth looks like now?",
  ),
  question(
    "attitudes",
    1,
    "hard",
    "Which question would a critic of cultural relativism be most likely to ask?",
    [
      [
        "“How did this food come to be popular here?”",
        "This is a question about diffusion.",
      ],
      ["“What if a practice causes serious harm to people within the culture?”", null],
      [
        "“Why do so many cultures have rules about food?”",
        "This compares cultures and does not challenge the approach.",
      ],
      [
        "“How can we make a better map of where this language is spoken?”",
        "This concerns data.",
      ],
    ],
    "C",
    "Critics worry that relativism gives no way to object to harm. Supporters answer that understanding does not require approval.",
    "What might go wrong if nobody ever judged a practice?",
  ),
]);
