// Original Page One lesson for CED Topic 8.10.
import { image, order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.10", {
  summary:
    "Four students sat down at a lunch counter in 1960. Five years later, Congress had passed the two strongest civil rights laws in the nation’s history.",
  minutes: 10,
  goals: [
    "Explain how nonviolent direct action worked.",
    "Explain what each branch of the government did.",
    "Explain why the movement divided after 1965.",
  ],
  bigIdea:
    "Activists used boycotts, sit-ins, marches, and lawsuits to make injustice impossible to ignore. The federal government acted when the pressure grew, and the hardest problems were left for later.",
  context:
    "Connect protest to law. For each major law, be ready to name the protest that came just before it.",
  sections: [
    section(
      "direct-action",
      "How direct action worked",
      ["SOC", "PCE"],
      [
        image(
          "march-on-washington",
          "Black men and women walk along a wide street with printed signs. The signs demand equal rights, integrated schools, decent housing, and an end to bias, each followed by the word Now.",
          "The March on Washington for Jobs and Freedom, August 28, 1963. Photograph from U.S. News and World Report.",
          [
            "Read the signs. What did the marchers want, besides an end to Jim Crow laws?",
            "They ask for jobs, housing, and schools as well as rights. The full name of the event was the March on Washington for Jobs and Freedom. The movement was always about economic justice as much as about lunch counters.",
          ],
        ),
        order(
          "Protest, then law",
          "Put the events in order.",
          [
            "Students sit in at a lunch counter in Greensboro.",
            "Freedom Riders are attacked on buses in Alabama.",
            "Children march in Birmingham and are met with fire hoses.",
            "Congress passes the Civil Rights Act.",
            "Marchers are beaten on a bridge in Selma.",
            "Congress passes the Voting Rights Act.",
          ],
          "The events run from 1960 to 1965.",
        ),
        "Nonviolence was a method and not only a belief. Protesters broke unjust laws in the open and accepted jail. When officials answered with clubs and dogs, television showed the country what segregation rested on.",
      ],
      "Nonviolent protest made hidden violence visible.",
    ),
    section(
      "laws-and-courts",
      "What the three branches did",
      ["PCE"],
      [
        table(
          "Federal action",
          ["Branch", "Example", "Effect"],
          [
            [
              "Congress",
              "Civil Rights Act (1964)",
              "Banned discrimination in public places and in hiring",
            ],
            [
              "Congress",
              "Voting Rights Act (1965)",
              "Ended literacy tests and sent federal officials to register voters",
            ],
            [
              "President",
              "Executive orders by Kennedy and Johnson",
              "Told companies with federal contracts to take “affirmative action”",
            ],
            [
              "Supreme Court",
              "Loving v. Virginia (1967)",
              "Struck down laws against marriage between races",
            ],
          ],
        ),
        "The Court under Chief Justice Earl Warren widened other rights as well. Gideon v. Wainwright gave poor defendants a lawyer. Miranda v. Arizona required the police to tell suspects their rights. Critics said that the Court was making law and protecting criminals.",
      ],
      "Congress, presidents, and the courts all moved, and critics pushed back.",
    ),
    section(
      "after-1965",
      "After the victories",
      ["SOC", "PCE"],
      [
        "Days after the Voting Rights Act was signed, the Watts neighborhood of Los Angeles exploded over police violence and poverty. In the next three summers, there were uprisings in more than a hundred cities. The new laws had been written for the South. They did little about slums, bad schools, and unemployment in the North.",
        "Malcolm X had long argued that Black Americans should defend themselves and control their own communities. After he was murdered in 1965, younger activists took up the slogan “Black Power.” The Black Panthers in Oakland followed police patrols with guns and also ran free breakfasts for children. Dr. King turned to poverty and spoke against the war in Vietnam. He was murdered in Memphis in April 1968, where he had gone to support a strike by sanitation workers.",
        sort(
          "Which approach?",
          "Match each action with an approach.",
          ["Nonviolent direct action", "Legal challenge", "Black Power"],
          [
            [
              "Students refuse to leave a lunch counter.",
              0,
              "They were trained not to hit back.",
            ],
            [
              "The NAACP takes a school board to court.",
              1,
              "Brown came from this kind of work.",
            ],
            [
              "A group calls for Black-owned businesses and Black studies.",
              2,
              "Pride and self-rule were central.",
            ],
            [
              "Riders test the law by sitting together on a bus.",
              0,
              "The Freedom Riders did this in 1961.",
            ],
          ],
        ),
      ],
      "Activists disagreed over nonviolence, and the North’s problems remained.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Who gets the credit?",
      body: "In March 1965, President Johnson told Congress that “the real hero of this struggle is the American Negro,” whose protests had “awakened the conscience of this Nation.”",
      transferQuestion:
        "Did change come mostly from protesters or mostly from the government?",
      feedback:
        "A strong essay shows how the two worked together. Without Birmingham and Selma, Congress would not have acted. Without federal law and federal officials, the protests could not have opened the polls. Sources from the time, such as this speech, give much of the credit to the protesters.",
      links: [
        { topicId: "apush-8-6", sectionId: "brown", label: "Review Brown v. Board" },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8", "johnson-1965"],
});
