import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.7", {
  summary:
    "How the Constitution allocates power between the national and state governments, and how federal funding affects that balance.",
  minutes: 9,
  learningGoals: [
    "1.7.A Explain how societal needs affect the constitutional allocation of power between the national and state governments.",
  ],
  bigIdea:
    "Some powers belong to the nation, some to the states, and some to both. Congress can also use money to persuade the states where it cannot command them.",
  context:
    "Federalism was one of the four devices in Topic 1.1. It is also where students miss the most questions in this unit, so take your time with the words.",
  sections: [
    section(
      "kinds-of-power",
      "Four words to keep straight.",
      [
        image(
          "federalism",
          "Two overlapping circles. The left circle, national, lists coining money, declaring war, and regulating interstate trade. The right circle, state, lists running schools, issuing licenses, and local government. The overlap lists taxing, building roads, and courts.",
          "Exclusive powers are on the left, reserved powers are on the right, and concurrent powers are in the middle.",
        ),
        table(
          "Kinds of power",
          ["Kind", "Meaning", "Where it comes from"],
          [
            ["Enumerated", "Listed for the national government", "Article I, Section 8"],
            [
              "Implied",
              "Not listed, but needed to carry out a listed power",
              "Necessary and Proper Clause",
            ],
            ["Reserved", "Left to the states", "Tenth Amendment"],
            ["Concurrent", "Used by both levels", "Taxing, for example"],
          ],
        ),
        sort(
          "Whose power is it?",
          "Choose the best label.",
          ["National only", "Reserved to the states", "Concurrent"],
          [
            ["Coining money", 0, "Money must be the same everywhere."],
            [
              "Issuing driver’s licenses",
              1,
              "The Constitution does not give this to the nation, so it stays with the states.",
            ],
            [
              "Collecting an income tax",
              2,
              "You may pay both a national tax and a state tax.",
            ],
            ["Declaring war", 0, "Only Congress may do this."],
            ["Running public schools", 1, "Education is not listed in the Constitution."],
            ["Building highways", 2, "Both levels pay for and build roads."],
          ],
        ),
      ],
      "Enumerated and implied: national. Reserved: states. Concurrent: both.",
    ),
    section(
      "money",
      "Money with strings.",
      [
        "Congress often gives money to states. The strings that come with it decide who is really in control.",
        table(
          "From the most control to the least",
          ["Tool", "How it works", "Who likes it"],
          [
            [
              "Mandate",
              "The state must do it, sometimes with no money",
              "National officials",
            ],
            [
              "Categorical grant",
              "Money for one narrow purpose, with rules",
              "National officials",
            ],
            [
              "Block grant",
              "Money for a broad area, and the state decides",
              "State officials",
            ],
            ["Revenue sharing", "Money with almost no rules", "State officials"],
          ],
        ),
        "In 1984, Congress wanted a drinking age of 21, but it could not simply set one. Instead, it said that states with a lower age would lose some of their highway money. Every state raised its age.",
        [
          "A way to remember",
          "Categorical means one category. Block means a big block of money for a broad area.",
        ],
      ],
      "More strings mean more national control.",
    ),
    section(
      "federalist-39",
      "Neither one nor the other.",
      [
        "In Federalist No. 39, Madison asks whether the new government is national, acting on the people directly, or federal, acting on states as members. His answer is “neither a national nor a federal Constitution, but a composition of both.”",
        "The House is national, because the people elect it by population. The Senate was federal, because each state had equal votes. Dividing power this way keeps any one level from holding too much.",
        "Federalist No. 39 was added to the required documents in fall 2026.",
      ],
      "No. 39: the system is a mixture, and the mixture limits power.",
    ),
  ],
  terms: {
    Federalism:
      "A system that divides power between a national government and the states.",
    "Enumerated powers":
      "Powers that the Constitution lists for the national government.",
    "Implied powers":
      "Powers that are not listed but are needed to carry out the listed ones.",
    "Reserved powers":
      "Powers that the Tenth Amendment leaves to the states or the people.",
    "Concurrent powers": "Powers that both the national and state governments have.",
    "Categorical grant": "National money for a narrow purpose, with detailed rules.",
    "Block grant": "National money for a broad purpose, with few rules.",
    Mandate: "A requirement that the national government places on the states.",
  },
  connections: [
    {
      type: "Today",
      title: "Two levels, two answers",
      body: "Since 2012, a growing number of states have made marijuana legal for adults, while it has stayed illegal under national law. The two levels can disagree for years when the national government chooses not to enforce its law fully.",
      transferQuestion:
        "Which clause says which law wins if the national government does choose to enforce its own?",
      feedback:
        "The Supremacy Clause. A valid national law is above a state law that conflicts with it. You will study it in Topic 1.8.",
    },
  ],
  sourceIds: ["clarifications", "fiveable", "albert", "federalist"],
});
