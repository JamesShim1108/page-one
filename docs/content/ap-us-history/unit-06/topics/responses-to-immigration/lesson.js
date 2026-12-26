// Original Page One lesson for CED Topic 6.9.
import { image, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.9", {
  summary:
    "Some Americans opened settlement houses. Others closed the door. The debate over who could become an American, and on what terms.",
  minutes: 9,
  goals: [
    "Explain how nativists and lawmakers tried to limit immigration.",
    "Explain how Social Darwinism was used to justify inequality.",
    "Explain what settlement houses did, and how immigrants themselves responded.",
  ],
  bigIdea:
    "Americans argued over whether newcomers could and should be made like them. Immigrants did not wait for the answer. They chose what to keep and what to change.",
  context:
    "Look for three voices in this topic: those who wanted to exclude, those who wanted to assimilate, and the immigrants themselves. A strong answer uses more than one.",
  sections: [
    section(
      "closing-the-door",
      "Closing the door",
      ["MIG", "PCE", "SOC"],
      [
        "Nativists wanted to protect the interests of people born in the country against those of immigrants. Some were workers who feared lower wages. Others disliked Catholics and Jews or believed in false theories about race.",
        table(
          "Limits on immigration",
          ["Year", "Law or ruling", "Effect"],
          [
            [
              "1882",
              "Chinese Exclusion Act",
              "Barred Chinese laborers for ten years, later renewed; Chinese immigrants could not become citizens",
            ],
            [
              "1885",
              "Contract Labor Law",
              "Employers could not bring in workers under contract",
            ],
            [
              "1891",
              "Immigration Act",
              "Put the national government in charge of inspection; Ellis Island opened in 1892",
            ],
            [
              "1898",
              "United States v. Wong Kim Ark",
              "A child born here to Chinese parents is a citizen under the Fourteenth Amendment",
            ],
          ],
        ),
        "The act of 1882 was the first important federal law to bar a group because of race and nationality. In the West, it followed years of violence. In 1885, white miners in Rock Springs, Wyoming, killed 28 Chinese miners.",
      ],
      "Fear for jobs and racism led to the first bans, and Chinese workers were the main target.",
    ),
    section(
      "social-darwinism",
      "Social Darwinism",
      ["SOC", "ARC"],
      [
        "Charles Darwin wrote about plants and animals. Writers such as Herbert Spencer took the idea of a struggle for life and applied it to people. William Graham Sumner of Yale argued that society owed the poor nothing, because helping them took money from the hard worker he called “the Forgotten Man.” Historians later named these ideas Social Darwinism.",
        sort(
          "Would a Social Darwinist agree?",
          "Decide how such a writer would respond.",
          ["Agree", "Disagree"],
          [
            [
              "Millionaires are the product of natural selection.",
              0,
              "Success was taken as proof of fitness.",
            ],
            [
              "The city should build better housing for the poor.",
              1,
              "They opposed most public aid.",
            ],
            [
              "Poverty is mostly caused by low wages and bad landlords.",
              1,
              "They blamed the character of the poor.",
            ],
            [
              "The government should leave the economy alone.",
              0,
              "This is laissez-faire.",
            ],
          ],
        ),
        [
          "Not science",
          "Biology does not show that the rich are fitter than the poor or that one group of people is better than another. The theory used scientific words to defend a view that many wealthy people already held.",
        ],
      ],
      "The theory said that the top belonged at the top, and that help did harm.",
    ),
    section(
      "settlement-houses",
      "Settlement houses, and immigrants’ choices",
      ["SOC", "MIG"],
      [
        "In 1889, Jane Addams and Ellen Gates Starr moved into an old house in a crowded Chicago neighborhood of Italians, Greeks, Russian Jews, and others. Hull House offered a nursery, English classes, a library, art, and a place to meet. By 1900, there were about 100 settlement houses. College-educated women ran many of them, because few other careers were open to them.",
        table(
          "How immigrants answered",
          ["Choice", "Example"],
          [
            ["Keep", "Churches, newspapers, and theater in their own languages"],
            ["Adapt", "English at work and the old language at home"],
            [
              "Fight",
              "The Chinese Equal Rights League and lawsuits such as Tape v. Hurley, over schools in San Francisco",
            ],
          ],
        ),
        image(
          "the-only-one-barred-out",
          "A drawing from 1882. A Chinese man sits outside a gate marked Golden Gate of Liberty. A sign says that communists, nihilists, socialists, Fenians, and hoodlums are welcome, but that Chinese people may not enter.",
          "“The Only One Barred Out,” Frank Leslie’s Illustrated Newspaper, April 1, 1882.",
          [
            "Read the sign on the wall. Is the artist for or against the exclusion of Chinese workers?",
            "Against. The sign welcomes people whom many readers feared and shuts out a hard worker, whose bags are labeled with words such as “industry” and “order.” The artist makes the rule look absurd.",
          ],
        ),
      ],
      "Reformers offered help with a push to become American, and immigrants made their own mix.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "What Addams learned",
      body: "Addams noticed that some immigrant children were ashamed of their parents. She opened a Labor Museum at Hull House, where the parents showed how they had spun thread and woven cloth in Europe.",
      transferQuestion:
        "How does this complicate the claim that settlement houses only tried to make immigrants into Americans?",
      feedback:
        "The museum honored the skills and customs that people had brought with them. Hull House did teach English and American ways, but Addams also came to think that the old cultures had value. Using both facts would show a complex understanding.",
      links: [
        {
          topicId: "apush-6-8",
          sectionId: "neighborhoods",
          label: "Review city neighborhoods",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "addams-1910", "sumner-1883"],
});
