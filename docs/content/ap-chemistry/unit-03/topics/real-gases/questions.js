import { bank as build, question, stimulus, table } from "../../../kit.js";

const measured = stimulus(
  table(
    "Pressure of 1.00 mol of three gases in a 0.500 L container at 300 K (calculated with a real-gas equation)",
    ["Source", "Ideal gas law", "He", "N₂", "CO₂"],
    [["Pressure (atm)", "49.2", "51.5", "47.9", "39.5"]],
  ),
);

export const bank = build("3.6", [
  question(
    "most-ideal",
    4,
    "easy",
    "Under which conditions does a real gas behave most like an ideal gas?",
    [
      [
        "Low temperature and high pressure",
        "These conditions make attractions and particle volume matter most.",
      ],
      [
        "Low temperature and low pressure",
        "Slow particles are more affected by attractions.",
      ],
      [
        "High temperature and high pressure",
        "At high pressure, the volume of the particles matters.",
      ],
      ["High temperature and low pressure", null],
    ],
    "C",
    "Fast particles that are far apart are hardly affected by attractions or by their own volume.",
    "Both conditions matter. You want the particles to be fast and also far apart.",
  ),
  question(
    "two-reasons",
    4,
    "easy",
    "Which two ideas about an ideal gas are not true for a real gas?",
    [
      ["Particles do not attract each other, and they have no volume.", null],
      [
        "Particles move at random, and they collide with the walls.",
        "Real gases do both of these things.",
      ],
      [
        "Particles are always moving, and they have kinetic energy.",
        "Both of these are true for real gases.",
      ],
      [
        "Particles move faster when heated, and they cause pressure.",
        "Both of these are true for real gases.",
      ],
    ],
    "B",
    "Real particles do attract each other, and they do take up space.",
    "Identify the statements that simplify. Random motion is real.",
  ),
  question(
    "most-ideal",
    4,
    "easy",
    "Which gas is likely to be closest to ideal at 300 K and 1 atm?",
    [
      ["NH₃", "It has hydrogen bonding."],
      ["He", null],
      ["SO₂", "It is polar and has many electrons."],
      [
        "Cl₂",
        "It has 34 electrons, so its dispersion forces are much stronger than those of He.",
      ],
    ],
    "D",
    "Helium has only two electrons, so its atoms attract each other very weakly.",
    "Compare the strength of the attractions. Nonpolar is not enough if the molecule has many electrons.",
  ),
  question(
    "two-reasons",
    6,
    "medium",
    "A gas is cooled almost to the temperature at which it becomes a liquid. Its pressure is lower than PV = nRT predicts. Why?",
    [
      [
        "The particles have become smaller.",
        "Particles do not change size when they are cooled.",
      ],
      [
        "The particles take up most of the container.",
        "This would make the pressure higher than predicted.",
      ],
      ["Attractions weaken the collisions with the walls.", null],
      [
        "The gas law does not allow for changes in temperature.",
        "T is part of the equation, so ordinary cooling is included.",
      ],
    ],
    "B",
    "Slow particles are pulled back by their neighbors, so they hit the walls less often and less hard.",
    "Lower than predicted points to attractions. Higher points to particle volume.",
  ),
  question(
    "two-reasons",
    3,
    "medium",
    "Based on the table, which of the following statements best explains the result for CO₂?",
    [
      ["Its attractions are stronger than those of He and N₂.", null],
      [
        "Its molecules have less volume than those of He and N₂.",
        "CO₂ molecules are larger, which would raise the pressure.",
      ],
      [
        "Its molecules have more kinetic energy at 300 K.",
        "All gases at 300 K have the same average kinetic energy.",
      ],
      ["Its sample contains fewer moles of gas.", "Each sample is 1.00 mol."],
    ],
    "D",
    "CO₂ has 22 electrons, so it is more polarizable, and its measured pressure is the farthest below the ideal value.",
    "The amounts and the temperature are the same, so only the particles differ.",
    measured,
  ),
  question(
    "two-reasons",
    3,
    "medium",
    "Based on the table, why is the pressure of He a little higher than the ideal value?",
    [
      [
        "Its atoms attract each other strongly.",
        "Attractions would make the pressure lower.",
      ],
      [
        "Its atoms move faster than those of other gases.",
        "Speed is already included, because lighter atoms also hit less hard for their speed.",
      ],
      ["Its atoms react with the container.", "Helium does not react."],
      ["Its atoms take up space, and their attractions are very weak.", null],
    ],
    "B",
    "With almost no attraction, the volume of the atoms is the main difference from an ideal gas, and it raises the pressure.",
    "Higher than ideal means that particle volume matters more than attraction.",
    measured,
  ),
  question(
    "most-ideal",
    6,
    "hard",
    "At 400 K, a sample of water vapor is close to ideal at 0.1 atm but not at 2 atm. Which explanation is most accurate?",
    [
      [
        "At 2 atm, the average kinetic energy is lower.",
        "The temperature is the same, so the average kinetic energy is the same.",
      ],
      ["At 2 atm, attractions matter more.", null],
      [
        "At 0.1 atm, water molecules lose their polarity.",
        "Polarity does not depend on pressure.",
      ],
      ["At 0.1 atm, the molecules are larger.", "Molecules do not change size."],
    ],
    "A",
    "Attractions fade quickly with distance. At a lower pressure, the molecules are too far apart to attract each other much.",
    "Pressure changes the spacing. Only temperature changes the average energy.",
  ),
  question(
    "two-reasons",
    6,
    "hard",
    "At 0°C and 1,000 atm, the measured volume of a gas is greater than the volume from V = nRT/P. What is the best explanation?",
    [
      [
        "Attractions between the particles pull them together.",
        "This would make the volume smaller than predicted.",
      ],
      ["Some of the gas has escaped.", "Losing gas would make the volume smaller."],
      ["The particles take up much of the space.", null],
      [
        "At this pressure, the particles stop moving.",
        "Particles of a gas at 0°C move quickly.",
      ],
    ],
    "A",
    "The gas law treats particles as points. When they are packed closely, their own volume adds to the space that the gas needs.",
    "A measured volume that is too large is the sign of particle volume, just as a pressure that is too high is.",
  ),
]);
