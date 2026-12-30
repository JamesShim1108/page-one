import { bank as build, question, stimulus, table } from "../../../kit.js";

const states = stimulus(
  table(
    "Population of three states in two censuses (made up for practice)",
    ["State", "2010", "2020"],
    [
      ["North", "10.1 million", "10.0 million"],
      ["South", "9.8 million", "12.4 million"],
      ["West", "4.2 million", "4.3 million"],
    ],
  ),
);

export const bank = build("1.3", [
  question(
    "who-uses-it",
    1,
    "easy",
    "How does the U.S. government use census counts?",
    [
      [
        "To decide who may vote in the next national election",
        "Voting rights do not depend on the census.",
      ],
      [
        "To choose the president and the cabinet",
        "Electors choose the president after an election.",
      ],
      ["To decide how many House seats each state has", null],
      ["To set the price of homes", "Buyers and sellers set prices."],
    ],
    "A",
    "Seats in the House are divided among the states by population.",
    "Consider what has to match the number of people.",
  ),
  question(
    "who-uses-it",
    1,
    "easy",
    "A sandwich company studies where office workers walk at noon before it chooses a site. Which type of decision is this?",
    [
      ["A government decision about public land", "No public body is involved."],
      [
        "A personal decision by one worker",
        "The company is choosing and not one person for himself or herself.",
      ],
      ["A military decision about defense", "It is unrelated to defense."],
      ["A business decision", null],
    ],
    "B",
    "The company uses the data to find customers.",
    "Determine who gains from the choice.",
  ),
  question(
    "limits",
    1,
    "easy",
    "What can happen to a city if a census misses many of its residents?",
    [
      ["It may receive less money and fewer seats than it should.", null],
      ["It will be removed from maps.", "A count does not remove a city."],
      [
        "It will grow faster than other cities.",
        "A mistake in counting does not make a place grow.",
      ],
      [
        "It must pay for and hold its own census in the next year.",
        "There is no such rule.",
      ],
    ],
    "C",
    "Money and seats follow the official count.",
    "Consider what the count is used for.",
  ),
  question(
    "effects",
    3,
    "medium",
    "Which effect is most likely after the 2020 census?",
    [
      [
        "North gains seats, because it was the largest state in 2010.",
        "Seats depend on the new counts and on each state’s share.",
      ],
      [
        "South gains seats, because its population grew much more than the others’.",
        null,
      ],
      [
        "West gains the most seats, because it grew by the largest percent.",
        "West grew by about 2 percent, and South grew by about 27 percent.",
      ],
      [
        "No state gains seats, because the total number of people did not change.",
        "The total grew, and seats follow each state’s share.",
      ],
    ],
    "A",
    "Its share of the total population increased, so its share of the seats increases as well.",
    "Compare how each state changed.",
    states,
  ),
  question(
    "effects",
    1,
    "medium",
    "A supermarket chain uses data on income and closes its stores in poorer areas. Which is a geographic effect of this decision?",
    [
      [
        "The chain’s maps become more accurate.",
        "This concerns the data rather than the place.",
      ],
      [
        "The chain needs to collect additional data on income.",
        "This is not an effect on a place.",
      ],
      [
        "Income rises in the areas that lost stores.",
        "Losing stores does not raise income.",
      ],
      ["People there must travel farther for fresh food.", null],
    ],
    "C",
    "The decision changed what is near people’s homes.",
    "An effect on a place indicates what is different for the people there.",
  ),
  question(
    "limits",
    1,
    "medium",
    "In the 1930s, maps graded neighborhoods for home loans, and many areas with Black residents were marked as the worst risk. What was a long-term effect?",
    [
      [
        "Families in those areas found it difficult to borrow money to buy or repair homes.",
        null,
      ],
      [
        "Families in those areas received larger loans than families in the other areas.",
        "They were denied loans.",
      ],
      [
        "The maps were stored away and never used by any banks.",
        "Banks and agencies did use such grades.",
      ],
      ["The areas were cleared and turned into national parks.", "This did not happen."],
    ],
    "B",
    "With few loans, homes lost value, and families could not build wealth through them.",
    "Follow the chain: map, loan, home, wealth.",
  ),
  question(
    "limits",
    3,
    "hard",
    "A group maps the need for clinics with hospital records. Which limit matters most?",
    [
      [
        "Hospital records are numbers and not words.",
        "Numbers can still be useful here.",
      ],
      [
        "Hospital records cannot be put on a map.",
        "They can, if they include addresses.",
      ],
      ["People who never reach a hospital are missing from the records.", null],
      [
        "Hospital records are collected by doctors and nurses, not geographers.",
        "This does not make them less useful.",
      ],
    ],
    "A",
    "The people with the greatest need may live too far away to appear in the data.",
    "Determine who is not in the data, and why.",
  ),
  question(
    "effects",
    1,
    "hard",
    "Which response best explains a geographic effect of a decision that was made with geographic data?",
    [
      [
        "The city looked at a map of bus riders.",
        "This names the data but no decision or effect.",
      ],
      [
        "The city added a bus line after it mapped riders, so workers could reach jobs across town.",
        null,
      ],
      [
        "The city decided to add a new bus line across town next year.",
        "This names a decision but no data or effect.",
      ],
      [
        "The city has many bus riders, and most of them live in the eastern part, near the river.",
        "This is a pattern rather than an effect.",
      ],
    ],
    "C",
    "It has all three parts: the data, the decision, and what changed for people in the place.",
    "Check each choice for data, decision, and effect.",
  ),
]);
