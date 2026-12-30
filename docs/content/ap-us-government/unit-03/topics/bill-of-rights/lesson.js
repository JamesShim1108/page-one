import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "How the Bill of Rights protects individual liberties from government interference.",
  minutes: 7,
  learningGoals: [
    "3.1.A Explain how the U.S. Constitution protects individual liberties and rights.",
    "3.1.B Describe the rights protected in the Bill of Rights.",
  ],
  bigIdea:
    "The Bill of Rights does not give you your liberties. It keeps the government from taking them.",
  context:
    "In Unit 1, Anti-Federalists would not accept the Constitution without a list of rights. This is the list, and the rest of the unit is about how courts read it.",
  sections: [
    section(
      "liberties-or-rights",
      "Liberties and rights.",
      [
        table(
          "Two terms that students mix up",
          ["Compare", "Civil liberties", "Civil rights"],
          [
            [
              "Protect you from",
              "The government",
              "Unfair treatment because of who you are",
            ],
            ["Ask", "Did the government go too far?", "Were people treated equally?"],
            ["Example", "Free speech", "Equal access to a school"],
            [
              "Main source",
              "The Bill of Rights",
              "The Fourteenth Amendment and laws of Congress",
            ],
          ],
        ),
        sort(
          "Liberty or right?",
          "Choose the better label.",
          ["Civil liberty", "Civil right"],
          [
            [
              "A city may not stop a newspaper from printing a story.",
              0,
              "It limits what government can do to a speaker.",
            ],
            [
              "A hotel may not turn guests away because of their race.",
              1,
              "It protects people from unequal treatment.",
            ],
            [
              "Police may not search your home without a good reason.",
              0,
              "It limits the power of the police.",
            ],
            [
              "A college may not refuse women its science classes.",
              1,
              "It is about equal treatment.",
            ],
          ],
        ),
      ],
      "Liberties: hands off. Rights: treat us equally.",
    ),
    section(
      "the-list",
      "What the ten amendments say.",
      [
        table(
          "The Bill of Rights, in short",
          ["Amendment", "Protects"],
          [
            ["First", "Religion, speech, press, assembly, petition"],
            ["Second", "Keeping and bearing arms"],
            ["Third", "Homes from housing soldiers in peacetime"],
            ["Fourth", "Against unreasonable searches and seizures"],
            ["Fifth", "Due process; silence; no second trial for the same crime"],
            ["Sixth", "A lawyer, a jury, and a speedy, public trial"],
            ["Seventh", "A jury in many civil cases"],
            ["Eighth", "Against cruel and unusual punishment and excessive bail"],
            ["Ninth", "Rights that are not on the list"],
            ["Tenth", "Powers kept by the states or the people"],
          ],
        ),
        [
          "A way to remember the middle",
          "Follow a person through the system: the search (Fourth), the questions (Fifth), the trial (Sixth), and the punishment (Eighth).",
        ],
      ],
      "Know the First, Second, Fourth, Fifth, Sixth, and Eighth best.",
    ),
    section(
      "who-decides",
      "Who says what the words mean?",
      [
        "The Bill of Rights is short, and its words are broad. What is “unreasonable”? What is “cruel”? The Constitution does not say. Courts decide, case by case, and their answers have changed over time.",
        "Liberties can also run into the needs of everyone else, such as safety and order. In almost every case in this unit, the Court weighs one person’s freedom against the interest of the public.",
      ],
      "The words stay the same. The way that courts read them does not.",
    ),
  ],
  terms: {
    "Civil liberties":
      "Freedoms that the Constitution protects from interference by the government.",
    "Civil rights":
      "Protections from unequal treatment based on race, sex, religion, or national origin.",
    "Bill of Rights": "The first ten amendments to the Constitution, ratified in 1791.",
    "Ninth Amendment":
      "It says that people have rights besides the ones that are listed.",
  },
  connections: [
    {
      type: "Think",
      title: "Why say “and there are others”?",
      body: "Some Federalists did not want a list of rights at all. They feared that if a right was left off, the government would claim that it did not exist.",
      transferQuestion: "Which amendment answers this fear, and how?",
      feedback:
        "The Ninth. It says that listing certain rights does not deny others that the people have. Courts and lawyers would later point to it when they argued for a right to privacy, which the Constitution never names.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
