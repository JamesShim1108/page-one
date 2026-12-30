import { bank as build, question, stimulus, table } from "../../../kit.js";

const state = stimulus(
  table(
    "Votes for the legislature in a state with five districts (made up for practice)",
    ["District", "Party A", "Party B", "Party C"],
    [
      ["1", "45%", "33%", "22%"],
      ["2", "36%", "43%", "21%"],
      ["3", "41%", "37%", "22%"],
      ["4", "35%", "42%", "23%"],
      ["5", "44%", "35%", "21%"],
    ],
  ),
);

export const bank = build("5.5", [
  question(
    "winner-take-all",
    3,
    "easy",
    "One seat is filled in each district under a winner-take-all rule. How many seats does Party C win?",
    [
      ["One", "It would win one of the five under a proportional rule."],
      ["Five", "It is never in first place."],
      ["None", null],
      ["Two", "Party B wins two."],
    ],
    "A",
    "It finishes third in every district.",
    "Find the largest number in each row.",
    state,
  ),
  question(
    "winner-take-all",
    1,
    "easy",
    "What is the main structural barrier to third parties in the United States?",
    [
      ["Winner-take-all voting districts", null],
      ["A law that allows only two parties", "The law does not set a number of parties."],
      [
        "A lack of new ideas",
        "This is not part of the rules, and many have had new ideas.",
      ],
      ["The First Amendment", "It protects the right to form a party."],
    ],
    "C",
    "A party with support that is spread out can win many votes and no seats.",
    "Identify a rule about how votes become seats.",
  ),
  question(
    "winner-take-all",
    3,
    "medium",
    "If the five seats were given out in proportion to the statewide vote, about how many would Party C receive?",
    [
      ["None", "This is the result under winner-take-all."],
      ["One", null],
      ["Three", "This would take about 60% of the vote."],
      ["Five", "This would take all of the votes."],
    ],
    "A",
    "It has about 22% of the vote, and a fifth of the seats is 20%.",
    "What share of the vote does Party C have overall?",
    state,
  ),
  question(
    "absorbed",
    1,
    "medium",
    "A new party wins 9% of the vote by calling for limits on imports. Four years later, a major party includes the same limits in its platform, and the new party receives 1%. What best explains this?",
    [
      [
        "The new party was banned from the ballot by the state.",
        "The story does not say so.",
      ],
      [
        "Voters no longer cared about imports.",
        "The major party adopted the issue because voters cared.",
      ],
      [
        "The state changed to a proportional system.",
        "This would have helped the new party.",
      ],
      ["A major party took over the new party’s main issue.", null],
    ],
    "B",
    "Once a party that can win supports the idea, voters have less reason to choose one that cannot.",
    "What did the major party do in between?",
  ),
  question(
    "other-barriers",
    1,
    "medium",
    "A voter prefers a third-party candidate but votes for a major-party candidate. Which reason is linked to the winner-take-all rule?",
    [
      ["She has never heard of the third party.", "She likes its candidate best."],
      [
        "She votes a straight ticket.",
        "Then she would not have considered the third party.",
      ],
      ["She fears that her vote would be wasted on someone who cannot win.", null],
      [
        "She thinks that the third party’s views are wrong.",
        "She likes its candidate best.",
      ],
    ],
    "D",
    "If only first place counts, a vote for third place seems to do nothing.",
    "Why would someone not vote for a favorite?",
  ),
  question(
    "winner-take-all",
    1,
    "medium",
    "In 1992, Ross Perot won about 19% of the popular vote and no electoral votes. Why?",
    [
      ["He did not finish first in any state.", null],
      [
        "Independent candidates cannot receive electoral votes.",
        "They can, if they win a state.",
      ],
      [
        "The House of Representatives took away his electoral votes.",
        "He never had any.",
      ],
      [
        "He left the race before Election Day and was not on the ballot in most states.",
        "He came back into the race and was on the ballot in every state.",
      ],
    ],
    "D",
    "Almost all states give every electoral vote to the candidate in first place.",
    "How does a state give out its electoral votes?",
  ),
  question(
    "other-barriers",
    1,
    "hard",
    "Which change would most directly remove a structural barrier to third parties?",
    [
      [
        "Third parties choose more famous candidates.",
        "This changes the candidate rather than the structure.",
      ],
      [
        "Major parties agree to run fewer ads.",
        "This is a choice, and the rules remain the same.",
      ],
      [
        "Third parties raise more money from small donors.",
        "This helps, but the rule still gives them nothing for second place.",
      ],
      ["A state fills its seats in proportion to each party’s votes.", null],
    ],
    "C",
    "This changes how votes become seats.",
    "Structural means built into the rules.",
  ),
  question(
    "absorbed",
    5,
    "hard",
    "Which evidence best supports the claim that third parties influence policy even when they lose?",
    [
      [
        "Third-party candidates often receive less than 5% of the vote.",
        "This shows how seldom they win, and nothing about influence.",
      ],
      [
        "The Populists called for the direct election of senators, and it later became an amendment.",
        null,
      ],
      [
        "Many voters tell polls that they would like a third major party.",
        "A wish is not an effect on policy.",
      ],
      [
        "Some states require new parties to gather thousands of signatures.",
        "This is a barrier.",
      ],
    ],
    "C",
    "The party faded, and its idea became part of the Constitution.",
    "Find an idea that outlived its party.",
  ),
]);
