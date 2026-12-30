// Original practice questions for Topic 9.3. t-numbered items belong to the Unit 9
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.reaganBerlin };

export const bank = topicBank("9.3", [
  mc(
    "q01",
    "pressure",
    "1.A",
    "In the early 1980s, President Reagan’s policy toward the Soviet Union was marked by",
    2,
    "a military buildup and harsh words",
    [
      ["an offer to take the Soviet Union into NATO", "This was never made."],
      ["a promise to end all spending on defense", "Spending rose."],
      [
        "a decision to give up the Strategic Defense Initiative before it had begun",
        "He announced this plan in 1983.",
      ],
    ],
    "He called the Soviet Union an “evil empire” in 1983.",
    "The “Strategic Defense” choice is plausible because the plan was never completed, but Reagan was its strongest supporter.",
  ),
  mc(
    "q02",
    "why-it-ended",
    "1.B",
    "Mikhail Gorbachev’s policies of glasnost and perestroika were meant to",
    0,
    "save the Soviet system by opening and reforming it",
    [
      ["end communism as quickly as possible", "He hoped to keep it."],
      ["win the war in Afghanistan with more troops", "He took the troops out."],
      [
        "return the Soviet Union to the strict methods that Stalin had used in the 1930s",
        "They were a break with such methods.",
      ],
    ],
    "Once people could speak freely, the changes went further than he had planned.",
    "The “end communism” choice is plausible because this was the result, but it was not his purpose.",
    { kc: ["KC-9.3.I.B"] },
  ),
  mc(
    "q03",
    "why-it-ended",
    "5.B",
    "Which explanation for the end of the Cold War is best supported by evidence?",
    3,
    "Economic problems, protest in eastern Europe, and diplomacy all played a part",
    [
      [
        "A single speech by an American president brought it to an end",
        "Many other causes were at work.",
      ],
      [
        "The Soviet army was defeated by NATO in a war in Germany",
        "No such war occurred.",
      ],
      [
        "The United Nations voted to end it in 1985, and both sides obeyed",
        "There was no such vote.",
      ],
    ],
    "The CED names American spending, Reagan’s diplomacy, and changes inside the Soviet bloc.",
    "The “single speech” choice is plausible because the speech in Berlin is famous, but the wall fell more than two years later, for many reasons.",
    { r: "causation", kc: ["KC-9.3.I.B"] },
  ),
  mc(
    "q04",
    "why-it-ended",
    "3.B",
    "Which evidence best supports the claim that Reagan also used diplomacy?",
    1,
    "He and Gorbachev signed a treaty in 1987 to destroy a whole class of missiles",
    [
      [
        "He raised spending on the navy and on new bombers",
        "This shows military pressure.",
      ],
      ["He sent troops to the island of Grenada in 1983", "This was the use of force."],
      [
        "He called for the Berlin Wall to be torn down in a speech in 1987",
        "This was a public demand.",
      ],
    ],
    "It was the first treaty that reduced the number of nuclear weapons and did not only limit their growth.",
    "The “Berlin Wall” choice is plausible because it was addressed to Gorbachev, but it was a speech rather than an agreement.",
    { kc: ["KC-9.3.I.B"] },
  ),
  mc(
    "q05",
    "after",
    "1.A",
    "In 1991, the United States led a group of nations in a war to",
    3,
    "force Iraq out of Kuwait",
    [
      ["remove the government of the Soviet Union", "It fell from within."],
      ["free Poland from Soviet control", "This had come about without a war."],
      [
        "take over the oil fields of Iraq and hold them for the next ten years",
        "American troops did not do this.",
      ],
    ],
    "The fighting on the ground lasted only one hundred hours.",
    "The “oil fields” choice is plausible because oil was one reason that the world cared, but the goal was to free Kuwait.",
    { kc: ["KC-9.3.I.C"] },
  ),
  mc(
    "q06",
    "after",
    "5.B",
    "American troops were sent to Bosnia in 1995 and used against Serbia in 1999 mainly to",
    0,
    "stop the killing of civilians in ethnic wars",
    [
      ["keep the Soviet Union from taking over the Balkans", "It no longer existed."],
      ["win new trade routes to China", "This was not a reason."],
      [
        "help Yugoslavia to become a member of NATO so that it could stay united as one country",
        "Yugoslavia broke apart.",
      ],
    ],
    "These were called humanitarian or peacekeeping missions.",
    "The “Soviet Union” choice is plausible because this would have been the reason ten years earlier, but the Cold War was over.",
    { r: "causation", kc: ["KC-9.3.I.C"] },
  ),
  mc(
    "q07",
    "pressure",
    "5.B",
    "In the Iran-Contra affair, members of the Reagan administration",
    2,
    "sold weapons to Iran in secret and sent the money to rebels in Nicaragua",
    [
      ["helped Iran to build an atomic bomb", "This was not part of it."],
      [
        "were caught breaking into the offices of the Democratic Party in Washington",
        "This was Watergate.",
      ],
      [
        "gave money to the government of Nicaragua so that it could buy oil from Iran",
        "They worked against that government.",
      ],
    ],
    "Congress had banned such aid to the rebels, who were called the Contras.",
    "The “government of Nicaragua” choice is plausible because it names the two countries, but the money went to those who were fighting that government.",
    { r: "causation" },
  ),
  mc(
    "q08",
    "after",
    "4.B",
    "Some Americans in the 1990s argued that the nation should reduce its role in the world. This argument was a return to",
    1,
    "the view of many Americans after World War I",
    [
      ["the ideas of the Truman Doctrine", "These called for a larger role."],
      ["the policy of massive retaliation", "This was about nuclear weapons."],
      [
        "the arguments of Theodore Roosevelt for a “big stick” in Latin America",
        "He wanted an active policy.",
      ],
    ],
    "With the main rival gone, they asked why troops and money were still needed abroad.",
    "The “Truman” choice is plausible because it is about the size of the American role, but it is the policy that such critics wanted to leave behind.",
    { kc: ["KC-9.3.I.C"] },
  ),
  mc(
    "t01",
    "pressure",
    "3.A",
    "In the excerpt, Reagan asks Gorbachev to prove his good intentions by",
    0,
    "opening the border in Berlin",
    [
      ["giving up his office", "He does not ask for this."],
      ["signing a treaty on trade", "No treaty is mentioned."],
      [
        "paying for the damage that the Soviet army had done to the city of Berlin in the World War",
        "He does not raise this.",
      ],
    ],
    "He calls it “one sign” that “would be unmistakable.”",
    "The “treaty” choice is plausible because talks between the two were going on at the time, but here he asks for an act.",
    { ...T },
  ),
  mc(
    "t02",
    "pressure",
    "4.A",
    "Which of the following is the best context for the speech?",
    2,
    "Reforms in the Soviet Union that raised hopes in the West",
    [
      ["The airlift that brought food to West Berlin", "This was in 1948 and 1949."],
      ["The building of the Berlin Wall", "This was in 1961."],
      [
        "The first meeting between President Nixon and the leaders of China in Beijing",
        "This was in 1972.",
      ],
    ],
    "Reagan asks whether the changes are “profound” or only “token gestures.”",
    "The “building” choice is plausible because the wall is the subject of the speech, but it had stood for twenty-six years.",
    { ...T },
  ),
  mc(
    "t03",
    "why-it-ended",
    "5.B",
    "What was the most direct cause of the opening of the Berlin Wall in November 1989?",
    3,
    "Protests in East Germany and a Soviet leader who would not stop them by force",
    [
      ["An attack on the wall by American troops", "There was no attack."],
      ["A vote by the people of West Germany", "They did not control the wall."],
      [
        "A new agreement between Britain, France, and the United States to buy the city from East Germany",
        "No such deal was made.",
      ],
    ],
    "In 1953, 1956, and 1968, Soviet tanks had crushed such movements in eastern Europe.",
    "The “agreement” choice is plausible because the Western allies had rights in Berlin, but events in the East opened the wall.",
    { ...T, r: "causation", kc: ["KC-9.3.I.B"] },
  ),
]);
