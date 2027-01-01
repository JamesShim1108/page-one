// Original practice questions for Topic 7.12. t-numbered items belong to the Unit 7
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.murphyDissent };

export const bank = topicBank("7.12", [
  mc(
    "q01",
    "arsenal",
    "1.A",
    "Which of the following did the most to end the Great Depression?",
    1,
    "Government spending and hiring for World War II",
    [
      ["The return of the gold standard", "This did not occur."],
      [
        "The first hundred days of the New Deal",
        "Unemployment remained high for years after.",
      ],
      ["The rise in stock prices during 1929", "This came before the Depression."],
    ],
    "Unemployment fell below two percent during the war.",
    "The “New Deal” choice is plausible because it gave real relief, but in 1940 about one worker in seven was still without a job.",
  ),
  mc(
    "q02",
    "arsenal",
    "5.B",
    "Why was American industry so important to the Allied victory?",
    3,
    "It supplied weapons and food to its allies as well as to its own forces",
    [
      [
        "It was the only industry in the world that made airplanes",
        "Several nations made them.",
      ],
      ["It had been moved to Britain for safety", "It remained at home."],
      [
        "It had stopped making tanks in order to make goods for families",
        "It did the opposite.",
      ],
    ],
    "The Soviet Union and Britain both received large amounts of American goods.",
    "The “airplanes” choice is plausible because the United States did make more planes than any other nation, but others made them as well.",
    { r: "causation" },
  ),
  mc(
    "q03",
    "opportunity",
    "1.B",
    "Which of the following statements best describes the effect of the war on women’s work?",
    0,
    "Millions took factory jobs, but many were expected to leave them afterward",
    [
      ["Women were barred from factories for safety", "They were asked to work in them."],
      [
        "Women took jobs only as nurses and teachers",
        "They also built ships and planes.",
      ],
      [
        "Women won equal pay by law in every industry, and most kept their jobs after 1945",
        "Pay remained unequal, and many lost their jobs.",
      ],
    ],
    "The government’s posters asked women to help “for the duration.”",
    "The “equal pay” choice is plausible because the War Labor Board did support the idea, but it was rarely carried out.",
    { kc: ["KC-7.3.III.C.i"] },
  ),
  mc(
    "q04",
    "opportunity",
    "5.B",
    "President Roosevelt banned discrimination in defense industries in 1941 mainly because",
    2,
    "A. Philip Randolph had threatened a march on Washington",
    [
      ["the Supreme Court had ordered him to do so", "No such ruling had been made."],
      ["defense companies had asked for the rule", "Many resisted it."],
      [
        "Congress had passed a civil rights act in the spring of that year",
        "There was no such act.",
      ],
    ],
    "Randolph called off the march when the order was signed.",
    "The “Supreme Court” choice is plausible because courts did become important to civil rights, but this change came from protest.",
    { r: "causation", kc: ["KC-7.3.III.C.i"] },
  ),
  mc(
    "q05",
    "opportunity",
    "1.A",
    "The “Double V” campaign called for victory",
    1,
    "over fascism abroad and racism at home",
    [
      ["in Europe first and then in the Pacific", "This was a military plan."],
      ["for both workers and owners in labor disputes", "This was not its aim."],
      [
        "in two elections in a row for the Democratic Party",
        "It was not a party slogan.",
      ],
    ],
    "A Black newspaper, the Pittsburgh Courier, spread the slogan in 1942.",
    "The “Europe” choice is plausible because it also names two fights, but the campaign was about civil rights.",
    { kc: ["KC-7.3.III.C.i"] },
  ),
  mc(
    "q06",
    "incarceration",
    "1.B",
    "Which of the following statements about the incarceration of Japanese Americans is most accurate?",
    3,
    "Most of those held were citizens of the United States",
    [
      ["Each person was first tried and found guilty of spying", "There were no trials."],
      [
        "It was carried out in Hawaii more than in any other place",
        "Most people in Hawaii were not held.",
      ],
      [
        "It ended when the Supreme Court struck it down in Korematsu v. United States in 1944",
        "The Court upheld the order.",
      ],
    ],
    "About 120,000 people were held, and about two-thirds had been born in the United States.",
    "The “Korematsu” choice is plausible because the case did challenge the policy, but the Court sided with the government.",
    { kc: ["KC-7.3.III.C.i"] },
  ),
  mc(
    "q07",
    "new-arrivals",
    "1.A",
    "The Bracero Program, begun in 1942, brought workers from",
    0,
    "Mexico to farms in the United States",
    [
      ["China to railroads in California", "This happened in the 1860s."],
      ["Southern farms to factories in the North", "This was the Great Migration."],
      [
        "Puerto Rico to army bases in Europe that needed cooks and drivers",
        "This was not the program.",
      ],
    ],
    "Growers said that the war had left them without workers.",
    "The “Southern farms” choice is plausible because that movement was also strong in the war years, but it was within the nation.",
    { kc: ["KC-7.2.II.D"] },
  ),
  mc(
    "q08",
    "new-arrivals",
    "5.B",
    "Government policy toward Mexican workers between 1930 and 1945 is best described as",
    2,
    "contradictory, since it pushed them out and then invited them back",
    [
      [
        "welcoming from start to finish",
        "Hundreds of thousands were pressed to leave in the 1930s.",
      ],
      ["hostile from start to finish", "The Bracero Program asked for workers in 1942."],
      [
        "based on a yearly quota of 2 percent, like the policy toward Italy and Poland",
        "There was no quota for the Western Hemisphere.",
      ],
    ],
    "In the 1930s, many families, some of them citizens, were pushed to go to Mexico.",
    "The “hostile” choice is plausible because there was much hostility, but the need for labor changed the policy.",
    { r: "continuity", kc: ["KC-7.2.II.D"] },
  ),
  mc(
    "t01",
    "incarceration",
    "3.A",
    "Which of the following best states Justice Murphy’s argument?",
    2,
    "Military need does not excuse an order based on race",
    [
      [
        "Judges should never question the army in time of war",
        "He says that there must be limits.",
      ],
      [
        "The order should have included German and Italian citizens as well",
        "He opposes the policy itself.",
      ],
      [
        "The exclusion order was wise, but it came too late",
        "He says that it should not be approved.",
      ],
    ],
    "He says that the claim of necessity had “neither substance nor support.”",
    "The “never question” choice is plausible because he does accept that officers need room to act, but he adds “definite limits.”",
    { ...T, kc: ["KC-7.3.III.C.i"] },
  ),
  mc(
    "t02",
    "incarceration",
    "4.A",
    "The order that Justice Murphy discusses was issued soon after",
    0,
    "the attack on Pearl Harbor",
    [
      ["the end of World War I", "The order was issued in 1942."],
      ["the bombing of Hiroshima", "This came in 1945."],
      [
        "the passage of the immigration law of 1924, which barred people from Japan",
        "This was almost twenty years earlier.",
      ],
    ],
    "President Roosevelt signed Executive Order 9066 in February 1942.",
    "The “immigration law” choice is plausible because it shows older hostility toward the same group, but it was not what set off the order.",
    { ...T, kc: ["KC-7.3.III.C.i"] },
  ),
  mc(
    "t03",
    "incarceration",
    "5.B",
    "The issue in the excerpt is most similar to the issue in",
    3,
    "Schenck v. United States, on speech during World War I",
    [
      ["the Northern Securities case, on railroad trusts", "This was about business."],
      [
        "Marbury v. Madison, on the power of the courts",
        "This was not about rights in wartime.",
      ],
      [
        "the Dawes Act, which divided the land of American Indian nations into farms",
        "This was not about a war.",
      ],
    ],
    "Each case asked how far the government may limit rights in wartime.",
    "The “Dawes Act” choice is plausible because it also shows unfair treatment of a group, but it did not turn on wartime need.",
    { ...T, r: "comparison", kc: ["KC-7.3.III.C.i"] },
  ),
  // Asked only by the shrinking book, and not by any quiz.
  {
    id: "b1",
    s: "incarceration",
    sub: "1.A",
    lo: "L",
    kc: ["KC-7.3.III.C.i"],
    q: "What did the Supreme Court decide in Korematsu v. United States (1944)?",
    right: "It upheld the order that removed Japanese Americans from the West Coast.",
    at: 0,
    wrong: [
      [
        "It ruled that only people who were not citizens could be removed.",
        "About two-thirds of those removed were citizens.",
      ],
      [
        "It ordered the government to pay each survivor $20,000.",
        "Congress did this in 1988.",
      ],
      [
        "It struck down the order that removed Japanese Americans from the West Coast.",
        "Justice Murphy wanted this result, but he was one of three who dissented.",
      ],
    ],
    why: "The Court upheld the order by six votes to three.",
    d: "The choice that the order was struck down describes the view of the three justices who dissented.",
    near: 3,
  },
]);
