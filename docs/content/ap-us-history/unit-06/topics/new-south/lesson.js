// Original Page One lesson for CED Topic 6.4.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.4", {
  summary:
    "Boosters promised a South of factories and progress. Most Southerners still picked cotton on someone else’s land, and Jim Crow became law.",
  minutes: 10,
  goals: [
    "Explain what the “New South” was supposed to be, and how far it went.",
    "Explain how segregation and voting laws undid the gains of Reconstruction.",
    "Compare the ways in which African American leaders responded.",
  ],
  bigIdea:
    "The South changed at the edges and stayed much the same at the center. A few cities got mills and furnaces, but sharecropping lasted, and white supremacy was written into law.",
  context:
    "The name is a trap. When a question asks about change and continuity in the South, the best answers give both, and the continuity is usually the larger part.",
  sections: [
    section(
      "promise-and-reality",
      "The promise and the reality",
      ["WXT", "GEO"],
      [
        "In 1886, Henry Grady, an Atlanta newspaper editor, told an audience in New York that the old South “rested everything on slavery and agriculture.” The new one, he said, would have industry, small farms, and peace with the North. He wanted Northern investors to believe him.",
        table(
          "How new was it?",
          ["What changed", "What did not"],
          [
            ["Birmingham, Alabama, made iron and steel", "Most Southerners still farmed"],
            [
              "Cotton mills moved into the Carolinas and Georgia",
              "Mill jobs went mostly to white families, at low pay",
            ],
            [
              "Tobacco companies, such as James Duke’s, grew rich",
              "Northern firms owned many railroads and mills",
            ],
            [
              "Railroads joined Southern cities",
              "Sharecropping and tenant farming spread",
            ],
          ],
        ),
        "In 1900, the South was still the poorest region. Under the crop-lien system, a family borrowed against its next harvest, and the lender usually insisted on cotton. As the price of cotton fell, debts grew. Both Black and white farmers were caught.",
      ],
      "Some industry arrived, but sharecropped cotton remained the center of the economy.",
    ),
    section(
      "jim-crow",
      "Jim Crow becomes law",
      ["SOC", "PCE"],
      [
        "Segregation had begun as custom. In the 1880s and 1890s, states made it law. In Louisiana, a group of Black and mixed-race citizens planned a test case. Homer Plessy sat in a railroad car for whites and was arrested. In Plessy v. Ferguson (1896), the Supreme Court ruled that “separate but equal” facilities did not violate the Fourteenth Amendment. Only Justice John Marshall Harlan dissented.",
        table(
          "Ways to keep Black men from voting",
          ["Method", "How it worked"],
          [
            ["Poll tax", "A fee that poor voters could not pay"],
            ["Literacy test", "An official decided who had read well enough"],
            [
              "Grandfather clause",
              "Excused men whose grandfathers could vote before 1867, so it protected white voters",
            ],
            [
              "Violence",
              "Lynching, and attacks such as the overthrow of the elected government in Wilmington, North Carolina, in 1898",
            ],
          ],
        ),
        [
          "Look for what is not said",
          "None of these laws mentioned race, because the Fifteenth Amendment would have forbidden it. The exam may ask how a law that sounds neutral had an unequal effect.",
        ],
      ],
      "Plessy allowed segregation, and voting rules and violence ended Black political power in the South.",
    ),
    section(
      "responses",
      "Three answers to Jim Crow",
      ["SOC", "NAT"],
      [
        sort(
          "Who would say it?",
          "Match each idea with a leader.",
          ["Booker T. Washington", "Ida B. Wells", "Justice Harlan"],
          [
            [
              "Learn a trade and build wealth first, and equal rights will follow.",
              0,
              "He made this case in Atlanta in 1895.",
            ],
            [
              "Lynching is used to punish Black people who succeed, and the press must expose it.",
              1,
              "She gathered the facts of hundreds of cases.",
            ],
            [
              "The Constitution does not allow the law to sort citizens by race.",
              2,
              "This was his dissent in Plessy.",
            ],
            [
              "Black Southerners should refuse to spend money where they are not safe.",
              1,
              "She urged people to boycott and to leave Memphis.",
            ],
            [
              "“Cast down your bucket where you are.”",
              0,
              "He advised Black Southerners to stay and to work with their white neighbors.",
            ],
          ],
        ),
        "Washington’s speech is often called the Atlanta Compromise. White leaders praised it because it did not demand the vote or an end to segregation. In private, he paid for lawsuits against both. W. E. B. Du Bois criticized him in 1903, and that debate belongs to Period 7.",
        "All of them faced “scientific racism,” false theories that claimed to rank races by nature. Schools, newspapers, and courts repeated these theories as if they were facts.",
      ],
      "Leaders agreed on the goal of equality and disagreed about how to reach it.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Why say it there?",
      body: "Grady gave his speech to the New England Society in New York. Its guests included bankers, ministers, and General Sherman, who had burned much of Atlanta.",
      transferQuestion:
        "How should the audience affect the way you use Grady’s speech as evidence?",
      feedback:
        "He wanted Northern money and good will, so he had a reason to describe the South as peaceful and modern. The speech is good evidence of what Southern leaders hoped for and wanted others to believe. It is weak evidence of how most Southerners lived.",
      links: [
        {
          topicId: "apush-5-11",
          sectionId: "land-and-sharecropping",
          label: "Review land and sharecropping",
        },
      ],
    },
  ],
  sourceIds: [
    "fiveable-apush-unit-6",
    "grady-1886",
    "washington-1901",
    "wells-1892",
    "plessy-1896",
  ],
});
