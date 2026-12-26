import { image, lesson as build, order, section } from "../../../kit.js";

export const lesson = build("4.6", {
  summary:
    "Fifty voters, five districts, and three maps. The same people can elect three different governments.",
  minutes: 8,
  learningGoals: [
    "IMP-4.B Explain the nature and function of international and internal boundaries, including voting districts.",
  ],
  bigIdea: "Whoever draws the districts can shape the result before anyone votes.",
  context:
    "Not all important borders have guards. You cross the line between two voting districts without noticing it.",
  sections: [
    section(
      "districts",
      "Count, divide, draw",
      [
        order(
          "Every ten years",
          "Put the steps in order.",
          [
            "The census counts everyone in the country.",
            "The 435 seats in the House are divided among the states by population.",
            "Each state redraws its districts so that they have nearly equal populations.",
            "Voters elect one member from each district.",
          ],
          "The first division is called reapportionment. The drawing of lines is called redistricting.",
        ),
        "In most states, the state legislature draws the lines, so the party in power has a chance to draw them for itself. Some states give the job to a commission.",
        [
          "Two words that students mix up",
          "Reapportionment is about how many seats a state gets. Redistricting is about where the lines go inside the state.",
        ],
      ],
      "How many seats? Then, where are the lines?",
    ),
    section(
      "tricks",
      "Packing and cracking",
      [
        image(
          "districts",
          "Three copies of the same block of 50 voters, in 5 rows of 10. The upper 2 rows, 20 voters, are blue, and the lower 3 rows, 30 voters, are yellow. In map 1, every district has 4 blue and 6 yellow voters, and yellow wins all five. In map 2, each row is a district, and blue wins 2 and yellow wins 3. In map 3, the lines have odd shapes: two districts hold 1 blue and 9 yellow voters, and three hold 6 blue and 4 yellow, so blue wins 3.",
          "The same 50 voters, divided into five districts in three ways. Original drawing by Page One.",
          [
            "Which map cracks the blue voters, and which one packs the yellow voters?",
            "Map 1 cracks blue, with 4 in every district and a majority in none. Map 3 packs yellow. Eighteen of its 30 voters are used up in two districts, so blue wins the other three by 6 to 4.",
          ],
        ),
        "Yellow has 60 percent of the voters. In map 1, it wins every seat. In map 3, it wins only two of five. No one changed a vote or moved to another house.",
        "Drawing lines in this way is gerrymandering. Cracking spreads a group thinly over many districts. Packing crowds it into a few, where it wins by far more than it needs.",
      ],
      "Crack to win everywhere. Pack to give away a few.",
    ),
    section(
      "effects",
      "What follows",
      [
        "When a district is safe for one party, the winner has little reason to listen to the other side. The contest that matters is the primary, inside the party. Fewer close races can also mean that fewer people vote.",
        "The effects add up at a larger scale. A few lines in a few states can decide which party controls the House. Courts have thrown out some maps because they divided voters by race. In 2019, the U.S. Supreme Court said that federal courts could not judge maps that favor a party, so those fights now take place in the states.",
      ],
      "Local lines, national results.",
    ),
  ],
  terms: {
    "Voting district": "An area whose voters choose a representative together.",
    Reapportionment:
      "The division of the seats in the House of Representatives among the states after a census.",
    Redistricting:
      "The redrawing of the lines of voting districts, usually after a census.",
    Gerrymandering: "The drawing of voting districts to favor one party or group.",
    Cracking: "Spreading a group of voters over many districts so that they win in none.",
    Packing:
      "Crowding a group of voters into a few districts so that they have less influence in the others.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read a strange shape",
      body: "A map shows a district that is 100 miles long and, in places, only as wide as a highway. It joins neighborhoods of one party in three cities.",
      transferQuestion:
        "Which method is this, and what is its effect on the districts around it?",
      feedback:
        "It is packing. The district gathers one party’s voters into one place, where they win easily. The districts around it now have fewer of those voters, so the other party can win them more easily. The effect on the neighbors is the part that students forget.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
