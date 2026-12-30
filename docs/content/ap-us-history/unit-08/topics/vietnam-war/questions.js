// Original practice questions for Topic 8.8.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("8.8", [
  mc(
    "q01",
    "getting-in",
    "5.B",
    "American leaders sent aid to South Vietnam in the 1950s mainly because they",
    0,
    "feared that communism would spread from one country to the next",
    [
      ["wanted to take over the French colony", "They did not plan to rule it."],
      ["had signed a treaty with Ho Chi Minh", "He led the Communist side."],
      [
        "hoped to win back land that had been lost in the Korean War",
        "The two wars were not over the same land.",
      ],
    ],
    "President Eisenhower compared the nations of Asia with a row of dominoes.",
    "The “French” choice is plausible because the United States did help France to fight there, but its aim was containment.",
    { r: "causation" },
  ),
  mc(
    "q02",
    "getting-in",
    "1.A",
    "The Gulf of Tonkin Resolution of 1964 was important because it",
    3,
    "let the president use force without a declaration of war",
    [
      ["ended the war in Vietnam", "The war grew after it."],
      ["declared war on China", "Congress did not do this."],
      [
        "required the president to ask the voters before he sent any more soldiers",
        "It gave him a free hand.",
      ],
    ],
    "President Johnson later used it as the basis for sending more than half a million troops.",
    "The “China” choice is plausible because leaders did fear a war with China, but the resolution was about North Vietnam.",
    { kc: ["KC-8.1.II.C.ii"] },
  ),
  mc(
    "q03",
    "the-war",
    "1.B",
    "Why did the great military power of the United States not lead to victory in Vietnam?",
    1,
    "The enemy avoided large battles and had support in many villages",
    [
      [
        "The United States had no aircraft in the region",
        "It dropped more bombs than in World War II.",
      ],
      [
        "South Vietnam had refused to let American soldiers land",
        "Its government asked for them.",
      ],
      [
        "The Soviet Union had sent a larger army to the country than the Americans had",
        "It sent weapons and advisers.",
      ],
    ],
    "It was hard to tell civilians from fighters, and bombing turned many people against the South’s government.",
    "The “Soviet Union” choice is plausible because Soviet and Chinese aid was important, but they did not send a great army.",
  ),
  mc(
    "q04",
    "the-war",
    "5.B",
    "The Tet Offensive of 1968 changed American opinion mainly because it",
    2,
    "showed that the war was not close to being won, as leaders had claimed",
    [
      [
        "was a great victory for North Vietnam on the battlefield",
        "Its forces suffered heavy losses.",
      ],
      [
        "led to the capture of the American president’s advisers",
        "No adviser was captured.",
      ],
      [
        "brought the first news of the war to people who had never heard of it before",
        "It had been on television for years.",
      ],
    ],
    "People had been told that the enemy was near defeat, and then saw fighting at the American embassy.",
    "The “battlefield” choice is plausible because the attacks were a surprise, but they failed as a military plan.",
    { r: "causation" },
  ),
  mc(
    "q05",
    "getting-out",
    "1.B",
    "President Nixon’s policy of “Vietnamization” meant",
    0,
    "handing the fighting over to the South Vietnamese army",
    [
      ["making South Vietnam an American territory", "This was never proposed."],
      [
        "sending more American troops each year until the war was won",
        "He brought them home in stages.",
      ],
      [
        "letting refugees from South Vietnam serve in the American army inside the United States",
        "The term did not refer to this.",
      ],
    ],
    "At the same time, he widened the bombing, and in 1970 he sent troops into Cambodia.",
    "The “more American troops” choice is plausible because this had been Johnson’s course, but Nixon reduced the number.",
  ),
  mc(
    "q06",
    "getting-out",
    "5.B",
    "Congress passed the War Powers Act of 1973 in order to",
    3,
    "limit the time that a president can keep troops in combat without its approval",
    [
      [
        "give the president more power in foreign policy",
        "It was meant to do the opposite.",
      ],
      ["bring back the draft", "The draft had just ended."],
      [
        "declare that the United States had won the war in Vietnam and could now leave with honor",
        "It dealt with future wars.",
      ],
    ],
    "President Nixon vetoed it, and Congress passed it over his veto.",
    "The “more power” choice is plausible because the act does deal with the president and war, but it sets limits.",
    { r: "causation", kc: ["KC-8.1.II.C.ii"] },
  ),
  mc(
    "q07",
    "getting-out",
    "3.B",
    "Which evidence best supports the claim that the war reduced public trust in government?",
    1,
    "The Pentagon Papers showed that leaders had misled the public",
    [
      ["About 58,000 Americans died in the war", "This shows the cost."],
      ["The voting age was lowered to eighteen in 1971", "This widened the vote."],
      [
        "North Vietnam took Saigon in April 1975, two years after the last American troops had left",
        "This shows how the war ended.",
      ],
    ],
    "The secret study was printed in newspapers in 1971.",
    "The “deaths” choice is plausible because losses did turn people against the war, but the claim is about trust.",
    { kc: ["KC-8.1.II.C.ii"] },
  ),
  mc(
    "q08",
    "the-war",
    "5.A",
    "The wars in Korea and Vietnam were alike in that both",
    2,
    "were fought to contain communism in a divided country in Asia",
    [
      [
        "ended with a Communist victory in the entire country",
        "This is true only of Vietnam.",
      ],
      ["began with an attack on the United States", "Neither one did."],
      [
        "were fought with a formal declaration of war by Congress, as the Constitution provides",
        "Neither war was declared.",
      ],
    ],
    "In each case, a Communist north faced a southern government with American support.",
    "The “Communist victory” choice is plausible because it is true of one of the two, but South Korea survived.",
    { r: "comparison", kc: ["KC-8.1.I.B.ii"] },
  ),
]);
