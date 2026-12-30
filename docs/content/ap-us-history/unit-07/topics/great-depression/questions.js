// Original practice questions for Topic 7.9. t-numbered items belong to the Unit 7
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.unemploymentTable };

export const bank = topicBank("7.9", [
  mc(
    "q01",
    "causes",
    "1.B",
    "Which of the following statements best describes the link between the stock market crash of 1929 and the Great Depression?",
    2,
    "The crash exposed deep weaknesses that were already there",
    [
      [
        "The crash was the only cause of the Depression",
        "Historians point to several causes.",
      ],
      ["The crash came after ten years of depression", "It came at the start."],
      [
        "The crash hurt only the people who owned stock, and other Americans never felt its effects",
        "It spread through banks, spending, and jobs.",
      ],
    ],
    "Farm debt, weak banks, unequal incomes, and too many goods made the fall much worse.",
    "The “only cause” choice is plausible because the crash did set off panic, but the economy was already weak.",
    { kc: ["KC-7.1.I.C"] },
  ),
  mc(
    "q02",
    "causes",
    "5.B",
    "Why did the failure of a bank in the early 1930s hurt so many people?",
    0,
    "Depositors lost their savings, since there was no insurance",
    [
      ["Banks were owned by the federal government", "They were private."],
      [
        "Every bank was required to give its customers free land when it closed",
        "No such rule existed.",
      ],
      ["Banks employed most of the workers in the nation", "Few people worked in banks."],
    ],
    "Fear of losing money led to runs, and runs made more banks fail.",
    "The “federal government” choice is plausible because Washington did step in later, but only by insuring deposits.",
    { r: "causation", kc: ["KC-7.1.I.C"] },
  ),
  mc(
    "q03",
    "spiral",
    "5.B",
    "When companies laid off workers in 1930 and 1931, the most direct result was that",
    3,
    "people bought less, and other companies cut jobs too",
    [
      ["the price of stocks rose quickly", "Prices kept falling."],
      [
        "farmers were able to sell more food in the cities",
        "They sold less, at lower prices.",
      ],
      [
        "the government had to pay each worker a pension that was set by law",
        "Social Security came in 1935.",
      ],
    ],
    "Less pay meant less spending, which meant still less pay.",
    "The “pension” choice is plausible because it is about help for those without work, but no such help existed yet.",
    { r: "causation" },
  ),
  mc(
    "q04",
    "causes",
    "1.A",
    "The Hawley-Smoot Tariff of 1930 made the Depression worse by",
    1,
    "leading other nations to raise their own tariffs",
    [
      ["cutting the price of all goods from Europe", "It raised those prices."],
      ["giving loans to nations that then went to war", "It did not relate to loans."],
      [
        "ending the income tax, which left the government with no money for relief",
        "It did not end the tax.",
      ],
    ],
    "World trade fell sharply, and American farmers and factories lost customers.",
    "The “cutting” choice is plausible because it is about the price of imports, but a tariff makes imports cost more.",
    { kc: ["KC-7.1.I.C"] },
  ),
  mc(
    "q05",
    "effects",
    "1.B",
    "President Herbert Hoover’s response to the Depression is best described as",
    0,
    "more active than that of earlier presidents, but against direct relief",
    [
      [
        "a complete refusal to take any type of action at all",
        "He established loans and public works.",
      ],
      [
        "the largest program of direct payments in the nation’s history",
        "He opposed such payments.",
      ],
      ["a plan to put the banks under public ownership", "He did not propose this."],
    ],
    "He thought that aid from Washington would weaken character and local charity.",
    "The “refusal” choice is plausible because many people at the time saw him that way, but he did more than earlier presidents had.",
    { kc: ["KC-7.1.III"] },
  ),
  mc(
    "q06",
    "effects",
    "3.B",
    "Which evidence best supports the claim that the Depression did not affect all groups equally?",
    3,
    "Black workers were often the first to lose their jobs",
    [
      [
        "Unemployment reached almost 25 percent in 1933",
        "This is an average for everyone.",
      ],
      ["Prices for most goods fell between 1929 and 1933", "This affected all buyers."],
      ["Franklin Roosevelt won the election of 1932", "This does not compare groups."],
    ],
    "Unemployment among Black workers was much higher than among white workers.",
    "The “25 percent” choice is plausible because it shows how deep the crisis was, but one national figure hides differences.",
    { kc: ["KC-7.1.III"] },
  ),
  mc(
    "q07",
    "effects",
    "5.B",
    "The Dust Bowl was caused by drought together with",
    2,
    "farming methods that had stripped the grass from the Plains",
    [
      ["a flood that washed away the topsoil", "Wind carried the soil away."],
      ["the building of too many dams", "Dams were not the cause."],
      [
        "a plan by the government to turn the farms of the Plains back into forest",
        "There was no such plan.",
      ],
    ],
    "With no roots to hold it, dry soil blew away in great storms.",
    "The “flood” choice is plausible because both strip away soil, but the problem was a lack of water.",
    { r: "causation", kc: ["KC-7.1.III"] },
  ),
  mc(
    "q08",
    "spiral",
    "4.B",
    "Compared with the panics of 1873 and 1893, the Great Depression led to",
    1,
    "much stronger federal rules for banks and the stock market",
    [
      ["less interest in reform of any kind", "It led to more reform."],
      ["the end of large corporations", "They remained."],
      [
        "a return to the policy of leaving the economy alone, which had failed in 1893",
        "The government did the opposite.",
      ],
    ],
    "The FDIC and the Securities and Exchange Commission both date from the 1930s.",
    "The “leaving alone” choice is plausible because it was the policy in the earlier panics, but the 1930s broke with it.",
    { kc: ["KC-7.1.I.C"] },
  ),
  mc(
    "t01",
    "effects",
    "3.A",
    "Which of the following statements about unemployment does the table support?",
    1,
    "Unemployment was lower in 1937 than in 1933, but still far above the level of 1929",
    [
      [
        "Unemployment fell in every period shown after 1933",
        "It rose between 1937 and 1938.",
      ],
      ["Unemployment returned to its 1929 level by 1935", "It was 20.1 percent in 1935."],
      ["The highest rate of unemployment came in 1938", "The highest was in 1933."],
    ],
    "The three rates are 14.3, 24.9, and 3.2 percent.",
    "The “fell in every period” choice is plausible because the general direction was down, but 1938 was a setback.",
    { ...T, kc: ["KC-7.1.III"] },
  ),
  mc(
    "t02",
    "effects",
    "5.B",
    "The change between 1940 and 1944 was mainly a result of",
    3,
    "production and military service for World War II",
    [
      ["the first programs of the New Deal", "These began in 1933."],
      ["a rise in immigration from Europe", "The war cut immigration."],
      [
        "the end of federal spending on the economy, which let private business grow",
        "Federal spending rose greatly.",
      ],
    ],
    "Factories ran day and night, and millions of people joined the armed forces.",
    "The “New Deal” choice is plausible because it had reduced unemployment earlier, but the rate was still 14.6 percent in 1940.",
    { ...T, r: "causation", kc: ["KC-7.1.III"] },
  ),
  mc(
    "t03",
    "causes",
    "3.B",
    "A historian claims that the New Deal eased the Depression but did not end it. Which figures from the table best support this claim?",
    0,
    "Those for 1933, 1937, and 1940",
    [
      ["Those for 1929 and 1931 only", "These come before the New Deal."],
      ["Those for 1942 and 1944 only", "These show the effect of the war."],
      [
        "The figure for 1929, because it is the lowest one before the war began",
        "One figure cannot show a change.",
      ],
    ],
    "They show a fall from 24.9 to 14.3 percent, and then a rate that was still at 14.6 percent.",
    "The “1942” choice is plausible because it shows when the Depression ended, but it does not show what the New Deal did.",
    { ...T, kc: ["KC-7.1.III"] },
  ),
]);
