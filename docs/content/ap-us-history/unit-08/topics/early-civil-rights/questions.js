// Original practice questions for Topic 8.6. t-numbered items belong to the Unit 8
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.brownDecision };

export const bank = topicBank("8.6", [
  mc(
    "q01",
    "before-brown",
    "1.A",
    "In 1948, President Truman ordered the end of segregation in the",
    2,
    "armed forces",
    [
      ["public schools of the South", "This was the subject of a court case in 1954."],
      ["lunch counters of every state", "Protesters worked on this in 1960."],
      [
        "major baseball leagues",
        "Jackie Robinson had joined the Dodgers in 1947, with no order from the president.",
      ],
    ],
    "He acted by executive order, because Southern members of Congress would have blocked a law.",
    "The “schools” choice is plausible because federal action on schools came next, but it came from the Supreme Court.",
    { kc: ["KC-8.2.I.B.i"] },
  ),
  mc(
    "q02",
    "before-brown",
    "1.B",
    "Before 1954, lawyers of the NAACP mainly tried to end segregation by",
    0,
    "bringing cases that showed separate schools were not equal",
    [
      ["asking Black families to boycott all public schools", "This was not their plan."],
      ["running their own candidates for president", "The NAACP was not a party."],
      [
        "calling for a new amendment to the Constitution on the subject of education",
        "They used the Fourteenth Amendment, which already existed.",
      ],
    ],
    "Charles Hamilton Houston and Thurgood Marshall began with law schools and graduate schools.",
    "The “amendment” choice is plausible because the Constitution was at the heart of the plan, but they relied on a part of it that was already there.",
  ),
  mc(
    "q03",
    "brown",
    "1.A",
    "Brown v. Board of Education overturned the ruling in",
    3,
    "Plessy v. Ferguson",
    [
      ["Marbury v. Madison", "This established judicial review."],
      ["Dred Scott v. Sandford", "The Fourteenth Amendment had already done this."],
      [
        "Korematsu v. United States, which dealt with Japanese Americans in World War II",
        "This was not about schools.",
      ],
    ],
    "Plessy had allowed “separate but equal” since 1896.",
    "The “Dred Scott” choice is plausible because it also denied rights to Black Americans, but it had been dead since the 1860s.",
    { kc: ["KC-8.2.I.B.i"] },
  ),
  mc(
    "q04",
    "resistance",
    "5.B",
    "President Eisenhower sent soldiers to Little Rock, Arkansas, in 1957 because",
    1,
    "the governor had used the National Guard to keep Black students out",
    [
      ["the students had asked to leave the school", "They wanted to enter it."],
      ["Arkansas had voted to leave the Union", "This was in 1861."],
      [
        "the Supreme Court had asked him to take command of every public school in the South",
        "The Court did not do so.",
      ],
    ],
    "He was not a strong supporter of Brown, but he would not let a state defy a federal court.",
    "The “Union” choice is plausible because the conflict was over states’ rights, but no state left the Union.",
    { r: "causation", kc: ["KC-8.2.I.B.i"] },
  ),
  mc(
    "q05",
    "resistance",
    "5.B",
    "The Montgomery bus boycott succeeded mainly because",
    0,
    "Black residents refused to ride for more than a year, and a court case went their way",
    [
      [
        "the bus company was owned by the city’s Black churches",
        "It was a private company run by whites.",
      ],
      ["Congress passed a law on city buses in 1955", "Congress did not act on this."],
      [
        "most white residents of the city joined the boycott in its first week",
        "Most did not.",
      ],
    ],
    "The boycott hurt the company, and in 1956 the Supreme Court ruled against segregated buses.",
    "The “churches” choice is plausible because churches organized the boycott, but they did not own the buses.",
    { r: "causation" },
  ),
  mc(
    "q06",
    "resistance",
    "3.B",
    "Which evidence best supports the claim that progress toward equality was slow in the 1950s?",
    2,
    "Ten years after Brown, very few Black children in the Deep South went to school with whites",
    [
      [
        "The Supreme Court’s decision in Brown had the support of all nine justices",
        "This shows unity.",
      ],
      [
        "Martin Luther King Jr. became known across the nation",
        "This shows a growing movement.",
      ],
      [
        "Congress passed a civil rights act in 1957, the first since Reconstruction",
        "This is a sign of progress, though the act was weak.",
      ],
    ],
    "White officials used delay, new laws, and threats, a campaign called massive resistance.",
    "The “act” choice is plausible because the law did little, but as a fact it points to change rather than to delay.",
  ),
  mc(
    "q07",
    "before-brown",
    "4.A",
    "Which development best helps to explain why the federal government began to act on civil rights in the late 1940s?",
    3,
    "The Cold War made segregation an embarrassment for the United States abroad",
    [
      ["White Southerners had asked for an end to Jim Crow", "Most defended it."],
      [
        "The Republican Party had won every election since 1932",
        "Democrats had won them.",
      ],
      [
        "The Supreme Court had ruled in 1945 that the states no longer had any power over their schools",
        "There was no such ruling.",
      ],
    ],
    "Soviet newspapers reported on lynchings, and diplomats warned that it hurt the nation’s cause.",
    "The “Supreme Court” choice is plausible because the Court was important to the movement, but it did not say this.",
  ),
  mc(
    "q08",
    "brown",
    "5.A",
    "How did the approach of the Montgomery bus boycott differ from the approach of Brown v. Board of Education?",
    1,
    "The boycott used mass action, and Brown relied on the courts",
    [
      [
        "The boycott was led by whites, and Brown was led by Congress",
        "Black leaders led both.",
      ],
      [
        "The boycott dealt with schools, and Brown dealt with buses",
        "This turns the two around.",
      ],
      [
        "The boycott used violence, and Brown was won by peaceful means in the Supreme Court",
        "The boycott was nonviolent.",
      ],
    ],
    "In the end, the movement needed both types of pressure.",
    "The “schools” choice is plausible because it names the two subjects, but it has them reversed.",
    { r: "comparison", kc: ["KC-8.2.I.B.i"] },
  ),
  mc(
    "t01",
    "brown",
    "3.A",
    "What is the primary reason that the Court gives for its decision in the excerpt?",
    0,
    "Separation by race harms children, even if the buildings are the same",
    [
      [
        "Black schools received less money than white schools",
        "The Court looked beyond money and buildings.",
      ],
      ["The states had no right to run public schools", "The Court did not say this."],
      [
        "The authors of the Fourteenth Amendment had clearly planned to end segregation in schools",
        "The excerpt does not make this claim.",
      ],
    ],
    "The Court says that separation “generates a feeling of inferiority.”",
    "The “money” choice is plausible because schools for Black children did receive less, but the Court rested its decision on the harm of separation itself.",
    { ...T, kc: ["KC-8.2.I.B.i"] },
  ),
  mc(
    "t02",
    "brown",
    "4.B",
    "The decision in the excerpt marked a change because the Court",
    2,
    "rejected a rule that it had accepted for more than fifty years",
    [
      ["agreed to hear a case brought by Black families", "It had done so before."],
      ["wrote a new amendment to the Constitution", "Courts cannot do this."],
      [
        "ruled for the first time on a case that involved the Fourteenth Amendment",
        "There had been many such cases.",
      ],
    ],
    "“Separate but equal” had been the rule since 1896.",
    "The “first time” choice is plausible because the amendment was the basis for the ruling, but it had been used in court since the 1870s.",
    { ...T, kc: ["KC-8.2.I.B.i"] },
  ),
  mc(
    "t03",
    "resistance",
    "5.B",
    "Which of the following was the most direct response to the decision in many Southern states?",
    3,
    "Officials looked for ways to delay it or to avoid it",
    [
      ["Schools were integrated within one year", "This took far longer in most places."],
      [
        "State leaders asked for federal soldiers to protect Black students",
        "Governors resisted such help.",
      ],
      [
        "Black families stopped sending cases to the federal courts, since the matter was now settled",
        "Many more cases followed.",
      ],
    ],
    "About a hundred Southern members of Congress signed a statement against the ruling in 1956.",
    "The “one year” choice is plausible because a few border areas did move quickly, but the Deep South did not.",
    { ...T, r: "causation" },
  ),
]);
