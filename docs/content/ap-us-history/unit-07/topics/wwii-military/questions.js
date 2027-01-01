// Original practice questions for Topic 7.13.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("7.13", [
  mc(
    "q01",
    "why-they-fought",
    "1.B",
    "Most Americans saw World War II as a fight",
    1,
    "for freedom and democracy against fascism and militarism",
    [
      ["to win new colonies in Asia for the United States", "This was not the aim."],
      [
        "to force Britain and France to repay their loans",
        "The debts were not the reason.",
      ],
      [
        "to stop the spread of communism from the Soviet Union into Germany and Italy",
        "The Soviet Union was an ally.",
      ],
    ],
    "News of the camps and of the Holocaust later made this view stronger.",
    "The “communism” choice is plausible because it became the aim of the Cold War, but this began after 1945.",
  ),
  mc(
    "q02",
    "how-won",
    "1.A",
    "“Island-hopping” in the Pacific meant",
    3,
    "taking key islands and passing by others",
    [
      ["flying from island to island to avoid any fighting", "The fighting was fierce."],
      ["giving each captured island its independence", "The term was about strategy."],
      [
        "attacking every island that Japan held, one after another, from south to north",
        "This is what the plan avoided.",
      ],
    ],
    "Each captured island gave the Allies an airfield closer to Japan.",
    "The “every island” choice is plausible because the campaign did move from island to island, but it skipped many strong points.",
    { kc: ["KC-7.3.III.D"] },
  ),
  mc(
    "q03",
    "how-won",
    "1.A",
    "The D-Day invasion of June 1944 was important because it",
    0,
    "opened a major front against Germany in western Europe",
    [
      ["forced Japan to surrender", "Japan surrendered in 1945."],
      [
        "brought the Soviet Union into the war",
        "It had been fighting Germany since 1941.",
      ],
      [
        "was the first time that American soldiers had fought the German army anywhere",
        "They had fought in North Africa and Italy.",
      ],
    ],
    "Germany now had to fight large armies in the west as well as in the east.",
    "The “first time” choice is plausible because it was the largest landing, but Americans had fought Germans since 1942.",
    { kc: ["KC-7.3.III.D"] },
  ),
  mc(
    "q04",
    "how-won",
    "5.B",
    "Which of the following best explains the Allied victory?",
    2,
    "Cooperation, production, and scientific advances",
    [
      [
        "The larger population of Germany and Japan",
        "This would have helped the other side.",
      ],
      ["The decision of each ally to fight on its own", "They planned together."],
      [
        "The refusal of the Axis powers to use modern weapons such as tanks and airplanes",
        "They used both.",
      ],
    ],
    "Leaders met often, and radar, code breaking, and mass production gave the Allies an edge.",
    "The “on its own” choice is plausible because the Allies did disagree, above all on when to land in France, but they worked together.",
    { r: "causation", kc: ["KC-7.3.III.D"] },
  ),
  mc(
    "q05",
    "service",
    "1.B",
    "Which of the following statements best describes the service of Black Americans in the armed forces during the war?",
    1,
    "More than a million served, mostly in segregated units",
    [
      ["They were not allowed to join", "They served in every branch."],
      [
        "They served in mixed units from the first day",
        "Segregation was the rule until 1948.",
      ],
      ["They served only in the navy and never in the army", "Most served in the army."],
    ],
    "The gap between the cause and their treatment made the demand for civil rights stronger.",
    "The “mixed units” choice is plausible because some units were mixed late in the war out of need, but this was rare.",
    { kc: ["KC-7.3.III.C.ii"] },
  ),
  mc(
    "q06",
    "bomb",
    "3.B",
    "Which evidence would best support the argument that using the atomic bomb was meant to save lives?",
    0,
    "Military estimates of the deaths expected in an invasion of Japan",
    [
      ["Photographs of Hiroshima after the attack", "These show the cost of the bomb."],
      [
        "A letter from scientists who asked for a demonstration first",
        "This supports the other side.",
      ],
      [
        "Records that show how much money had been spent on the Manhattan Project by 1945",
        "This concerns cost.",
      ],
    ],
    "Supporters said that an invasion would have killed far more people on both sides.",
    "The “scientists” choice is plausible because it is about the same decision, but the scientists wanted to avoid a surprise attack on a city.",
    { kc: ["KC-7.3.III.D"] },
  ),
  mc(
    "q07",
    "bomb",
    "2.B",
    "In August 1945, President Truman told the public that the bomb had been used to shorten the war. A historian should keep in mind that he",
    3,
    "had made the decision and wanted the public to support it",
    [
      [
        "was not told about the bomb until it had been dropped",
        "He had approved its use.",
      ],
      ["had been an officer in the Japanese army", "This is not true."],
      [
        "wrote his statement many years later, when his memory of the war was no longer clear",
        "It was given at once.",
      ],
    ],
    "A person who explains his own decision has a reason to show it in the best light.",
    "The “many years later” choice is plausible because Truman did also write memoirs, but this statement was made that month.",
    { kc: ["KC-7.3.III.D"] },
  ),
  mc(
    "q08",
    "service",
    "4.B",
    "The service of Mexican American, Black, and American Indian soldiers in the war contributed most directly to",
    2,
    "stronger demands for equal rights after 1945",
    [
      [
        "the end of segregation in Southern schools in 1945",
        "This began only after 1954.",
      ],
      ["the passage of the Nineteenth Amendment", "This was in 1920."],
      [
        "the return of all of the land that had been taken from American Indian nations",
        "This did not occur.",
      ],
    ],
    "Veterans came home and asked why they had fought for a freedom that they did not have.",
    "The “end of segregation” choice is plausible because veterans did help to win it, but it took many more years.",
    { kc: ["KC-7.3.III.C.ii"] },
  ),
  // Asked only by the shrinking book, and not by any quiz.
  {
    id: "b1",
    s: "why-they-fought",
    sub: "1.A",
    lo: "M",
    kc: ["KC-7.3.III.A"],
    q: "Which of the following was one of the four freedoms that Roosevelt named in January 1941?",
    right: "Freedom from want",
    at: 2,
    wrong: [
      ["Freedom from taxation", "Taxes rose sharply during the war."],
      [
        "Freedom to bear arms",
        "This is a right in the Second Amendment, not one of the four.",
      ],
      ["Freedom of the seas", "This was one of Woodrow Wilson’s Fourteen Points."],
    ],
    why: "The four were freedom of speech, freedom of worship, freedom from want, and freedom from fear.",
    d: "The choice about the seas is also a president’s goal for the world, but it comes from Wilson in 1918.",
    near: 3,
  },
]);
