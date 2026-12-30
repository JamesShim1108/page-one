import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "The democratic ideals of the U.S. system, as expressed in the Declaration of Independence and the Constitution.",
  minutes: 8,
  learningGoals: [
    "1.1.A Explain how democratic ideals are reflected in the Declaration of Independence, the U.S. Constitution, and the Gettysburg Address.",
  ],
  bigIdea:
    "People are born with rights. They agree to form a government to protect those rights, they stay in charge of it, and they put limits on it.",
  context:
    "Every later topic comes back to these four ideas. When a question asks “why does the Constitution do this?”, the answer usually starts here.",
  sections: [
    section(
      "four-ideals",
      "Four ideals.",
      [
        "These ideas came to the American founders from Enlightenment writers, such as John Locke. Learn the difference between them, because the exam likes to put them side by side.",
        table(
          "What each ideal says",
          ["Ideal", "In plain words"],
          [
            [
              "Natural rights",
              "People have some rights from birth, and government does not give them",
            ],
            [
              "Social contract",
              "People give up some freedom, and government protects them in return",
            ],
            [
              "Popular sovereignty",
              "Power comes from the people, who can change their government",
            ],
            ["Limited government", "Government may do only what the people have allowed"],
          ],
        ),
        sort(
          "Which ideal?",
          "Find the ideal that fits best.",
          [
            "Natural rights",
            "Social contract",
            "Popular sovereignty",
            "Limited government",
          ],
          [
            [
              "“All men are created equal,” with rights that cannot be taken away",
              0,
              "These are rights that people are born with.",
            ],
            [
              "“We the People … do ordain and establish this Constitution”",
              2,
              "The people are the ones who create the government.",
            ],
            [
              "Congress may use only the powers that the Constitution lists or implies",
              3,
              "Government is held to what it was given.",
            ],
            [
              "Drivers accept speed limits, and the state keeps the roads safe",
              1,
              "Some freedom is traded for protection.",
            ],
            [
              "Government gets its powers from “the consent of the governed”",
              2,
              "Consent means that the people are the source of power.",
            ],
          ],
        ),
      ],
      "Rights come first, then the agreement, then who is in charge, and then the limits.",
    ),
    section(
      "limiting-power",
      "How limits are built in.",
      [
        "Saying that government is limited does not limit it. The Constitution uses four devices to do the work.",
        table(
          "Four ways to limit power",
          ["Device", "What it does"],
          [
            [
              "Separation of powers",
              "Gives lawmaking, enforcing, and judging to three branches",
            ],
            [
              "Checks and balances",
              "Lets each branch block or undo some acts of the others",
            ],
            [
              "Federalism",
              "Divides power between the national government and the states",
            ],
            [
              "Republicanism",
              "Has people elect representatives who make decisions for them",
            ],
          ],
        ),
      ],
      "Limited government is the goal. These four are the tools.",
    ),
    section(
      "three-documents",
      "Three documents, three jobs.",
      [
        "The Declaration of Independence (1776), drafted by Thomas Jefferson, says why the colonies left Britain. It states natural rights and popular sovereignty. It does not set up a government, and it is not law.",
        "The Constitution (1787), with James Madison as its main architect, does set up a government. It is a social contract in writing, and it is a plan for limited government.",
        "The Gettysburg Address (1863), by Abraham Lincoln, looks back to the Declaration. It says that the nation is dedicated to the idea that all are created equal, and that “government of the people, by the people, for the people” must survive the Civil War.",
        [
          "New for this year",
          "The Gettysburg Address was added to the list of required documents in fall 2026, so older study guides may leave it out.",
        ],
      ],
      "The Declaration says why, the Constitution says how, and the Gettysburg Address renews the promise.",
    ),
  ],
  terms: {
    "Natural rights":
      "Rights that people have from birth and that government cannot give or take away.",
    "Social contract":
      "An agreement in which people give up some freedom and government protects their rights in return.",
    "Popular sovereignty": "The idea that all government power comes from the people.",
    "Limited government":
      "A government that may use only the powers the people have given it.",
    Republicanism:
      "A system in which people elect representatives to make decisions for them.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "A promise that people quote",
      body: "Abolitionists, suffragists, and civil rights leaders all used the words of the Declaration to argue that the country was not living up to them. You will read one of these arguments, Dr. King’s “Letter from a Birmingham Jail,” in Unit 3.",
      transferQuestion:
        "Why might a reformer quote the Declaration, when the Constitution is the document that is law?",
      feedback:
        "The Declaration states the ideal of equality. A reformer can use it to argue that the law should change to match the ideal.",
    },
  ],
  sourceIds: ["clarifications", "fiveable", "albert"],
});
