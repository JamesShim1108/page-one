// Original practice questions for Topic 8.10. t-numbered items belong to the Unit 8
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.johnsonVotingRights };

export const bank = topicBank("8.10", [
  mc(
    "q01",
    "direct-action",
    "1.A",
    "The sit-ins that began in Greensboro, North Carolina, in 1960 were started by",
    3,
    "Black college students at a lunch counter",
    [
      ["members of Congress", "They were not part of the protest."],
      ["lawyers for the NAACP in a courtroom", "This was another method."],
      [
        "white store owners who wished to serve every customer in the same way",
        "The stores refused to serve the students.",
      ],
    ],
    "Within weeks, sit-ins had spread to dozens of cities, and the students founded their own group, SNCC.",
    "The “lawyers” choice is plausible because lawyers later defended the students, but the action was direct and began outside of court.",
  ),
  mc(
    "q02",
    "direct-action",
    "1.B",
    "Martin Luther King Jr. defended nonviolent protest on the ground that it",
    1,
    "brought hidden injustice into the open, so that people had to deal with it",
    [
      [
        "would let Black Southerners avoid all conflict with white officials",
        "He said that it created tension on purpose.",
      ],
      [
        "was the only type of protest that was allowed by the law",
        "Many protesters broke unjust laws and went to jail.",
      ],
      [
        "would let leaders keep the laws on segregation for some years",
        "He argued against waiting.",
      ],
    ],
    "He made the case in 1963 in a letter from a jail in Birmingham, Alabama.",
    "The “avoid all conflict” choice is plausible because nonviolence sounds like peace and quiet, but its aim was to force a change.",
  ),
  mc(
    "q03",
    "direct-action",
    "5.B",
    "How did the events in Birmingham in the spring of 1963 help to bring about a civil rights law?",
    0,
    "Pictures of police dogs and fire hoses shocked the nation",
    [
      [
        "The city’s leaders asked Congress to pass a law",
        "City officials fought the protests.",
      ],
      [
        "The protesters won a case in the Supreme Court that same week",
        "The change came through public opinion.",
      ],
      [
        "President Kennedy was elected with the promise of a law against segregated lunch counters in Birmingham",
        "He had been elected in 1960.",
      ],
    ],
    "President Kennedy sent a bill to Congress in June, and it passed in 1964 after his death.",
    "The “Supreme Court” choice is plausible because court rulings did help the movement, but here television and newspapers mattered most.",
    { r: "causation" },
  ),
  mc(
    "q04",
    "laws-and-courts",
    "1.A",
    "The Civil Rights Act of 1964",
    2,
    "banned discrimination in public places and in jobs",
    [
      [
        "gave Black men the right to vote for the first time",
        "The Fifteenth Amendment had done this in 1870.",
      ],
      ["ended the war in Vietnam", "It did not relate to the war."],
      [
        "set up separate schools for Black children that had to be equal to those of white children",
        "It worked against segregation.",
      ],
    ],
    "It covered race, color, religion, sex, and national origin.",
    "The “right to vote” choice is plausible because voting was the next goal, and the Voting Rights Act followed in 1965.",
    { lo: "M", kc: ["KC-8.2.I.B.ii"] },
  ),
  mc(
    "q05",
    "laws-and-courts",
    "5.B",
    "The Voting Rights Act of 1965 raised the number of Black voters in the South mainly because it",
    3,
    "ended literacy tests and sent federal officials to register voters",
    [
      ["lowered the voting age to eighteen", "This was done by an amendment in 1971."],
      ["required every citizen to vote", "No federal law requires this."],
      [
        "gave the states full control over who could vote in elections for president and for Congress",
        "It took power away from states that had abused it.",
      ],
    ],
    "In Mississippi, the share of Black adults who were registered rose from about 7 percent to about 60 percent in three years.",
    "The “voting age” choice is plausible because it also widened the vote, but it was for all young people and came later.",
    { r: "causation", lo: "M", kc: ["KC-8.2.I.B.ii"] },
  ),
  mc(
    "q06",
    "laws-and-courts",
    "1.B",
    "In cases such as Miranda v. Arizona and Gideon v. Wainwright, the Supreme Court under Earl Warren",
    0,
    "widened the rights of people accused of crimes",
    [
      [
        "gave the police more freedom to question suspects",
        "Miranda limited the police.",
      ],
      ["returned to the ruling in Plessy v. Ferguson", "The Court had overturned it."],
      [
        "refused to hear any case that dealt with the rights of individuals in the states",
        "It heard many such cases.",
      ],
    ],
    "Gideon gave poor defendants a lawyer, and Miranda required the police to tell suspects their rights.",
    "The “more freedom” choice is plausible because critics wished for this, but the rulings went the other way.",
    { lo: "M", kc: ["KC-8.2.III.B.ii"] },
  ),
  mc(
    "q07",
    "after-1965",
    "1.B",
    "Supporters of “Black Power” after 1965 generally",
    2,
    "called for Black pride and Black control of their own communities",
    [
      ["wanted to end all protest", "They wanted stronger protest."],
      [
        "trusted that white liberals would lead the movement",
        "They wanted Black leaders.",
      ],
      [
        "thought that the laws of 1964 and 1965 had already solved the problems of Black Americans in Northern cities",
        "They pointed to poverty and police violence.",
      ],
    ],
    "Stokely Carmichael and the Black Panthers questioned whether nonviolence was enough.",
    "The “white liberals” choice is plausible because the earlier movement had many white allies, but Black Power broke with this idea.",
    { kc: ["KC-8.2.I.C"] },
  ),
  mc(
    "q08",
    "after-1965",
    "5.B",
    "Which of the following best explains the uprisings in cities such as Los Angeles, Newark, and Detroit in the 1960s?",
    1,
    "Anger at poverty, poor housing, and police violence",
    [
      [
        "A new law that brought back segregation in the North",
        "Segregation in the North did not rest on a new law.",
      ],
      ["Orders from Martin Luther King Jr.", "He opposed violence."],
      [
        "The success of the Great Society in ending unemployment among young Black men in the cities",
        "Their unemployment was still very high.",
      ],
    ],
    "The laws of 1964 and 1965 had been aimed mostly at the South.",
    "The “segregation” choice is plausible because Northern cities were divided by race, but by custom, prices, and housing policy.",
    { r: "causation", kc: ["KC-8.2.I.C"] },
  ),
  mc(
    "t01",
    "direct-action",
    "3.A",
    "Which of the following claims does Johnson make in the excerpt?",
    1,
    "Protesters had moved the nation to act",
    [
      [
        "The federal government had led the way before anyone protested",
        "He gives the credit to protesters.",
      ],
      [
        "Violence was the best way to win equal rights",
        "He praises respect for law and order.",
      ],
      [
        "The Constitution would have to be changed before Black citizens could vote",
        "He does not say this.",
      ],
    ],
    "He says that their actions “awakened the conscience of this Nation.”",
    "The “federal government” choice is plausible because the speech asks for a federal law, but he says that others made it possible.",
    { ...T },
  ),
  mc(
    "t02",
    "laws-and-courts",
    "5.B",
    "The speech was given to win support for which law?",
    3,
    "The Voting Rights Act of 1965",
    [
      ["The Civil Rights Act of 1875", "This was passed during Reconstruction."],
      ["The Immigration Act of 1924", "This set quotas by nation."],
      [
        "The Fourteenth Amendment, which made people born in the nation its citizens",
        "This was ratified in 1868.",
      ],
    ],
    "Police had attacked marchers in Selma, Alabama, one week before.",
    "The “1875 act” choice is plausible because it also promised equal rights, but the Supreme Court had struck it down in 1883.",
    { ...T, r: "causation", lo: "M", kc: ["KC-8.2.I.B.ii"] },
  ),
  mc(
    "t03",
    "direct-action",
    "4.A",
    "Which event led most directly to the speech?",
    0,
    "An attack on people who were marching for the vote in Selma",
    [
      ["The arrest of Rosa Parks in Montgomery", "This was in 1955."],
      ["The integration of Central High School in Little Rock", "This was in 1957."],
      [
        "The murder of Martin Luther King Jr. in Memphis",
        "This came three years after the speech.",
      ],
    ],
    "Television stations showed the beating of the marchers on the evening of March 7, 1965.",
    "The “Rosa Parks” choice is plausible because it is one of the best-known events of the movement, but it occurred ten years earlier.",
    { ...T },
  ),
]);
