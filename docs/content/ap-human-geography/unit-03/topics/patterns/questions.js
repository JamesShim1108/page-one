import { bank as build, question, stimulus, table } from "../../../kit.js";

const country = stimulus(
  table(
    "A country with three regions (made up for practice)",
    ["Region", "Main language", "Main religion", "Want to leave"],
    [
      ["North", "Avari", "Christian", "4%"],
      ["Center", "Avari", "Christian", "3%"],
      ["South", "Belun", "Muslim", "58%"],
    ],
  ),
);

export const bank = build("3.3", [
  question(
    "together-apart",
    1,
    "easy",
    "What is a centripetal force?",
    [
      ["Something that pushes a country apart", "This is a centrifugal force."],
      ["Something that pulls a country together", null],
      ["Something that moves people to cities", "This is a cause of urbanization."],
      ["Something that lowers the birth rate", "This belongs to Unit 2."],
    ],
    "A",
    "A shared language or holiday can do this.",
    "Consider petals that meet at the center.",
  ),
  question(
    "sense-of-place",
    1,
    "easy",
    "Neighbors paint a mural about their history on a blank wall. Of which concept is this an example?",
    [
      ["Placemaking", null],
      ["Colonialism", "No outside power is taking control."],
      ["Relocation diffusion", "No one has moved."],
      ["Ethnocentrism", "They are not judging another culture."],
    ],
    "B",
    "They shape a shared space to give it meaning.",
    "They are making the place their own.",
  ),
  question(
    "ethnicity-gender",
    1,
    "easy",
    "What do members of an ethnic group usually share?",
    [
      ["The same income", "Incomes differ within a group."],
      ["The same age", "A group includes people of all ages."],
      ["Ancestry and customs", null],
      ["Citizenship in one country", "Ethnic groups often live in several countries."],
    ],
    "D",
    "Many also share a language or a religion.",
    "What is passed down in families?",
  ),
  question(
    "together-apart",
    3,
    "medium",
    "Which of the following conclusions do the data best support?",
    [
      [
        "Religion has no link to politics in this country.",
        "The Muslim region is the one that wants to leave.",
      ],
      [
        "The North and the Center are about to separate.",
        "Few people there want to leave.",
      ],
      [
        "Everyone in the South speaks Avari at home.",
        "The main language there is Belun.",
      ],
      ["Language and religion divide the South from the rest.", null],
    ],
    "A",
    "The South differs in both, and most of its people want to leave.",
    "What sets the South apart from the others?",
    country,
  ),
  question(
    "sense-of-place",
    5,
    "medium",
    "At the scale of the world, a map shows a country as Buddhist. At a local scale, it shows many Muslim and Hindu villages. What does this demonstrate?",
    [
      ["One of the two maps must be incorrect.", "Both can be correct."],
      ["The pattern depends on the scale of the map.", null],
      [
        "The religion of the country changes from day to day.",
        "Only the scale has changed.",
      ],
      ["Religion cannot be shown on a map.", "Both maps show it."],
    ],
    "A",
    "Small groups disappear when a whole country gets one color.",
    "What is lost when you zoom out?",
  ),
  question(
    "ethnicity-gender",
    1,
    "medium",
    "In one town, women sell cloth in a market in the morning, and men meet in the same square at night. What does this illustrate?",
    [
      ["Custom shapes how each gender uses space.", null],
      ["Women and men live in different climates.", "They use the same square."],
      [
        "The square has been designed for one gender only.",
        "Both use it, at different times.",
      ],
      ["The town has no shared culture.", "The custom itself is shared."],
    ],
    "C",
    "The place is the same, but culture decides who uses it and when.",
    "What changes between morning and night?",
  ),
  question(
    "together-apart",
    1,
    "hard",
    "A country makes one language the only official one, although a third of its people speak another. Why might this act as a centrifugal force?",
    [
      [
        "Official languages are always hard to learn.",
        "Difficulty is not the main issue.",
      ],
      [
        "It would make trade with other countries impossible.",
        "Trade does not depend on this.",
      ],
      ["The minority may feel shut out of schools, courts, and jobs.", null],
      [
        "The majority would forget its own language within a few years of the change.",
        "Its language has gained standing.",
      ],
    ],
    "A",
    "People who feel that the state is not theirs may want one of their own.",
    "Consider it through the eyes of the third.",
  ),
  question(
    "ethnicity-gender",
    1,
    "hard",
    "Two neighborhoods each have mostly one ethnic group. Which evidence would show that one of them formed because of discrimination?",
    [
      [
        "It has many restaurants that serve the group’s food.",
        "This could be found in either type of neighborhood.",
      ],
      [
        "Its people hold a festival each summer.",
        "This could be found in either type of neighborhood.",
      ],
      ["Its people say that they like to live near relatives.", "This points to choice."],
      [
        "Old deeds there and across the city barred the group from buying homes elsewhere.",
        null,
      ],
    ],
    "C",
    "A rule that kept people out of other areas shows that they did not freely choose this one.",
    "Identify proof that people had no choice.",
  ),
]);
