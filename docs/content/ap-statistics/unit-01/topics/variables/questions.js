import { bank as build, question, stimulus, table } from "../../../kit.js";

const dogs = stimulus(
  table(
    "Records for three dogs at a shelter (made up for practice)",
    ["Dog", "Breed", "Tag number", "Weight (kg)", "Past owners"],
    [
      ["Biscuit", "Beagle", "4471", "11.3", "1"],
      ["Juno", "Mixed", "4502", "24.8", "0"],
      ["Max", "Poodle", "4519", "6.1", "2"],
    ],
  ),
);

export const bank = build("1.2", [
  question(
    "kinds",
    2,
    "easy",
    "Which variable is categorical?",
    [
      ["The height of a plant", "This is measured in units."],
      ["The number of pages in a book", "This is counted."],
      ["The temperature at noon", "This is measured in degrees."],
      ["The eye color of a cat", null],
    ],
    "B",
    "Eye color puts each cat in a group.",
    "Ask if an average would make sense.",
  ),
  question(
    "parameter-statistic",
    2,
    "easy",
    "In a sample of 200 voters from a county, 58% plan to vote. What is 58%?",
    [
      ["A parameter", "A parameter describes the entire population."],
      ["A statistic", null],
      ["A variable", "The variable is whether a voter plans to vote."],
      ["A population", "The population is all of the county’s voters."],
    ],
    "A",
    "It is a number that describes a sample.",
    "Sample corresponds to statistic, and population corresponds to parameter.",
  ),
  question(
    "units-and-variables",
    2,
    "easy",
    "What are the observational units in the table?",
    [
      ["The dogs", null],
      ["The breeds", "Breed is a variable."],
      ["The weights", "Weight is a variable."],
      ["The shelters", "The data come from one shelter."],
    ],
    "B",
    "Each row holds the data for one dog.",
    "Units are the rows.",
    dogs,
  ),
  question(
    "kinds",
    2,
    "medium",
    "Which variable in the table is quantitative and continuous?",
    [
      ["Tag number", "The digits are a label, so this is categorical."],
      ["Past owners", "Owners are counted, so this is discrete."],
      ["Weight", null],
      ["Breed", "This is categorical."],
    ],
    "B",
    "Weight is measured and can take any value in an interval.",
    "Counted means discrete. Measured usually means continuous.",
    dogs,
  ),
  question(
    "kinds",
    2,
    "medium",
    "Why is a tag number a categorical variable, though it is made of digits?",
    [
      ["It has more than two digits.", "The number of digits does not matter."],
      ["It is different for every dog.", "Weight could also be different for every dog."],
      ["It was written down by a person.", "All of the data were."],
      ["It names a dog and does not measure or count anything.", null],
    ],
    "B",
    "The average tag number would indicate nothing about the dogs.",
    "Determine what the number is for: to name, or to measure.",
    dogs,
  ),
  question(
    "parameter-statistic",
    2,
    "medium",
    "A city has 212 bus drivers. The city’s records show that the mean age of all 212 is 44.6 years. A reporter asks 30 of them and finds a mean of 46.1 years. Which of the following statements is correct?",
    [
      ["44.6 is a parameter, and 46.1 is a statistic.", null],
      [
        "44.6 is a statistic, and 46.1 is a parameter.",
        "The number for everyone, 44.6, is the parameter.",
      ],
      [
        "Both are parameters, because both are about bus drivers.",
        "46.1 describes only the 30 who were asked.",
      ],
      [
        "Both are statistics, because both are means.",
        "A mean can describe a population or a sample.",
      ],
    ],
    "B",
    "All 212 drivers are the population, and the 30 are a sample.",
    "Determine who is included in each number.",
  ),
  question(
    "kinds",
    2,
    "hard",
    "Which variable is discrete?",
    [
      ["The time between two buses", "Time can take any value in an interval."],
      ["The number of times a coin is tossed until it lands on heads", null],
      ["The volume of water in a glass", "Volume can take any value in an interval."],
      ["The distance that a frog jumps", "Distance can take any value in an interval."],
    ],
    "A",
    "The possible values are 1, 2, 3, and so on. There is no largest one, but you can still count them.",
    "Discrete does not mean that the list of values ends. It means that there are gaps between them.",
  ),
  question(
    "parameter-statistic",
    2,
    "hard",
    "Two students each take a random sample of 25 books from the same library and find the mean number of pages. One obtains 288, and the other obtains 301. What is the best explanation?",
    [
      [
        "One of the students must have made a mistake.",
        "Two correct samples can give different results.",
      ],
      [
        "The mean number of pages in the library changed between the samples.",
        "The books in the library are the same.",
      ],
      [
        "A statistic varies from sample to sample, though the parameter remains the same.",
        null,
      ],
      [
        "A parameter varies from sample to sample, though the statistic remains the same.",
        "This reverses the two.",
      ],
    ],
    "D",
    "Different samples contain different books, so their means differ.",
    "The parameter is one fixed number. The statistic depends on who or what was chosen.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "units-and-variables",
    3,
    "easy",
    "A data set lists the population, the region, and the mean temperature of each of 50 cities. What are the observational units?",
    [
      ["The 50 cities", null],
      [
        "The population, the region, and the temperature",
        "These are the variables. They are recorded for each unit.",
      ],
      [
        "The people who live in the cities",
        "No data were collected about single people.",
      ],
      ["The regions of the country", "Region is a variable that describes each city."],
    ],
    "B",
    "The data were collected from each city, so each city is one row of the data set.",
    "Ask what one row of the table would stand for.",
    { bookOnly: true },
  ),
]);
