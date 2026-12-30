// Original practice questions for Topic 8.15.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("8.15", [
  mc(
    "q01",
    "at-home",
    "5.B",
    "Which of the following statements about civil rights between 1945 and 1980 is best supported by evidence?",
    1,
    "Legal segregation ended, but large gaps in wealth and housing remained",
    [
      [
        "Laws changed very little, and most schools in the South were still segregated by law in 1980",
        "The laws changed a great deal.",
      ],
      ["All racial inequality had ended by 1970", "Many measures show that it had not."],
      [
        "Black Americans lost the right to vote in the South during these years",
        "They gained it.",
      ],
    ],
    "The statement names a change and a continuity, and both can be shown.",
    "The “all inequality” choice is plausible because the legal victories were real, but laws alone did not close the gaps.",
    { r: "continuity", kc: ["KC-8.2.I"] },
  ),
  mc(
    "q02",
    "abroad",
    "5.A",
    "Which part of American foreign policy changed least between 1947 and 1980?",
    2,
    "The goal of limiting Soviet influence",
    [
      [
        "The number of American troops in Vietnam",
        "It went from none to over 500,000 and back to none.",
      ],
      ["The policy toward Communist China", "It moved from hostility to open relations."],
      [
        "The view that no nation could ever sign a treaty on nuclear weapons with the Soviet Union",
        "Such treaties were signed in 1963 and 1972.",
      ],
    ],
    "Methods and targets shifted, and containment stayed.",
    "The “China” choice is plausible because the United States did refuse to recognize the Communist government for thirty years, but this changed in the 1970s.",
    { r: "continuity", kc: ["KC-8.1"] },
  ),
  mc(
    "q03",
    "at-home",
    "5.B",
    "Trust in the federal government between 1960 and 1980",
    3,
    "fell from a high level to a low one",
    [
      ["rose in every year", "It fell sharply after 1965."],
      ["remained about the same", "Polls show a great change."],
      [
        "was low at first and then grew after the end of the war in Vietnam and the resignation of Nixon",
        "These events lowered it.",
      ],
    ],
    "In 1964, about three in four people told pollsters that they trusted Washington to do right most of the time. By 1980, it was about one in four.",
    "The “low at first” choice is plausible because it does describe a change, but in the wrong direction.",
    { r: "continuity", kc: ["KC-8.2.III"] },
  ),
  mc(
    "q04",
    "thesis",
    "3.D",
    "Which of the following would be the best thesis for an essay on how far the period from 1945 to 1980 changed American society?",
    0,
    "Although new laws ended legal segregation and opened doors to women, prosperity remained uneven, because the laws did not reach housing and wealth",
    [
      [
        "Many things changed in American society between 1945 and 1980, and many other things remained the same as before",
        "It could be written about any period.",
      ],
      ["The baby boom lasted from 1946 to 1964", "This is a fact."],
      [
        "The Supreme Court decided Brown v. Board of Education in 1954, and Congress passed the Civil Rights Act ten years later",
        "These are facts with no claim.",
      ],
    ],
    "It weighs change against continuity and gives a reason.",
    "The “many things” choice is plausible because it mentions both change and continuity, but it says nothing specific.",
    { kc: ["KC-8.2"] },
  ),
  mc(
    "q05",
    "abroad",
    "5.A",
    "The debate over the war in Vietnam differed from the debate over the war in Korea mainly because it",
    1,
    "led to much larger protests at home",
    [
      ["was about a war in Asia", "Both were."],
      ["occurred during the Cold War", "Both did."],
      [
        "was fought in a country that had been divided into a Communist north and a non-Communist south",
        "This was true of both.",
      ],
    ],
    "Television, the draft, and a long war with no clear end all played a part.",
    "The “war in Asia” choice is plausible because it is a true statement about Vietnam, but it is what the two wars had in common.",
    { r: "comparison", kc: ["KC-8.1.II"] },
  ),
  mc(
    "q06",
    "at-home",
    "3.B",
    "Which pair of facts gives the best evidence of change in the lives of American women between 1945 and 1980?",
    2,
    "More married women held paid jobs, and Title IX opened school programs",
    [
      ["Most women married, and most had children", "This was true at both dates."],
      [
        "The Equal Rights Amendment was not ratified, and few women served in Congress",
        "These show limits on change.",
      ],
      [
        "Women had won the vote in 1920, and Alice Paul had proposed the Equal Rights Amendment in 1923",
        "These came before the period.",
      ],
    ],
    "Each fact shows something in 1980 that had not been so in 1945.",
    "The “few women” choice is plausible because it is a useful fact for an essay, but it supports continuity.",
    { kc: ["KC-8.3"] },
  ),
  mc(
    "q07",
    "thesis",
    "4.B",
    "Which event would best serve as evidence that the period ended with a turn away from the liberalism of the 1960s?",
    3,
    "The election of Ronald Reagan in 1980",
    [
      ["The passage of Medicare in 1965", "This was a high point of liberalism."],
      ["The march on Washington in 1963", "This helped to bring liberal laws."],
      [
        "The decision of the Supreme Court in Miranda v. Arizona to widen the rights of people under arrest",
        "This was a liberal ruling.",
      ],
    ],
    "He ran on lower taxes, smaller government, and a stronger military.",
    "The “Miranda” choice is plausible because anger over such rulings did help conservatives, but the ruling itself was not part of the turn.",
    { kc: ["KC-8.2.III"] },
  ),
  mc(
    "q08",
    "thesis",
    "5.B",
    "A writer claims that the debate over the role of the federal government in this period was a continuity with earlier times. Which fact best supports the claim?",
    0,
    "Critics of the Great Society used some of the same arguments as critics of the New Deal",
    [
      [
        "The federal government had never had critics before 1964",
        "It had critics from the start.",
      ],
      [
        "The Great Society spent money on health care, and the New Deal did not",
        "This shows a difference.",
      ],
      [
        "Both parties agreed on every important question about spending and taxes between 1932 and 1980",
        "They did not agree.",
      ],
    ],
    "Both groups warned that aid would weaken character and give Washington too much power.",
    "The “health care” choice is plausible because it compares the same two programs, but it shows a change.",
    { r: "continuity", kc: ["KC-8.2.III"] },
  ),
]);
