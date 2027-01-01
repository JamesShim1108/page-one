// Original practice questions for Topic 7.15.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("7.15", [
  mc(
    "q01",
    "two-wars",
    "5.A",
    "The home fronts of World War I and World War II were most alike in that both wars",
    0,
    "brought new jobs in industry to women and Black Americans",
    [
      ["began with an attack on American soil", "This was true only of the second."],
      [
        "ended with the Senate’s refusal of a peace treaty",
        "This was true only of the first.",
      ],
      [
        "led to the mass incarceration of one group of citizens on the West Coast",
        "This was true only of the second.",
      ],
    ],
    "In each war, factories needed workers, and both groups moved into new jobs.",
    "The “incarceration” choice is plausible because civil liberties were limited in both wars, but the methods and targets differed.",
    { r: "comparison", kc: ["KC-7.3"] },
  ),
  mc(
    "q02",
    "two-reforms",
    "5.A",
    "The New Deal differed from Progressive reform most clearly in that the New Deal",
    3,
    "gave direct aid and jobs to people in need",
    [
      ["tried to regulate business", "Both did this."],
      ["was led by members of the middle class", "Many in both were."],
      [
        "was blocked by Southern Democrats before any of its laws could be passed",
        "Many laws were passed.",
      ],
    ],
    "Progressives mainly made rules, and the New Deal also spent money on relief.",
    "The “regulate” choice is plausible because it is a main feature of the New Deal, but it is what the two had in common.",
    { r: "comparison", kc: ["KC-7.1.II", "KC-7.1.III"] },
  ),
  mc(
    "q03",
    "two-reforms",
    "5.A",
    "Progressives and New Dealers were alike in that both",
    1,
    "expanded the role of the federal government in the economy",
    [
      [
        "acted in answer to the same depression",
        "The Progressive Era was mostly prosperous.",
      ],
      ["ended segregation in the federal government", "Neither did this."],
      [
        "wanted the government to own most of the nation’s factories and farms",
        "Neither wanted this.",
      ],
    ],
    "The Federal Reserve of 1913 and the SEC of 1934 both came from this belief.",
    "The “own” choice is plausible because critics of both used the word “socialism,” but both kept private ownership.",
    { r: "comparison", kc: ["KC-7.1.II", "KC-7.1.III"] },
  ),
  mc(
    "q04",
    "thesis",
    "3.D",
    "Which of the following would be the best thesis for an essay that compares the effects of the two world wars on American society?",
    2,
    "Although both wars opened jobs, the second changed the nation more, because it lasted longer and left it a world power",
    [
      [
        "Both world wars had many effects on American society, and some were alike while others were not",
        "This takes no position.",
      ],
      [
        "The United States fought in World War I and in World War II, and it was on the winning side in both",
        "This is a fact rather than an argument.",
      ],
      [
        "World War II began in 1939, when Germany invaded Poland",
        "This is not about the prompt.",
      ],
    ],
    "It takes a position on both likeness and difference, and it gives a reason.",
    "The “many effects” choice is plausible because it mentions both sides of a comparison, but it could be written without any knowledge.",
    { kc: ["KC-7.3"] },
  ),
  mc(
    "q05",
    "two-wars",
    "3.B",
    "Which pair of facts gives the best evidence for a comparison of civil liberties in the two wars?",
    0,
    "The Sedition Act of 1918 and Executive Order 9066 of 1942",
    [
      [
        "The Zimmermann telegram and the attack on Pearl Harbor",
        "These are causes of war.",
      ],
      [
        "The Treaty of Versailles and the founding of the United Nations",
        "These are about peace.",
      ],
      [
        "The income tax of 1913 and the Social Security tax of 1935",
        "These are about revenue rather than about war.",
      ],
    ],
    "Each one limited the rights of people at home in the name of safety.",
    "The “Zimmermann” choice is plausible because it also pairs one fact from each war, but the subject is why the nation fought.",
    { kc: ["KC-7.3"] },
  ),
  mc(
    "q06",
    "two-debates",
    "5.A",
    "Opponents of annexing the Philippines in 1899 and opponents of the League of Nations in 1919 were most alike because both",
    3,
    "appealed to the nation’s tradition of staying out of others’ affairs",
    [
      ["were led by President Wilson", "Wilson supported the League."],
      [
        "wanted the nation to win more colonies overseas",
        "The first group opposed this.",
      ],
      [
        "argued that the United States should pay for the rebuilding of Europe",
        "Neither argued this.",
      ],
    ],
    "Both could quote Washington’s warning about foreign entanglements.",
    "The “colonies” choice is plausible because colonies were at the center of the first debate, but that group was against them.",
    { r: "comparison", kc: ["KC-7.3.I", "KC-7.3.II"] },
  ),
  mc(
    "q07",
    "two-reforms",
    "3.B",
    "A student claims that both Progressive and New Deal reform left racial inequality in place. Which evidence best supports the claim for both?",
    1,
    "Federal offices were segregated under Wilson, and farm workers were left out of Social Security",
    [
      [
        "The Nineteenth Amendment was ratified, and Eleanor Roosevelt spoke for civil rights",
        "Neither fact shows inequality left in place.",
      ],
      [
        "The NAACP was founded in 1909, and Black voters moved to the Democratic Party",
        "These show Black political action.",
      ],
      [
        "Trusts were broken up, and banks were insured",
        "These facts are about the economy.",
      ],
    ],
    "The student has one specific fact for each era, and each fits the claim.",
    "The “NAACP” choice is plausible because it deals with race in both eras, but it shows a response to inequality rather than what the reforms did.",
    { kc: ["KC-7.1.II", "KC-7.1.III"] },
  ),
  mc(
    "q08",
    "thesis",
    "5.A",
    "Which comparison of internal migration in the two halves of the period is most accurate?",
    2,
    "In both world wars, Black Southerners moved north and west for industrial jobs",
    [
      [
        "In the 1910s people moved to cities, and in the 1940s most moved back to farms",
        "The move to cities went on.",
      ],
      [
        "In both halves, the government chose where each family would live",
        "It did not.",
      ],
      [
        "In the 1930s people moved to the Plains because of good rain and rising crop prices",
        "Drought drove people off the Plains.",
      ],
    ],
    "War work was the strongest pull each time, and segregation was a push.",
    "The “back to farms” choice is plausible because it sets up a contrast, but the farm population kept falling.",
    { r: "comparison", kc: ["KC-7.2.II"] },
  ),
  // Asked only by the shrinking book, and not by any quiz.
  {
    id: "b1",
    s: "two-debates",
    sub: "5.B",
    r: "comparison",
    lo: "O",
    kc: ["KC-7.3.I", "KC-7.3.II"],
    q: "Which of the following was a difference between the debate over the Philippines in 1899 and the debate over the League of Nations in 1919?",
    right:
      "In 1899, those who wanted to stay out of foreign affairs lost, and in 1919, they won.",
    at: 1,
    wrong: [
      [
        "Only in 1899 did one side quote George Washington’s advice.",
        "Washington’s advice was quoted in both debates.",
      ],
      [
        "In 1899, those who wanted to stay out of foreign affairs won, and in 1919, they lost.",
        "The Senate approved the treaty that annexed the Philippines and rejected the one that included the League.",
      ],
      [
        "In 1899, the question was about trade, and in 1919, it was about immigration.",
        "The questions were about ruling others and about making promises to others.",
      ],
    ],
    why: "The United States annexed the Philippines in 1899, and it never joined the League of Nations.",
    d: "The choice that reverses the results has the correct groups but the wrong outcomes.",
    near: 2,
  },
]);
