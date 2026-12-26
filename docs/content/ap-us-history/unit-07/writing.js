// Writing prompts for Unit 7. These are unit practice prompts (examOnly: false).
import { excerpts } from "../excerpts.js";
import { leq, saq } from "../writing-kit.js";

const review = (code, sectionId, label) => [
  { topicId: `apush-${code.replace(".", "-")}`, sectionId, label },
];

export const writingQuizzes = [
  saq({
    id: "apush-7-saq-01",
    unitNumber: 7,
    number: 1,
    headline: "An order for fair hiring",
    stimulusBlocks: [excerpts.executiveOrder8802],
    sourceIds: ["ced", "eo-8802"],
    learningObjectives: ["7.L", "7.G"],
    keyConcepts: ["KC-7.3.III.C.i", "KC-7.2.II.C"],
    themes: ["SOC", "PCE"],
    examOnly: false,
    parts: [
      {
        id: "a",
        lenses: ["PCE"],
        prompt: "Briefly describe ONE reason that the order gives for its policy.",
        criteria: [
          "Identifies a reason in the excerpt, such as the need for workers, morale, or national unity.",
          "States the reason in the student’s own words and does not only copy a phrase.",
        ],
        model: {
          answer: "The order says that discrimination weakens the defense effort.",
          prove:
            "It states that workers who were needed had been kept out of defense jobs only because of race, religion, or origin.",
          explain:
            "Leaving out trained people meant fewer weapons and a divided nation, so fair hiring is presented as a way to defend the country.",
        },
        alternatives:
          "A response can also say that democracy needs the support of all groups, or that unfair treatment hurts the spirit of workers.",
        review: review("7.12", "opportunity", "New jobs, old barriers"),
      },
      {
        id: "b",
        lenses: ["SOC", "PCE"],
        prompt:
          "Briefly explain ONE historical development between 1914 and 1941 that led to the order.",
        criteria: [
          "Names a specific development from 1914–1941, such as the Great Migration or the planned march on Washington.",
          "Explains how it led to the order.",
        ],
        model: {
          answer: "The Great Migration gave Black Americans more political power.",
          prove:
            "Between 1910 and 1930, the Black population of cities such as Chicago, Detroit, and New York grew several times over, and Black citizens there could vote and organize.",
          explain:
            "Because of this, A. Philip Randolph could plan a march of many thousands on Washington in 1941. Roosevelt signed the order to prevent it, and also to keep the support of Black voters in the North.",
        },
        alternatives:
          "A response can also use the shift of Black voters to the Democratic Party in the 1930s, or the growth of defense industries after the fall of France in 1940.",
        review: review("7.6", "great-migration", "The Great Migration"),
      },
      {
        id: "c",
        lenses: ["SOC"],
        prompt:
          "Briefly explain ONE way in which the experience of a group during World War II did NOT match the ideals in the order.",
        criteria: [
          "Names a specific group and a specific wartime policy or event.",
          "Explains how it went against the idea of equal treatment.",
        ],
        model: {
          answer:
            "The incarceration of Japanese Americans went against the ideals in the order.",
          prove:
            "In 1942, under Executive Order 9066, the army removed about 120,000 people of Japanese descent from the West Coast and held them in camps. Two-thirds of them were citizens.",
          explain:
            "The government had said that national origin should not matter in defending the nation. Less than a year later, it used ancestry as the only reason to imprison people.",
        },
        alternatives:
          "A response can also use segregated units in the armed forces, attacks on Black workers in Detroit in 1943, or attacks on Mexican Americans in Los Angeles in 1943.",
        review: review("7.12", "incarceration", "Behind barbed wire"),
      },
    ],
  }),
  saq({
    id: "apush-7-saq-02",
    unitNumber: 7,
    number: 2,
    headline: "Cars and radios",
    stimulusBlocks: [excerpts.carsRadiosTable],
    sourceIds: ["ced", "historical-statistics"],
    learningObjectives: ["7.H", "7.J"],
    keyConcepts: ["KC-7.1.I.A", "KC-7.2.I.A", "KC-7.1.I.C"],
    themes: ["WXT"],
    examOnly: false,
    parts: [
      {
        id: "a",
        lenses: ["WXT"],
        prompt: "Briefly describe ONE trend shown in the table.",
        criteria: [
          "States a trend over time in cars, in radios, or in both.",
          "Supports it with figures from the table.",
        ],
        model: {
          answer: "Radio spread through American homes very quickly in the 1920s.",
          prove:
            "The number of households with a radio rose from 60,000 in 1922 to more than 10 million in 1929.",
          explain:
            "In only seven years, radio went from something rare to something that a large share of families owned.",
        },
        alternatives:
          "A response can also say that the number of cars more than doubled, or that radios grew much faster than cars because cars were already common in 1922.",
        review: review("7.7", "assembly-line", "The assembly line"),
      },
      {
        id: "b",
        lenses: ["WXT"],
        prompt: "Briefly explain ONE cause of the growth shown in the table.",
        criteria: [
          "Names a specific cause, such as the assembly line, credit, or advertising.",
          "Explains how it led to more families owning cars or radios.",
        ],
        model: {
          answer: "Mass production made cars cheap enough for many families.",
          prove:
            "Henry Ford’s moving assembly line cut the time needed to put together a chassis from more than twelve hours to about an hour and a half.",
          explain:
            "Because each car took less labor, Ford could lower the price of the Model T to less than $300, and people with ordinary wages became buyers.",
        },
        alternatives:
          "A response can also use monthly payment plans, national advertising, the spread of electricity to homes in cities, or the start of regular radio stations.",
        review: review("7.7", "assembly-line", "The assembly line"),
      },
      {
        id: "c",
        lenses: ["ARC", "WXT"],
        prompt:
          "Briefly explain ONE effect of the growth shown in the table on American society before 1941.",
        criteria: [
          "Names a specific effect, such as a national culture, suburbs, or too many goods for families to buy.",
          "Explains how the growth of cars or radios led to it.",
        ],
        model: {
          answer: "Radio helped to create a national culture.",
          prove:
            "Listeners in every region heard the same music, sports, and advertisements, and in the 1930s President Roosevelt spoke to them directly in his fireside chats.",
          explain:
            "People who lived far apart now shared the same stars and news at the same moment, which had not been possible with newspapers.",
        },
        alternatives:
          "A response can also use the growth of suburbs and road building, the spread of jazz and country music, or the use of credit, which made the crash of 1929 worse.",
        review: review("7.7", "mass-culture", "Everyone hears the same song"),
      },
    ],
  }),
  leq({
    id: "apush-7-leq-world-wars",
    unitNumber: 7,
    headline: "Two wars at home",
    context:
      "The United States fought in World War I from 1917 to 1918 and in World War II from 1941 to 1945.",
    task: "Evaluate the extent to which the effects of World War I on American society were similar to the effects of World War II.",
    focusNote:
      "Your response may focus on work, migration, civil liberties, the role of government, or the nation’s place in the world.",
    reasoning: "comparison",
    sourceIds: ["ced"],
    topicId: "apush-7-15",
    outlineReview: {
      sectionId: "thesis",
      label: "Review how to go from a table to a thesis",
    },
    essayReview: {
      sectionId: "two-wars",
      label: "Review the two home fronts",
    },
    learningObjectives: ["7.O", "7.G", "7.L"],
    keyConcepts: ["KC-7.2.II.C", "KC-7.2.I.C", "KC-7.3.III.B", "KC-7.3.III.C.i"],
    themes: ["SOC", "WXT", "MIG"],
    examOnly: false,
    modelResponse:
      "By 1914, the United States was already an industrial nation of large cities, and Progressive reformers had taught Americans to look to Washington for solutions. When war came, the government had tools and habits that it had not had in earlier wars. It could draft millions of men, direct factories, and shape opinion, and in both world wars it did all three.\n\nAlthough both wars drew women and Black Southerners into industry and led to attacks on civil liberties, World War II changed American society more deeply, because it lasted longer, ended a depression, and left the nation with a lasting role in the world.\n\nThe strongest likeness was in work and migration. In World War I, the flow of immigrants from Europe stopped just as factories needed more hands, and hundreds of thousands of Black Southerners moved to cities such as Chicago and Detroit. In World War II, the same thing happened on a larger scale, and many people now went to California as well. In both wars, women took jobs in industry that had been closed to them, and in both, many were pushed out when the soldiers came home. The pattern was the same because the cause was the same: total war needs more workers than a nation has at hand.\n\nBoth wars also brought limits on rights. Under the Espionage and Sedition Acts, the government jailed critics of World War I, among them the Socialist leader Eugene Debs, and in Schenck v. United States the Supreme Court approved. In World War II, Executive Order 9066 sent about 120,000 people of Japanese descent to camps, and in Korematsu v. United States the Court again gave way. Yet the two were not the same. In 1918, people were charged as individuals for what they had said. In 1942, a whole group was imprisoned with no charges, and most of them were citizens.\n\nThe differences were greatest after the fighting ended. World War I was followed by a short, sharp slump, a Red Scare, and the Senate’s refusal to join the League of Nations. World War II was followed by growth. War spending had cut unemployment from almost 15 percent in 1940 to just over 1 percent in 1944, and the G.I. Bill sent veterans to college. The Senate joined the United Nations by a vote of 89 to 2, and American troops stayed in Germany and Japan.\n\nThe two wars, then, pushed American society in the same direction, but not equally far. The first opened doors that were soon half closed again. The second kept them open long enough for people to organize. Membership in the NAACP grew about ninefold, and the veterans and workers of the 1940s became the backbone of the civil rights movement of the 1950s.",
    modelNotes: [
      {
        label: "Contextualization",
        text: "The first paragraph describes industrial growth and Progressive reform before 1914 and says how they prepared the government for total war.",
      },
      {
        label: "Thesis",
        text: "The second paragraph names two likenesses, claims that the second war changed more, and gives three reasons.",
      },
      {
        label: "Evidence",
        text: "The Great Migration, the Espionage Act, Debs, Schenck, Executive Order 9066, Korematsu, unemployment rates, the G.I. Bill, and the UN vote are specific and tied to claims.",
      },
      {
        label: "Analysis and reasoning",
        text: "Each paragraph treats both wars under one category and explains why they were alike or different. The essay also finds a difference inside a likeness, on civil liberties, which supports the complexity point.",
      },
    ],
    alternateModel:
      "An essay could argue that the effects were mostly similar, since both wars expanded the government, opened jobs, and fed fear of radicals afterward, with a Red Scare after each one. To earn the complexity point, it could then show that the change in foreign policy after 1945 had no match in 1919.",
    commonErrors: [
      "Writing one paragraph on each war with no comparison between them. Build paragraphs on categories.",
      "Listing battles. The prompt asks about American society.",
      "Placing the internment of Japanese Americans or the G.I. Bill in the wrong war.",
      "Saying that women “got the right to work.” Many women had always worked, and the wars opened new kinds of jobs.",
    ],
  }),
];
