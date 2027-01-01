// Original practice questions for Topic 9.7.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("9.7", [
  mc(
    "q01",
    "chains",
    "5.B",
    "Which of the following shows causes and effects in the correct order?",
    2,
    "Foreign competition grows, factories close, and union membership falls",
    [
      [
        "Union membership falls, unions are invented, and factories open",
        "This cannot be the order.",
      ],
      [
        "House prices fall in 2008, banks make risky loans, and house prices rise",
        "The loans and the rise came first.",
      ],
      [
        "The Soviet Union breaks up, Gorbachev begins reforms, and Reagan is elected for the first time",
        "The order is reversed.",
      ],
    ],
    "Each step helps to explain the next.",
    "The “house prices” choice is plausible because it names the right parts of the crisis, but it has them in the incorrect order.",
    { r: "causation", kc: ["KC-9.2.I"] },
  ),
  mc(
    "q02",
    "weighing",
    "5.B",
    "A student writes, “Reagan’s military spending was the only cause of the end of the Cold War.” What is the best way to improve the claim?",
    0,
    "Show how it worked together with problems inside the Soviet bloc",
    [
      ["Remove the name of Reagan", "His policies are part of the story."],
      ["Add more adjectives to make the claim stronger", "This adds no reasoning."],
      [
        "Begin with a list of every president who served between 1945 and 1991",
        "A list is not an argument.",
      ],
    ],
    "Most historians see several causes, and a strong essay weighs them.",
    "The “remove the name” choice is plausible because the claim gives him too much credit, but his role should be weighed rather than left out.",
    { r: "causation", kc: ["KC-9.3.I"] },
  ),
  mc(
    "q03",
    "weighing",
    "3.B",
    "Which pair of facts would best support the claim that the conservative movement changed the Democratic Party as well?",
    3,
    "Clinton signed a law to limit welfare and said that “the era of big Government is over”",
    [
      [
        "Reagan cut taxes, and George H. W. Bush raised some of them",
        "Both were Republicans.",
      ],
      [
        "Democrats supported Medicare in 1965, and they still did in 2010",
        "This shows continuity.",
      ],
      [
        "Barack Obama won the election of 2008, and Democrats then passed a law to widen health insurance",
        "This points the other way.",
      ],
    ],
    "Both facts show a Democratic president taking up conservative ideas.",
    "The “Obama” choice is plausible because it is about Democrats after 1980, but it shows the party using government more.",
    { kc: ["KC-9.1.I"] },
  ),
  mc(
    "q04",
    "chains",
    "5.B",
    "Which long-term cause best explains the growth of Latino and Asian American communities after 1980?",
    1,
    "The immigration law of 1965",
    [
      ["The election of 2008", "This came after much of the growth."],
      [
        "The breakup of the Soviet Union in 1991",
        "It affected migration from eastern Europe more.",
      ],
      [
        "The North American Free Trade Agreement, which let workers move freely among three countries",
        "It covered goods rather than the movement of workers.",
      ],
    ],
    "Family ties allowed each new group to grow.",
    "The “trade agreement” choice is plausible because it did affect Mexico’s economy, but it did not open the border to workers.",
    { r: "causation", kc: ["KC-9.2.II"] },
  ),
  mc(
    "q05",
    "thesis",
    "3.D",
    "Which of the following would be the best thesis for an essay on the most important cause of change in American foreign policy after 1980?",
    0,
    "Although the attacks of 2001 changed the target of policy, the end of the Cold War mattered more, because it left the nation with no equal rival",
    [
      [
        "American foreign policy changed in many ways after 1980, and there were many causes for these changes, both large and small",
        "It names nothing.",
      ],
      ["The Berlin Wall fell in November 1989", "This is a fact."],
      [
        "The United States sent troops to Iraq in 1991 and again in 2003, and to Afghanistan in 2001",
        "These are facts with no claim.",
      ],
    ],
    "It ranks two causes and gives a reason for the order.",
    "The “many ways” choice is plausible because it is about causes, but it does not say which one was most important.",
    { kc: ["KC-9.3"] },
  ),
  mc(
    "q06",
    "chains",
    "5.B",
    "Which of the following was a short-term cause of the creation of the Department of Homeland Security in 2002?",
    3,
    "The attacks of September 11",
    [
      ["The fear of communism in the 1950s", "This is far too early."],
      ["The growth of the internet in the 1990s", "It was not the reason."],
      [
        "The Constitution, which gives Congress the power to create departments",
        "This made it possible but did not cause it.",
      ],
    ],
    "It was the largest change in the organization of the government since 1947.",
    "The “Constitution” choice is plausible because the power to act is needed, but a condition that is always present does not explain why something occurs at a certain time.",
    { r: "causation", kc: ["KC-9.3.II"] },
  ),
  mc(
    "q07",
    "weighing",
    "5.B",
    "Which question would best help a historian decide how much trade agreements caused the loss of factory jobs?",
    2,
    "Did jobs fall at the same rate before the agreements and in industries that they did not cover?",
    [
      [
        "Did the president who signed the agreements win the next election?",
        "This concerns politics.",
      ],
      [
        "How many pages long were the agreements, and who wrote each part of them?",
        "This does not help to measure an effect.",
      ],
      ["Were the agreements popular?", "Opinion does not show the effect."],
    ],
    "If jobs fell just as fast without the agreements, other causes, such as machines, must be important.",
    "The “popular” choice is plausible because public opinion on trade is part of the period, but it does not test the cause.",
    { r: "causation", kc: ["KC-9.2.I"] },
  ),
  mc(
    "q08",
    "thesis",
    "4.B",
    "Which event from before 1980 would be the best context for an essay on the causes of conservative success in the 1980s?",
    1,
    "The tax revolt in California in 1978",
    [
      ["The impeachment of Bill Clinton", "This was in 1998."],
      ["The Louisiana Purchase", "This is too far away in time and subject."],
      [
        "The passage of the Nineteenth Amendment, which had given women the vote in 1920",
        "The link is too weak.",
      ],
    ],
    "It shows that anger at taxes was growing before Reagan was elected.",
    "The “Clinton” choice is plausible because it is part of the same political era, but it came after the period that the essay explains.",
    { kc: ["KC-9.1"] },
  ),
]);
