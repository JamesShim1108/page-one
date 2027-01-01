import { bank as build, question, stimulus, table } from "../../../kit.js";

const mutants = stimulus(
  table(
    "Growth of yeast cells with and without a signal (data made up for practice)",
    ["Strain", "No signal", "Signal added"],
    [
      ["Normal", "5%", "90%"],
      ["Mutant 1", "4%", "6%"],
      ["Mutant 2", "88%", "91%"],
    ],
  ),
);

export const bank = build("4.3", [
  question(
    "responses",
    1,
    "easy",
    "What is apoptosis?",
    [
      [
        "The bursting of a cell that has taken in too much water",
        "This is an accident, and it is called lysis.",
      ],
      ["The division of a cell into two", "This is the opposite of an ending."],
      ["The orderly death of a cell that its own signals cause", null],
      ["The movement of a cell toward a signal", "The cell does not travel."],
    ],
    "A",
    "It is a program. The cell cuts up its own parts, and nearby cells clean up.",
    "Identify the choice in which the cell follows instructions.",
  ),
  question(
    "epinephrine",
    1,
    "easy",
    "What does epinephrine cause a liver cell to do?",
    [
      ["Break glycogen down into glucose", null],
      ["Store glucose as glycogen", "This is what insulin causes."],
      ["Take epinephrine in through a channel", "The hormone remains outside."],
      ["Divide into two new cells", "The response concerns fuel."],
    ],
    "B",
    "The body is preparing to act, and the muscles need glucose from the blood.",
    "Would a frightened animal store its fuel or spend it?",
  ),
  question(
    "broken",
    1,
    "easy",
    "A mutation changes the binding site of a receptor so that its ligand no longer fits. What is the most likely result?",
    [
      ["The cell responds more strongly than before.", "Nothing starts the pathway."],
      [
        "The ligand enters the cell another way.",
        "A ligand that cannot cross the membrane still cannot.",
      ],
      [
        "The pathway runs all the time.",
        "This would need a receptor that is permanently active.",
      ],
      ["The cell does not respond to the ligand.", null],
    ],
    "C",
    "The first step of the pathway cannot happen, so the later ones do not happen either.",
    "Determine what the receptor does next if nothing ever binds to it.",
  ),
  question(
    "broken",
    5,
    "medium",
    "The percentages show how many cells grew. Which of the following statements fits the data for mutant 2?",
    [
      [
        "A part of its pathway is stuck off.",
        "Then it would not grow, with or without the signal.",
      ],
      ["A part of its pathway is stuck on.", null],
      [
        "Its receptor cannot bind the signal, so it does not grow.",
        "It grows well in both conditions.",
      ],
      ["It needs twice as much signal as normal cells.", "It grows with none at all."],
    ],
    "C",
    "It grows at 88% with no signal, almost as much as with it. The pathway runs whether or not anything tells it to.",
    "Compare the first column of numbers with that of the normal strain.",
    mutants,
  ),
  question(
    "broken",
    6,
    "medium",
    "In which strain could a broken receptor explain the results?",
    [
      ["The normal strain", "It responds to the signal as expected."],
      [
        "Mutant 2 only",
        "A receptor that cannot bind would not cause growth without a signal.",
      ],
      ["Mutant 1 only", null],
      ["Both mutants", "The two of them behave in opposite ways."],
    ],
    "D",
    "Mutant 1 hardly grows, even when the signal is added. It behaves as if it had not heard anything.",
    "Predict the results for a cell that is deaf to the signal. Then look for that row.",
    mutants,
  ),
  question(
    "epinephrine",
    1,
    "medium",
    "A drug blocks the enzyme that makes cAMP. A liver cell is then given epinephrine. Which step will still occur?",
    [
      ["Epinephrine will bind to its receptor.", null],
      ["cAMP will switch on a kinase.", "There will be almost no cAMP."],
      ["Glycogen will be broken down.", "This comes after cAMP in the pathway."],
      [
        "Glucose will leave the cell in large amounts.",
        "This is the last step, and it depends on all the others.",
      ],
    ],
    "B",
    "Binding comes before the blocked step, so it is not affected.",
    "Mark the blocked step on the pathway. Which events come before it?",
  ),
  question(
    "responses",
    1,
    "medium",
    "A cell responds to one signal within seconds and to another only after an hour. What is the most likely reason?",
    [
      ["The slow signal is a larger molecule.", "Size does not explain an hour."],
      ["The fast signal must travel farther.", "Distance would make it slower."],
      ["The slow signal does not need a receptor.", "Every signal needs one."],
      ["The slow response requires new proteins to be made.", null],
    ],
    "A",
    "Switching on enzymes that already exist is quick. Turning on a gene and building its protein takes much longer.",
    "Consider which tools the cell already has and which it has to build.",
  ),
  question(
    "broken",
    6,
    "hard",
    "Cholera toxin keeps a G protein active in the cells of the intestine. A researcher has a drug that blocks the hormone receptor linked to this G protein. Would the drug stop the effect of the toxin?",
    [
      [
        "Yes, because no ligand could bind to the receptor.",
        "The toxin does not need the receptor.",
      ],
      [
        "Yes, because the G protein would leave the membrane.",
        "Blocking the receptor does not move the G protein.",
      ],
      ["No, because the toxin acts on a later step than the drug.", null],
      [
        "No, because the toxin destroys all of the cell’s cAMP.",
        "The toxin makes the amount of cAMP rise.",
      ],
    ],
    "A",
    "The G protein is already locked on. Blocking the step before it changes nothing after it. A useful drug would have to act on the G protein or on something later.",
    "Put the receptor and the G protein in order. The drug must act at or after the problem.",
  ),
]);
