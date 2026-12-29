import { bank as build, question, stimulus, image } from "../../../kit.js";

const grid = stimulus(
  image(
    "districts-plain",
    "Three copies of the same block of 50 voters, in 5 rows of 10. The upper 2 rows, 20 voters, are blue, and the lower 3 rows, 30 voters, are yellow. In map 1, five blocks of two columns each cut across the rows, so every district has 4 blue and 6 yellow voters. In map 2, each row is a district. In map 3, the lines have odd shapes: two districts hold 1 blue and 9 yellow voters, and three hold 6 blue and 4 yellow.",
    "The same 50 voters, divided into five districts in three ways. Original drawing by Page One.",
  ),
);

export const bank = build("4.6", [
  question(
    "tricks",
    1,
    "easy",
    "What is gerrymandering?",
    [
      ["Counting the people in each state", "This is a census."],
      ["Drawing voting districts to favor one party or group", null],
      ["Dividing the seats in Congress among the states", "This is reapportionment."],
      [
        "Moving to another district in order to vote there",
        "People move for many reasons. This is not the term.",
      ],
    ],
    "A",
    "The word comes from Governor Elbridge Gerry, whose party drew a district in 1812 that people said looked like a salamander.",
    "Who draws the lines, and what do they want?",
  ),
  question(
    "districts",
    1,
    "easy",
    "What happens in reapportionment?",
    [
      ["The lines of districts are redrawn.", "This is redistricting, which follows."],
      [
        "Voters in every district choose new members of Congress.",
        "This is an election.",
      ],
      [
        "A state is divided into counties of nearly equal population.",
        "This is not related to seats in Congress.",
      ],
      ["Seats in the House are divided again among the states.", null],
    ],
    "B",
    "After each census, states that have grown faster may gain seats, and others may lose them.",
    "Is it about how many seats, or about where the lines go?",
  ),
  question(
    "tricks",
    1,
    "easy",
    "Mapmakers spread one party’s voters thinly over many districts, so that it wins in none. What is this called?",
    [
      ["Cracking", null],
      ["Reapportioning", "This divides seats among states."],
      ["Delimiting", "This is drawing a boundary on a map."],
      ["Packing", "This crowds them into a few districts."],
    ],
    "C",
    "A group that could win one district is cracked into pieces that are too small to win any.",
    "Are the voters being gathered or broken up?",
  ),
  question(
    "tricks",
    2,
    "medium",
    "In the drawing, blue has 20 of the 50 voters. In which map does blue win 3 of the 5 districts?",
    [
      ["Map 1", "Each district there has 4 blue voters of 10, so blue wins none."],
      ["Map 2", "Blue wins 2 districts there, its fair share."],
      ["Map 3", null],
      ["None of the maps", "Look at the map with the strangest shapes."],
    ],
    "A",
    "Yellow voters are packed into two districts, and blue wins the other three by 6 to 4.",
    "Count the districts in which blue has more than 5 of the 10 voters.",
    grid,
  ),
  question(
    "tricks",
    2,
    "medium",
    "What does the drawing show about elections?",
    [
      ["The larger group always wins the most districts.", "In one map, it does not."],
      ["The number of voters changes from map to map.", "Each map has the same 50."],
      [
        "Districts with odd shapes are against the law.",
        "The drawing says nothing about law.",
      ],
      ["Where the lines go can change who wins, with the same voters.", null],
    ],
    "C",
    "The three maps have the same people in the same places. Only the lines differ.",
    "What is the same in all three maps, and what is not?",
    grid,
  ),
  question(
    "districts",
    1,
    "medium",
    "Why are districts for the U.S. House redrawn every ten years?",
    [
      [
        "The two main parties ask for new maps after each election.",
        "Elections take place every two years.",
      ],
      ["A new census shows where people have moved.", null],
      ["The borders of the states change.", "They almost never do."],
      ["Members of the House serve for ten years.", "They serve for two."],
    ],
    "D",
    "Districts have to have nearly equal populations. When people move, the lines have to move too.",
    "What does the country count every ten years?",
  ),
  question(
    "effects",
    5,
    "hard",
    "At which scale does the drawing of districts for the U.S. House have its most direct effect?",
    [
      [
        "Only the local scale, since each district is local",
        "The results add up to control of the House.",
      ],
      ["Only the global scale", "The direct effect is within one country."],
      ["Both the local and the national scale", null],
      ["No scale, since only voters matter", "Lines affect how votes become seats."],
    ],
    "A",
    "It decides who represents each area, and all of the areas together decide which party controls the House.",
    "Whom does a district choose? What do all of the districts together decide?",
  ),
  question(
    "effects",
    1,
    "hard",
    "Which result of gerrymandering would most concern someone who wants every vote to count equally?",
    [
      ["In many districts, one party is almost sure to win.", null],
      [
        "Some rural districts are far larger in area than city districts.",
        "Rural districts are larger so that populations can be equal.",
      ],
      [
        "The census takes place every ten years.",
        "This is needed to keep populations equal.",
      ],
      [
        "Districts have names that are hard to remember.",
        "Names do not affect how much a vote counts.",
      ],
    ],
    "C",
    "When the result is certain, voters in the other party have little influence, and fewer people may bother to vote.",
    "In which kind of district would you feel that your vote did not matter?",
  ),
]);
