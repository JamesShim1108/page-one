// Original Page One lesson for CED Topic 6.2.
import { image, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.2", {
  summary:
    "Farmers on the Plains grew more wheat than ever, and many of them went broke. Machines, railroads, and prices explain why.",
  minutes: 10,
  goals: [
    "Explain how government policy, railroads, and minerals opened the West to settlement and trade.",
    "Explain how mechanization changed farm output and prices.",
    "Explain why farmers formed the Grange and the Farmers’ Alliances.",
  ],
  bigIdea:
    "The same railroads and machines that opened the West also tied farmers to distant markets that they could not control.",
  context:
    "This is one of the most missed topics in the unit. Practice explaining the farmers’ problem as a chain of causes, because “prices fell” is only one link.",
  sections: [
    section(
      "opening-the-west",
      "Who opened the West?",
      ["GEO", "PCE", "WXT"],
      [
        "The West is often described as a place of independent people. It was also a government project. Under the Homestead Act of 1862, a settler could claim 160 acres by living on the land for five years. The Pacific Railway Acts gave companies loans and more than 100 million acres in all for tracks. The first line across the continent was finished in Utah in 1869. Chinese workers laid most of the western half, and many Irish immigrants worked on the eastern half.",
        table(
          "What drew people west",
          ["Cause", "Example", "Effect"],
          [
            [
              "Railroads",
              "Lines across the continent after 1869",
              "Farms and mines could reach Eastern buyers",
            ],
            [
              "Minerals",
              "Silver in Nevada, gold in the Black Hills",
              "Boomtowns such as Virginia City and Deadwood",
            ],
            ["Cattle", "Drives from Texas to the railroad", "Towns such as Dodge City"],
            [
              "Policy",
              "The Homestead Act, land grants",
              "New farms, though speculators also gained",
            ],
          ],
        ),
        "Railroads made towns as well as serving them. A company decided where the track would run, and a town that was missed could disappear.",
      ],
      "Land laws, rail subsidies, and minerals built the West’s economy.",
    ),
    section(
      "machines-and-prices",
      "More wheat, less money",
      ["WXT", "GEO"],
      [
        "Steel plows cut the thick sod of the Plains. Mechanical reapers and threshers did in hours what had taken days. Barbed wire, sold from the 1870s, closed off farms and ended the open range.",
        table(
          "The price of success",
          ["Year", "Wheat harvested, in bushels", "Price per bushel"],
          [
            ["1870", "254 million", "$1.04"],
            ["1880", "502 million", "$0.95"],
            ["1890", "449 million", "$0.84"],
            ["1895", "542 million", "$0.51"],
          ],
        ),
        "Look at the last column. American farmers more than doubled their harvest, and so did farmers in Canada, Russia, and Argentina. With so much wheat for sale, the price fell by half. The figures are from the Census Bureau’s Historical Statistics.",
        [
          "Why grow more when prices fall?",
          "Most farmers had borrowed money for land and machines. A debt of $500 stayed at $500 when the price of wheat fell. A farmer who earned less for each bushel had to sell more bushels to pay it, and this pushed the price down again.",
        ],
      ],
      "Machines raised output, output lowered prices, and debts stayed the same.",
    ),
    section(
      "farmers-organize",
      "Farmers join together",
      ["WXT", "PCE"],
      [
        image(
          "gift-for-the-grangers",
          "A color print from 1873. A farmer with his foot on a spade stands in the center. Around him are scenes of a harvest, a Grange meeting, a family at home, and women who stand for faith, hope, and charity.",
          "“Gift for the Grangers,” a print sold to members in 1873.",
          [
            "Where does the artist place the farmer, and what does this say about how Grange members saw themselves?",
            "He is the largest figure, in the center, and everything else depends on him. Members saw the farmer as the base of American life.",
          ],
        ),
        "In many places only one railroad served a town. It could charge a small farmer more to ship wheat 100 miles than it charged a large firm to ship it 500. Companies that stored grain or sold machines had the same kind of power.",
        sort(
          "Problem or response?",
          "Sort each item.",
          ["Problem for farmers", "Farmers’ response"],
          [
            [
              "A railroad charges more for a short trip than for a long one.",
              0,
              "Railroads had little competition in small towns.",
            ],
            [
              "The Grange opens stores and grain elevators owned by members.",
              1,
              "Cooperatives cut out the middleman.",
            ],
            [
              "States pass “Granger laws” that limit freight rates.",
              1,
              "Farmers used their votes in state governments.",
            ],
            [
              "Banks charge high interest on loans for machinery.",
              0,
              "Credit was scarce and expensive in the West and the South.",
            ],
            [
              "The Farmers’ Alliances spread across the South and the Plains.",
              1,
              "They were larger and more political than the Grange.",
            ],
          ],
        ),
        "The Grange began in 1867 as a social club and soon moved into business and politics. The Alliances followed in the 1880s. Black farmers, who were shut out of the Southern Alliance, formed the Colored Farmers’ National Alliance. These groups led to the Populist Party (Topic 6.13).",
      ],
      "Cooperatives, state laws, and Alliances were answers to railroads and middlemen.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Bridge to Topic 6.13",
      title: "From a club to a party",
      body: "The Supreme Court upheld Granger laws in Munn v. Illinois (1877). Nine years later, in the Wabash case, it ruled that a state could not set rates on traffic that crossed state lines.",
      transferQuestion:
        "How would the Wabash decision change where farmers looked for help?",
      feedback:
        "Most railroads crossed state lines, so state laws could no longer do much. Farmers turned to the national government. Congress created the Interstate Commerce Commission in 1887, and the farmers’ movement went on to form a national party.",
      links: [
        { topicId: "apush-6-13", sectionId: "populists", label: "Go to the Populists" },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "historical-statistics"],
});
