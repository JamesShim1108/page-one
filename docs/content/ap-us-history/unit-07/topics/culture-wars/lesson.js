// Original Page One lesson for CED Topic 7.8.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.8", {
  summary:
    "Flappers and preachers, jazz clubs and Klan marches: the 1920s were loud because Americans disagreed about what kind of country they lived in.",
  minutes: 9,
  goals: [
    "Explain how city life opened new chances for women and migrants.",
    "Explain what the Harlem Renaissance was and why it happened.",
    "Explain the main conflicts over religion, race, and immigration.",
  ],
  bigIdea:
    "As cities grew and culture changed, many Americans welcomed the new and others fought to protect the old. Immigration law, the Scopes trial, and the Klan were all part of that fight.",
  context:
    "The conflicts of the 1920s are often taught as a list. Look for the shared question instead: who gets to define American culture?",
  sections: [
    section(
      "city-life",
      "More people in town than on the farm",
      ["MIG", "SOC"],
      [
        "The census of 1920 was the first to count more people in towns and cities than in the countryside. Cities offered jobs in offices, shops, and factories, and about a quarter of all women now worked for pay. Most were young and single, and most were kept in low-paid “women’s jobs.”",
        "The flapper, with short hair and a short skirt, was the picture on the magazine covers. Real change was slower. Women could vote after 1920, but they were divided over what to ask for next. Alice Paul proposed an Equal Rights Amendment in 1923. Florence Kelley opposed it, because it could undo laws that protected women at work.",
      ],
      "Cities gave women and newcomers new choices, within limits.",
    ),
    section(
      "harlem",
      "The Harlem Renaissance",
      ["ARC", "SOC"],
      [
        "The Great Migration brought Black writers, musicians, and readers to the same few blocks of New York City. Langston Hughes used the rhythms of blues and jazz in his poems. Zora Neale Hurston collected Southern folk stories and wrote with their voice. Louis Armstrong and Duke Ellington made jazz the sound of the decade.",
        "In 1925, the philosopher Alain Locke gave the movement a name with his book The New Negro. He meant a generation that spoke for itself and did not ask for permission. Marcus Garvey, an immigrant from Jamaica, led a mass movement for Black pride, Black business, and ties with Africa.",
        order(
          "A chain of causes",
          "Put the links in order.",
          [
            "Black Southerners face Jim Crow and low pay.",
            "War work opens jobs in Northern cities.",
            "Hundreds of thousands of people move north.",
            "Large Black neighborhoods grow in cities such as New York.",
            "Writers and musicians find an audience, publishers, and one another.",
          ],
          "On the exam, you can use the Harlem Renaissance as an effect of the Great Migration.",
        ),
      ],
      "Migration made a community, and the community made new art.",
    ),
    section(
      "fights",
      "Three fights",
      ["ARC", "NAT"],
      [
        sort(
          "What was at stake?",
          "Match each fact with the conflict it belongs to.",
          ["Religion and science", "Alcohol", "Race and immigration"],
          [
            [
              "John Scopes is tried for teaching evolution.",
              0,
              "He was convicted, and radio carried the trial to the nation.",
            ],
            [
              "Al Capone makes a fortune from illegal beer.",
              1,
              "Prohibition gave organized crime a business.",
            ],
            [
              "Klan members march through Washington in 1925.",
              2,
              "The new Klan had millions of members, many of them in the Midwest and West.",
            ],
            [
              "Sacco and Vanzetti, two Italian anarchists, are executed.",
              2,
              "Many people thought that they were condemned for who they were.",
            ],
            [
              "Congress repeals the Eighteenth Amendment.",
              1,
              "The Twenty-First Amendment did so in 1933.",
            ],
          ],
        ),
        "The easy story is city against country. It is useful, but it is not the whole truth: the Klan was strong in some cities, and many rural people drank.",
      ],
      "Religion, alcohol, and immigration became tests of who was “truly” American.",
    ),
    section(
      "quotas-1924",
      "The law of 1924",
      ["MIG", "NAT"],
      [
        table(
          "Two quota laws",
          ["Law", "Yearly limit for each nation"],
          [
            [
              "Emergency Quota Act, 1921",
              "3 percent of the people from that nation living in the United States in 1910",
            ],
            [
              "National Origins Act, 1924",
              "2 percent of the people from that nation living in the United States in 1890",
            ],
          ],
        ),
        "Look at the two dates. In 1890, few people from Italy, Poland, or Russia had arrived. By going back twenty years, Congress cut their numbers without naming them. The law of 1924 also shut out almost all immigrants from Asia. It set no quotas for the Western Hemisphere, because growers in the Southwest wanted Mexican workers.",
      ],
      "The choice of the 1890 census did the work of exclusion.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Nativism over time",
      body: "The Know-Nothings of the 1850s wanted to limit the power of Irish and German Catholics. In 1882, Congress shut out Chinese laborers.",
      transferQuestion: "Was the law of 1924 a continuity or a change?",
      feedback:
        "The fear was a continuity: in each case, newer groups were said to threaten jobs, religion, or democracy. The scale was a change. For the first time, Congress put a number on almost every nation in Europe and shut out nearly all of Asia.",
      links: [
        {
          topicId: "apush-6-9",
          sectionId: "closing-the-door",
          label: "Review the response to immigration",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7"],
});
