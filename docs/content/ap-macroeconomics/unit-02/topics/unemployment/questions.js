import { bank as build, question, stimulus, table } from "../../../kit.js";

const work = stimulus(
  table(
    "Adults in Orano (millions, made up for practice)",
    ["Group", "Number"],
    [
      ["Employed", "57"],
      ["Without a job and looking for one", "3"],
      ["Without a job and not looking", "40"],
    ],
  ),
);

export const bank = build("2.3", [
  question(
    "count",
    1,
    "easy",
    "Who counts as unemployed?",
    [
      [
        "Every adult who has no job",
        "A retired person has no job and is not unemployed.",
      ],
      ["A person who has no job and is looking for one", null],
      [
        "A person who has given up looking for work",
        "This is a discouraged worker, who is not in the labor force.",
      ],
      [
        "Anyone who works fewer hours than he or she wants",
        "These people have a job, so they count as employed.",
      ],
    ],
    "A",
    "Both parts are needed: no job, and an active search.",
    "What must the person be doing?",
  ),
  question(
    "types",
    1,
    "easy",
    "A robot replaces workers in a warehouse, and their skills do not fit the jobs that are open. Which type of unemployment is this?",
    [
      ["Frictional", "Frictional unemployment is the short time between jobs that fit."],
      [
        "Cyclical",
        "The information provided does not indicate that the economy is in a recession.",
      ],
      ["Seasonal", "The time of year is not the cause."],
      ["Structural", null],
    ],
    "B",
    "The jobs that exist do not match the skills that the workers have.",
    "Would a better economy bring these jobs back?",
  ),
  question(
    "rates",
    3,
    "easy",
    "What is the unemployment rate in Orano?",
    [
      ["5%", null],
      ["7.5%", "This divides the unemployed by those who are not looking."],
      ["43%", "This counts everyone without a job as unemployed."],
      ["3%", "This divides by all 100 million adults."],
    ],
    "C",
    "Labor force = 57 + 3 = 60 million. 3 ÷ 60 = 5%.",
    "Divide by the labor force.",
    work,
  ),
  question(
    "rates",
    3,
    "medium",
    "What is the labor force participation rate in Orano?",
    [
      ["57%", "This leaves the unemployed out of the labor force."],
      ["95%", "This is the share of the labor force that has a job."],
      ["60%", null],
      ["40%", "This is the share of adults who are not in the labor force."],
    ],
    "A",
    "(57 + 3) ÷ 100 = 60%.",
    "Employed plus unemployed, divided by all adults.",
    work,
  ),
  question(
    "rates",
    3,
    "medium",
    "One million of the unemployed people in Orano stop looking for work. What happens to the unemployment rate?",
    [
      [
        "It rises, because fewer people are working.",
        "The number of people with jobs is the same.",
      ],
      [
        "It remains the same, because no one found a job.",
        "The count of unemployed people has changed.",
      ],
      [
        "It rises, because the labor force has become smaller.",
        "The unemployed fall by a larger share than the labor force does.",
      ],
      ["It falls, although no one has found a job.", null],
    ],
    "B",
    "It goes from 3/60 = 5% to 2/59, about 3.4%.",
    "Find the new number of unemployed and the new labor force.",
    work,
  ),
  question(
    "types",
    2,
    "medium",
    "The natural rate of unemployment is 5%, and the actual rate is 8%. What does this indicate?",
    [
      ["Structural unemployment is 3%.", "Structural unemployment is part of the 5%."],
      ["Cyclical unemployment is 3%.", null],
      ["Frictional unemployment is 8%.", "8% is everyone who is unemployed."],
      [
        "The economy is at full employment.",
        "At full employment, the actual rate equals the natural rate.",
      ],
    ],
    "A",
    "Cyclical unemployment is the actual rate minus the natural rate: 8 − 5 = 3.",
    "Subtract the natural rate from the actual one.",
  ),
  question(
    "types",
    1,
    "medium",
    "What does it mean for an economy to be at full employment?",
    [
      ["Everyone who wants a job has one.", "Some people are always between jobs."],
      [
        "The unemployment rate is zero.",
        "Frictional and structural unemployment remain.",
      ],
      ["There is no cyclical unemployment.", null],
      ["Every adult is in the labor force.", "Many adults are retired or in school."],
    ],
    "D",
    "At full employment, only frictional and structural unemployment are left, and this is the natural rate.",
    "Which type of unemployment disappears?",
  ),
  question(
    "count",
    2,
    "hard",
    "In a recovery, the number of people with jobs rises, and so does the unemployment rate. What is the best explanation?",
    [
      ["Many people who had given up are looking again.", null],
      ["Many people hold two jobs.", "A person with two jobs is counted once."],
      [
        "The natural rate of unemployment has fallen.",
        "This would not raise the actual rate.",
      ],
      [
        "Many workers have retired.",
        "This would make the labor force smaller and tend to lower the rate.",
      ],
    ],
    "D",
    "When discouraged workers start to look, they enter the labor force as unemployed. The rate can rise while more people work.",
    "Who has just entered the labor force?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "data",
    2,
    "medium",
    "How does the U.S. unemployment rate usually move during and after a recession?",
    [
      [
        "It falls during the recession and rises during the recovery.",
        "Firms lay off workers when output falls, so unemployment rises in a recession.",
      ],
      ["It rises quickly and then falls slowly over several years.", null],
      [
        "It stays at the natural rate the entire time.",
        "In a recession, cyclical unemployment is added to the natural rate.",
      ],
      [
        "It rises slowly and then falls back in a few months.",
        "After the recession that began at the end of 2007, the rate needed about seven years to come back down.",
      ],
    ],
    "D",
    "Layoffs happen quickly, but firms hire again slowly.",
    "Remember the phrase “up fast, down slowly.”",
    { bookOnly: true },
  ),
  question(
    "data",
    1,
    "medium",
    "Unemployment jumped in 2020, when a pandemic closed many businesses, and fell as they opened again. Which type of unemployment explains most of the jump?",
    [
      ["Cyclical", null],
      [
        "Natural",
        "The natural rate is frictional plus structural unemployment, and it changes slowly.",
      ],
      [
        "Frictional",
        "This comes from the normal search for a better job and changes slowly.",
      ],
      ["Structural", "This comes from a lasting mismatch between workers and jobs."],
    ],
    "C",
    "The jump came from a sudden fall in output, which is a downturn in the business cycle.",
    "Ask whether the cause was the economy as a whole or the worker’s own search or skills.",
    { bookOnly: true },
  ),
]);
