// Original practice questions for Topic 8.2. t-numbered items belong to the Unit 8
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.trumanDoctrine };

export const bank = topicBank("8.2", [
  mc(
    "q01",
    "containment",
    "1.A",
    "The policy of containment aimed to",
    0,
    "stop communism from spreading to new countries",
    [
      [
        "invade the Soviet Union and remove its leaders",
        "Containment accepted that the Soviet Union would go on.",
      ],
      ["keep American troops out of Europe", "It led to a large force there."],
      [
        "end all trade between the nations of western Europe",
        "It helped their economies to grow together.",
      ],
    ],
    "The diplomat George Kennan had argued for patience and firm pressure.",
    "The “invade” choice is plausible because both ideas were hostile to Soviet power, but containment meant holding a line.",
  ),
  mc(
    "q02",
    "containment",
    "1.B",
    "The Marshall Plan was based on the idea that",
    2,
    "poor and hungry nations were more likely to turn to communism",
    [
      [
        "Germany should pay for all of the damage of the war",
        "It gave aid to western Germany as well.",
      ],
      ["the United States should leave Europe to itself", "It sent billions of dollars."],
      [
        "the Soviet Union would soon become an ally again",
        "It was meant to limit Soviet influence.",
      ],
    ],
    "It gave about $13 billion to rebuild western Europe between 1948 and 1952.",
    "The “Germany” choice is plausible because this had been the idea after World War I, but leaders now thought that it had been a mistake.",
    { kc: ["KC-8.1.I.A"] },
  ),
  mc(
    "q03",
    "containment",
    "5.B",
    "The United States helped to found NATO in 1949 mainly in order to",
    3,
    "promise that an attack on one member would bring a response from all",
    [
      ["take control of the oil of the Middle East", "This was not its purpose."],
      [
        "take the place of the United Nations as a world government",
        "Both went on side by side.",
      ],
      [
        "bring the nations of eastern Europe into a trade agreement with the United States",
        "These nations were under Soviet control.",
      ],
    ],
    "It was a clear break with Washington’s advice to avoid permanent alliances.",
    "The “United Nations” choice is plausible because both were built for security, but NATO was a military alliance of a few nations.",
    { r: "causation", kc: ["KC-8.1.I.A"] },
  ),
  mc(
    "q04",
    "hot-and-cold",
    "1.A",
    "The Korean War ended in 1953 with",
    1,
    "Korea still divided near the 38th parallel",
    [
      ["all of Korea under a Communist government", "The South remained separate."],
      [
        "all of Korea under a government allied with the United States",
        "This had been the hope in the fall of 1950.",
      ],
      [
        "the use of atomic bombs against China",
        "President Truman and President Eisenhower did not use them.",
      ],
    ],
    "The line was close to where it had been before the war began in 1950.",
    "The “allied” choice is plausible because American troops nearly reached China, but Chinese forces pushed them back.",
    { kc: ["KC-8.1.I.B.i"] },
  ),
  mc(
    "q05",
    "hot-and-cold",
    "5.B",
    "Which of the following was the most direct cause of the Cuban missile crisis of 1962?",
    0,
    "The Soviet Union placed nuclear missiles in Cuba",
    [
      ["Fidel Castro came to power in Cuba", "This was in 1959."],
      [
        "Cuba sank an American battleship in Havana harbor",
        "This recalls the Maine in 1898.",
      ],
      [
        "The United States gave Cuba back to Spain after the failure at the Bay of Pigs",
        "Nothing like this occurred.",
      ],
    ],
    "President Kennedy answered with a naval blockade, and the missiles were removed.",
    "The “Castro” choice is plausible because his revolution led to the alliance with Moscow, but the crisis came from the missiles.",
    { r: "causation", kc: ["KC-8.1.I.C"] },
  ),
  mc(
    "q06",
    "detente",
    "1.B",
    "The policy of détente in the 1970s is best described as",
    2,
    "an effort to ease tension with the Soviet Union and China",
    [
      ["a plan to win the Cold War by force", "It aimed at fewer risks."],
      ["a return to the isolation of the 1930s", "The nation remained active abroad."],
      [
        "an agreement by the Soviet Union to give up communism in return for American wheat",
        "Its system did not change.",
      ],
    ],
    "President Nixon visited both nations in 1972 and signed a treaty to limit missiles.",
    "The “wheat” choice is plausible because the United States did sell grain to the Soviet Union, but as trade rather than in return for a new system.",
    { kc: ["KC-8.1.I.C"] },
  ),
  mc(
    "q07",
    "detente",
    "5.B",
    "Which of the following statements best describes the Cold War between 1945 and 1980?",
    3,
    "The goal of limiting Soviet power remained the same, while the methods changed",
    [
      [
        "The United States and the Soviet Union were at war with each other the entire time",
        "Their armies never fought each other directly.",
      ],
      [
        "Relations grew better every year until the two became allies",
        "They rose and fell.",
      ],
      [
        "The rivalry ended when Stalin died in 1953",
        "It went on for almost forty more years.",
      ],
    ],
    "Aid, wars in other countries, an arms race, and talks were all tools of one long policy.",
    "The “at war” choice is plausible because the two sides backed opposite sides in several wars, but they avoided a direct fight.",
    { r: "continuity", kc: ["KC-8.1.I.C"] },
  ),
  mc(
    "q08",
    "hot-and-cold",
    "3.B",
    "Which evidence best supports the claim that the Cold War was also fought without weapons?",
    1,
    "The race to put a person in space and on the moon",
    [
      [
        "The building of thousands of nuclear missiles",
        "These were weapons, even if they were not used.",
      ],
      [
        "The landing of American troops at Inchon in Korea",
        "This was a military action.",
      ],
      [
        "The blockade of Cuba by the American navy in October 1962",
        "This was a use of military force.",
      ],
    ],
    "Each side wanted to show the world that its system produced better science.",
    "The “blockade” choice is plausible because no shots were fired by the ships, but it was still an act of force.",
    { kc: ["KC-8.1.I.C"] },
  ),
  mc(
    "t01",
    "containment",
    "3.A",
    "In the excerpt, Truman describes the world as divided between",
    2,
    "free governments and governments that rule by force",
    [
      [
        "rich nations and poor nations",
        "Aid is mentioned, but this is not the main division.",
      ],
      ["Europe and the rest of the world", "He does not divide the world by place."],
      [
        "nations that had won the war and nations that had lost it",
        "He speaks of ways of life rather than of the results of the war.",
      ],
    ],
    "He describes one way of life based on the majority and one forced on it by a minority.",
    "The “rich” choice is plausible because he calls for economic aid, but the aid is meant to protect freedom.",
    { ...T, kc: ["KC-8.1.I.B.i"] },
  ),
  mc(
    "t02",
    "containment",
    "4.A",
    "Which situation led most directly to the speech?",
    0,
    "A civil war in Greece and Soviet pressure on Turkey",
    [
      ["The invasion of South Korea by the North", "This came in 1950."],
      ["The launch of the satellite Sputnik", "This came in 1957."],
      ["The building of a wall through the city of Berlin", "This came in 1961."],
    ],
    "Britain had said that it could no longer pay to support the two countries.",
    "The “Korea” choice is plausible because it is the best-known use of the policy, but it came three years after the speech.",
    { ...T, kc: ["KC-8.1.I.B.i"] },
  ),
  mc(
    "t03",
    "hot-and-cold",
    "5.B",
    "Which later action most clearly followed from the policy in the excerpt?",
    1,
    "Sending American troops to defend South Korea in 1950",
    [
      ["Refusing to recognize Israel in 1948", "The United States did recognize Israel."],
      ["Ending the draft in 1973", "This was a response to the war in Vietnam."],
      [
        "Giving the Philippines its independence in July 1946, as Congress had promised",
        "This came before the speech.",
      ],
    ],
    "Truman had promised to help “free peoples” who were under attack.",
    "The “draft” choice is plausible because it also concerns the armed forces, but it was a step away from such wars.",
    { ...T, r: "causation", kc: ["KC-8.1.I.B.i"] },
  ),
]);
