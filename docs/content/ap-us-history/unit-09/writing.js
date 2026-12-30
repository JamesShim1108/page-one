// Writing prompts for Unit 9. These are unit practice prompts (examOnly: false).
import { excerpts } from "../excerpts.js";
import { leq, saq } from "../writing-kit.js";

const review = (code, sectionId, label) => [
  { topicId: `apush-${code.replace(".", "-")}`, sectionId, label },
];

export const writingQuizzes = [
  saq({
    id: "apush-9-saq-01",
    unitNumber: 9,
    number: 1,
    headline: "The era of big government",
    stimulusBlocks: [excerpts.clintonBigGovernment],
    sourceIds: ["ced", "clinton-1996"],
    learningObjectives: ["9.B"],
    keyConcepts: ["KC-9.1.I.B", "KC-9.1.I.C", "KC-9.1.I"],
    themes: ["PCE"],
    examOnly: false,
    parts: [
      {
        id: "a",
        lenses: ["PCE"],
        prompt:
          "Briefly describe Clinton’s view of the role of government in the excerpt.",
        criteria: [
          "Says that he wants a smaller government.",
          "Notes that he still wants people to have help from the community or from government.",
        ],
        model: {
          answer:
            "Clinton wants a smaller government that still helps people to help themselves.",
          prove:
            "He says that “the era of big Government is over,” but he adds that the nation cannot go back to leaving people on their own.",
          explain:
            "He is trying to stand between two views. He accepts the conservative complaint about size and keeps the liberal belief that people owe one another support.",
        },
        alternatives:
          "A response can also point to the way he joins “self-reliance and teamwork,” which he says are not opposites.",
        review: review("9.2", "limits-of-cuts", "Why it did not shrink"),
      },
      {
        id: "b",
        lenses: ["PCE"],
        prompt:
          "Briefly explain ONE development between 1968 and 1995 that would lead a Democratic president to speak in this way.",
        criteria: [
          "Names a specific development from 1968–1995, such as Reagan’s victories, loss of trust in government, or the election of a Republican Congress in 1994.",
          "Explains how it pushed Democrats to change their message.",
        ],
        model: {
          answer:
            "The victories of Ronald Reagan pushed Democrats toward conservative ideas.",
          prove:
            "Reagan won in 1980 and won forty-nine states in 1984 with a promise to cut taxes and shrink the government.",
          explain:
            "Democrats lost three elections for president in a row. Leaders such as Clinton decided that they could win only if they, too, promised a government that did less and spent more carefully.",
        },
        alternatives:
          "A response can also use Watergate and Vietnam, which lowered trust in Washington, or the elections of 1994, when Republicans won both houses of Congress.",
        review: review("8.14", "trust", "The end of trust"),
      },
      {
        id: "c",
        lenses: ["PCE"],
        prompt:
          "Briefly explain ONE piece of evidence from after 1990 that challenges the claim that “the era of big Government is over.”",
        criteria: [
          "Names a specific law, agency, or action from after 1990.",
          "Explains how it shows a large or growing role for the federal government.",
        ],
        model: {
          answer: "The Affordable Care Act of 2010 challenges the claim.",
          prove:
            "The law gave millions of people help to buy health insurance, widened Medicaid, and set new rules for insurance companies.",
          explain:
            "It was the largest growth of the government’s role in health care since 1965, so it shows that voters and leaders still turned to Washington to solve a large problem.",
        },
        alternatives:
          "A response can also use the Department of Homeland Security, the drug benefit added to Medicare in 2003, or the rescue of banks in 2008.",
        review: review("9.2", "limits-of-cuts", "Why it did not shrink"),
      },
    ],
  }),
  saq({
    id: "apush-9-saq-02",
    unitNumber: 9,
    number: 2,
    headline: "Born somewhere else",
    stimulusBlocks: [excerpts.foreignBornTable],
    sourceIds: ["ced", "census-foreign-born"],
    learningObjectives: ["9.E"],
    keyConcepts: ["KC-9.2.II.B", "KC-9.2.II.A"],
    themes: ["MIG"],
    examOnly: false,
    parts: [
      {
        id: "a",
        lenses: ["MIG"],
        prompt: "Briefly describe ONE trend shown in the table.",
        criteria: [
          "States a trend in the number or in the share of people born abroad.",
          "Supports it with figures from the table.",
        ],
        model: {
          answer: "The foreign-born share of the population rose in every period shown.",
          prove: "It grew from 4.7 percent in 1970 to 13.9 percent in 2022.",
          explain:
            "This means that immigrants grew in number much faster than the rest of the population, and the share almost tripled.",
        },
        alternatives:
          "A response can also say that growth was fastest between 1990 and 2000, when the number rose by more than 11 million.",
        review: review("9.5", "newcomers", "Who came, and why"),
      },
      {
        id: "b",
        lenses: ["MIG", "PCE"],
        prompt: "Briefly explain ONE cause of the trend shown in the table.",
        criteria: [
          "Names a specific cause, such as the law of 1965, wars in Central America, or demand for workers.",
          "Explains how it led to more immigration.",
        ],
        model: {
          answer: "The Immigration and Nationality Act of 1965 was a major cause.",
          prove:
            "It ended the quotas based on national origin and gave most places to relatives of citizens and residents.",
          explain:
            "People from Asia and Latin America, who had been shut out or given little chance, could now come, and each family that settled could sponsor others.",
        },
        alternatives:
          "A response can also use civil wars in El Salvador and Guatemala in the 1980s, the needs of farms and hospitals, or changes in Mexico’s economy.",
        review: review("8.9", "immigration-1965", "A new immigration law"),
      },
      {
        id: "c",
        lenses: ["MIG", "PCE"],
        prompt:
          "Briefly explain ONE likeness between the debate over immigration after 1980 and the debate over immigration between 1880 and 1924.",
        criteria: [
          "Describes a specific feature of both debates, such as fear over jobs, culture, or crime, or support from employers.",
          "Uses evidence from both periods.",
        ],
        model: {
          answer:
            "In both periods, some Americans feared that immigrants would take jobs.",
          prove:
            "In 1882, Congress shut out Chinese laborers after workers in California had blamed them for low pay. In 1994, voters in California tried to deny public services to people without papers during a time of high unemployment.",
          explain:
            "In each case, newcomers were blamed for hard times, and state politics in California helped to shape a national debate.",
        },
        alternatives:
          "A response can also show that employers in both periods wanted immigrant workers, or that settlement houses and modern immigrant groups both defended newcomers.",
        review: review("6.9", "closing-the-door", "Closing the door"),
      },
    ],
  }),
  leq({
    id: "apush-9-leq-causes",
    unitNumber: 9,
    headline: "Causes of the conservative resurgence",
    context:
      "In 1980, Ronald Reagan won the presidency, and conservative ideas gained influence in American politics in the years that followed.",
    task: "Evaluate the relative importance of the causes of the rise of conservatism in the United States in the period 1964 to 2000.",
    focusNote:
      "Your response may focus on economic conditions, religion, race, foreign policy, or trust in government.",
    reasoning: "causation",
    sourceIds: ["ced"],
    topicId: "apush-9-7",
    outlineReview: {
      sectionId: "thesis",
      label: "Review the causation thesis",
    },
    essayReview: {
      sectionId: "weighing",
      label: "Review how to weigh causes",
    },
    learningObjectives: ["9.G", "9.B"],
    keyConcepts: ["KC-9.1", "KC-9.1.I", "KC-9.1.I.A", "KC-9.1.I.B"],
    themes: ["PCE", "ARC"],
    examOnly: false,
    modelResponse:
      "In the early 1960s, liberalism was at its height. The New Deal had shown that government could help people through hard times, the economy had grown for twenty years, and about three in four Americans told pollsters that they trusted Washington. In 1964, Lyndon Johnson beat the conservative Barry Goldwater by one of the widest margins in history, and Congress passed Medicare and the Voting Rights Act the next year. Few people would have guessed that a conservative would win forty-four states only sixteen years later.\n\nAlthough religious activism and a reaction against the changes of the 1960s built the conservative movement, the collapse of trust in government in the 1970s was the most important cause of its success, because it made millions of voters outside the movement ready to hear its message.\n\nThe movement itself came first. Goldwater’s volunteers did not go home after 1964. They built magazines, mailing lists, and local groups, many of them led by suburban women in the growing cities of the Sun Belt. In the 1970s, Phyllis Schlafly organized women to stop the Equal Rights Amendment, and in 1979 Jerry Falwell founded the Moral Majority to bring evangelical Christians to the polls. Court rulings on school prayer and abortion had convinced many believers that they could not stay out of politics. These groups supplied the workers and the most loyal votes, but they were not a majority of the country.\n\nReaction against the 1960s widened the base. Many white voters in the South left the Democratic Party after it supported civil rights, and others in Northern cities were angered by court-ordered busing. Protests against the war in Vietnam and the uprisings in cities such as Detroit led Richard Nixon to speak for a “silent majority” that wanted order.\n\nWhat turned a movement into a majority was the failure of government in the 1970s. The Pentagon Papers showed that presidents had misled the public about Vietnam. Watergate forced Nixon to resign. Inflation passed 10 percent a year, factories closed, and drivers waited in lines for gasoline. In 1979, Iran took fifty-two Americans hostage, and the government could not bring them home. By 1980, only about one American in four trusted Washington to do what was right. Without these failures, Reagan’s claim that “government is the problem” would have sounded as extreme as Goldwater’s speeches had in 1964. The message had hardly changed. The country had.\n\nThe effects lasted beyond Reagan. Taxes were cut, rules on business were loosened, and in 1996 a Democratic president, Bill Clinton, signed a law to limit welfare and announced that the era of big government was over. Yet Social Security and Medicare survived, because voters who distrusted government in general still valued what it did for them. This suggests that the turn to the right rested more on lost trust than on a wish to undo the New Deal.",
    modelNotes: [
      {
        label: "Contextualization",
        text: "The first paragraph describes the strength of liberalism before 1965, so the reader sees how large the change was.",
      },
      {
        label: "Thesis",
        text: "The second paragraph names three causes, ranks one as the most important, and gives a reason.",
      },
      {
        label: "Evidence",
        text: "Goldwater, Schlafly, the Moral Majority, busing, the Pentagon Papers, Watergate, inflation, the hostage crisis, polling figures, and the law of 1996 are specific and tied to claims.",
      },
      {
        label: "Analysis and reasoning",
        text: "The essay separates the cause that built the movement from the cause that made it a majority, tests the ranking by comparing 1964 with 1980, and explains a limit of the change. This supports the complexity point.",
      },
    ],
    alternateModel:
      "An essay could argue that race was the most important cause, because white voters in the South changed parties after 1964. To earn the complexity point, it could admit that Reagan also won states in the North and West where other causes, such as inflation, mattered more.",
    commonErrors: [
      "Listing causes with no ranking. The phrase “relative importance” asks you to compare them.",
      "Starting with Reagan. The causes reach back to at least 1964.",
      "Treating all conservatives as one group with one aim.",
      "Writing about what Reagan did in office as if it were a cause of his election.",
    ],
  }),
];
