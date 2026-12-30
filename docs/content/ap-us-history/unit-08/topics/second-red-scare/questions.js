// Original practice questions for Topic 8.3.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("8.3", [
  mc(
    "q01",
    "fear",
    "1.A",
    "Which event of 1949 did the most to increase Americans’ fear of communism?",
    3,
    "The Soviet Union tested an atomic bomb",
    [
      ["The Berlin Wall was built", "This came in 1961."],
      ["Joseph Stalin died", "He died in 1953."],
      [
        "American voters elected a Communist as president of the United States",
        "This has never happened.",
      ],
    ],
    "In the same year, Communists led by Mao Zedong won the civil war in China.",
    "The “Berlin Wall” choice is plausible because Berlin was in the news in 1949, but this was because of the airlift.",
  ),
  mc(
    "q02",
    "hunting",
    "1.A",
    "Senator Joseph McCarthy became famous in 1950 when he claimed that",
    1,
    "Communists were working in the State Department",
    [
      [
        "the Korean War should end at once",
        "He attacked those who wanted to limit the war.",
      ],
      [
        "the government had too many secrets from the public",
        "He said that it had too few safeguards.",
      ],
      [
        "the Supreme Court should end segregation in the schools of the South",
        "He did not lead on this issue.",
      ],
    ],
    "He gave changing numbers and never proved his case.",
    "The “secrets” choice is plausible because secrecy was part of the debate, but his subject was disloyalty.",
  ),
  mc(
    "q03",
    "hunting",
    "1.B",
    "Which of the following statements best describes the search for Communists in government before McCarthy?",
    0,
    "It had already begun, under a loyalty program set up by President Truman",
    [
      ["It had been banned by the Supreme Court", "The Court had not done so."],
      ["It was led by the leaders of the Communist Party", "They were its targets."],
      [
        "It had not started, because no one thought that spies could be a problem",
        "Several spy cases were already in the news.",
      ],
    ],
    "Truman’s program of 1947 checked millions of federal employees.",
    "The “not started” choice is plausible because McCarthy is the best-known name, but he joined a search that was under way.",
  ),
  mc(
    "q04",
    "hunting",
    "5.B",
    "What happened to many writers and actors who refused to answer questions from Congress?",
    2,
    "They were blacklisted and could not find work",
    [
      [
        "They were sent to live in the Soviet Union",
        "This was not a punishment that Congress could give.",
      ],
      ["They were elected to Congress", "Most lost their careers."],
      [
        "They were given jobs in the State Department, which needed their skills",
        "The opposite was more likely.",
      ],
    ],
    "Ten of them, called the Hollywood Ten, also went to prison.",
    "The “Soviet Union” choice is plausible because critics told such people to “go back to Russia,” but this was an insult rather than a policy.",
    { r: "causation" },
  ),
  mc(
    "q05",
    "backlash",
    "1.B",
    "McCarthy lost his influence in 1954 mainly because",
    3,
    "people watched him bully witnesses on television",
    [
      ["he was shown to be a Soviet spy", "There was no such finding."],
      ["the Soviet Union had ended its spying", "Spying went on."],
      [
        "the Republican Party had won the presidency two years before and no longer existed in the Senate",
        "Republicans were a strong party in the Senate.",
      ],
    ],
    "The hearings on the army let the public see his methods, and the Senate then voted to condemn him.",
    "The “Republican” choice is plausible because his own party’s leaders did turn against him, but the televised hearings made this possible.",
  ),
  mc(
    "q06",
    "fear",
    "5.A",
    "The Red Scares after World War I and after World War II were alike in that both",
    0,
    "led to punishment for beliefs as well as for acts",
    [
      ["were led by Attorney General Palmer", "Palmer led only the first."],
      [
        "ended with the release of a list of real spies by the government",
        "Neither ended this way.",
      ],
      [
        "occurred while the United States and the Soviet Union were allies",
        "This was the case in neither.",
      ],
    ],
    "Each came soon after a world war, and each used fear of a foreign enemy.",
    "The “Palmer” choice is plausible because he is a key name for this topic, but only for the years 1919 and 1920.",
    { r: "comparison" },
  ),
  mc(
    "q07",
    "backlash",
    "3.B",
    "Which evidence best supports the claim that both parties took part in the Red Scare?",
    1,
    "Truman, a Democrat, began loyalty checks, and McCarthy, a Republican, led hearings",
    [
      [
        "McCarthy accused many Democrats of helping the enemy",
        "This shows conflict between the parties.",
      ],
      [
        "The Rosenbergs were convicted of giving secrets to the Soviet Union",
        "They were not acting for a party.",
      ],
      [
        "Eisenhower, a Republican, won the election of 1952 by a wide margin",
        "This does not show a part in the Red Scare.",
      ],
    ],
    "The claim needs one example from each party.",
    "The “accused” choice is plausible because it names both parties, but it shows one attacking the other.",
  ),
  mc(
    "q08",
    "hunting",
    "4.B",
    "Some opponents of the civil rights movement called its leaders Communists. This shows that",
    2,
    "the Red Scare could be used against other types of change",
    [
      [
        "the movement was run by the Soviet government",
        "There was no evidence for this.",
      ],
      ["the two issues did not relate to each other", "The charge itself links them."],
      [
        "most Black Americans had joined the Communist Party in the 1930s",
        "Very few had.",
      ],
    ],
    "At a time of fear, the label could damage a cause without any proof.",
    "The “nothing to do” choice is plausible because the causes were different, but opponents joined them on purpose.",
  ),
]);
