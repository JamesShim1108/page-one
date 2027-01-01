import { bank as build, question, stimulus, table } from "../../../kit.js";

const states = stimulus(
  table(
    "Three countries (made up for practice)",
    ["Country", "How its regions are governed"],
    [
      ["X", "Provinces have powers that are protected by the constitution"],
      [
        "Y",
        "The central government appoints regional leaders and can change their powers by law",
      ],
      ["Z", "States collect most of the taxes and run the courts"],
    ],
  ),
);

export const bank = build("4.7", [
  question(
    "systems",
    1,
    "easy",
    "In which type of state does the central government hold most of the power?",
    [
      ["A federal state", "Here, power is shared with regions."],
      ["A unitary state", null],
      ["A failed state", "Here, the government has lost control."],
      ["A multistate nation", "This is a people in more than one state."],
    ],
    "A",
    "In a unitary state, local governments can do only what the central government allows them to do.",
    "“Uni” means one.",
  ),
  question(
    "systems",
    1,
    "easy",
    "Which country is a federal state?",
    [
      [
        "France, with its many departments",
        "Its central government in Paris holds most of the power.",
      ],
      ["Japan, with its 47 prefectures", "It is a unitary state."],
      ["Egypt, with its 27 governorates", "It is a unitary state."],
      ["The United States, with its 50 states", null],
    ],
    "C",
    "Power is divided between the national government and the 50 states, and the Constitution protects this division.",
    "In which one do the regions have powers that the center cannot simply take away?",
  ),
  question(
    "choosing",
    1,
    "easy",
    "Which type of country is most likely to choose a federal system?",
    [
      ["A large country with several cultures", null],
      ["A city with its own government", "It has few regions to share power with."],
      [
        "A state with one very large city and little else",
        "Power tends to gather in the city.",
      ],
      ["A small island with one culture", "A unitary system usually works well there."],
    ],
    "B",
    "A federal system lets regions make some decisions to suit their own people, and this can help to hold the state together.",
    "Where would people in different regions want different laws?",
  ),
  question(
    "effects",
    2,
    "medium",
    "How does a unitary system often affect the way that a country is organized in space?",
    [
      [
        "Power is spread evenly over many cities and regions.",
        "This is more typical of a federal state.",
      ],
      ["Every region has its own army.", "This would not be a unitary state."],
      ["Power and investment gather in the capital.", null],
      [
        "The country has no local governments.",
        "It has them, but their powers are given by the center.",
      ],
    ],
    "A",
    "When decisions are made in one place, offices, jobs, and roads tend to collect there. France and Paris are a common example.",
    "Where would people go if every important decision were made in one city?",
  ),
  question(
    "effects",
    2,
    "medium",
    "Which is an advantage of a federal system?",
    [
      [
        "All of the laws are the same everywhere.",
        "This is more typical of a unitary state.",
      ],
      [
        "Decisions can be carried out quickly in every region.",
        "This is an advantage of a unitary state.",
      ],
      [
        "The capital controls all of the taxes.",
        "In a federal state, regions often have their own.",
      ],
      ["Regions can make laws that fit local needs.", null],
    ],
    "C",
    "A mining region and a farming region may want different rules, and a federal system lets each one have them.",
    "Who decides, and how close are they to the people?",
  ),
  question(
    "systems",
    2,
    "medium",
    "Which country in the table is most likely unitary?",
    [
      ["Country X", "Its provinces have powers that the constitution protects."],
      ["Country Y", null],
      ["None of them", "One of them has regions whose powers come from the center."],
      ["Country Z", "Its states collect most of the taxes."],
    ],
    "D",
    "Its central government appoints the regional leaders and can change their powers.",
    "Where do the regions’ powers come from in each case?",
    states,
  ),
  question(
    "choosing",
    1,
    "hard",
    "Spain is officially unitary, but regions such as Catalonia have their own parliaments and control their schools. What does this demonstrate?",
    [
      ["Spain is a failed state.", "Its government works."],
      ["Unitary states can have no regions.", "They usually do have them."],
      ["Real states can fall between the two types.", null],
      ["Catalonia is an independent state.", "It is a part of Spain."],
    ],
    "A",
    "A unitary state can pass a good deal of power to its regions. The two types are the ends of a scale.",
    "Do the two words describe two boxes or two ends of a line?",
  ),
  question(
    "choosing",
    1,
    "hard",
    "A student writes, “Federal states are democracies, and unitary states are dictatorships.” Which fact best refutes this claim?",
    [
      ["Japan and France are unitary and democratic.", null],
      [
        "Some federal states are much larger in area than others.",
        "Size does not answer the claim.",
      ],
      ["Many states have a capital city.", "This is true of both types."],
      ["The United States is a federal state.", "This fits what the student wrote."],
    ],
    "C",
    "Unitary and federal describe how power is divided between places. They do not say how leaders are chosen.",
    "Identify a country that breaks the student’s rule.",
  ),
]);
