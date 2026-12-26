// Original Page One lesson for CED Topic 8.6.
import { image, order, section, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.6", {
  summary:
    "In 1954, nine justices agreed that separate schools could never be equal. Ten years later, almost every Black child in Mississippi still went to a segregated one.",
  minutes: 9,
  goals: [
    "Explain what made change possible in the 1940s and 1950s.",
    "Explain the argument and the effect of Brown v. Board of Education.",
    "Explain how resistance slowed progress.",
  ],
  bigIdea:
    "All three branches of the federal government moved against segregation in these years, pushed by lawyers and ordinary people. Resistance was fierce, and change was slow.",
  context:
    "The CED asks about the three branches. Truman’s order, the Brown decision, and the Civil Rights Act of 1957 give you one example of each.",
  sections: [
    section(
      "before-brown",
      "Before Brown",
      ["SOC", "PCE"],
      [
        "The movement did not begin in 1954. During the war, membership in the NAACP had grown about ninefold. In 1947, Jackie Robinson joined the Brooklyn Dodgers. In 1948, A. Philip Randolph warned that young Black men would refuse to serve in a segregated army, and President Truman ordered the armed forces to integrate.",
        "The NAACP had a long plan. Its lawyers, first Charles Hamilton Houston and then Thurgood Marshall, began with law schools, where it was easy to show that “separate” was not “equal.” Each victory gave them a tool for the next case.",
      ],
      "Lawyers, veterans, and the Cold War prepared the ground.",
    ),
    section(
      "brown",
      "The ruling",
      ["PCE", "SOC"],
      [
        "Brown v. Board of Education joined five cases, from Kansas, South Carolina, Virginia, Delaware, and Washington, D.C. In Topeka, Linda Brown had to pass a white school near her home to reach a Black one. In May 1954, the Court ruled nine to nothing. Even with equal buildings and equal pay for teachers, it said, separation by law harms children.",
        table(
          "Two rulings, one amendment",
          ["Case", "What the Court said about the Fourteenth Amendment"],
          [
            [
              "Plessy v. Ferguson (1896)",
              "Separate places are allowed if they are equal",
            ],
            [
              "Brown v. Board of Education (1954)",
              "In public schools, separate can never be equal",
            ],
          ],
        ),
        "A year later, the Court told the states to act “with all deliberate speed.” Many Southern officials heard only the word “deliberate.”",
      ],
      "The Court overturned Plessy for public schools.",
    ),
    section(
      "resistance",
      "The South says no",
      ["SOC", "PCE"],
      [
        image(
          "little-rock-rally",
          "A crowd of white people, mostly men, stands on the steps of a large stone building with columns. Some carry American flags. Their signs read: Race mixing is communism, and Stop the race mixing.",
          "A rally against school integration at the Arkansas state capitol in Little Rock, 1959.",
          [
            "Why might the marchers have linked integration with communism?",
            "In the Cold War, the charge of communism could destroy a cause without proof. The flags make the same claim: that real Americans are on their side. The picture shows how two subjects of this unit, the Red Scare and civil rights, ran together.",
          ],
        ),
        order(
          "Little Rock, 1957",
          "Put the events in order.",
          [
            "A federal court orders Central High School to admit nine Black students.",
            "The governor uses the National Guard to keep them out.",
            "A mob gathers outside the school.",
            "President Eisenhower sends in the army.",
            "Soldiers walk the students to class.",
          ],
          "The students were called the Little Rock Nine. The next year, the governor closed the city’s high schools.",
        ),
        "In Montgomery, Alabama, Rosa Parks was arrested in December 1955 because she would not give up her seat on a bus. She was a trained activist, and local women, led by Jo Ann Robinson, had been planning a boycott. For 381 days, most Black riders walked or shared cars. The young minister who led them, Martin Luther King Jr., became known across the nation.",
      ],
      "Officials delayed and resisted, and protesters found a new tool in the boycott.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Look back",
      title: "The promise of Reconstruction",
      body: "The Fourteenth Amendment was ratified in 1868. It promised “the equal protection of the laws.”",
      transferQuestion:
        "Why is the movement of the 1950s sometimes called a second Reconstruction?",
      feedback:
        "Both periods used the same amendments and the power of the federal government to protect Black citizens, and both met strong resistance in the South. The first ended in 1877 when the government gave up. Activists of the 1950s and 1960s worked to make sure that it did not happen again.",
      links: [
        {
          topicId: "apush-5-11",
          sectionId: "retreat-from-equal-rights",
          label: "Review the end of Reconstruction",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8", "brown-1954"],
});
