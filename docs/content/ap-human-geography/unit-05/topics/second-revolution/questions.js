import { bank as build, question, stimulus, table } from "../../../kit.js";

const britain = stimulus(
  table(
    "Farming in a country in Western Europe (made up for practice)",
    ["Year", "Workers in farming (%)", "Food production (1750 = 100)"],
    [
      ["1750", "55", "100"],
      ["1800", "36", "150"],
      ["1850", "22", "270"],
    ],
  ),
);

export const bank = build("5.4", [
  question(
    "changes",
    1,
    "easy",
    "Where did the Second Agricultural Revolution begin?",
    [
      ["Mexico and India", "These are linked with the Green Revolution."],
      ["Great Britain", null],
      ["The Fertile Crescent", "This is linked with the first agricultural revolution."],
      ["The Great Plains", "Change came there later."],
    ],
    "A",
    "It began in the 1700s, at about the same time as the Industrial Revolution, and the two helped each other.",
    "Where did the Industrial Revolution begin?",
  ),
  question(
    "changes",
    1,
    "easy",
    "Which change belongs to the Second Agricultural Revolution?",
    [
      [
        "The first taming of cattle and sheep",
        "This was in the first revolution, thousands of years earlier.",
      ],
      ["Seeds that have been changed in a laboratory", "This came in the late 1900s."],
      ["The use of satellites to guide a tractor", "This is recent."],
      ["Rotating crops so that fields need no rest", null],
    ],
    "C",
    "Farmers planted turnips and clover between grain crops. Clover adds nitrogen to the soil, and animals ate the turnips.",
    "Which one fits the 1700s and 1800s?",
  ),
  question(
    "effects",
    2,
    "easy",
    "Why did many farm workers move to cities during this time?",
    [
      ["Farms needed fewer hands than before", null],
      ["Farms no longer produced enough food", "They produced more than before."],
      ["New laws made farming a crime", "No such laws existed."],
      ["Cities had cleaner air and water", "They were usually dirtier."],
    ],
    "B",
    "Machines and enclosure left many without work on the land, just as factories needed workers.",
    "What did the new machines do to the demand for workers?",
  ),
  question(
    "changes",
    1,
    "medium",
    "What was the enclosure movement?",
    [
      ["Workers fenced in the factories to stop thieves", "It occurred on farmland."],
      [
        "Villages built walls to keep out invaders",
        "This belongs to a much earlier time.",
      ],
      ["Landowners fenced off land that villagers had shared", null],
      ["Farmers put their animals indoors for the winter", "This was not a movement."],
    ],
    "A",
    "It made larger, more efficient farms. It also took away land that poor families had used for grazing.",
    "What is an enclosure? Who had been using the land before?",
  ),
  question(
    "effects",
    3,
    "medium",
    "What do the data in the table suggest?",
    [
      ["Food production fell as workers left the farms", "It rose from 100 to 270."],
      [
        "The share of farm workers remained about the same",
        "It fell from 55 to 22 percent.",
      ],
      [
        "The population fell because people moved to cities",
        "The population is not in the table.",
      ],
      ["Fewer farm workers produced more and more food", null],
    ],
    "C",
    "The share of workers in farming fell by more than half, while output more than doubled.",
    "Read down each column. Which one rises, and which one falls?",
    britain,
  ),
  question(
    "effects",
    2,
    "medium",
    "How did the Second Agricultural Revolution affect the demographic transition in Britain?",
    [
      ["It raised the death rate by making work harder", "The death rate fell."],
      ["It lowered the death rate through a better diet", null],
      ["It had no effect on population at all", "The population grew quickly."],
      ["It lowered the birth rate at once", "The birth rate fell much later."],
    ],
    "D",
    "People who ate better lived longer. This helped Britain to move into Stage 2.",
    "What happens first in Stage 2?",
  ),
  question(
    "effects",
    2,
    "hard",
    "Which chain of causes is in the correct order?",
    [
      [
        "More factories, then crop rotation, then less food",
        "The changes on farms helped to make the factories possible.",
      ],
      [
        "Fewer people, then more food, then more farm workers",
        "The population grew, and the share of farm workers fell.",
      ],
      ["More food, then more people, then more factory workers", null],
      [
        "More farm workers, then less food, then larger cities",
        "Cities could not have grown with less food.",
      ],
    ],
    "A",
    "A larger harvest fed a growing population, and those who were not needed on farms went to work in cities.",
    "What has to come first if a city is to grow?",
  ),
  question(
    "changes",
    1,
    "hard",
    "How was the Second Agricultural Revolution different from the first one?",
    [
      ["It improved farming that already existed", null],
      [
        "It was the first time that people planted seeds",
        "This describes the first one as well.",
      ],
      [
        "It depended on seeds from the laboratory",
        "This is closer to the Green Revolution.",
      ],
      [
        "It occurred in several hearths around the world",
        "This describes the first one.",
      ],
    ],
    "C",
    "The first revolution began farming. The second used machines, new rotations, and better breeding to obtain more from it.",
    "One of them began something. What did the other one do?",
  ),
]);
