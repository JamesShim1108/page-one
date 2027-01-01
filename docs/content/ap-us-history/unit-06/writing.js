// Writing prompts for Unit 6. These are unit practice prompts (examOnly: false).
import { excerpts } from "../excerpts.js";
import { leq, saq } from "../writing-kit.js";

const review = (code, sectionId, label) => [
  { topicId: `apush-${code.replace(".", "-")}`, sectionId, label },
];

export const writingQuizzes = [
  saq({
    id: "apush-6-saq-01",
    unitNumber: 6,
    number: 1,
    headline: "The boss and the fire",
    stimulusBlocks: [excerpts.plunkittHelp],
    sourceIds: ["ced", "plunkitt-1905"],
    learningObjectives: ["6.K", "6.F"],
    keyConcepts: ["KC-6.2.I.D", "KC-6.2.I.A"],
    themes: ["PCE", "SOC"],
    examOnly: false,
    parts: [
      {
        id: "a",
        lenses: ["PCE"],
        prompt:
          "Briefly describe ONE way, according to the excerpt, in which a political machine won votes.",
        criteria: [
          "Identifies a method in the excerpt, such as finding a home or clothes for a family after a fire.",
          "Links the method with votes or political support.",
        ],
        model: {
          answer:
            "The machine won votes by giving quick help to poor families in trouble.",
          prove:
            "Plunkitt goes to a fire himself, gets quarters for the family, and buys clothes, without asking which party they support.",
          explain:
            "A family that had been helped at once, with no questions, was likely to vote for the people who had helped it. He calls this “philanthropy, but it’s politics, too.”",
        },
        alternatives:
          "A response can also contrast the machine with the Charity Organization Society, which studied a case for a month or two before it helped.",
        review: review("6.13", "machines", "Machines and bosses"),
      },
      {
        id: "b",
        lenses: ["MIG", "SOC"],
        prompt:
          "Briefly explain ONE historical development between 1865 and 1898 that helped political machines to grow.",
        criteria: [
          "Names a specific development from 1865–1898, such as immigration, the growth of cities, or weak city services.",
          "Explains how it helped machines.",
        ],
        model: {
          answer: "The rise in immigration to cities helped machines to grow.",
          prove:
            "After 1880, millions of people arrived from southern and eastern Europe, and many settled in cities such as New York and Chicago, where they were poor and did not know the language.",
          explain:
            "They needed jobs, housing, and help with officials. City governments offered little, so the machine gave help in return for votes once the newcomers became citizens.",
        },
        alternatives:
          "A response can also use the panics of 1873 and 1893, which left many people without work, or the spread of public contracts for streets, water, and streetcars, which gave machines money and jobs to hand out.",
        review: review("6.8", "push-and-pull", "Push and pull"),
      },
      {
        id: "c",
        lenses: ["PCE"],
        prompt:
          "Briefly explain ONE way in which reformers between 1865 and 1898 tried to limit corruption or party patronage.",
        criteria: [
          "Names a specific reform or action, such as the Pendleton Act or the exposure of Boss Tweed.",
          "Explains how it limited corruption or patronage.",
        ],
        model: {
          answer: "Reformers limited patronage by winning the Pendleton Act of 1883.",
          prove:
            "The act was passed after a man who had been refused a job shot President Garfield. It created a commission and required examinations for some federal jobs.",
          explain:
            "Because these jobs now depended on a test, parties could no longer hand them out as a reward for support.",
        },
        alternatives:
          "A response can also use Thomas Nast’s cartoons and the newspaper stories that helped to send Boss Tweed to prison, or the Populist demand for the direct election of senators.",
        review: review("6.13", "two-parties", "Two parties and the spoils"),
      },
    ],
  }),
  saq({
    id: "apush-6-saq-02",
    unitNumber: 6,
    number: 2,
    headline: "Rails and steel",
    stimulusBlocks: [excerpts.railSteelTable],
    sourceIds: ["ced", "historical-statistics"],
    learningObjectives: ["6.D", "6.E"],
    keyConcepts: ["KC-6.1.I", "KC-6.1.I.B.i", "KC-6.1.II.C"],
    themes: ["WXT"],
    examOnly: false,
    parts: [
      {
        id: "a",
        lenses: ["WXT"],
        prompt: "Briefly describe ONE trend shown in the table.",
        criteria: [
          "States a trend over time in railroads, in steel, or in both.",
          "Supports it with figures from the table.",
        ],
        model: {
          answer:
            "Steel production rose much faster than railroad mileage between 1865 and 1890.",
          prove:
            "Railroads grew from about 35,000 to about 167,000 miles, almost five times. Steel grew from 15,000 to 4,779,000 tons, more than three hundred times.",
          explain:
            "This shows that steel had been a very small industry in 1865 and had become one of the nation’s largest by 1890.",
        },
        alternatives:
          "A response can also say that both rose in every period shown, or that the growth of steel was fastest between 1870 and 1880.",
        review: review("6.1", "before-1865", "What was already in place"),
      },
      {
        id: "b",
        lenses: ["WXT", "PCE"],
        prompt: "Briefly explain ONE cause of the growth shown in the table.",
        criteria: [
          "Names a specific cause, such as the Bessemer process, land grants to railroads, or high tariffs.",
          "Explains how it led to the growth.",
        ],
        model: {
          answer: "Government policy helped to cause the growth of railroads.",
          prove:
            "Under the Pacific Railway Acts, Congress gave companies loans and huge grants of public land along their routes.",
          explain:
            "The companies could sell the land to settlers and borrow against it, which paid for lines that would not have made a profit at first. New lines in turn needed steel rails.",
        },
        alternatives:
          "A response can also use the Bessemer process, which made steel cheap, the ore of the Lake Superior region, or tariffs that protected American mills from British steel.",
        review: review("6.5", "steel-and-power", "Steel, coal, and electricity"),
      },
      {
        id: "c",
        lenses: ["SOC", "WXT"],
        prompt:
          "Briefly explain ONE effect of the growth shown in the table on workers, farmers, or American Indians.",
        criteria: [
          "Names a specific effect on one of the three groups.",
          "Explains how the growth of railroads or steel led to it.",
        ],
        model: {
          answer:
            "The spread of railroads helped to destroy the way of life of American Indians on the Plains.",
          prove:
            "Railroads brought hide hunters and settlers, and the bison herds fell from millions to several hundred by the late 1880s.",
          explain:
            "Peoples such as the Lakota had depended on the bison for food and shelter. Without them, it was much harder to resist being moved to reservations.",
        },
        alternatives:
          "For workers, a response can use long hours in the mills and the Homestead strike of 1892. For farmers, it can use high freight rates and the rise of the Grange and the Farmers’ Alliances.",
        review: review("6.3", "war-for-the-plains", "The war for the Plains"),
      },
    ],
  }),
  leq({
    id: "apush-6-leq-industry",
    unitNumber: 6,
    headline: "The extent of industrial change",
    context:
      "Between 1865 and 1898, the United States became the largest industrial economy in the world.",
    task: "Evaluate the extent to which industrialization brought change to American society in the period 1865 to 1898.",
    focusNote:
      "Your response may focus on work, cities, farming, migration, the role of government, or relations between groups.",
    reasoning: "continuity",
    sourceIds: ["ced"],
    topicId: "apush-6-14",
    outlineReview: {
      sectionId: "writing-the-essay",
      label: "Review how to go from a list to a thesis",
    },
    essayReview: {
      sectionId: "continuity",
      label: "Review what did not change",
    },
    learningObjectives: ["6.L", "6.E"],
    keyConcepts: ["KC-6.1", "KC-6.1.I", "KC-6.1.II.D", "KC-6.2", "KC-6.3.II.C"],
    themes: ["WXT", "SOC", "MIG"],
    examOnly: false,
    modelResponse:
      "Before the Civil War, most Americans worked on farms or in small shops. Canals and early railroads had begun to join regions into larger markets, and the textile mills of New England had shown what machines could do. During the war, Congress raised the tariff, chartered national banks, and gave land for a railroad to the Pacific. These laws helped to prepare the way for industry on a new scale.\n\nAlthough industrialization transformed work, cities, and the West between 1865 and 1898, it left racial inequality in the South largely in place, because Southern leaders used the new economy to protect white control and not to share its gains.\n\nThe change in work was very great. Steel production rose from 15,000 tons in 1865 to almost 4.8 million in 1890, and men such as Andrew Carnegie and John D. Rockefeller built companies that controlled whole industries. Skilled workers who had once set their own pace now tended machines beside thousands of others. They answered with new national unions, such as the Knights of Labor and the American Federation of Labor, and with strikes at Homestead in 1892 and Pullman in 1894. A single worker had little power against such companies, and this explains why collective action spread.\n\nIndustry also changed where people lived. Factories drew millions of immigrants, more and more of them from Italy, Poland, and Russia, along with families who had left farms. Cities such as Chicago grew many times over, and crowded tenements, political machines, and settlement houses were all responses to that growth. In the West, railroads carried settlers and hide hunters onto the Plains. The bison were almost wiped out, the Lakota and other peoples were forced onto reservations, and the Dawes Act of 1887 tried to end tribal ownership of land.\n\nIn the South, by contrast, continuity was stronger than change. Henry Grady and others promised a New South, and Birmingham did become a center of iron and steel. But most Southerners, Black and white, still farmed, and many did so as sharecroppers in debt for next year’s crop. The end of federal protection in 1877 left Black Southerners exposed. Segregation, which had once been custom, became law, the Supreme Court approved it in Plessy v. Ferguson in 1896, and poll taxes and literacy tests took away the vote. The form of white supremacy had changed since the Black Codes of 1865, but its purpose had not.\n\nIndustrialization, then, changed the economy more deeply than it changed ideas about race. It could move a family from Sicily to New York in a few weeks, and it could not, by itself, make a Black sharecropper in Georgia free to vote or to own the land that he worked. That unfinished business would be taken up again in the twentieth century, when the Great Migration carried many Black Southerners to the same industrial cities.",
    modelNotes: [
      {
        label: "Contextualization",
        text: "The first paragraph describes the market revolution and the laws of the Civil War years, and it says how they prepared the way for industry.",
      },
      {
        label: "Thesis",
        text: "The second paragraph takes a position on extent: great change in work, cities, and the West, and continuity in the South, with a reason.",
      },
      {
        label: "Evidence",
        text: "Steel output, Carnegie, Rockefeller, the Knights, the AFL, Homestead, Pullman, the Dawes Act, Birmingham, Plessy, and poll taxes are specific, and each one supports a claim.",
      },
      {
        label: "Analysis and reasoning",
        text: "The essay weighs change against continuity, explains why each happened, and notices that segregation changed in form while its purpose stayed the same. This supports the complexity point.",
      },
    ],
    alternateModel:
      "An essay could argue that continuity was stronger even in politics: Americans still debated the tariff and the role of government, as Hamilton and Jefferson had. To earn the complexity point, it could show that the debate had new causes, such as corporations that crossed state lines, and new voices, such as the Populists.",
    commonErrors: [
      "Listing changes with no judgment about extent. The word asks how much.",
      "Writing only about change. A strong essay gives at least one real continuity.",
      "Using evidence from after 1898, such as the Pure Food and Drug Act of 1906, as if it belonged to the period.",
      "Stating that the government did nothing. It helped business with tariffs, land, and troops.",
    ],
  }),
];
