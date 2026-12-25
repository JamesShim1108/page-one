import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.12", {
  summary:
    "More than two million people carry out the laws. You have met more of them than you think.",
  minutes: 7,
  learningGoals: [
    "2.12.A Explain how the bureaucracy carries out the responsibilities of the federal government.",
  ],
  bigIdea:
    "Congress writes a sentence. The bureaucracy decides what it means on a Tuesday morning.",
  context:
    "The mail carrier, the airport screener, and the park ranger all work for the bureaucracy. It is part of the executive branch.",
  sections: [
    section(
      "who",
      "Who they are.",
      [
        table(
          "Four kinds of organizations",
          ["Kind", "What it is", "Examples"],
          [
            [
              "Cabinet departments",
              "15 large departments, each led by a secretary",
              "Defense, Education",
            ],
            [
              "Independent executive agencies",
              "Narrow jobs, outside the departments",
              "NASA",
            ],
            [
              "Regulatory commissions",
              "Boards that make and enforce rules for an industry",
              "FCC, SEC",
            ],
            [
              "Government corporations",
              "Run like businesses, and sell a service",
              "Amtrak, the Postal Service",
            ],
          ],
        ),
        "For decades, a president could remove the members of most regulatory commissions only for a serious reason. In June 2026, the Supreme Court ruled in Trump v. Slaughter that this protection breaks the separation of powers, so a president may remove them at will. On the same day, it treated the Federal Reserve differently. Older books and videos may not include this change.",
        "Most workers get their jobs through the civil service. They must show that they are qualified, and they cannot be hired or fired for their party. This merit system began with the Pendleton Act of 1883. Before it, presidents gave jobs to supporters, which was called patronage, or the spoils system.",
      ],
      "Departments, agencies, commissions, corporations. Hired on merit.",
    ),
    section(
      "what",
      "What they do.",
      [
        table(
          "Tasks of the bureaucracy",
          ["Task", "Example"],
          [
            ["Write regulations", "How clean must drinking water be?"],
            ["Enforce them", "Inspect a factory"],
            ["Issue fines", "Charge an airline for unsafe repairs"],
            ["Testify before Congress", "Explain a problem to a committee"],
          ],
        ),
        sort(
          "Who does it?",
          "Congress makes laws. Agencies carry them out. Sort each action.",
          ["Congress", "Bureaucracy"],
          [
            ["Passes the Clean Air Act", 0, "It is a law."],
            [
              "Sets the exact limit for one kind of smoke",
              1,
              "It is a regulation that fills in the law.",
            ],
            ["Fines a company that went over the limit", 1, "It is enforcement."],
            [
              "Votes on how much money the agency will get",
              0,
              "This is the power of the purse.",
            ],
          ],
        ),
      ],
      "Write rules, enforce them, fine, and testify.",
    ),
    section(
      "friends",
      "Iron triangles and issue networks.",
      [
        image(
          "iron-triangle",
          "A triangle with three corners: a congressional committee, an agency, and an interest group. Arrows run both ways along each side. The committee gives the agency money, the interest group gives the committee support in elections, and the agency gives the interest group friendly rules.",
          "Each corner has something that the others want.",
          [
            "What does the interest group give to the committee, and what does it hope to get?",
            "It gives support, such as campaign money and information. It hopes for laws that help its members.",
          ],
        ),
        table(
          "Tell them apart",
          ["Feature", "Iron triangle", "Issue network"],
          [
            [
              "Members",
              "A committee, an agency, and an interest group",
              "Many groups, experts, reporters, and officials",
            ],
            ["How long", "Stable for years", "Forms around an issue, and then breaks up"],
            ["How open", "Closed", "Open"],
          ],
        ),
      ],
      "Triangle: three partners, long-lasting. Network: many, and temporary.",
    ),
  ],
  terms: {
    Bureaucracy: "The departments, agencies, and workers that carry out federal laws.",
    "Civil service":
      "The body of federal employees who are hired on merit and not for politics.",
    "Merit system": "Hiring and promoting people for their ability.",
    Patronage: "Giving jobs to political supporters. Also called the spoils system.",
    "Pendleton Act": "The 1883 law that began the merit system.",
    Regulation: "A rule that an agency writes to carry out a law.",
    "Iron triangle":
      "A long-lasting relationship among a congressional committee, an agency, and an interest group.",
    "Issue network":
      "A loose and temporary group of people and organizations with an interest in one issue.",
  },
  connections: [
    {
      type: "Two sides",
      title: "Expert or out of touch?",
      body: "Supporters say that a neutral, trained staff keeps food safe and planes in the air, no matter who wins the election. Critics say that officials whom nobody elected have too much power and are hard to remove.",
      transferQuestion:
        "Which side would favor a return to patronage, and what would be the risk?",
      feedback:
        "Critics might like it, because each president could bring in people who share his or her goals. The risk is that jobs would go to loyal people instead of qualified ones, and that workers would change with every election.",
    },
  ],
  sourceIds: ["slaughter", "fiveable-2", "albert-2"],
});
