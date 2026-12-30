// Original practice questions for Topic 8.7. t-numbered items belong to the Unit 8
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.eisenhowerFarewell };

export const bank = topicBank("8.7", [
  mc(
    "q01",
    "latin-america",
    "1.B",
    "American policy toward Latin America during the Cold War is best described as",
    1,
    "supporting governments that opposed communism, even if some were not democratic",
    [
      [
        "supporting only governments that had been freely elected",
        "Several elected leaders were overthrown with American help.",
      ],
      [
        "refusing to have any contact with the region",
        "The United States was deeply involved.",
      ],
      [
        "helping to bring Communist leaders to power in Guatemala and Chile",
        "It worked against such leaders.",
      ],
    ],
    "In 1954, the CIA helped to remove the elected president of Guatemala.",
    "The “freely elected” choice is plausible because it is what American leaders said they wanted, but fear of communism often came first.",
  ),
  mc(
    "q02",
    "latin-america",
    "5.B",
    "Fidel Castro’s revolution in Cuba led the United States to",
    3,
    "train Cuban exiles for a failed invasion",
    [
      ["make Cuba the fiftieth state", "Hawaii became the fiftieth state in 1959."],
      ["remove its navy from the Caribbean", "It stayed."],
      [
        "offer him a large loan so that he could buy land from American sugar companies",
        "He took the land, and trade was cut off.",
      ],
    ],
    "The landing at the Bay of Pigs in 1961 was a disaster for President Kennedy.",
    "The “loan” choice is plausible because land and sugar were at the center of the quarrel, but the American answer was an embargo.",
    { r: "causation" },
  ),
  mc(
    "q03",
    "new-nations",
    "1.A",
    "Many new nations in Africa and Asia chose to be “nonaligned,” which meant that they",
    0,
    "joined neither side in the Cold War",
    [
      ["had no government of their own", "They had just won independence."],
      ["traded only with their former rulers", "This was not the meaning."],
      [
        "promised to send troops to fight for the United Nations in every war",
        "The term did not mean this.",
      ],
    ],
    "Leaders such as Nehru of India wanted aid from both sides and orders from neither.",
    "The “former rulers” choice is plausible because economic ties to Europe did go on, but the word was about the two superpowers.",
    { kc: ["KC-8.1.I.D.i"] },
  ),
  mc(
    "q04",
    "new-nations",
    "5.B",
    "Which of the following best explains why the United States and the Soviet Union competed for influence in Africa and the Middle East?",
    2,
    "Empires were ending, and new nations had to choose their friends",
    [
      [
        "Both nations wanted to found new colonies there",
        "They wanted allies rather than colonies.",
      ],
      ["The United Nations had divided these regions between the two", "It had not."],
      [
        "Most people in these regions had asked to become citizens of one or the other",
        "They wanted independence.",
      ],
    ],
    "Oil, trade routes, and votes in the United Nations were all at stake.",
    "The “colonies” choice is plausible because critics did compare the rivalry with imperialism, but neither side planned to rule these lands directly.",
    { r: "causation", kc: ["KC-8.1.I.D.i"] },
  ),
  mc(
    "q05",
    "arsenal",
    "1.B",
    "The idea of “massive retaliation” in the 1950s was that the United States would",
    0,
    "answer an attack with nuclear weapons",
    [
      ["use only small groups of soldiers", "This was closer to later ideas."],
      ["give up its nuclear weapons first", "The stockpile grew."],
      [
        "fight each war with the same number of troops that the enemy had sent",
        "The idea was to avoid this.",
      ],
    ],
    "President Eisenhower thought that this would cost less than a very large army.",
    "The “same number” choice is plausible because it describes a limited war such as Korea, which this policy was meant to prevent.",
    { kc: ["KC-8.1.II.C.i"] },
  ),
  mc(
    "q06",
    "arsenal",
    "3.B",
    "Which evidence best supports the claim that the arms race worried ordinary Americans?",
    3,
    "Large numbers of people joined groups against nuclear tests",
    [
      [
        "The Soviet Union tested a hydrogen bomb",
        "This explains the worry but does not show it.",
      ],
      ["Congress paid for new missiles", "This shows what the government did."],
      [
        "Companies that made airplanes earned large profits from contracts with the army",
        "This shows who gained.",
      ],
    ],
    "Groups such as SANE and Women Strike for Peace called for an end to testing in the open air.",
    "The “hydrogen bomb” choice is plausible because it was a cause of fear, but the claim is about how Americans reacted.",
    { kc: ["KC-8.1.II.C.i"] },
  ),
  mc(
    "q07",
    "new-nations",
    "4.B",
    "American aid to other nations through the Peace Corps, founded in 1961, is best understood as",
    1,
    "part of the contest with the Soviet Union for the friendship of new nations",
    [
      [
        "a first step toward leaving the United Nations",
        "The nation remained in the UN.",
      ],
      ["a plan to bring young workers to the United States", "It sent Americans abroad."],
      [
        "a way to punish nations that had refused to join NATO in the years after 1949",
        "It was meant to help.",
      ],
    ],
    "Volunteers taught and built, and they also showed a friendly face of the United States.",
    "The “young workers” choice is plausible because the program was for the young, but they went the other way.",
    { kc: ["KC-8.1.I.D.i"] },
  ),
  mc(
    "q08",
    "latin-america",
    "5.A",
    "The role of the United States in Latin America after 1945 shows continuity with",
    2,
    "the Roosevelt Corollary to the Monroe Doctrine",
    [
      ["the Freeport Doctrine", "Stephen Douglas offered this in a debate over slavery."],
      ["the Neutrality Acts of the 1930s", "These were about wars in Europe and Asia."],
      [
        "the Good Neighbor Policy, which had promised that no troops would be sent",
        "The Cold War years broke with this.",
      ],
    ],
    "In both periods, the United States claimed a right to act in the region for its own security.",
    "The “Good Neighbor” choice is plausible because it deals with the same region, but its promise was not kept.",
    { r: "continuity" },
  ),
  mc(
    "t01",
    "arsenal",
    "3.A",
    "Eisenhower’s main warning in the excerpt is that",
    1,
    "the power of the military and the arms industry could threaten democracy",
    [
      [
        "the Soviet Union had more missiles than the United States",
        "He does not compare numbers.",
      ],
      [
        "the nation should close all of its arms factories",
        "He says that they are needed.",
      ],
      [
        "scientists should not be allowed to work for private companies",
        "He does not say this here.",
      ],
    ],
    "He asks citizens to guard against the “unwarranted influence” of this combination.",
    "The “close” choice is plausible because he is worried about the arms industry, but he calls it an “imperative need.”",
    { ...T, kc: ["KC-8.1.II.C.i"] },
  ),
  mc(
    "t02",
    "arsenal",
    "2.B",
    "Which fact about the speaker makes the warning more striking?",
    3,
    "He had been a general and had led the Allied armies in Europe",
    [
      ["He was about to leave office", "Many presidents have given a farewell speech."],
      [
        "He was a member of the Republican Party",
        "Both parties had supported a strong defense.",
      ],
      [
        "He had been born in Texas and had grown up in a small town in Kansas",
        "This does not bear on the subject.",
      ],
    ],
    "A warning about the army is difficult to dismiss when it comes from a soldier.",
    "The “leave office” choice is plausible because it may have made him freer to speak, but his career in the army gives the warning its force.",
    { ...T, kc: ["KC-8.1.II.C.i"] },
  ),
  mc(
    "t03",
    "arsenal",
    "4.A",
    "Which development is the best context for the excerpt?",
    0,
    "A lasting peacetime army and a growing stock of nuclear weapons",
    [
      [
        "The return of the United States to its small army of the 1920s",
        "The army remained large.",
      ],
      ["The end of the Cold War", "This came thirty years later."],
      [
        "The first large protests against the war in Vietnam, which filled the streets of Washington",
        "These began in 1965.",
      ],
    ],
    "Before 1945, the nation had sent most of its soldiers home after each war.",
    "The “protests” choice is plausible because protesters later quoted this speech, but it was given in January 1961.",
    { ...T, kc: ["KC-8.1.II.C.i"] },
  ),
]);
