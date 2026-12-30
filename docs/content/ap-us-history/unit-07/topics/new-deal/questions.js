// Original practice questions for Topic 7.10. t-numbered items belong to the Unit 7
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.rooseveltSecondInaugural };

export const bank = topicBank("7.10", [
  mc(
    "q01",
    "three-rs",
    "1.A",
    "Which New Deal program was mainly meant to give immediate relief to people without jobs?",
    3,
    "The Works Progress Administration",
    [
      ["The Federal Deposit Insurance Corporation", "This was a reform of banking."],
      [
        "The Securities and Exchange Commission",
        "This was a reform of the stock market.",
      ],
      [
        "The National Labor Relations Board, which protected the right of workers to join unions",
        "This was a reform in labor law.",
      ],
    ],
    "The WPA hired millions of people to build roads, schools, and parks, and to make art.",
    "The “Labor Relations” choice is plausible because it also dealt with workers, but it protected unions and did not give jobs.",
  ),
  mc(
    "q02",
    "three-rs",
    "1.B",
    "The purpose of the Social Security Act of 1935 was to",
    1,
    "give basic support to older people and to the jobless",
    [
      ["pay farmers to grow less", "This was the Agricultural Adjustment Act."],
      ["give free medical care to every American", "It did not include this."],
      [
        "supply loans to companies that were about to fail because of the Depression",
        "This was not its aim.",
      ],
    ],
    "Workers and employers paid into it through a tax on wages.",
    "The “medical care” choice is plausible because Medicare was later added to Social Security, but this was in 1965.",
  ),
  mc(
    "q03",
    "critics",
    "1.A",
    "Senator Huey Long of Louisiana criticized the New Deal because he thought that it",
    0,
    "did too little to take wealth from the rich",
    [
      ["spent too much on the poor", "This was the view of conservatives."],
      [
        "gave too much power to the Supreme Court",
        "The Court had struck down New Deal laws.",
      ],
      [
        "should have been run by the leaders of large banks and companies",
        "He attacked such leaders.",
      ],
    ],
    "His “Share Our Wealth” plan would have put a limit on large fortunes.",
    "The “spent too much” choice is plausible because it was a common criticism, but it came from the other side.",
    { kc: ["KC-7.1.III.B"] },
  ),
  mc(
    "q04",
    "critics",
    "5.B",
    "President Roosevelt proposed adding justices to the Supreme Court in 1937 because the Court had",
    2,
    "struck down several New Deal laws",
    [
      ["refused to hear any cases for four years", "It had heard many."],
      ["ordered him to end the war in Europe", "The war had not begun."],
      [
        "asked Congress for more members so that it could work faster",
        "The justices did not ask for this.",
      ],
    ],
    "Even many Democrats opposed the plan, and it failed.",
    "The “asked for more members” choice is plausible because Roosevelt did say that the Court needed help, but the justices had not asked.",
    { r: "causation", kc: ["KC-7.1.III.B"] },
  ),
  mc(
    "q05",
    "legacy",
    "1.B",
    "Which of the following best describes the political effect of the New Deal?",
    3,
    "Black voters, workers, and many ethnic groups moved to the Democratic Party",
    [
      [
        "The Republican Party won the next four elections for president",
        "Democrats won them.",
      ],
      [
        "Most Black voters stayed with the party of Lincoln until the 1960s",
        "Most had shifted by 1936.",
      ],
      [
        "The two parties joined together to govern until the end of World War II",
        "They did not merge.",
      ],
    ],
    "This “New Deal coalition” lasted for more than a generation.",
    "The “Lincoln” choice is plausible because Black voters had been loyal to the Republicans since the Civil War, but the 1930s changed this.",
    { kc: ["KC-7.1.III.C"] },
  ),
  mc(
    "q06",
    "legacy",
    "3.B",
    "Which evidence best supports the claim that the New Deal left many Black Americans out?",
    0,
    "Social Security did not at first cover farm and domestic workers",
    [
      [
        "The Civilian Conservation Corps planted millions of trees",
        "This does not compare groups.",
      ],
      [
        "Eleanor Roosevelt spoke out against lynching",
        "This shows support for Black Americans.",
      ],
      [
        "Many Black voters chose Roosevelt in the election of 1936",
        "This shows that many saw some benefit.",
      ],
    ],
    "These were the jobs that a large share of Black Southerners held.",
    "The “voters” choice is plausible because it is about Black Americans and the New Deal, but it points the other way.",
    { kc: ["KC-7.1.III.C"] },
  ),
  mc(
    "q07",
    "legacy",
    "4.B",
    "Which New Deal idea was the clearest change from the view of President Cleveland in 1887?",
    1,
    "The government has a duty to help people through hard times",
    [
      [
        "The president may veto a bill from Congress",
        "Cleveland used this power himself.",
      ],
      ["Private charity can be of use", "Cleveland praised charity."],
      [
        "The nation should have a navy that is strong enough to protect its trade",
        "This was not a New Deal idea.",
      ],
    ],
    "Cleveland had written that “the Government should not support the people.”",
    "The “charity” choice is plausible because both men valued it, but the New Deal said that charity was not enough.",
    { kc: ["KC-7.1.III.C"] },
  ),
  mc(
    "q08",
    "critics",
    "5.B",
    "Which of the following most helped to push the New Deal further in 1935?",
    2,
    "Pressure from unions, the poor, and popular critics on the left",
    [
      [
        "A demand from the Supreme Court for higher taxes",
        "The Court made no such demand.",
      ],
      [
        "Praise from the leaders of the largest companies for the first New Deal",
        "Most of them opposed it.",
      ],
      ["The end of the Depression in 1934", "It went on."],
    ],
    "The Wagner Act, Social Security, and the WPA all came that year.",
    "The “Supreme Court” choice is plausible because the Court did shape the New Deal, but it did so by limiting it.",
    { r: "causation", kc: ["KC-7.1.III.B"] },
  ),
  mc(
    "t01",
    "legacy",
    "3.A",
    "In the excerpt, Roosevelt’s main claim is that",
    3,
    "the nation must do more for those who still have too little",
    [
      [
        "the Depression was over, and relief could now come to an end",
        "He describes millions who are still poor.",
      ],
      ["the poor were to blame for their own condition", "He blames injustice."],
      [
        "the wealthy should leave the country if they would not help",
        "He does not say this.",
      ],
    ],
    "He says that the test of progress is “whether we provide enough for those who have too little.”",
    "The “Depression was over” choice is plausible because he had seen some recovery, but he uses the speech to ask for more.",
    { ...T },
  ),
  mc(
    "t02",
    "three-rs",
    "2.A",
    "Why does Roosevelt describe the “one-third of a nation” in such detail?",
    1,
    "To persuade listeners that more reform is needed",
    [
      [
        "To admit that the New Deal had failed and should be replaced",
        "He wants to go further with it.",
      ],
      [
        "To prove that the United States was poorer than Europe",
        "He makes no such comparison.",
      ],
      [
        "To explain to Congress how the census was taken in 1930",
        "It is not a report on method.",
      ],
    ],
    "The picture of need prepares listeners for his call to act.",
    "The “failed” choice is plausible because the facts are harsh, but he says that he paints the picture “in hope.”",
    { ...T },
  ),
  mc(
    "t03",
    "critics",
    "5.B",
    "Which of the following did the most to limit the reforms that Roosevelt called for in this speech?",
    0,
    "Opposition from conservatives in Congress after 1937",
    [
      ["A new war with Spain", "There was no such war."],
      ["The election of a Republican president in 1940", "Roosevelt won that election."],
      [
        "A rule in the Constitution that a president may serve for only two terms in office",
        "This rule came in 1951.",
      ],
    ],
    "Republicans and Southern Democrats joined to block new programs.",
    "The “Republican president” choice is plausible because Republicans did gain seats, but they did not win the White House until 1952.",
    { ...T, r: "causation", kc: ["KC-7.1.III.B"] },
  ),
]);
