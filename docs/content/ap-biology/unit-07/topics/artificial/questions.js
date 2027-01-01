import { bank as build, question, stimulus, table } from "../../../kit.js";

const hairs = stimulus(
  table(
    "Mean number of hairs on a leaf. In one group, only the hairiest 10% were allowed to breed. In the other, parents were chosen at random (data made up for practice)",
    ["Generation", "Selected plants", "Random plants"],
    [
      ["1", "11", "11"],
      ["2", "16", "12"],
      ["3", "22", "11"],
      ["4", "27", "11"],
    ],
  ),
);

export const bank = build("7.3", [
  question(
    "breeding",
    1,
    "easy",
    "What distinguishes artificial selection from natural selection?",
    [
      ["The traits are not real.", "They are real and are inherited."],
      ["People choose which individuals breed.", null],
      [
        "The mutations are made in a laboratory.",
        "Breeders have worked for thousands of years without laboratories.",
      ],
      ["It occurs only to plants.", "Dogs, horses, and chickens were bred in this way."],
    ],
    "A",
    "The process is the same as in nature, but human choice takes the place of the environment.",
    "Who decides which ones become parents?",
  ),
  question(
    "breeding",
    1,
    "easy",
    "Cabbage, broccoli, and kale all came from one wild plant. How did this occur?",
    [
      [
        "Each came from a different wild species.",
        "The question says that all came from one.",
      ],
      [
        "The three were mixed together by nature.",
        "The three were separated rather than mixed.",
      ],
      [
        "The plants changed because people needed them to.",
        "Need does not produce traits.",
      ],
      ["Farmers chose different traits to breed.", null],
    ],
    "B",
    "Some farmers saved seeds from plants with large leaves, and others from plants with large flower heads. Over many generations, the lines became very different.",
    "Different farmers liked different parts of the plant.",
  ),
  question(
    "compare",
    1,
    "easy",
    "How are natural and artificial selection alike?",
    [
      ["Both need variation that can be inherited.", null],
      [
        "In both, only strong animals breed.",
        "Breeders and environments may favor many other traits.",
      ],
      [
        "In both, the result is always better survival in the wild.",
        "Many breeds could not survive in the wild.",
      ],
      [
        "In both, people choose the parents.",
        "This is true only of artificial selection.",
      ],
    ],
    "C",
    "Neither one can create a trait from nothing. Both change how often alleles are passed on.",
    "What must be there before anyone, or anything, can choose?",
  ),
  question(
    "breeding",
    5,
    "medium",
    "Describe the trend in the selected plants.",
    [
      ["The mean fell and then rose.", "It never fell."],
      ["The mean remained the same.", "It went from 11 to 27."],
      ["The mean rose in every generation.", null],
      [
        "The mean rose only in the last generation.",
        "It also rose in generations 2 and 3.",
      ],
    ],
    "A",
    "The means were 11, 16, 22, and 27.",
    "Read down the column, and describe the direction.",
    hairs,
  ),
  question(
    "breeding",
    3,
    "medium",
    "Why did the researchers also grow plants that were bred at random?",
    [
      [
        "To make sure that they had enough seeds",
        "The number of seeds is not the point.",
      ],
      ["To raise the mean number of hairs", "These plants were not selected for hairs."],
      ["To determine which soil is best", "The soil is not being tested."],
      ["To show that the change came from the selection", null],
    ],
    "B",
    "If the random group had also changed, something else, such as the light, could be the cause. It remained near 11.",
    "What would you wonder if there were only one group?",
    hairs,
  ),
  question(
    "cost",
    1,
    "medium",
    "Many purebred dogs suffer from the same inherited illnesses. Why?",
    [
      ["Dogs cannot inherit harmful alleles.", "They can."],
      ["Their breeders used few parents.", null],
      ["Dogs live too close to people.", "This does not explain an inherited illness."],
      [
        "Each dog gets the illness from the dog next to it.",
        "The question says that the illnesses are inherited.",
      ],
    ],
    "C",
    "When few parents are used, variation falls, and a pup is more likely to get two copies of a harmful recessive allele.",
    "How many different alleles are left in a small group of parents?",
  ),
  question(
    "cost",
    6,
    "medium",
    "A farmer plants one type of corn, with nearly identical genes, in every field. What is the main risk?",
    [
      [
        "The corn will evolve into another species in one season.",
        "This would take many generations and variation.",
      ],
      ["The plants will need no water.", "Their need for water does not go away."],
      ["One disease could kill nearly all of it.", null],
      [
        "The corn will have too many different traits.",
        "The plants are nearly all alike.",
      ],
    ],
    "A",
    "If one plant cannot resist a disease, neither can the others. Variation is a type of insurance.",
    "If all of the locks are the same, what happens when someone finds the key?",
  ),
  question(
    "compare",
    6,
    "hard",
    "Wild sunflowers have many small heads, whereas cultivated sunflowers have one large head. If cultivated sunflowers were left to grow unattended in a wild field for hundreds of generations, what would most likely happen?",
    [
      ["Traits that help in the wild would become more common.", null],
      [
        "Each plant would grow more heads during its life.",
        "Change is in the population over generations.",
      ],
      [
        "They would grow even larger heads.",
        "The people who chose large heads are gone.",
      ],
      [
        "They would remain the same, because breeding cannot be undone.",
        "Selection continues, now by the environment.",
      ],
    ],
    "B",
    "The type of selection changes from people to nature. Traits that people liked may not be the ones that help a plant to survive.",
    "Who is doing the choosing now?",
  ),
  question(
    "breeding",
    6,
    "hard",
    "After generation 4, the mean stops increasing, although the researchers continue to select the hairiest plants. What is the best explanation?",
    [
      ["The plants have reached the number that they need.", "Plants have no goal."],
      ["The group has run out of variation in this trait.", null],
      [
        "The researchers have begun to choose at random.",
        "The question says that they go on choosing the hairiest.",
      ],
      ["The plants no longer pass on their genes.", "They still have offspring."],
    ],
    "C",
    "If all of the plants have the same alleles for hairs, choosing among them changes nothing.",
    "What does selection need in order to work?",
    hairs,
  ),
  question(
    "compare",
    4,
    "hard",
    "A researcher wants to show how the height of a population of plants changed over ten generations of breeding. Which graph is best?",
    [
      [
        "A pie chart of the plants’ colors",
        "Color is not the trait, and a pie chart does not show change over time.",
      ],
      [
        "A list of the tallest plant in each generation",
        "The tallest plant does not stand for the population.",
      ],
      ["A bar for each plant in generation 10", "This shows only the end."],
      ["A line graph of mean height, with error bars", null],
    ],
    "A",
    "Generation belongs on the x-axis and mean height on the y-axis. Error bars show how sure you can be of each mean.",
    "You need time on one axis and one number for each generation on the other.",
  ),
]);
