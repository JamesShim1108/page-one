import { bank as build, question, quote } from "../../../kit.js";

const standards = quote(
  "The needs of a ranching county and the needs of a great city are not the same. The people who live in each should set the course for their own schools.",
  "From a speech written for practice",
);

export const bank = build("4.10", [
  question(
    "who-decides",
    1,
    "easy",
    "On an issue such as public health, which position is most typical of liberals?",
    [
      [
        "No level of government should play any part.",
        "This is closer to a libertarian view.",
      ],
      [
        "Private groups should replace all public programs.",
        "This is closer to a libertarian view.",
      ],
      [
        "States should act alone, without national money.",
        "This is closer to a conservative view.",
      ],
      ["The national government should play a larger role.", null],
    ],
    "C",
    "Liberals tend to want the same services for people in every state.",
    "Match the ideology with a level of government.",
  ),
  question(
    "who-decides",
    1,
    "easy",
    "Which is most typical of a libertarian view of social issues?",
    [
      ["Adults should make their own choices with little interference.", null],
      [
        "States should pass laws that protect traditional values.",
        "This is more typical of a conservative.",
      ],
      [
        "Congress should pass laws to expand public services.",
        "This is more typical of a liberal.",
      ],
      [
        "The president should decide each issue by executive order.",
        "This gives the government more control, not less.",
      ],
    ],
    "B",
    "Libertarians want the government to protect liberty and property and to stop there.",
    "Look for the smallest role for government at every level.",
  ),
  question(
    "who-decides",
    4,
    "medium",
    "Which ideology does the speaker’s argument fit best?",
    [
      [
        "Liberal, because it calls for the same standards everywhere",
        "The speaker rejects this.",
      ],
      ["Conservative, because it calls for local control", null],
      [
        "Libertarian, because it calls for an end to public schools",
        "The speaker wants local control of schools, not an end to them.",
      ],
      [
        "Liberal, because it says that needs differ from place to place",
        "The difference is used as a reason for local control.",
      ],
    ],
    "C",
    "Conservatives tend to prefer that states and communities decide such questions.",
    "Determine who would run the schools in the speaker’s plan.",
    standards,
  ),
  question(
    "in-the-courts",
    1,
    "medium",
    "After Dobbs v. Jackson Women’s Health Organization (2022), who may decide most rules on abortion?",
    [
      [
        "The Supreme Court alone, case by case",
        "It said that the Constitution does not protect such a right, and it left the issue to others.",
      ],
      [
        "No one, because the ruling banned it in every state",
        "The ruling banned nothing. States have chosen different laws.",
      ],
      ["Elected lawmakers, including those in each state", null],
      [
        "The Department of Health and Human Services",
        "The ruling gave no such power to an agency.",
      ],
    ],
    "B",
    "The ruling returned the issue to “the people and their elected representatives.”",
    "Determine who holds the power after the ruling.",
  ),
  question(
    "in-the-courts",
    1,
    "medium",
    "Supporters of school vouchers say that parents, and not the government, should choose where children learn. Which core value do they stress?",
    [
      ["Rule of law", "They are not speaking of equal treatment by courts."],
      ["Equality of outcome", "They do not promise equal results."],
      ["Popular sovereignty", "This concerns the source of government power."],
      ["Individualism", null],
    ],
    "C",
    "They want each family to make its own choice.",
    "Consider the value that puts personal choice first.",
  ),
  question(
    "over-time",
    1,
    "medium",
    "The No Child Left Behind Act (2002) required yearly tests as a condition of national money. How did it change federalism?",
    [
      ["It gave the national government more influence over schools.", null],
      ["It ended the role of states in running their schools.", "States still ran them."],
      [
        "It moved control of schools from states to the courts.",
        "Courts gained no such role.",
      ],
      [
        "It gave states the money with no conditions attached.",
        "The tests were a condition.",
      ],
    ],
    "D",
    "States that wanted the money had to accept the national rule.",
    "Conditions on money are a way to gain influence.",
  ),
  question(
    "over-time",
    5,
    "hard",
    "A student claims, “Republicans always give power to states, and Democrats always give it to the nation.” Which fact best challenges this?",
    [
      [
        "A Democratic president signed the education act of 1965.",
        "It expanded the national role, as the student would expect.",
      ],
      [
        "Republican platforms often call for local control of schools.",
        "This is what the student would expect.",
      ],
      [
        "A Republican president signed a law in 2002 that tied school money to national rules.",
        null,
      ],
      [
        "Democratic platforms often call for national action on health care and on the climate.",
        "This fits the claim.",
      ],
    ],
    "D",
    "One clear exception is enough to defeat “always.”",
    "Find the fact that goes against what the claim predicts.",
  ),
  question(
    "who-decides",
    1,
    "hard",
    "A conservative and a libertarian both oppose a national ban on a drug. How might their reasons differ?",
    [
      [
        "The conservative wants more federal agents, and the libertarian wants fewer.",
        "A person who opposes the ban on these grounds would not want more agents.",
      ],
      [
        "The conservative may want states to decide, and the libertarian may want each adult to decide.",
        null,
      ],
      [
        "The conservative may want each adult to decide, and the libertarian may want Congress to decide.",
        "A libertarian would not want Congress to decide.",
      ],
      [
        "They cannot differ, because two people who oppose the same policy must share an ideology.",
        "People often reach one position for different reasons.",
      ],
    ],
    "C",
    "Both reject national control, but one would hand the power to states and the other to individuals.",
    "Determine who would hold the power if each one won.",
  ),
]);
