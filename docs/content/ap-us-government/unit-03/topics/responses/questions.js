import { bank as build, question, quote } from "../../../kit.js";

const warren = quote(
  "Separate educational facilities are inherently unequal.",
  "Chief Justice Earl Warren, for the Court, Brown v. Board of Education (1954)",
);

export const bank = build("3.11", [
  question(
    "brown",
    2,
    "easy",
    "Which clause did the Court rely on in Brown v. Board of Education?",
    [
      ["Free exercise", "The case was not about religion."],
      ["Commerce", "Congress used this for the Civil Rights Act."],
      ["Necessary and proper", "This is a power of Congress."],
      ["Equal protection", null],
    ],
    "B",
    "It is in the Fourteenth Amendment.",
    "The question was about unequal treatment by a state.",
  ),
  question(
    "three-laws",
    1,
    "easy",
    "Which law bans discrimination by sex in schools that receive federal funds?",
    [
      ["The Voting Rights Act of 1965", "This concerns voting."],
      ["Title IX of 1972", null],
      ["The Civil Rights Act of 1866", "This was about race, after the Civil War."],
      ["The USA PATRIOT Act of 2001", "This concerns national security."],
    ],
    "A",
    "It is well known for its effect on college sports, but it covers all of education.",
    "It is the one that is only about education.",
  ),
  question(
    "three-laws",
    1,
    "easy",
    "What did the Voting Rights Act of 1965 suspend?",
    [
      ["Literacy tests", null],
      ["Primary elections", "These went on as before."],
      ["The Electoral College", "Only an amendment could change this."],
      ["Term limits for presidents", "These are in the Twenty-Second Amendment."],
    ],
    "C",
    "These tests had been used to keep Black citizens from registering.",
    "What had officials used to turn people away?",
  ),
  question(
    "brown",
    4,
    "medium",
    "What does the word “inherently” add to the ruling?",
    [
      [
        "It limits the ruling to schools in poor condition.",
        "The ruling holds even for good buildings.",
      ],
      [
        "It leaves each state to decide whether its schools are equal.",
        "The Court decided for the entire nation.",
      ],
      [
        "It means that separation itself is unequal, whatever the buildings are like.",
        null,
      ],
      ["It means that schools must be equal in size.", "Size was not the point."],
    ],
    "A",
    "“Inherently” means by its nature. New books could not fix the problem.",
    "Would equal buildings have satisfied the Court?",
    warren,
  ),
  question(
    "who-responds",
    1,
    "medium",
    "In 1957, President Eisenhower sent soldiers to Little Rock, Arkansas. What does this demonstrate about the branches?",
    [
      [
        "The president may overturn a ruling that he does not like.",
        "He was enforcing the ruling.",
      ],
      [
        "Congress commands the Army in an emergency.",
        "The president is commander in chief.",
      ],
      [
        "States may ignore the Court if their voters agree.",
        "The troops were sent because Arkansas had tried to.",
      ],
      ["The courts may need the executive to enforce their rulings.", null],
    ],
    "A",
    "Courts have no army. They depend on others to carry out what they decide.",
    "Recall what Hamilton said about the courts in Federalist No. 78.",
  ),
  question(
    "three-laws",
    1,
    "medium",
    "A hotel owner in 1965 says that whom he serves is his own business. Which answer fits the Civil Rights Act?",
    [
      ["Hotels serve travelers between states, so Congress may regulate them.", null],
      [
        "Hotels are owned by the government, so the First Amendment applies.",
        "This hotel is private.",
      ],
      [
        "Hotels are schools under the law, so Title IX applies.",
        "They are not, and Title IX came later.",
      ],
      [
        "Hotels must follow the wishes of a majority of their guests in all things.",
        "No law says this.",
      ],
    ],
    "D",
    "Congress used its power over commerce to reach private businesses.",
    "Which power of Congress reaches a private business?",
  ),
  question(
    "who-responds",
    5,
    "hard",
    "Which evidence best supports the claim that court rulings alone may not bring change?",
    [
      [
        "The vote in Brown was unanimous.",
        "This shows agreement on the Court rather than what happened afterward.",
      ],
      [
        "Ten years after Brown, about 1 percent of Black children in the South were in school with white children.",
        null,
      ],
      [
        "Thurgood Marshall, who argued Brown, later became a justice.",
        "This is true but does not bear on the claim.",
      ],
      [
        "Brown overturned a case that had been decided in 1896.",
        "This shows how the law changed rather than how schools did.",
      ],
    ],
    "D",
    "The law had changed, and the schools had hardly changed at all.",
    "Identify a result in real life.",
  ),
  question(
    "brown",
    2,
    "hard",
    "A city’s schools are separate today because neighborhoods are separate, though no law requires it. Why might Brown not settle a case about these schools?",
    [
      ["Brown was about private schools only.", "It was about public schools."],
      ["Brown was overturned by the Civil Rights Act.", "It is still the law."],
      ["Brown was about separation that was ordered by law.", null],
      [
        "Brown was decided under the First Amendment, and this case is not about speech.",
        "It was decided under the Fourteenth.",
      ],
    ],
    "B",
    "Brown dealt with de jure segregation. This is de facto segregation, and courts have treated the two differently.",
    "What caused the separation in each case?",
  ),
]);
