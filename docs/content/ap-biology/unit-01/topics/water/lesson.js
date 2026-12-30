import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "How the polarity of water and hydrogen bonding give water the properties that support life.",
  minutes: 8,
  learningGoals: [
    "1.1.A Explain how the properties of water that result from its polarity and hydrogen bonding affect its biological function.",
  ],
  bigIdea:
    "Water is polar, so its molecules pull on one another. Almost everything useful about water comes from those pulls.",
  context:
    "This is the first topic of the course. The same weak pulls, called hydrogen bonds, come back in DNA, in proteins, and in cellulose.",
  sections: [
    section(
      "polarity",
      "A molecule with two ends.",
      [
        "In a water molecule, oxygen shares electrons with two hydrogens. These are covalent bonds, and they are strong. But the sharing is not even. Oxygen pulls the electrons closer, so it has a small negative charge (δ−), and each hydrogen has a small positive charge (δ+). Water is polar.",
        image(
          "water-bonds",
          "Three water molecules. Each has a large oxygen marked delta minus and two small hydrogens marked delta plus. Solid lines join the atoms inside a molecule. Dashed lines run from a hydrogen of one molecule to the oxygen of another.",
          "Solid lines are covalent bonds inside a molecule. Dashed lines are hydrogen bonds between molecules.",
          [
            "Which kind of bond breaks when water boils?",
            "The dashed ones. The molecules move apart, but each one is still H₂O, so the covalent bonds do not break.",
          ],
        ),
        "The δ+ hydrogen of one molecule is attracted to the δ− oxygen of another. That attraction is a hydrogen bond. Each one is weak, and each water molecule can have up to four of them.",
      ],
      "Covalent bonds are inside a water molecule. Hydrogen bonds are between molecules.",
    ),
    section(
      "sticking",
      "Water sticks.",
      [
        "Cohesion is water sticking to water. Adhesion is water sticking to something else that is polar, such as the walls of a plant’s tubes. Together they let a thin column of water climb from the roots of a tree to its leaves without breaking.",
        "Surface tension comes from cohesion. Molecules at the surface have no water above them, so they are pulled in and to the side. The surface acts like a thin skin that can hold a small insect.",
        sort(
          "Cohesion or adhesion?",
          "Ask what the water is sticking to.",
          ["Cohesion", "Adhesion"],
          [
            [
              "Water beads up into a round drop on wax.",
              0,
              "Water pulls on water. Wax is nonpolar, so water hardly sticks to it.",
            ],
            [
              "Water creeps up the side of a narrow glass tube.",
              1,
              "The water is sticking to the glass, which is polar.",
            ],
            [
              "A water strider stands on a pond.",
              0,
              "Surface tension comes from water pulling on water.",
            ],
            [
              "A wet leaf clings to a window.",
              1,
              "Water sticks to the leaf and to the glass.",
            ],
            [
              "A column of water in a stem is pulled up without breaking.",
              0,
              "Each molecule pulls the next one along.",
            ],
          ],
        ),
      ],
      "Cohesion: water to water. Adhesion: water to another surface.",
    ),
    section(
      "heat",
      "Water resists a change in temperature.",
      [
        "Heating water has to do two jobs: loosen hydrogen bonds and make the molecules move faster. Only the second one raises the temperature. So water takes in a lot of heat for a small change. This is its high specific heat.",
        table(
          "What each property does for living things",
          ["Property", "Because", "So"],
          [
            [
              "High specific heat",
              "Heat goes into loosening hydrogen bonds",
              "Bodies and lakes change temperature slowly",
            ],
            [
              "High heat of vaporization",
              "Many hydrogen bonds must break before a molecule escapes",
              "Sweat carries away a lot of heat",
            ],
            [
              "Cohesion and adhesion",
              "Hydrogen bonds pull molecules along",
              "Water rises through plants",
            ],
          ],
        ),
        [
          "How sweating works",
          "The fastest molecules leave first, and they take their energy with them. The water that stays behind is cooler, and it cools the skin.",
        ],
      ],
      "Hydrogen bonds take in heat, so water warms and evaporates slowly.",
    ),
  ],
  terms: {
    Polar: "Having a slightly positive end and a slightly negative end.",
    "Hydrogen bond":
      "A weak attraction between a δ+ hydrogen and a δ− atom, such as oxygen, in another molecule or in another part of a large one.",
    Cohesion: "Water molecules sticking to one another.",
    Adhesion: "Water molecules sticking to a different polar surface.",
    "Surface tension":
      "The resistance of a liquid’s surface to being broken, caused by cohesion.",
    "Specific heat":
      "The heat needed to raise the temperature of 1 gram of a substance by 1°C.",
    "Heat of vaporization": "The heat needed to turn 1 gram of a liquid into a gas.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Water shapes the cell",
      body: "Because water is polar, it pulls on polar molecules and leaves nonpolar ones crowded together. In Topic 1.5 and in Unit 2, this is what makes a membrane form by itself.",
      transferQuestion:
        "Predict what would happen to surface tension if water molecules were not polar.",
      feedback:
        "There would be no hydrogen bonds between them, so cohesion would be much weaker and surface tension would nearly disappear.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
