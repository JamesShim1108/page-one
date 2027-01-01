// Original practice questions for Topic 8.4. t-numbered items belong to the Unit 8
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.birthsAndTelevision };

export const bank = topicBank("8.4", [
  mc(
    "q01",
    "boom",
    "5.B",
    "Which of the following did the most to support economic growth between 1945 and 1970?",
    1,
    "Federal spending on defense, highways, and education",
    [
      ["A return to high tariffs like those of 1930", "Tariffs were lowered."],
      ["A sharp fall in the number of births", "Births rose."],
      [
        "The end of all borrowing by families, who had learned to fear debt in the 1930s",
        "Borrowing for houses and cars grew.",
      ],
    ],
    "The government also backed cheap home loans and paid for veterans to study.",
    "The “tariffs” choice is plausible because trade policy did matter, but the trend was toward freer trade.",
    { r: "causation", lo: "D" },
  ),
  mc(
    "q02",
    "boom",
    "1.A",
    "The “baby boom” refers to the",
    0,
    "large number of births between 1946 and 1964",
    [
      ["rise in the sale of toys in the 1920s", "The term concerns people."],
      ["growth in the number of immigrants after 1965", "This was a different change."],
      [
        "increase in the number of young people who left high school to work in factories",
        "More were staying in school.",
      ],
    ],
    "At its peak in 1957, more than four million babies were born in a year.",
    "The “immigrants” choice is plausible because it also made the population grow, but it came later and from another cause.",
    { lo: "D" },
  ),
  mc(
    "q03",
    "suburbs",
    "1.B",
    "Federal housing policy after World War II is best described as",
    3,
    "helpful to white families and often closed to Black families",
    [
      [
        "open to all veterans on equal terms",
        "Lenders and officials refused many Black veterans.",
      ],
      [
        "limited to the building of apartments in cities",
        "Most loans went to houses in suburbs.",
      ],
      [
        "opposed to the ownership of homes by people who had to borrow money to buy them",
        "It made such loans much easier.",
      ],
    ],
    "The government would not back loans in many Black neighborhoods, a practice called redlining.",
    "The “equal terms” choice is plausible because this is what the law seemed to promise, but it did not work this way.",
    { lo: "E", kc: ["KC-8.3.I.B"] },
  ),
  mc(
    "q04",
    "suburbs",
    "5.B",
    "The Interstate Highway Act of 1956 most directly helped",
    2,
    "suburbs to grow far from city centers",
    [
      ["railroads to carry more passengers", "Railroads lost passengers."],
      ["farmers to return to the use of horses", "Trucks took over farm transport."],
      [
        "city neighborhoods to remain as they were, since the roads went around them",
        "Many roads cut through them.",
      ],
    ],
    "It paid for more than 40,000 miles of road.",
    "The “neighborhoods” choice is plausible because planners did claim that cities would gain, but many poor neighborhoods were torn apart.",
    { r: "causation", lo: "E", kc: ["KC-8.3.I.B"] },
  ),
  mc(
    "q05",
    "sun-belt",
    "1.A",
    "The Sun Belt is the region that",
    1,
    "stretches from the Southeast to southern California",
    [
      ["lost the most people after 1950", "It gained people."],
      ["grew the nation’s wheat in the 1880s", "This was the Great Plains."],
      [
        "includes the industrial cities around the Great Lakes, such as Detroit and Cleveland",
        "This was later called the Rust Belt.",
      ],
    ],
    "Defense jobs, lower wages, and air conditioning helped to draw people and companies.",
    "The “lost the most” choice is plausible because the map of population did shift, but people were moving to this region.",
    { lo: "E", kc: ["KC-8.3.I.B"] },
  ),
  mc(
    "q06",
    "sun-belt",
    "5.B",
    "One political effect of the growth of the Sun Belt was that",
    0,
    "the South and West gained seats in Congress and power in elections",
    [
      ["the Northeast gained seats in the House", "It lost them."],
      [
        "both parties stopped trying to win votes in Texas and California",
        "These states became more important.",
      ],
      [
        "most presidents after 1964 came from New England, as they had in the early republic",
        "Most came from the South and West.",
      ],
    ],
    "Every president elected from 1964 to 2004 came from a Sun Belt state or had made his career there.",
    "The “Northeast” choice is plausible because seats do move with the census, but they moved the other way.",
    { r: "causation", lo: "E", kc: ["KC-8.3.I.B"] },
  ),
  mc(
    "q07",
    "boom",
    "3.B",
    "Which evidence would best challenge the claim that all Americans shared in the prosperity of the 1950s?",
    2,
    "A 1962 study that found about 40 million people living in poverty",
    [
      [
        "Figures that show a rise in the sale of cars",
        "This supports the idea of prosperity.",
      ],
      [
        "A magazine story about a family in a new suburban house",
        "One family cannot show what was true of all.",
      ],
      [
        "A graph of average family income from 1950 to 1960",
        "An average can hide the poor.",
      ],
    ],
    "Michael Harrington’s book The Other America used such numbers to reach a wide public.",
    "The “average” choice is plausible because it is national data on income, but an average can rise while many people stay poor.",
    { lo: "D" },
  ),
  mc(
    "q08",
    "suburbs",
    "2.B",
    "A 1950s advertisement by a builder shows happy white families in a new suburb. It is best used as evidence of",
    3,
    "what the builder wanted buyers to imagine",
    [
      ["the average income of all American families", "It gives no figures."],
      [
        "the reasons that Black families chose not to live there",
        "Many were not allowed to.",
      ],
      [
        "how the residents felt about their neighbors after ten years of living in the town",
        "It was made to sell the houses first.",
      ],
    ],
    "An advertisement shows hopes and ideals, and who is missing from it can be evidence as well.",
    "The “residents” choice is plausible because it is about life in the suburb, but the source was made by a seller rather than by a resident.",
    { lo: "E", kc: ["KC-8.3.I.B"] },
  ),
  mc(
    "t01",
    "boom",
    "3.A",
    "Which of the following statements does the table support?",
    0,
    "Births rose from 1945 to 1955, and televisions spread even faster",
    [
      ["Births and televisions both fell after 1950", "Both were higher in 1955."],
      [
        "There were more homes with televisions in 1950 than in 1955",
        "The number rose from about 4 million to about 31 million.",
      ],
      [
        "Births were at their highest in 1970, the last year in the table",
        "They were higher in 1955 and in 1960.",
      ],
    ],
    "The number of births in a year rose by about 1.2 million, and homes with televisions went from almost none to 30.7 million.",
    "The “highest in 1970” choice is plausible because televisions were highest in that year, but births were not.",
    { ...T, lo: "D" },
  ),
  mc(
    "t02",
    "boom",
    "5.B",
    "Which of the following best explains the change in births between 1940 and 1955?",
    3,
    "Peace and rising incomes led couples to marry young and have more children",
    [
      ["A new law gave a cash payment for each child", "Congress passed no such law."],
      [
        "Large numbers of immigrants arrived from Asia",
        "Immigration from Asia was still tightly limited.",
      ],
      [
        "The Great Depression ended the use of cars and radios, so that families stayed home",
        "Neither one had ended.",
      ],
    ],
    "Many couples had put off having children during the Depression and the war.",
    "The “law” choice is plausible because the government did support families in other ways, but not with a payment for each birth.",
    { ...T, r: "causation", lo: "D" },
  ),
  mc(
    "t03",
    "suburbs",
    "5.B",
    "The spread of televisions shown in the table most directly contributed to",
    1,
    "a more uniform national culture",
    [
      ["the decline of advertising", "Companies spent more on it."],
      ["the end of professional sports", "Television made sports richer."],
      [
        "a return to local radio dramas as the main form of entertainment in the evening",
        "Radio dramas faded away.",
      ],
    ],
    "Most homes watched the same three networks.",
    "The “local radio” choice is plausible because radio did become more local, but it turned to music and lost its place in the evening.",
    { ...T, r: "causation", lo: "E", kc: ["KC-8.3.II.A"] },
  ),
]);
