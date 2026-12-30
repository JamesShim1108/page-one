// Original practice questions for Topic 7.4. t-numbered items belong to the Unit 7
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.sinclairJungle };

export const bank = topicBank("7.4", [
  mc(
    "q01",
    "muckrakers",
    "1.A",
    "The word “muckrakers” described",
    1,
    "journalists who exposed corruption and abuse",
    [
      ["farmers who joined the Grange", "This was an earlier movement."],
      [
        "members of Congress who voted against all of the new regulations",
        "They were not known by this name.",
      ],
      ["workers who cleaned city streets", "The word was a figure of speech."],
    ],
    "Theodore Roosevelt used the name as a complaint, and the writers were proud of it.",
    "The “Congress” choice is plausible because it is also about politics in this era, but the muckrakers were writers.",
  ),
  mc(
    "q02",
    "muckrakers",
    "1.B",
    "Compared with the Populists, Progressive reformers were more likely to be",
    3,
    "from the middle class of the cities",
    [
      ["poor farmers from the South and the Plains", "This describes the Populists."],
      ["opposed to any role for women in public life", "Many leaders were women."],
      [
        "supporters of a return to the money and banking system that had existed before 1860",
        "They looked forward rather than back.",
      ],
    ],
    "Teachers, doctors, social workers, and journalists filled the movement.",
    "The “poor farmers” choice is plausible because farmers had made some of the same demands, but they had done so earlier and in another party.",
  ),
  mc(
    "q03",
    "national-laws",
    "1.A",
    "The Seventeenth Amendment made government more democratic by providing for",
    2,
    "the direct election of senators",
    [
      ["a national income tax", "This was the Sixteenth Amendment."],
      ["the vote for women in every state", "This was the Nineteenth Amendment."],
      ["a limit of two terms for each president", "This came in 1951."],
    ],
    "Before 1913, state legislatures had chosen senators.",
    "The “vote for women” choice is plausible because it also widened democracy, but it came in 1920 with the Nineteenth Amendment.",
    { kc: ["KC-7.1.II.B"] },
  ),
  mc(
    "q04",
    "divided",
    "3.B",
    "Which evidence best supports the claim that Progressives did not fight for all Americans?",
    0,
    "The Wilson administration segregated federal offices",
    [
      [
        "Congress passed a law against unsafe food and drugs",
        "This helped the public as a whole.",
      ],
      ["Women won the right to vote in some western states", "This widened rights."],
      [
        "Several cities hired trained managers to run their services in place of elected bosses",
        "This was a debate over experts rather than over race.",
      ],
    ],
    "Many Progressives supported segregation or said nothing about it.",
    "The “managers” choice is plausible because it did reduce the voice of some voters, but segregation is the clearer example of exclusion.",
    { kc: ["KC-7.1.II.D"] },
  ),
  mc(
    "q05",
    "divided",
    "1.B",
    "Which pair of reforms best shows a disagreement among Progressives about democracy?",
    1,
    "The initiative and the city manager",
    [
      ["The income tax and the tariff", "Both were about revenue."],
      ["The settlement house and the public playground", "Both served city families."],
      [
        "The Meat Inspection Act and the Pure Food and Drug Act, both of 1906",
        "Both protected consumers.",
      ],
    ],
    "The initiative gave voters more direct power, and the city manager gave more power to experts.",
    "The “income tax” choice is plausible because people did argue over it, but it was not a question of voters or experts.",
    { kc: ["KC-7.1.II.D"] },
  ),
  mc(
    "q06",
    "nature",
    "1.B",
    "John Muir and Gifford Pinchot disagreed most over whether",
    3,
    "forests should be used with care or left alone",
    [
      ["national parks should exist at all", "Both supported parks."],
      [
        "the government should sell all of its land to private lumber companies",
        "Neither man wanted this.",
      ],
      ["farmers should be given free land", "This was not their quarrel."],
    ],
    "Pinchot, a conservationist, wanted wise use. Muir, a preservationist, wanted wild places kept as they were.",
    "The “parks” choice is plausible because the two men did argue about land in a park, but both wanted parks.",
    { lo: "E", kc: ["KC-7.1.II.C"] },
  ),
  mc(
    "q07",
    "national-laws",
    "5.B",
    "Which of the following most directly led to the Meat Inspection Act of 1906?",
    0,
    "Public anger after a novel described filthy packing plants",
    [
      ["A strike by farmers who raised cattle", "No such strike led to the law."],
      [
        "A ruling by the Supreme Court on trade between states",
        "The Court did not rule this.",
      ],
      ["A request by packers for less inspection", "The law gave more inspection."],
    ],
    "Upton Sinclair’s The Jungle came out that year.",
    "The “packers” choice is plausible because large packers did accept inspection in the end, but public anger came first.",
    { r: "causation", kc: ["KC-7.1.II.B"] },
  ),
  mc(
    "q08",
    "nature",
    "5.A",
    "Preservationists and conservationists were alike in that both",
    2,
    "supported national parks and government action",
    [
      [
        "wanted dams in every river valley",
        "Preservationists fought a dam at Hetch Hetchy.",
      ],
      [
        "opposed the policies of Theodore Roosevelt on every point",
        "Both groups worked with him.",
      ],
      ["thought that natural resources would never run out", "Both feared overuse."],
    ],
    "They disagreed on what the government should allow on the land that it protected.",
    "The “dams” choice is plausible because some conservationists did support dams, but preservationists did not.",
    { r: "comparison", lo: "E", kc: ["KC-7.1.II.C"] },
  ),
  mc(
    "t01",
    "muckrakers",
    "1.B",
    "Which problem of industrial society is the excerpt mainly about?",
    2,
    "Food made without regard for the health of the public",
    [
      [
        "Low prices that ruined farmers who raised cattle",
        "The excerpt concerns the plant rather than the farm.",
      ],
      ["The use of children in the coal mines", "No children or mines appear."],
      ["The rise of labor unions in the cities", "Unions are not mentioned."],
    ],
    "Sinclair describes spoiled meat, dirt, and poison that went into the sausage.",
    "The “low prices” choice is plausible because the passage is about the meat business, but it shows what buyers were sold.",
    { ...T },
  ),
  mc(
    "t02",
    "muckrakers",
    "2.A",
    "Sinclair’s purpose in this passage was most likely to",
    1,
    "shock readers into demanding change",
    [
      [
        "praise packing companies for wasting nothing",
        "The details are meant to disgust.",
      ],
      [
        "teach readers how to make sausage at home for less money than it cost in stores",
        "It is not a guide.",
      ],
      [
        "record a visit by government inspectors",
        "Inspectors do not appear in the excerpt.",
      ],
    ],
    "The disgusting details are chosen for their effect on readers who ate such meat.",
    "The “wasting nothing” choice is plausible because the plant does use everything, but the author presents this as a horror.",
    { ...T },
  ),
  mc(
    "t03",
    "national-laws",
    "5.B",
    "Which of the following was the most direct result of writing like that in the excerpt?",
    3,
    "Federal laws on meat, food, and drugs",
    [
      ["The breakup of the United States Steel Corporation", "It was not broken up."],
      [
        "A ban on the sale of meat across state lines",
        "Meat was inspected rather than banned.",
      ],
      [
        "An amendment to the Constitution that ended child labor throughout the nation",
        "Such an amendment was never ratified.",
      ],
    ],
    "Congress passed the Meat Inspection Act and the Pure Food and Drug Act in 1906.",
    "The “ban” choice is plausible because Congress did use its power over trade between states, but to inspect meat.",
    { ...T, r: "causation", kc: ["KC-7.1.II.B"] },
  ),
]);
