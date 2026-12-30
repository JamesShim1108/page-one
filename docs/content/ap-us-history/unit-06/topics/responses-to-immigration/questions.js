// Original practice questions for Topic 6.9. t-numbered items belong to the Unit 6
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.sumnerForgotten, kc: ["KC-6.3.I.A"] };

export const bank = topicBank("6.9", [
  mc(
    "q01",
    "closing-the-door",
    "1.A",
    "The Chinese Exclusion Act of 1882",
    3,
    "barred Chinese laborers from entering the country",
    [
      ["barred all immigrants from Asia and Europe", "It applied to Chinese laborers."],
      [
        "gave citizenship to Chinese workers who had built the railroads",
        "It said that Chinese immigrants could not become citizens.",
      ],
      ["sent all Chinese residents back to China", "Those already here could stay."],
    ],
    "It was the first major federal law to restrict immigration by race and nationality.",
    "The “all immigrants” choice is plausible because later laws did limit Asia and Europe, but this act was aimed at one group.",
  ),
  mc(
    "q02",
    "closing-the-door",
    "5.B",
    "Which of the following was a major cause of support for Chinese exclusion among white workers in the West?",
    0,
    "They feared that Chinese workers would lower wages",
    [
      [
        "They feared that Chinese workers would leave the region",
        "They wanted them to leave.",
      ],
      [
        "They wanted to protect trade with China",
        "Exclusion was about workers rather than about trade.",
      ],
      [
        "They hoped to help Chinese families to remain together",
        "The law kept many families apart.",
      ],
    ],
    "Economic fear joined with racism in a hard labor market.",
    "The “trade” choice is plausible because business leaders did care about trade with China, but it was a reason to oppose exclusion.",
    { r: "causation" },
  ),
  mc(
    "q03",
    "social-darwinism",
    "1.B",
    "Social Darwinists used the idea of “survival of the fittest” to argue that",
    2,
    "wealth was a sign of natural ability",
    [
      [
        "the government should tax the rich to help the poor",
        "They opposed this type of aid.",
      ],
      [
        "all people were born with equal chances in life",
        "They thought that people were unequal by nature.",
      ],
      [
        "animals and plants did not change over time",
        "Darwin had shown that species do change.",
      ],
    ],
    "On this view, inequality was both natural and useful.",
    "The “equal chances” choice is plausible because they did speak of competition, but they held that people were not equal in ability.",
    { kc: ["KC-6.3.I.A"] },
  ),
  mc(
    "q04",
    "settlement-houses",
    "1.A",
    "The primary purpose of settlement houses such as Hull House was to",
    1,
    "help immigrants and the poor through classes and services",
    [
      [
        "provide cheap housing for the workers of railroad companies",
        "They had no link with railroads.",
      ],
      ["keep immigrants from entering the country", "They helped immigrants."],
      ["train soldiers for service in the West", "They were not military."],
    ],
    "They offered child care, English lessons, libraries, and advice.",
    "The “housing” choice is plausible because reformers did live in the houses, but their work was to serve the neighborhood.",
    { kc: ["KC-6.3.II.B.i"] },
  ),
  mc(
    "q05",
    "settlement-houses",
    "4.A",
    "The large role of women in settlement houses is best understood in the context of",
    3,
    "a growing number of college-educated women with few careers open to them",
    [
      ["the passage of the Nineteenth Amendment", "This came in 1920."],
      ["laws that required women to work for the government", "There were no such laws."],
      [
        "a decline in the number of women’s colleges",
        "Many were founded in this period.",
      ],
    ],
    "Settlement work let educated women use their training in public life.",
    "The “Nineteenth Amendment” choice is plausible because many settlement workers supported the vote for women, but it came later.",
    { kc: ["KC-6.3.II.B.i"] },
  ),
  mc(
    "q06",
    "closing-the-door",
    "1.B",
    "In United States v. Wong Kim Ark (1898), the Supreme Court ruled that",
    0,
    "a child born in the United States to Chinese parents was a citizen",
    [
      [
        "the Chinese Exclusion Act was unconstitutional",
        "The act remained in force until 1943.",
      ],
      [
        "Chinese immigrants could become citizens after they had lived here for ten years",
        "The law still barred them.",
      ],
      [
        "states could set their own rules for citizenship",
        "The case rested on the Fourteenth Amendment.",
      ],
    ],
    "The Court relied on the Fourteenth Amendment, which makes persons born here citizens.",
    "The “Exclusion Act” choice is plausible because the case grew out of that act, but the Court did not strike it down.",
  ),
  mc(
    "q07",
    "settlement-houses",
    "5.A",
    "Hull House and Carlisle Indian School were similar in that both",
    2,
    "taught the English language and American customs",
    [
      [
        "took children away from their homes and families by force",
        "People came to Hull House by choice.",
      ],
      [
        "were run by the United States Army",
        "A former officer ran Carlisle, but Hull House was private.",
      ],
      ["were founded to end immigration", "Neither one had this aim."],
    ],
    "Both were part of a wider push for assimilation, though their methods were very different.",
    "The “by force” choice is plausible because it was true of many students at Carlisle, but it was not true of Hull House.",
    { r: "comparison" },
  ),
  mc(
    "q08",
    "social-darwinism",
    "3.B",
    "Which fact would best challenge the claims of Social Darwinists?",
    1,
    "Many children were poor because of where they had been born and not because of what they had done",
    [
      [
        "Some wealthy people gave money to colleges and libraries",
        "Many Social Darwinists did not object to private gifts.",
      ],
      [
        "Some businesses grew larger than others",
        "They saw this as proof of their view.",
      ],
      [
        "Some immigrants became wealthy in their first ten years",
        "They would say that this showed ability.",
      ],
    ],
    "It shows that success and failure depended on chances as well as on ability.",
    "The “gave money” choice is plausible because it is about the duties of the rich, but it does not touch the claim about fitness.",
    { kc: ["KC-6.3.I.A"] },
  ),
  mc(
    "t01",
    "social-darwinism",
    "3.A",
    "Which of the following best states Sumner’s claim about reformers in the excerpt?",
    2,
    "They make someone else pay for their plans to help the poor",
    [
      [
        "They give away too much of their own money to help the poor",
        "He says that they decide what a third person must do.",
      ],
      [
        "They do not know that there are poor people in the city",
        "He says that all of their attention goes to “the poor man.”",
      ],
      [
        "They want to make laws that would lower taxes for workers",
        "He thinks that their plans add to the burdens of workers.",
      ],
    ],
    "“A and B decide what C shall do for D,” and no one asks C.",
    "The “own money” choice is plausible because it is about the cost of reform, but Sumner’s complaint is that others bear it.",
    T,
  ),
  mc(
    "t02",
    "social-darwinism",
    "5.B",
    "The ideas in the excerpt were most often used to support which of the following policies?",
    0,
    "Laissez-faire, or limited government action in the economy",
    [
      [
        "The Social Gospel, or help for the poor as a Christian duty",
        "Sumner opposed this type of reform.",
      ],
      [
        "Federal ownership of railroads and telegraph lines",
        "This was a Populist demand.",
      ],
      [
        "An eight-hour day set by national law for all workers",
        "He opposed laws of this kind.",
      ],
    ],
    "If aid harms the worker who pays for it, then the government should do little.",
    "The “Social Gospel” choice is plausible because it is also a view of poverty from this period, but it is the opposite view.",
    { ...T, r: "causation" },
  ),
  mc(
    "t03",
    "settlement-houses",
    "3.C",
    "Which of the following people would have been most likely to disagree with Sumner?",
    3,
    "Jane Addams, who believed that society should act against poverty",
    [
      [
        "Andrew Carnegie, who believed that competition was best for the race",
        "He agreed with much of this view.",
      ],
      [
        "Herbert Spencer, who wrote of the survival of the fittest",
        "He shared Sumner’s ideas.",
      ],
      [
        "Grover Cleveland, who vetoed aid to farmers in Texas",
        "He held a similar view of the role of government.",
      ],
    ],
    "Addams said that poverty came from the conditions of city life and that the community had a duty to change them.",
    "The “Carnegie” choice is plausible because he thought that the rich should give, but he agreed with Sumner about competition.",
    T,
  ),
]);
