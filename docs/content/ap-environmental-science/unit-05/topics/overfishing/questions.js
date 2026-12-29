import { bank as build, question, stimulus, table } from "../../../kit.js";

const cod = stimulus(
  table(
    "One fishing ground (made up for practice)",
    [
      "Year",
      "Adult fish (thousand tons)",
      "Growth in the year (thousand tons)",
      "Catch (thousand tons)",
    ],
    [
      ["1", "500", "60", "60"],
      ["2", "500", "60", "110"],
      ["3", "450", "56", "120"],
      ["4", "386", "50", "130"],
    ],
  ),
);

export const bank = build("5.8", [
  question(
    "why",
    1,
    "easy",
    "When is a fish population being overfished?",
    [
      ["When fish are caught during the day", "The time of day does not matter."],
      ["When fish are caught faster than they can reproduce", null],
      [
        "When more than one country fishes in the same place",
        "Several countries can share a fishery without depleting it.",
      ],
      ["When fish are caught with a hook", "The method matters less than the amount."],
    ],
    "C",
    "If the catch is greater than the growth, the population shrinks each year.",
    "Compare the catch with the number of new fish.",
  ),
  question(
    "why",
    1,
    "medium",
    "Why are fish in the open ocean especially likely to be overfished?",
    [
      ["They do not reproduce.", "They do, but not as fast as they are caught."],
      ["They are owned by a single company.", "No one owns them."],
      ["They cannot be found with modern equipment.", "Sonar makes them easy to find."],
      ["No one controls who can fish there.", null],
    ],
    "A",
    "The open ocean is a commons. Each boat gains from its catch, and the loss is shared.",
    "Which idea from Topic 5.1 applies here?",
  ),
  question(
    "harm",
    1,
    "easy",
    "What is bycatch?",
    [
      ["Animals that are caught by accident", null],
      ["The money that a boat earns from its catch", "This is income."],
      ["The amount of fish that a boat is allowed to catch", "This is a quota."],
      ["Fish that are raised in net pens", "These are farmed fish."],
    ],
    "B",
    "Turtles, dolphins, sharks, and young fish are often caught in nets that were meant for something else.",
    "The animals were not the ones that the crew wanted.",
  ),
  question(
    "harm",
    1,
    "medium",
    "How can overfishing of one species reduce biodiversity in an ocean ecosystem?",
    [
      [
        "It adds new predators to the food web.",
        "Fishing removes animals and does not add them.",
      ],
      ["It makes the water too warm for sea plants.", "Fishing does not warm the sea."],
      ["Species that depend on it decline too.", null],
      [
        "It increases the number of fish of every species.",
        "Some species may increase, but others lose their food.",
      ],
    ],
    "D",
    "Predators lose their prey, and prey lose their predators. The effects spread through the web.",
    "What else eats that fish, and what does the fish eat?",
  ),
  question(
    "curve",
    6,
    "medium",
    "How many adult fish should there be at the start of year 5?",
    [
      ["336 thousand tons", "This subtracts the growth and adds nothing."],
      ["436 thousand tons", "This adds the growth and leaves out the catch."],
      ["256 thousand tons", "This subtracts the catch and leaves out the growth."],
      ["306 thousand tons", null],
    ],
    "A",
    "386 + 50 − 130 = 306 thousand tons.",
    "Add the growth, and subtract the catch.",
    cod,
  ),
  question(
    "curve",
    5,
    "medium",
    "In which year was the fishery sustainable?",
    [
      ["Year 2", "The catch was 110, and the growth was 60."],
      ["Year 1", null],
      ["Year 3", "The catch was more than twice the growth."],
      ["Year 4", "This was the largest catch, and the growth was only 50."],
    ],
    "A",
    "In year 1, the catch equaled the growth, 60 thousand tons, so the population stayed at 500.",
    "Look for a year when the catch was not greater than the growth.",
    cod,
  ),
  question(
    "curve",
    2,
    "hard",
    "On a graph of yearly growth against population, growth is highest at a middle population. Why is it low when the population is very large?",
    [
      [
        "There are too few parents.",
        "This is the reason that growth is low in a small population.",
      ],
      [
        "Fishing boats catch all of the young.",
        "The curve describes growth without fishing.",
      ],
      ["Food and space run short, so fewer young survive.", null],
      ["Large populations stop aging.", "This is not true of any population."],
    ],
    "A",
    "A crowded population is near its carrying capacity, so competition slows its growth.",
    "Think about carrying capacity from Unit 3.",
  ),
  question(
    "harm",
    7,
    "medium",
    "Which policy would allow fishing to go on and also help a depleted population to recover?",
    [
      ["Limit the catch, and close the breeding areas", null],
      [
        "End all limits on catches for the next ten years",
        "The population would fall further.",
      ],
      [
        "Require all boats to use smaller mesh in their nets",
        "Smaller holes would catch more young fish.",
      ],
      [
        "Pay for faster ships that can reach more places",
        "Faster ships would catch more.",
      ],
    ],
    "D",
    "Protected breeding areas let more young fish survive, and a limit keeps the catch below the growth.",
    "Which choice lets more fish live long enough to reproduce?",
  ),
]);
