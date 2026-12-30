import { bank as build, question } from "../../../kit.js";

export const bank = build("1.7", [
  question(
    "three-kinds",
    1,
    "easy",
    "The area from which people travel to work in a city is which type of region?",
    [
      ["Formal", "The places may have nothing in common except their link to the city."],
      ["Perceptual", "It depends on real trips rather than on opinion."],
      ["Functional", null],
      ["Climatic", "Climate is unrelated to it."],
    ],
    "A",
    "The city is the node, and daily trips tie the area to it.",
    "Identify a center and movement.",
  ),
  question(
    "three-kinds",
    1,
    "easy",
    "Which is a formal region?",
    [
      ["An area where most farmers grow corn", null],
      ["The area that a large airport serves", "This is organized around a center."],
      ["“The Wild West”", "This exists in people’s minds."],
      ["The delivery zone of a bakery", "This is organized around a center."],
    ],
    "D",
    "The area shares a trait that can be measured.",
    "Ask if you could check the trait at every spot inside.",
  ),
  question(
    "three-kinds",
    1,
    "easy",
    "Why is “the Midwest” often called a perceptual region?",
    [
      ["It has its own government with a capital city and laws.", "It has neither."],
      ["It is organized around one airport.", "It has no single center."],
      ["Every person who lives there does the same type of job.", "This is not true."],
      ["People disagree about which places belong to it.", null],
    ],
    "B",
    "Its edges depend on how people think of it.",
    "If the answer changes with the person you ask, it is perceptual.",
  ),
  question(
    "borders",
    1,
    "medium",
    "On the border between two countries, many people speak both languages and shop on both sides. What does this demonstrate about regions?",
    [
      [
        "Regions cannot be shown on maps, because they have no edges.",
        "They can, though maps make the edges look sharper than they are.",
      ],
      ["The edges of regions are often zones where traits mix.", null],
      [
        "Regions exist only inside the borders of one country.",
        "Many regions cross borders.",
      ],
      ["A region always has one language.", "The example shows two."],
    ],
    "A",
    "The language regions blend into each other near the border.",
    "Compare the sharp line on the map with life on the ground.",
  ),
  question(
    "three-kinds",
    1,
    "medium",
    "A map shades the entire area where one radio station can be heard. Every spot has the same color. A student calls it a formal region. What is the best correction?",
    [
      [
        "It is formal, because the color is the same everywhere.",
        "The way it is drawn does not decide the kind.",
      ],
      [
        "It is perceptual, because people who live there enjoy the same music.",
        "The area depends on the signal rather than on feelings.",
      ],
      ["It is functional, because the station is a center that links the area.", null],
      [
        "It is not a region, because it has no government of its own.",
        "Regions do not need a government.",
      ],
    ],
    "A",
    "Take away the station, and nothing holds the area together.",
    "Determine what would happen if you removed the center.",
  ),
  question(
    "borders",
    1,
    "medium",
    "Which of the following statements best shows that regions can overlap?",
    [
      [
        "A town is in the state of Texas, in a wheat belt, and in Amarillo’s television market.",
        null,
      ],
      [
        "A town is in the state of Texas and is not in Oklahoma.",
        "This shows a border rather than an overlap.",
      ],
      [
        "A town has moved from one state to another after a border was changed by law.",
        "This is a change rather than an overlap.",
      ],
      [
        "A town has a name that is used in other states.",
        "A shared name is not a region.",
      ],
    ],
    "B",
    "The town belongs to three regions at once: two formal and one functional.",
    "Count how many regions include the same place.",
  ),
  question(
    "why-regions",
    5,
    "hard",
    "Which of the following statements is the best criticism of the phrase “African culture”?",
    [
      [
        "Africa is a continent, so it is not a region of any kind.",
        "A continent can be treated as a region.",
      ],
      ["Africa’s regions cannot be studied by geographers.", "They are studied often."],
      [
        "Africa has only one culture, so the word “African” is not needed here.",
        "It has a great many.",
      ],
      ["Africa has thousands of cultures, and the large region hides them.", null],
    ],
    "A",
    "A region that is so large hides more variation than it shows.",
    "Determine what differences disappear at this scale.",
  ),
  question(
    "why-regions",
    1,
    "hard",
    "A geographer wants to define “the Bible Belt” as a formal region. What should she do?",
    [
      ["Ask people where they think that it is", "This would give a perceptual region."],
      ["Map the counties where weekly church attendance is above a certain rate", null],
      [
        "Find the city with the most churches, and draw a circle around it",
        "A center with a circle suggests a functional region.",
      ],
      [
        "Use the borders of the Southern states",
        "This is formal, but it is based on state lines rather than on religion.",
      ],
    ],
    "A",
    "A formal region needs a trait that can be measured in every place.",
    "Choose data that match the idea and can be checked.",
  ),
]);
