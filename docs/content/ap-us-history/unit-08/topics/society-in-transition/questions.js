// Original practice questions for Topic 8.14. t-numbered items belong to the Unit 8
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.carterConfidence };

export const bank = topicBank("8.14", [
  mc(
    "q01",
    "trust",
    "1.B",
    "President Nixon resigned in 1974 because",
    0,
    "he had tried to cover up his campaign’s part in a break-in",
    [
      ["he had lost the election of 1972", "He won it by a very wide margin."],
      ["the Supreme Court had removed him from office", "The Court cannot do so."],
      [
        "Congress had voted to end the war in Vietnam against his wishes and without asking him",
        "The scandal rather than the war brought him down.",
      ],
    ],
    "The House was about to impeach him, and tapes from his own office showed what he had done.",
    "The “Supreme Court” choice is plausible because the Court did order him to hand over the tapes, but he left before he could be removed.",
    { kc: ["KC-8.2.III.E"] },
  ),
  mc(
    "q02",
    "trust",
    "5.B",
    "Which of the following best explains why Americans’ trust in government fell in the 1970s?",
    2,
    "Vietnam, Watergate, and a weak economy came one after another",
    [
      ["The government had stopped holding elections", "Elections went on."],
      [
        "The number of federal programs had fallen to its level in 1900",
        "There were many more.",
      ],
      [
        "Most newspapers had been closed, and people could no longer learn what their leaders did",
        "The press was very active.",
      ],
    ],
    "Each one suggested that leaders could not be believed or could not solve problems.",
    "The “newspapers” choice is plausible because the press played a large part, but it did so by reporting what had gone wrong.",
    { r: "causation", kc: ["KC-8.2.III.E"] },
  ),
  mc(
    "q03",
    "conservatives",
    "1.A",
    "In 1964, Barry Goldwater ran for president on the promise to",
    3,
    "cut federal programs and take a harder line against communism",
    [
      ["expand the Great Society", "This was Johnson’s plan."],
      ["make peace with the Soviet Union at once", "He wanted a tougher policy."],
      [
        "enforce the Civil Rights Act with the help of the army",
        "He had voted against the act.",
      ],
    ],
    "He lost badly, but his supporters went on to build a movement.",
    "The “Great Society” choice is plausible because it was the main issue of the election, but he was against it.",
    { kc: ["KC-8.2.III.C"] },
  ),
  mc(
    "q04",
    "conservatives",
    "5.B",
    "Which of the following did the most to bring evangelical Christians into politics in the 1970s?",
    1,
    "Concern over court rulings and changes in family life",
    [
      ["A law that closed their churches", "The Constitution would not have allowed it."],
      [
        "The election of a president who was not a Christian",
        "No such president was elected.",
      ],
      [
        "A call by the leaders of the counterculture for more prayer in the public schools",
        "This does not fit the counterculture.",
      ],
    ],
    "The rulings on school prayer and on abortion were among the most important.",
    "The “prayer” choice is plausible because prayer in schools was a central issue, but it was the ban on it that upset many believers.",
    { r: "causation", lo: "P", kc: ["KC-8.3.II.C"] },
  ),
  mc(
    "q05",
    "conservatives",
    "1.A",
    "The Moral Majority, founded in 1979 by Jerry Falwell, aimed to",
    0,
    "bring religious conservatives to the polls",
    [
      ["keep churches out of all political debates", "It did the opposite."],
      ["win support for the Equal Rights Amendment", "It opposed the amendment."],
      [
        "raise money for the poor in the cities of the Northeast through federal programs",
        "City poverty was not its subject.",
      ],
    ],
    "It registered large numbers of voters and helped Ronald Reagan in 1980.",
    "The “keep out” choice is plausible because many Baptist leaders had once thought this way, but Falwell changed his mind.",
    { lo: "P", kc: ["KC-8.3.II.C"] },
  ),
  mc(
    "q06",
    "clashes",
    "1.B",
    "In Regents of the University of California v. Bakke (1978), the Supreme Court ruled that",
    2,
    "race could be one factor in admission, but fixed quotas could not be used",
    [
      ["colleges had to admit every student who applied", "No such rule was made."],
      [
        "race could never be considered in any way",
        "The Court allowed it as one factor at that time.",
      ],
      [
        "separate universities for Black and white students were allowed as long as they were equal",
        "This had been rejected long before.",
      ],
    ],
    "Both supporters and critics of affirmative action found something to like and to dislike.",
    "The “never” choice is plausible because it is the position that the Court came to in 2023, but in 1978 it stopped short of this.",
    { kc: ["KC-8.2.III.F"] },
  ),
  mc(
    "q07",
    "clashes",
    "3.B",
    "Which evidence best supports the claim that conflict over race in the 1970s was not limited to the South?",
    3,
    "White crowds in Boston attacked buses that carried Black students",
    [
      [
        "Black voters elected mayors in several cities",
        "This shows progress more than conflict.",
      ],
      [
        "Governor George Wallace of Alabama defended segregation in 1963",
        "This was in the South, and earlier.",
      ],
      [
        "The Voting Rights Act led to a rise in the number of Black voters in Mississippi and Alabama",
        "This concerns the South.",
      ],
    ],
    "A judge had ordered the city to use buses to end segregation in its schools.",
    "The “mayors” choice is plausible because it shows a change in cities outside the South, but it is not an example of conflict.",
    { kc: ["KC-8.2.III.F"] },
  ),
  mc(
    "q08",
    "trust",
    "4.B",
    "The hostage crisis in Iran, which began in 1979, hurt President Carter mainly because it",
    1,
    "made the government look weak for more than a year",
    [
      ["led to a long war between the two nations", "There was no such war."],
      ["forced him to resign", "He served until January 1981."],
      [
        "occurred at a time when the economy was stronger than it had been at any time since 1945",
        "Prices and unemployment were high.",
      ],
    ],
    "The hostages were freed on the day that Ronald Reagan took office.",
    "The “war” choice is plausible because Carter did send a rescue mission, but it failed, and no war followed.",
    { kc: ["KC-8.2.III.E"] },
  ),
  mc(
    "t01",
    "trust",
    "3.A",
    "According to the excerpt, the greatest danger to the United States was",
    2,
    "a loss of faith in the future and in one another",
    [
      ["an attack by the Soviet Union", "He says that the nation was at peace."],
      [
        "a lack of natural resources such as oil and coal",
        "The speech deals with energy, but this is not the danger that he names here.",
      ],
      [
        "a loss of political rights and civil liberties, which were no longer protected by the courts",
        "He says that these will endure.",
      ],
    ],
    "He calls it “a crisis of confidence.”",
    "The “oil” choice is plausible because the speech was about energy, but he says that the deeper problem is one of spirit.",
    { ...T, kc: ["KC-8.2.III.E"] },
  ),
  mc(
    "t02",
    "trust",
    "4.A",
    "What was happening in the country when Carter gave this speech?",
    0,
    "Rising prices, long lines for gasoline, and the memory of Watergate",
    [
      [
        "The fast growth and high hopes of the early 1960s",
        "The mood had changed by 1979.",
      ],
      [
        "The victory of the United States in the Cold War",
        "This was more than ten years away.",
      ],
      [
        "The first months of the war in Vietnam in 1965",
        "This was in the middle of the 1960s.",
      ],
    ],
    "By the summer of 1979, prices were rising by more than 10 percent a year.",
    "The “early 1960s” choice is plausible because Carter looks back to a time of confidence, but he says that it had been lost.",
    { ...T, kc: ["KC-8.2.III.E"] },
  ),
  mc(
    "t03",
    "conservatives",
    "5.B",
    "How did Ronald Reagan respond in 1980 to views like those in the excerpt?",
    3,
    "He said that the problem was the government and not the people",
    [
      ["He agreed that Americans had lost their way", "He told them that they had not."],
      [
        "He promised to give the government more control over oil",
        "He wanted less control.",
      ],
      [
        "He called on voters to live with less and to expect slower growth in the years to come",
        "He spoke of growth and hope.",
      ],
    ],
    "His hopeful tone was a large part of his appeal.",
    "The “agreed” choice is plausible because he did speak of a crisis, but he put the blame somewhere else.",
    { ...T, r: "causation", kc: ["KC-8.2.III.C"] },
  ),
]);
