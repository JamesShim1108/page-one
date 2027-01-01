import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.6", {
  summary:
    "How the Supreme Court has balanced individual freedom against public order and safety.",
  minutes: 6,
  learningGoals: [
    "3.6.A Explain how the Supreme Court has attempted to balance claims of individual freedom with laws and enforcement procedures that promote public order and safety.",
  ],
  bigIdea:
    "Freedom and safety both matter. The question in each case is who has to give way, and how much.",
  context: "This topic joins three amendments: the Second, the Fourth, and the Eighth.",
  sections: [
    section(
      "eighth",
      "Cruel and unusual.",
      [
        "The Eighth Amendment bans “cruel and unusual punishments.” The Court has not banned the death penalty. It has limited who can receive it and how a state may decide.",
        order(
          "The death penalty and the Court",
          "Put these rulings in order, earliest first.",
          [
            "Furman v. Georgia: the penalty is stopped, because it is given out at random",
            "Gregg v. Georgia: it may return if states follow clear rules",
            "Atkins v. Virginia: not for people with an intellectual disability",
            "Roper v. Simmons: not for crimes committed before the age of 18",
          ],
          "The dates are 1972, 1976, 2002, and 2005. In the last two, the Court said that standards of decency had changed.",
        ),
      ],
      "The penalty is allowed. The way it is used is limited.",
    ),
    section(
      "fourth",
      "Searches in a digital age.",
      [
        "The Fourth Amendment bans “unreasonable searches and seizures.” The police usually need a warrant, which a judge signs if there is probable cause.",
        table(
          "Old words, new machines",
          ["Case or law", "Question", "Answer"],
          [
            [
              "Riley v. California (2014)",
              "May police search a phone when they arrest someone?",
              "They need a warrant",
            ],
            [
              "Carpenter v. United States (2018)",
              "May police get months of phone location records without a warrant?",
              "They usually need a warrant",
            ],
            [
              "USA PATRIOT Act (2001)",
              "How can the government find terrorists after 9/11?",
              "It got wider powers to collect records",
            ],
            [
              "USA FREEDOM Act (2015)",
              "Should the government collect everyone’s call records in bulk?",
              "No. It must ask for records that fit a specific search term",
            ],
          ],
        ),
        [
          "What is metadata?",
          "It is information about a call and not the words of the call: who called whom, when, and for how long. Supporters say that it helps to find threats. Critics say that it can reveal a person’s whole life.",
        ],
      ],
      "A phone is not a wallet. It holds more than a house does.",
    ),
    section(
      "weigh",
      "The same scale, three times.",
      [
        sort(
          "Which amendment?",
          "Choose the amendment at the center of each debate.",
          ["Second", "Fourth", "Eighth"],
          [
            [
              "A state wants to ban large magazines after a mass shooting.",
              0,
              "It limits arms for the sake of safety.",
            ],
            [
              "Police fly a drone over a yard for a month.",
              1,
              "The question is whether this is an unreasonable search.",
            ],
            [
              "A state plans to execute a man with a severe intellectual disability.",
              2,
              "The question is whether this is cruel and unusual.",
            ],
            [
              "An agency collects the location of every phone near a robbery.",
              1,
              "It searches the records of people who did nothing.",
            ],
          ],
        ),
        "In each one, the government says that it is protecting the public. In each one, a person says that the cost to liberty is too high. A good answer on the exam states both interests before it says how the Court weighed them.",
      ],
      "Name the freedom. Name the public interest. Then say which won, and why.",
    ),
  ],
  terms: {
    "Eighth Amendment":
      "The amendment that bans cruel and unusual punishment and excessive bail and fines.",
    "Fourth Amendment": "The amendment that bans unreasonable searches and seizures.",
    Warrant: "A judge’s written permission for a search or an arrest.",
    "Probable cause":
      "Good reason to believe that a crime was committed or that evidence will be found.",
    Metadata:
      "Information about a message, such as who sent it and when, but not what it says.",
  },
  connections: [
    {
      type: "Think",
      title: "What is unreasonable?",
      body: "Police may look through a wallet when they arrest someone. In Riley, the Court said that a phone is different.",
      transferQuestion: "Why would the Court treat them differently? Give two reasons.",
      feedback:
        "One reason is amount: a phone can hold years of messages, photos, and records, far more than anyone could carry. Another is danger: police may check a pocket for a weapon, but data cannot hurt an officer. The public’s interest in a search without a warrant is weaker, and the person’s interest in privacy is stronger.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
