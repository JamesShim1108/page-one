// Original practice questions for Topic 8.11.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("8.11", [
  mc(
    "q01",
    "women",
    "1.B",
    "Betty Friedan’s book The Feminine Mystique (1963) argued that many women",
    1,
    "were unhappy with a life limited to home and family",
    [
      ["did not want the right to vote or to hold office", "Women had voted since 1920."],
      [
        "should leave politics and public life to men",
        "She helped to found a political group.",
      ],
      [
        "were already treated as the equals of men at home and at work",
        "She argued that they were not.",
      ],
    ],
    "In 1966, she helped to found the National Organization for Women.",
    "The “already treated” choice is plausible because some readers said this in reply, but the book says the opposite.",
    { kc: ["KC-8.2.II.A"] },
  ),
  mc(
    "q02",
    "women",
    "1.A",
    "Title IX, passed in 1972, bans discrimination by sex in",
    3,
    "schools that receive federal money",
    [
      ["the armed forces", "These followed other rules."],
      ["private clubs", "The law did not cover them."],
      [
        "the election of members of Congress and of the president",
        "It concerns education.",
      ],
    ],
    "It is best known for its effect on college and high school sports.",
    "The “armed forces” choice is plausible because women’s roles there also changed in the 1970s, but through other decisions.",
    { kc: ["KC-8.2.II.A"] },
  ),
  mc(
    "q03",
    "women",
    "5.B",
    "The Equal Rights Amendment failed mainly because",
    0,
    "opponents such as Phyllis Schlafly stopped it in enough states",
    [
      ["Congress never voted on it", "Congress passed it in 1972."],
      ["the Supreme Court ruled against it", "The Court did not rule on it."],
      [
        "no state was willing to ratify it in the first year after Congress had acted",
        "More than twenty did so.",
      ],
    ],
    "It fell three states short of the number that it needed by the deadline in 1982.",
    "The “no state” choice is plausible because it did fall short, but by only a few states.",
    { r: "causation", kc: ["KC-8.2.II.A"] },
  ),
  mc(
    "q04",
    "latino-and-indian",
    "1.A",
    "Cesar Chavez and Dolores Huerta are best known for",
    2,
    "organizing farmworkers in California",
    [
      [
        "leading the takeover of Alcatraz Island in 1969",
        "This was done by American Indian activists.",
      ],
      ["writing the Immigration Act of 1965", "Members of Congress wrote it."],
      [
        "bringing the case that ended separate schools for Mexican American children in 1947",
        "This was Mendez v. Westminster.",
      ],
    ],
    "Their union asked the entire country to stop buying grapes, and in 1970 the growers signed contracts.",
    "The “separate schools” choice is plausible because it is an important victory for Mexican Americans, but it came twenty years earlier.",
    { kc: ["KC-8.2.II.B"] },
  ),
  mc(
    "q05",
    "latino-and-indian",
    "1.B",
    "The primary goal of the American Indian Movement was to",
    0,
    "win respect for treaties and the right of tribes to govern themselves",
    [
      [
        "divide the land of the tribes into private farms",
        "This was the Dawes Act of 1887.",
      ],
      [
        "end the reservations and move people to cities",
        "This had been federal policy in the 1950s, and activists opposed it.",
      ],
      ["join the tribes together into one new state", "This was not its goal."],
    ],
    "In 1975, Congress passed a law that gave tribes more control over schools and services.",
    "The “end the reservations” choice is plausible because many activists did live in cities, but they fought against this policy.",
    { kc: ["KC-8.2.II.B"] },
  ),
  mc(
    "q06",
    "latino-and-indian",
    "5.A",
    "The United Farm Workers and the Montgomery bus boycott were alike in that both",
    3,
    "used the power of buyers to put pressure on businesses",
    [
      ["were led by the same person", "Chavez led one, and King led the other."],
      ["occurred in California", "Montgomery is in Alabama."],
      [
        "were mainly aimed at winning the vote for people who had been kept from the polls",
        "Neither was about voting.",
      ],
    ],
    "One asked people not to ride, and the other asked them not to buy grapes.",
    "The “led by” choice is plausible because the leaders did admire each other, but they led separate movements.",
    { r: "comparison", kc: ["KC-8.2.II.B"] },
  ),
  mc(
    "q07",
    "lgbtq",
    "4.B",
    "The events at the Stonewall Inn in New York in 1969 are important because they",
    1,
    "helped to turn a small movement for gay rights into a large and public one",
    [
      [
        "were the first time that gay Americans had ever organized to ask for equal rights",
        "Groups such as the Mattachine Society dated from the 1950s.",
      ],
      ["led Congress to pass a national law on marriage", "This did not happen then."],
      [
        "ended police raids across the United States within a few weeks",
        "Raids went on in many places.",
      ],
    ],
    "The first Pride marches were held one year later.",
    "The “first time” choice is plausible because Stonewall is often called the beginning, but it built on earlier work.",
    { kc: ["KC-8.2.II.A"] },
  ),
  mc(
    "q08",
    "women",
    "5.B",
    "Many young women who joined the feminist movement in the late 1960s had first",
    2,
    "worked for civil rights or peace, and been treated as less than equal",
    [
      ["served in Congress for many years", "They were mostly students."],
      ["supported the views of Phyllis Schlafly", "She opposed the movement."],
      [
        "taken part in the campaign for the Nineteenth Amendment in the years before 1920",
        "That was two generations earlier.",
      ],
    ],
    "They saw that even groups that spoke of equality left women to make the coffee.",
    "The “Nineteenth Amendment” choice is plausible because it is part of the same long history, but these activists were young in the 1960s.",
    { r: "causation", kc: ["KC-8.3.II.B.i"] },
  ),
  // Asked only by the shrinking book, and not by any quiz.
  {
    id: "b1",
    s: "lgbtq",
    sub: "1.B",
    lo: "L",
    kc: ["KC-8.2.II.A"],
    q: "Which of the following was a later result of the movement that grew after the events at the Stonewall Inn in 1969?",
    right:
      "The American Psychiatric Association stopped listing homosexuality as a mental illness.",
    at: 3,
    wrong: [
      [
        "Police in New York stopped all raids on the day after the events.",
        "The movement took years to change laws and police practice.",
      ],
      [
        "Small groups began to meet quietly for the first time.",
        "Such groups had existed since the 1950s, before Stonewall.",
      ],
      [
        "Congress added gay rights to the Civil Rights Act of 1964.",
        "The act was not changed in this way after Stonewall.",
      ],
    ],
    why: "The change came in 1973, after years of public protest and pressure.",
    d: "The choice about small groups describes the 1950s, before the movement became large and public.",
    near: 1,
  },
]);
