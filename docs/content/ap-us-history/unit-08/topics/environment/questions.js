// Original practice questions for Topic 8.13. t-numbered items belong to the Unit 8
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.nixonEnvironment };

export const bank = topicBank("8.13", [
  mc(
    "q01",
    "movement",
    "1.A",
    "Rachel Carson’s Silent Spring (1962) warned readers about",
    1,
    "the harm done by pesticides",
    [
      ["the danger of nuclear power plants", "This became a main issue later."],
      ["the loss of oil from the Middle East", "This was a problem of the 1970s."],
      [
        "the effect of dams on the valleys of the western national parks",
        "John Muir had written on this.",
      ],
    ],
    "She showed how chemicals such as DDT built up in animals and in people.",
    "The “nuclear” choice is plausible because fallout from bomb tests had also raised fears, but her subject was farm chemicals.",
    { kc: ["KC-8.2.II.D"] },
  ),
  mc(
    "q02",
    "movement",
    "5.B",
    "Which of the following most directly helped to lead to the creation of the Environmental Protection Agency in 1970?",
    0,
    "Public anger over oil spills, smog, and polluted rivers",
    [
      [
        "A demand from factory owners for stricter rules",
        "Most of them opposed such rules.",
      ],
      ["A treaty with the Soviet Union on clean water", "This was not the cause."],
      [
        "The discovery of large new supplies of oil under the land of several western states",
        "This would not explain it.",
      ],
    ],
    "In 1969, oil covered beaches in Santa Barbara, and a river in Cleveland caught fire.",
    "The “factory owners” choice is plausible because some companies did prefer one national rule to fifty state rules, but the push came from the public.",
    { r: "causation", kc: ["KC-8.2.II.D"] },
  ),
  mc(
    "q03",
    "movement",
    "5.A",
    "How did the environmental movement of the 1970s differ from the conservation movement of the early 1900s?",
    3,
    "It paid more attention to pollution and to human health",
    [
      ["It supported national parks", "Both movements did."],
      ["It asked the federal government to act", "Both movements did this as well."],
      [
        "It was led only by presidents and experts, with little interest from the wider public",
        "About 20 million people took part in the first Earth Day.",
      ],
    ],
    "The first movement had worried about running out of forests, and the later one about poisoned air and water.",
    "The “national parks” choice is plausible because it is a real link between the two, but the question asks for a difference.",
    { r: "comparison", kc: ["KC-8.2.II.D"] },
  ),
  mc(
    "q04",
    "oil",
    "1.A",
    "In 1973, several oil-producing nations stopped selling oil to the United States because it had",
    2,
    "helped Israel in a war",
    [
      ["refused to pay for the oil in dollars", "Oil was sold in dollars."],
      ["closed its embassy in Iran", "The crisis there came in 1979."],
      [
        "put a high tax on every car that was made in the Middle East",
        "No such cars were sold.",
      ],
    ],
    "The price of oil increased about four times, and drivers waited in long lines.",
    "The “Iran” choice is plausible because the revolution in Iran did cause a second oil shock, but this was six years later.",
  ),
  mc(
    "q05",
    "oil",
    "5.B",
    "The oil crises of the 1970s led the government to",
    1,
    "set rules for the mileage of cars and create a Department of Energy",
    [
      ["end all trade with western Europe", "Trade went on."],
      ["close the interstate highways", "They remained open, with a lower speed limit."],
      [
        "give up its interest in the Middle East, since the region could no longer be trusted",
        "Its involvement grew.",
      ],
    ],
    "President Carter called the energy problem “the moral equivalent of war.”",
    "The “highways” choice is plausible because Congress did set a national speed limit of 55 miles an hour, but the roads were not closed.",
    { r: "causation" },
  ),
  mc(
    "q06",
    "oil",
    "4.B",
    "American involvement in the Middle East in the 1970s is best understood in the context of",
    0,
    "the need for oil and the rivalry with the Soviet Union",
    [
      ["a plan to make the region part of the United States", "There was no such plan."],
      ["the wish to bring back the Ottoman Empire", "This had ended after World War I."],
      [
        "the Good Neighbor Policy of the 1930s, which had been about trade with the Arab states",
        "That policy was about Latin America.",
      ],
    ],
    "Both the economy and the Cold War gave presidents a reason to care about the region.",
    "The “Good Neighbor” choice is plausible because it is a policy toward a region, but it was another region and another time.",
  ),
  mc(
    "q07",
    "movement",
    "3.B",
    "Which evidence best shows that protecting the environment had the support of both parties in the early 1970s?",
    2,
    "Large majorities in Congress passed the Clean Air Act, and a Republican president signed it",
    [
      [
        "Millions of people took part in Earth Day in April 1970",
        "This does not show their parties.",
      ],
      [
        "Some companies complained about the cost of the new rules",
        "This shows opposition.",
      ],
      [
        "Rachel Carson’s book was read by a very large number of people in the early 1960s",
        "This was earlier, and it is not about parties.",
      ],
    ],
    "The vote and the signature together show support from both sides.",
    "The “Earth Day” choice is plausible because it shows how popular the cause was, but it does not mention either party.",
    { kc: ["KC-8.2.II.D"] },
  ),
  mc(
    "q08",
    "oil",
    "5.B",
    "How did the energy crisis affect the American economy in the 1970s?",
    3,
    "It pushed prices up at a time when growth was slow",
    [
      ["It ended inflation", "It made inflation worse."],
      [
        "It created jobs in the factories of Detroit",
        "Car makers lost sales to smaller foreign cars.",
      ],
      [
        "It made the nation independent of foreign oil within two years, as leaders had promised",
        "Imports kept rising.",
      ],
    ],
    "The mix of rising prices and slow growth was called stagflation.",
    "The “factories” choice is plausible because the crisis did change the car business, but foreign makers gained the most.",
    { r: "causation" },
  ),
  mc(
    "t01",
    "movement",
    "3.A",
    "Which idea is central to Nixon’s argument in the excerpt?",
    0,
    "Cleaning up pollution will cost money, and the nation must pay it",
    [
      [
        "Clean air has always been free and always will be",
        "He says that it is not free.",
      ],
      [
        "Only private companies should deal with pollution",
        "He proposes a national program.",
      ],
      [
        "The problem can be solved in a single year if every citizen gives some time to the work",
        "He says that it is not a program for one year.",
      ],
    ],
    "He speaks of “a debt to nature” that “is being called.”",
    "The “always been free” choice is plausible because he says that people think this way, but he goes on to correct them.",
    { ...T, kc: ["KC-8.2.II.D"] },
  ),
  mc(
    "t02",
    "movement",
    "4.A",
    "Which of the following is the best context for the excerpt?",
    2,
    "Growing public concern about pollution after several disasters",
    [
      ["The search for new farmland in the West", "This was a matter of the 1800s."],
      ["A sharp fall in the number of cars on the road", "The number was rising."],
      ["The closing of the national parks to save money", "The parks were not closed."],
    ],
    "The first Earth Day occurred three months after the speech.",
    "The “cars” choice is plausible because cars were a primary cause of smog, but there were more of them each year.",
    { ...T, kc: ["KC-8.2.II.D"] },
  ),
  mc(
    "t03",
    "movement",
    "5.B",
    "Which of the following was the most direct result of the concerns in the excerpt?",
    1,
    "A new federal agency with the power to set limits on pollution",
    [
      ["The end of the use of oil in American factories", "Oil use went on."],
      ["A constitutional amendment on clean air", "There is no such amendment."],
      [
        "The return of all public land in the West to the states, which would then protect it",
        "Most of this land is still federal.",
      ],
    ],
    "The Environmental Protection Agency began its work in December 1970.",
    "The “amendment” choice is plausible because Nixon did speak of clean air as a “birthright,” but the change was made through laws.",
    { ...T, r: "causation", kc: ["KC-8.2.II.D"] },
  ),
]);
