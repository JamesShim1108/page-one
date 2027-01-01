import { bank as build, question, stimulus, table } from "../../../kit.js";

const light = stimulus(
  table(
    "Light absorbed by three samples",
    ["Sample", "Wavelength absorbed", "Region"],
    [
      ["1", "0.010 m", "Microwave"],
      ["2", "5.8 × 10⁻⁶ m", "Infrared"],
      ["3", "4.5 × 10⁻⁷ m", "Visible"],
    ],
  ),
);

export const bank = build("3.11", [
  question(
    "three-regions",
    4,
    "easy",
    "Which change in a molecule is caused by absorbing infrared light?",
    [
      ["Its bonds vibrate more.", null],
      ["It rotates faster.", "Microwaves cause this change."],
      ["An electron moves to a higher level.", "UV-visible light causes this change."],
      ["An electron is removed.", "This takes much more energy."],
    ],
    "C",
    "Infrared light has the right energy to change the way bonds vibrate.",
    "Match the size of the energy with the size of the change. Infrared is in the middle.",
  ),
  question(
    "three-regions",
    4,
    "easy",
    "Which region of the spectrum is associated with electrons moving between energy levels?",
    [
      ["Microwaves", "This region is associated with rotation."],
      ["Radio waves", "Radio waves have even less energy than microwaves."],
      ["Infrared", "This region is associated with vibration."],
      ["UV-visible", null],
    ],
    "C",
    "Electronic transitions need more energy than rotations and vibrations do.",
    "Of the choices, look for the one with the most energy.",
  ),
  question(
    "three-regions",
    4,
    "easy",
    "Which list is ordered from the lowest energy to the highest?",
    [
      [
        "Vibration, rotation, electronic transition",
        "Rotation takes less energy than vibration.",
      ],
      ["Rotation, vibration, electronic transition", null],
      [
        "Electronic transition, vibration, rotation",
        "This goes from the highest to the lowest.",
      ],
      [
        "Rotation, electronic transition, vibration",
        "Vibration takes less energy than an electronic transition.",
      ],
    ],
    "A",
    "Microwave, infrared, and UV-visible photons cause these changes, and their energies rise in that order.",
    "Put the regions in order first, and then match each one with its change.",
  ),
  question(
    "three-regions",
    3,
    "medium",
    "Based on the table, which of the following statements is correct?",
    [
      [
        "The molecules in sample 1 have electrons that change energy level.",
        "Microwaves cause rotation.",
      ],
      [
        "The bonds in sample 3 vibrate more after it absorbs the light.",
        "Visible light moves electrons between levels.",
      ],
      ["The photons absorbed by sample 3 have the most energy.", null],
      [
        "The photons absorbed by sample 1 have the shortest wavelength.",
        "0.010 m is the longest wavelength in the table.",
      ],
    ],
    "D",
    "Sample 3 absorbs the shortest wavelength, and photons with a shorter wavelength have more energy.",
    "Wavelength and energy go in opposite directions.",
    light,
  ),
  question(
    "using-spectra",
    2,
    "medium",
    "A chemist has two pure liquids and wants to know which one contains a C=O bond. Which type of spectroscopy is the best choice?",
    [
      ["Infrared spectroscopy", null],
      ["Microwave spectroscopy", "This gives information about rotation and shape."],
      [
        "Photoelectron spectroscopy",
        "This is used to find the energies of electrons in atoms.",
      ],
      [
        "Mass spectrometry of the elements",
        "This shows the masses of isotopes rather than the types of bonds.",
      ],
    ],
    "B",
    "A C=O bond absorbs its own range of infrared light, so the spectrum shows whether it is there.",
    "The question is about a type of bond, and bonds vibrate.",
  ),
  question(
    "using-spectra",
    2,
    "medium",
    "Which question is best answered with UV-visible spectroscopy?",
    [
      ["Which isotopes are in a sample of zinc?", "This needs a mass spectrum."],
      ["Does a molecule contain an O–H group?", "Infrared spectroscopy answers this."],
      ["How many moles of gas are in a tank?", "This needs P, V, and T."],
      ["How strong is a KMnO₄ solution?", null],
    ],
    "B",
    "A colored solution absorbs visible light, and the amount absorbed depends on the concentration.",
    "Look for color and for “how much.”",
  ),
  question(
    "three-regions",
    6,
    "hard",
    "Infrared light makes the bonds in a molecule vibrate more but does not move its electrons to a higher level. Why?",
    [
      [
        "Electrons do not absorb any type of light.",
        "Electrons absorb UV-visible light.",
      ],
      ["An infrared photon has less energy than the electronic gap.", null],
      [
        "Infrared photons have too much energy to be absorbed by electrons.",
        "Infrared photons have less energy than visible ones.",
      ],
      [
        "Electrons are not involved in chemical bonds.",
        "Bonds are made of shared electrons.",
      ],
    ],
    "C",
    "A photon is absorbed only if its energy matches the change. The gaps between electronic levels are larger.",
    "Compare the size of the photon’s energy with the size of the gap.",
  ),
  question(
    "using-spectra",
    6,
    "hard",
    "A colorless solution absorbs strongly at 260 nm. What can be concluded?",
    [
      ["It does not absorb any light.", "It absorbs ultraviolet light."],
      ["It absorbs visible light only.", "If it did, it would look colored."],
      ["It has electronic transitions in the ultraviolet region.", null],
      [
        "Its molecules rotate faster when light shines on them.",
        "Rotation is caused by microwaves.",
      ],
    ],
    "D",
    "Light of 260 nm is ultraviolet, which people cannot see. The solution takes it in and lets visible light through.",
    "Colorless means that no visible light is absorbed. Other light may be.",
  ),
]);
