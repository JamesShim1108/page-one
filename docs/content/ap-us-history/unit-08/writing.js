// Writing prompts for Unit 8. These are unit practice prompts (examOnly: false).
import { excerpts } from "../excerpts.js";
import { leq, saq } from "../writing-kit.js";

const review = (code, sectionId, label) => [
  { topicId: `apush-${code.replace(".", "-")}`, sectionId, label },
];

export const writingQuizzes = [
  saq({
    id: "apush-8-saq-01",
    unitNumber: 8,
    number: 1,
    headline: "Ending the quotas",
    stimulusBlocks: [excerpts.johnsonImmigration],
    sourceIds: ["ced", "johnson-immigration"],
    learningObjectives: ["8.K", "8.J"],
    keyConcepts: ["KC-8.3.I.C", "KC-8.2.III.B.i"],
    themes: ["MIG", "PCE"],
    examOnly: false,
    parts: [
      {
        id: "a",
        lenses: ["PCE"],
        prompt:
          "Briefly describe ONE argument that Johnson makes against the quota system.",
        criteria: [
          "Identifies an argument in the excerpt, such as unfairness, the separation of families, or a conflict with American principles.",
          "States it in the student’s own words.",
        ],
        model: {
          answer:
            "Johnson argues that the quotas judged people by birthplace and not by worth.",
          prove:
            "He says that a person’s chance to come “depended upon the country of their birth,” and that three countries supplied 70 percent of the immigrants.",
          explain:
            "He sets this against the American idea that each person should be rewarded for merit, so the old law looks like a betrayal of the nation’s own values.",
        },
        alternatives:
          "A response can also use his point that the system kept husbands, wives, and children apart.",
        review: review("8.9", "immigration-1965", "A new immigration law"),
      },
      {
        id: "b",
        lenses: ["MIG", "ARC"],
        prompt:
          "Briefly explain ONE development between 1915 and 1930 that led to the system that Johnson criticizes.",
        criteria: [
          "Names a specific development from 1915–1930, such as wartime suspicion, the Red Scare, or the revived Ku Klux Klan.",
          "Explains how it led to national quotas.",
        ],
        model: {
          answer: "The first Red Scare helped to bring about the quotas.",
          prove:
            "After the Russian Revolution, strikes and bombings in 1919 led to raids on radicals, many of whom were immigrants from southern and eastern Europe.",
          explain:
            "Nativists used this fear to argue that such immigrants were dangerous. In 1921 and 1924, Congress set quotas that cut immigration from those regions most.",
        },
        alternatives:
          "A response can also use doubts about the loyalty of German Americans in World War I, or the use of false ideas about race to defend the choice of the 1890 census.",
        review: review("7.8", "quotas-1924", "The law of 1924"),
      },
      {
        id: "c",
        lenses: ["MIG", "SOC"],
        prompt:
          "Briefly explain ONE effect of the law that Johnson signed on American society after 1965.",
        criteria: [
          "Names a specific effect, such as growth in immigration from Asia and Latin America or new communities in the South and West.",
          "Explains how the law led to it.",
        ],
        model: {
          answer:
            "The law led to a great rise in immigration from Asia and Latin America.",
          prove:
            "The number of people in the United States who had been born in another country grew from about 10 million in 1970 to about 31 million in 2000, and most of the newcomers came from these two regions.",
          explain:
            "Because the law favored relatives of people who were already here, each family that settled could bring others, and communities grew quickly.",
        },
        alternatives:
          "A response can also use the growth of cities in the Sun Belt, new churches, temples, and mosques, or later debates over immigration policy.",
        review: review("8.9", "immigration-1965", "A new immigration law"),
      },
    ],
  }),
  saq({
    id: "apush-8-saq-02",
    unitNumber: 8,
    number: 2,
    headline: "A rally in Little Rock",
    stimulusBlocks: [excerpts.littleRockPhoto],
    sourceIds: ["ced"],
    learningObjectives: ["8.G", "8.C"],
    keyConcepts: ["KC-8.2.I", "KC-8.2.I.B.i", "KC-8.1.II.A"],
    themes: ["SOC", "PCE"],
    examOnly: false,
    parts: [
      {
        id: "a",
        lenses: ["SOC"],
        prompt:
          "Briefly describe ONE way in which the photograph shows the point of view of the people in it.",
        criteria: [
          "Uses a detail that can be seen, such as the signs, the flags, or the place.",
          "Links the detail with opposition to integration.",
        ],
        model: {
          answer:
            "The signs show that the people see integration as a danger to the nation.",
          prove: "One sign reads, “Race mixing is communism.”",
          explain:
            "At the height of the Cold War, communism was the enemy. By joining the two words, the protesters claim that integration is un-American, and the flags that they carry make the same point.",
        },
        alternatives:
          "A response can also say that the rally takes place at the state capitol, which shows that the protesters wanted the state to resist federal orders.",
        review: review("8.6", "resistance", "The South says no"),
      },
      {
        id: "b",
        lenses: ["PCE", "SOC"],
        prompt:
          "Briefly explain ONE event between 1948 and 1959 that led to protests like this one.",
        criteria: [
          "Names a specific event, such as Brown v. Board of Education or the use of the army at Central High School.",
          "Explains how it led white Southerners to protest.",
        ],
        model: {
          answer:
            "The decision in Brown v. Board of Education in 1954 led to such protests.",
          prove:
            "The Supreme Court ruled that segregated public schools violated the Fourteenth Amendment, and federal courts began to order schools to admit Black students.",
          explain:
            "Many white Southerners saw this as an attack on their way of life and on the power of the states, and they organized rallies, passed new laws, and closed schools to resist it.",
        },
        alternatives:
          "A response can also use the crisis of 1957, when President Eisenhower sent the army to walk nine Black students into Central High School in the same city.",
        review: review("8.6", "brown", "The ruling"),
      },
      {
        id: "c",
        lenses: ["SOC", "PCE"],
        prompt:
          "Briefly explain ONE way in which civil rights activists between 1955 and 1965 overcame resistance like that shown in the photograph.",
        criteria: [
          "Names a specific method or event, such as the Birmingham campaign, sit-ins, or the march from Selma.",
          "Explains how it helped to overcome resistance.",
        ],
        model: {
          answer: "Activists used nonviolent protest to win the support of the nation.",
          prove:
            "In Birmingham in 1963, television showed the police turning dogs and fire hoses on marchers, many of them children.",
          explain:
            "The pictures shocked people outside the South and pushed President Kennedy to ask for a law. Congress passed the Civil Rights Act in 1964, and local officials could no longer keep public places segregated.",
        },
        alternatives:
          "A response can also use the Montgomery bus boycott, the sit-ins that began in Greensboro in 1960, or lawsuits by the NAACP.",
        review: review("8.10", "direct-action", "How direct action worked"),
      },
    ],
  }),
  leq({
    id: "apush-8-leq-civil-rights",
    unitNumber: 8,
    headline: "How far did it go?",
    context:
      "Between 1945 and 1980, activists and political leaders worked to end racial discrimination in the United States.",
    task: "Evaluate the extent to which the civil rights movement changed the lives of African Americans in the period 1945 to 1980.",
    focusNote:
      "Your response may focus on law, voting, education, work, housing, or the strategies of activists.",
    reasoning: "continuity",
    sourceIds: ["ced"],
    topicId: "apush-8-15",
    outlineReview: {
      sectionId: "thesis",
      label: "Review how to write about extent",
    },
    essayReview: {
      sectionId: "at-home",
      label: "Review change and continuity at home",
    },
    learningObjectives: ["8.Q", "8.G", "8.L"],
    keyConcepts: ["KC-8.2", "KC-8.2.I", "KC-8.2.I.A", "KC-8.2.I.C", "KC-8.2.I.B.ii"],
    themes: ["SOC", "PCE"],
    examOnly: false,
    modelResponse:
      "In 1945, more than a million Black Americans were coming home from a war against fascism. They had fought in segregated units, and in the South they returned to segregated schools, buses, and hospitals. Reconstruction had promised equal rights in the Fourteenth and Fifteenth Amendments, but Jim Crow laws, poll taxes, and violence had made those promises empty. The Great Migration had meanwhile given Black citizens in Northern cities votes that politicians wanted, and membership in the NAACP had grown about ninefold during the war.\n\nAlthough the movement ended legal segregation and opened the ballot to millions, it changed rights more than it changed economic life, because its strongest weapons, the courts and federal law, could reach a lunch counter or a polling place more easily than a housing market.\n\nThe legal change was very great. In Brown v. Board of Education in 1954, the Supreme Court overturned the rule of “separate but equal” in public schools. The Montgomery bus boycott, the sit-ins, and the marches in Birmingham then forced the issue into public view, and Congress passed the Civil Rights Act of 1964, which banned discrimination in public places and in hiring. A Black family that had been turned away from a restaurant or a motel in 1955 could enter it by right in 1965. This was a change in daily life and not only on paper.\n\nThe change in politics was just as deep. Before the Voting Rights Act of 1965, about 7 percent of Black adults in Mississippi were registered to vote. Three years later, about 60 percent were. Black mayors were elected in cities such as Cleveland and Atlanta, and white politicians who had once defended segregation began to ask for Black votes.\n\nContinuity was strongest in housing, schools, and wealth. Since the 1930s, federal agencies had refused to back loans in Black neighborhoods, and suburbs such as Levittown had been closed to Black buyers. The laws of the 1960s came after most white families had already bought homes that would grow in value. In the North, schools followed housing, and when a judge ordered busing in Boston in 1974, white crowds attacked the buses. Uprisings in Watts, Newark, and Detroit showed how little the new laws had done about poverty and the police, and this helps to explain why younger activists turned to Black Power after 1965.\n\nThe movement, then, won what law can give. It destroyed a system that had stood since the 1890s, and it gave Black Americans the political power to defend their rights. It did not close the gap in wealth that slavery, segregation, and federal housing policy had built. Because of this, some of the demands on the signs of 1963, for jobs and for decent housing, were still demands in 1980.",
    modelNotes: [
      {
        label: "Contextualization",
        text: "The first paragraph uses World War II, Reconstruction, and the Great Migration to explain the position of Black Americans in 1945.",
      },
      {
        label: "Thesis",
        text: "The second paragraph says that rights changed more than economic life and explains why.",
      },
      {
        label: "Evidence",
        text: "Brown, Montgomery, Birmingham, both great laws, the figures from Mississippi, Levittown, Boston, and the uprisings are specific and tied to claims.",
      },
      {
        label: "Analysis and reasoning",
        text: "The essay weighs change against continuity and gives one cause for the difference, the reach of federal law. It also connects the continuity with the rise of Black Power, which supports the complexity point.",
      },
    ],
    alternateModel:
      "An essay could argue that the greatest change was in Black Americans’ own organizations and pride, and that the laws followed from this. To earn the complexity point, it could show that the same laws helped other groups, such as women and Latinos.",
    commonErrors: [
      "Telling the story of the movement in order with no claim about extent.",
      "Naming only Martin Luther King Jr. and Rosa Parks. Local people, students, and lawyers did much of the work.",
      "Writing that discrimination ended in 1964. The prompt asks how far things changed.",
      "Using evidence from after 1980, such as the election of 2008, as if it belonged to the period.",
    ],
  }),
];
