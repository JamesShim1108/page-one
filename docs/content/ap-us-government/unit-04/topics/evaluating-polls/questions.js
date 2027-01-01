import { bank as build, question, stimulus, table } from "../../../kit.js";

const parks = stimulus(
  table(
    "Should the state spend more on its parks? Random sample of 1,000 adults in one state, margin of error 3 points (made up for practice)",
    ["Group", "Yes", "No", "Not sure"],
    [
      ["All adults", "57%", "35%", "8%"],
      ["Age 18–34", "66%", "25%", "9%"],
      ["Age 35–64", "56%", "36%", "8%"],
      ["Age 65 and over", "48%", "45%", "7%"],
    ],
  ),
);

export const bank = build("4.6", [
  question(
    "famous-misses",
    1,
    "easy",
    "In 1936, a magazine heard from more than two million people and named the wrong winner. What does this demonstrate?",
    [
      [
        "A poll needs more than two million people.",
        "Good national polls use about a thousand.",
      ],
      ["A large sample can still be unlike the public.", null],
      ["Polls taken by mail are against the law.", "They are legal."],
      [
        "Voters do not tell the truth when they answer a poll.",
        "The trouble was who was asked.",
      ],
    ],
    "D",
    "It drew names from lists of car and phone owners, who were richer than most voters in the Depression.",
    "The number was huge. Determine who the people were.",
  ),
  question(
    "claims",
    3,
    "medium",
    "Which of the following claims does the poll support?",
    [
      ["Most adults in the state want more spending on parks.", null],
      ["Most Americans want to spend more on parks.", "The sample is from one state."],
      [
        "Older adults rarely visit the state’s parks.",
        "The poll did not ask about visits.",
      ],
      [
        "The legislature will vote to spend more on parks next year.",
        "A poll of adults does not say what lawmakers will do.",
      ],
    ],
    "B",
    "The figure is 57%, and even with the margin of error it is at least 54%.",
    "Keep the claim about the same people and the same question.",
    parks,
  ),
  question(
    "claims",
    3,
    "medium",
    "Which of the following statements describes a trend in the table?",
    [
      ["Support is the same in every age group.", "It runs from 66% to 48%."],
      [
        "People become less sure of their views as they become older.",
        "“Not sure” falls slightly with age.",
      ],
      ["Support is lower in the older groups.", null],
      [
        "A majority of each age group supports more spending.",
        "Among those 65 and over, it is 48%.",
      ],
    ],
    "D",
    "It falls from 66% to 56% to 48%.",
    "Read down the “Yes” column.",
    parks,
  ),
  question(
    "influence",
    1,
    "easy",
    "A voter decides to support Kim because every poll shows Kim ahead. What is this called?",
    [
      ["Sampling bias", "This is an error in choosing who is asked."],
      ["A life-cycle effect", "This comes with a stage of life."],
      ["A benchmark", "This is a first poll in a campaign."],
      ["The bandwagon effect", null],
    ],
    "A",
    "People jump on the side that seems to be winning.",
    "The poll itself has changed a vote.",
  ),
  question(
    "famous-misses",
    1,
    "medium",
    "In 2016, polls in several states underestimated support for Donald Trump. What was one reason?",
    [
      [
        "The polls were all taken after the election was over.",
        "They were taken before it.",
      ],
      ["Many samples had too few voters without a college degree.", null],
      ["The polls asked only people who had voted by mail.", "They did not."],
      [
        "National polls showed that he would win the popular vote with ease.",
        "National polls showed the other candidate ahead.",
      ],
    ],
    "D",
    "These voters favored Trump by a wide margin, and many polls did not weight for education.",
    "Determine which group was missing from the samples.",
  ),
  question(
    "claims",
    3,
    "hard",
    "A reporter writes, “A majority of older adults oppose more spending on parks.” Why does the table not support this?",
    [
      ["The table has no information about older adults.", "It has a row for them."],
      ["Older adults were 48% of the sample.", "48% is the share who said yes."],
      [
        "Older adults are more likely to say that they are not sure.",
        "They are the least likely.",
      ],
      ["Only 45% said no, and more said yes.", null],
    ],
    "B",
    "Support is below half, but this does not mean that more than half are opposed.",
    "Remember the people who are not sure.",
    parks,
  ),
  question(
    "influence",
    5,
    "hard",
    "Which argument best supports the view that lawmakers should be careful about following polls?",
    [
      [
        "Lawmakers must be elected, so they should learn what voters want.",
        "This supports following polls.",
      ],
      [
        "Polls with random samples can measure what a large public believes.",
        "This supports trusting them.",
      ],
      [
        "Answers can change with the wording, and few people know the details of a bill.",
        null,
      ],
      [
        "Voters often reward leaders who carry out popular plans, and they remove those who do not do so.",
        "This gives a reason to follow polls.",
      ],
    ],
    "B",
    "If the answer depends on the wording, it is a weak guide to a hard decision.",
    "Identify a weakness in what the poll measures.",
  ),
  question(
    "claims",
    3,
    "hard",
    "Two polls on the same bill came out on the same day. One found 61% in favor, and the other found 44%. Both used random samples of 1,000 adults. What should be examined first?",
    [
      ["The exact words of each question", null],
      ["The number of adults in the country", "It is the same for both polls."],
      [
        "The margin of error, since it must be about 20 points",
        "For samples of this size, it is about 3 points.",
      ],
      [
        "Whether the two groups of 1,000 people knew one another",
        "This would not explain the gap.",
      ],
    ],
    "C",
    "The samples are alike, and 17 points is too much for chance. Different wording is a likely cause.",
    "Cross out what the two polls have in common.",
  ),
]);
