// Original practice questions for Topic 6.12. t-numbered items belong to the Unit 6
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.clevelandTexasSeed };

export const bank = topicBank("6.12", [
  mc(
    "q01",
    "laissez-faire",
    "1.B",
    "Supporters of laissez-faire argued that the government should",
    3,
    "leave the economy alone, even in hard times",
    [
      ["give direct aid to workers who lost their jobs", "They opposed this."],
      ["own the railroads and set their rates", "This was a Populist demand."],
      ["break up the largest corporations", "This was a demand of antitrust reformers."],
    ],
    "They believed that competition would bring growth in the long run.",
    "The “break up” choice is plausible because some people wanted more competition, but laissez-faire opposed government action to create it.",
  ),
  mc(
    "q02",
    "first-regulations",
    "1.A",
    "Congress created the Interstate Commerce Commission in 1887 to",
    0,
    "oversee the rates that railroads charged",
    [
      ["build new railroads in the West", "Private companies built the railroads."],
      ["set the wages and hours of railroad workers", "It dealt with rates."],
      ["collect tariffs on foreign trade", "This was the work of the customs service."],
    ],
    "It was the first federal agency established to regulate a private industry.",
    "The “build” choice is plausible because Congress did support railroads, but the commission was meant to control them.",
  ),
  mc(
    "q03",
    "first-regulations",
    "5.B",
    "Why did the Interstate Commerce Act and the Sherman Antitrust Act have little effect at first?",
    1,
    "Courts read them narrowly, and enforcement was weak",
    [
      [
        "The states refused to let the laws be published or enforced",
        "Federal laws did not need the states’ approval.",
      ],
      ["Farmers and workers opposed both laws", "Many of them had asked for such laws."],
      ["The laws applied only to small businesses", "They were aimed at large ones."],
    ],
    "In the E. C. Knight case, for example, the Court let a sugar monopoly stand.",
    "The “opposed” choice is plausible because unions were later hurt by the Sherman Act, but farmers and workers had supported regulation.",
    { r: "causation" },
  ),
  mc(
    "q04",
    "laissez-faire",
    "3.B",
    "Which evidence best challenges the claim that the federal government followed laissez-faire in this period?",
    2,
    "It gave land to railroads and protected manufacturers with high tariffs",
    [
      [
        "It gave no aid to the many people who lost their work after the panic of 1893",
        "Giving no aid is laissez-faire.",
      ],
      [
        "It vetoed a bill to give seeds to farmers in Texas",
        "Refusing aid is laissez-faire.",
      ],
      ["It did not set a minimum wage for factory workers", "This supports the claim."],
    ],
    "Both policies used the power of the government to help business.",
    "The “panic” choice is plausible because it is about the role of government, but doing nothing is what laissez-faire asks for.",
  ),
  mc(
    "q05",
    "overseas",
    "5.B",
    "Which of the following best explains American interest in Hawaii in the 1890s?",
    3,
    "Sugar planters and naval planners saw economic and military value there",
    [
      ["Farmers from the Great Plains wanted land for wheat", "The main crop was sugar."],
      ["Hawaii had asked to join the Union since 1867", "Its queen opposed annexation."],
      ["Russia had offered to sell the islands", "Russia sold Alaska."],
    ],
    "The islands were on the route to Asia and had a harbor for ships.",
    "The “asked to join” choice is plausible because planters there did ask for annexation, but the kingdom did not.",
    { r: "causation", kc: ["KC-6.1.I.E.ii"] },
  ),
  mc(
    "q06",
    "first-regulations",
    "5.B",
    "The Supreme Court’s decision in the Wabash case (1886) contributed to federal regulation because it",
    1,
    "limited the power of states to regulate railroads",
    [
      ["ordered Congress to buy the railroads", "The Court gave no such order."],
      ["upheld every law that the Grange had supported", "It struck down a state law."],
      [
        "ended the use of railroads for trade between states",
        "It dealt with who could regulate that trade.",
      ],
    ],
    "States could no longer set rates on traffic that crossed their borders, so reformers turned to Congress.",
    "The “upheld” choice is plausible because an earlier case, Munn v. Illinois, had supported a Granger law.",
    { r: "causation" },
  ),
  mc(
    "q07",
    "laissez-faire",
    "4.A",
    "The march of Coxey’s Army on Washington in 1894 is best understood in the context of",
    0,
    "high unemployment after the panic of 1893",
    [
      [
        "the end of the Civil War and the return of soldiers",
        "This was almost thirty years earlier.",
      ],
      ["the purchase of Alaska from Russia", "This occurred in 1867."],
      [
        "the success of federal programs to give work to the jobless",
        "There were no such programs.",
      ],
    ],
    "The marchers asked Congress to pay the jobless to build roads.",
    "The “federal programs” choice is plausible because it is what Coxey asked for, but the government refused.",
  ),
  mc(
    "q08",
    "overseas",
    "1.B",
    "In the late 1800s, many policymakers looked for more influence in Asia and Latin America mainly in order to",
    2,
    "find markets and raw materials for American industry",
    [
      ["reduce the size of the American navy", "The navy grew."],
      ["encourage more immigration from Asia", "Congress had barred Chinese laborers."],
      [
        "carry out the ideas of laissez-faire",
        "This was government action to help trade.",
      ],
    ],
    "They thought that the economy needed buyers and resources overseas.",
    "The “laissez-faire” choice is plausible because it is an economic idea of the time, but it calls for less government action rather than more.",
    { kc: ["KC-6.1.I.E.ii"] },
  ),
  mc(
    "t01",
    "laissez-faire",
    "3.A",
    "Which of the following best states Cleveland’s argument in the excerpt?",
    2,
    "Helping people in distress is not a proper use of federal power",
    [
      [
        "The farmers of Texas were not in need of any help",
        "He accepts that there was real distress.",
      ],
      [
        "The states should pay for seeds from their own taxes",
        "He speaks of private charity rather than of state taxes.",
      ],
      [
        "The Constitution requires Congress to feed the hungry in a time of drought",
        "He finds no such power in it.",
      ],
    ],
    "He writes that he can find “no warrant” in the Constitution for such spending.",
    "The “not in need” choice is plausible because he does refuse help, but his reason is the limit on federal power.",
    T,
  ),
  mc(
    "t02",
    "laissez-faire",
    "5.A",
    "Which of the following groups would most strongly have opposed the view in the excerpt?",
    1,
    "Populists, who wanted the government to aid farmers",
    [
      [
        "Social Darwinists, who thought that aid made people weaker",
        "They held a similar view.",
      ],
      [
        "Manufacturers, who wanted low taxes and few rules",
        "They generally agreed with limited government.",
      ],
      [
        "Members of the Supreme Court who ruled for E. C. Knight",
        "They also took a narrow view of federal power.",
      ],
    ],
    "The People’s Party called for federal loans on crops and for public ownership of railroads.",
    "The “manufacturers” choice is plausible because they did want tariffs from the government, but they did not want aid for farmers.",
    { ...T, r: "comparison" },
  ),
  mc(
    "t03",
    "laissez-faire",
    "4.B",
    "Which later development represents the greatest change from the view that Cleveland expresses?",
    3,
    "Federal relief for farmers and the jobless in the New Deal of the 1930s",
    [
      [
        "The Supreme Court’s ruling in Plessy v. Ferguson in 1896",
        "This case was about segregation.",
      ],
      [
        "The refusal of Congress to help the marchers of 1894",
        "This continued his view.",
      ],
      [
        "The growth of private charities in cities after 1890",
        "He praised private charity.",
      ],
    ],
    "In the 1930s, the national government accepted a duty to help people through hard times.",
    "The “private charities” choice is plausible because it is also about help for the poor, but it fits what Cleveland wanted.",
    T,
  ),
]);
