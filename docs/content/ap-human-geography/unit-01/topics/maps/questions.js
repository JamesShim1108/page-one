import { bank as build, question } from "../../../kit.js";

export const bank = build("1.1", [
  question(
    "two-types",
    3,
    "easy",
    "A map shades each state by the percent of adults who finished college. What kind of map is it?",
    [
      ["Dot distribution map", "There are no dots that stand for a number."],
      ["Choropleth map", null],
      ["Isoline map", "There are no lines that join equal values."],
      ["Reference map", "It shows the pattern of a topic and not only locations."],
    ],
    "D",
    "A choropleth map shades areas by their values.",
    "Look at how the data are drawn: shading, dots, lines, or size.",
  ),
  question(
    "projections",
    3,
    "easy",
    "What do all flat maps of the world have in common?",
    [
      ["They distort at least one property of the globe.", null],
      [
        "They show every country at its true size and shape.",
        "Only equal-area maps do this.",
      ],
      ["They place Europe at the center.", "Many do, but any place can be the center."],
      ["They use the same projection.", "There are hundreds of projections."],
    ],
    "B",
    "A round surface cannot be made flat without changing shape, area, distance, or direction.",
    "Think of flattening the peel of an orange.",
  ),
  question(
    "patterns-and-scale",
    3,
    "easy",
    "Houses in a valley are built one after another along a river. Which pattern is this?",
    [
      ["Clustered", "The houses are strung out and not grouped in one place."],
      ["Dispersed", "They are not scattered over the whole valley."],
      ["Random", "The river gives them a clear order."],
      ["Linear", null],
    ],
    "A",
    "The houses follow a line.",
    "Picture the dots on a map, and name the shape that they make.",
  ),
  question(
    "projections",
    3,
    "medium",
    "On a Mercator map, Greenland looks about as large as Africa. Africa is actually about 14 times as large. What explains this distortion?",
    [
      [
        "The map was drawn before explorers from Europe had measured Africa.",
        "Modern Mercator maps show the same thing.",
      ],
      [
        "The map shrinks land in the Southern Hemisphere.",
        "Distortion depends on the distance from the equator, in both directions.",
      ],
      ["The projection enlarges places that are far from the equator.", null],
      [
        "The map scale is the same for every place on the map.",
        "If the scale were the same everywhere, the sizes would be right.",
      ],
    ],
    "B",
    "Mercator keeps shapes and directions, and the cost is area near the poles.",
    "Compare how far each place is from the equator.",
  ),
  question(
    "patterns-and-scale",
    3,
    "medium",
    "Which map has the largest scale?",
    [
      ["A map of the world", "This has the smallest scale of the four."],
      ["A map of a school campus", null],
      ["A map of South America", "A continent is a large area with little detail."],
      [
        "A map of Texas",
        "This shows more detail than a continent, but less than a campus.",
      ],
    ],
    "A",
    "A large-scale map shows a small area in great detail.",
    "Large scale means zoomed in.",
  ),
  question(
    "two-types",
    3,
    "medium",
    "A health worker wants to see exactly where cases of a disease are grouped within a city. Which map would help the most?",
    [
      [
        "A choropleth map of cases, with one color for each state",
        "This hides everything that happens inside the state.",
      ],
      [
        "A cartogram of the world by population",
        "This does not show the disease or the city.",
      ],
      ["A reference map of the city’s streets", "This shows streets but no cases."],
      ["A dot distribution map with one dot for each case", null],
    ],
    "C",
    "Dots show where the clusters are, down to the block.",
    "Match the map to the question and to the size of the area.",
  ),
  question(
    "two-types",
    3,
    "hard",
    "A choropleth map shows the total number of farms in each county. A large county is dark, and a small one is light. Why might this map mislead?",
    [
      ["A large county may have more farms only because it has more land.", null],
      [
        "A choropleth map cannot show data about counties.",
        "It can, and counties are often used.",
      ],
      [
        "The dark color means that the county has fewer farms.",
        "Darker shading usually shows larger values.",
      ],
      ["The number of farms cannot be counted accurately.", "Nothing suggests this."],
    ],
    "B",
    "Shading works best for rates, such as farms per square mile, because areas differ in size.",
    "Ask if the value would be large simply because the area is large.",
  ),
  question(
    "patterns-and-scale",
    2,
    "hard",
    "Two towns are 30 miles from a city. Town A is on a train line that takes 25 minutes. The road to town B takes 90 minutes. Which statement is correct?",
    [
      [
        "The towns have different absolute distances but the same relative distance.",
        "This reverses the two.",
      ],
      [
        "The towns have the same absolute distance and the same relative distance.",
        "The travel times differ.",
      ],
      [
        "The towns have the same absolute distance but different relative distances.",
        null,
      ],
      [
        "The towns cannot be compared, because one has a train.",
        "Travel time compares them well.",
      ],
    ],
    "A",
    "Both are 30 miles away. In travel time, A is much closer.",
    "Miles are absolute. Minutes are relative.",
  ),
]);
