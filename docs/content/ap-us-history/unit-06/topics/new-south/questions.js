// Original practice questions for Topic 6.4. t-numbered items belong to the Unit 6
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = {
  stim: [excerpts.washingtonAtlanta, excerpts.wellsHorrors],
  kc: ["KC-6.3.II.C"],
};

export const bank = topicBank("6.4", [
  mc(
    "q01",
    "promise-and-reality",
    "1.A",
    "Supporters of a “New South” wanted the region to",
    1,
    "build industry and depend less on cotton",
    [
      [
        "return to the plantation system with slave labor",
        "They said that the old South was dead.",
      ],
      ["leave the Union for a second time", "They wanted peace with the North."],
      [
        "give land to the families who worked it",
        "They did not propose to divide the land.",
      ],
    ],
    "Leaders such as Henry Grady asked for mills, railroads, and Northern investment.",
    "The “give land” choice is plausible because Grady spoke of small farms, but he did not call for land to be redistributed.",
  ),
  mc(
    "q02",
    "promise-and-reality",
    "5.B",
    "Which of the following was the greatest continuity in the Southern economy from 1865 to 1898?",
    2,
    "Most farm families worked land that they did not own",
    [
      [
        "Most workers earned their living in cotton mills and furnaces",
        "Mills employed only a small share of workers.",
      ],
      [
        "Most railroads were owned by Southern families",
        "Many were owned by Northern companies.",
      ],
      ["Most planters grew wheat in place of cotton", "Cotton remained the main crop."],
    ],
    "Sharecropping and tenant farming lasted through the period.",
    "The “mills” choice is plausible because cotton mills did spread, but farming still employed most people.",
    { r: "continuity" },
  ),
  mc(
    "q03",
    "jim-crow",
    "1.B",
    "In Plessy v. Ferguson (1896), the Supreme Court ruled that",
    0,
    "states could require separate facilities if they were equal",
    [
      [
        "states could not separate people by race on railroads",
        "This was the view of Harlan’s dissent.",
      ],
      [
        "Congress could not end slavery in the territories",
        "This was Dred Scott, in 1857.",
      ],
      ["poll taxes violated the Fifteenth Amendment", "The case was not about voting."],
    ],
    "The decision gave legal support to segregation for more than half a century.",
    "The “could not separate” choice is plausible because it was argued in the case, but only one justice agreed with it.",
    { kc: ["KC-6.3.II.C"] },
  ),
  mc(
    "q04",
    "jim-crow",
    "1.B",
    "Why did Southern voting laws of the 1890s use literacy tests and poll taxes and not mention race?",
    3,
    "The Fifteenth Amendment barred states from denying the vote by race",
    [
      [
        "The Fifteenth Amendment applied only to elections in the North",
        "It applies to all states.",
      ],
      [
        "The laws were meant to keep women from voting",
        "Women could not vote in these states in any case.",
      ],
      [
        "The laws were written by members of the Republican Party",
        "Democrats controlled Southern legislatures.",
      ],
    ],
    "The rules sounded neutral, but officials applied them to keep Black men from the polls.",
    "The “only in the North” choice is plausible because it names the right amendment, but the amendment covers every state.",
    { kc: ["KC-6.3.II.C"] },
  ),
  mc(
    "q05",
    "responses",
    "1.A",
    "Ida B. Wells is best known for her work to",
    1,
    "expose and stop lynching",
    [
      [
        "open schools that taught farming and trades",
        "This was Booker T. Washington’s work at Tuskegee.",
      ],
      [
        "defend railroads that separated passengers by race",
        "She sued a railroad over segregation.",
      ],
      [
        "bring Northern investment to Memphis",
        "She urged people to leave Memphis after a lynching.",
      ],
    ],
    "As a journalist, she investigated lynchings and published what she found.",
    "The “schools” choice is plausible because it was also a response to life in the South, but it belongs to Washington.",
    { kc: ["KC-6.3.II.C"] },
  ),
  mc(
    "q06",
    "promise-and-reality",
    "5.B",
    "The crop-lien system kept many farmers poor because it",
    0,
    "tied them to cotton and to high-cost credit",
    [
      [
        "required them to sell their land to a railroad",
        "Most of them had no land to sell.",
      ],
      [
        "paid them in shares of a cotton mill",
        "They received credit against the next crop.",
      ],
      [
        "took away their right to vote in state elections",
        "This was done by voting laws.",
      ],
    ],
    "A merchant lent supplies against the next harvest, charged high prices, and wanted a crop that was easy to sell.",
    "The “voting” choice is plausible because many of the same farmers lost the vote, but the lien system was about credit.",
    { r: "causation", near: 3 },
  ),
  mc(
    "q07",
    "jim-crow",
    "4.A",
    "The spread of Jim Crow laws in the 1880s and 1890s is best understood in the context of",
    2,
    "the end of federal protection after 1877",
    [
      [
        "the arrival of the army in the South in 1890",
        "Troops had left the South in 1877.",
      ],
      [
        "the success of Black candidates in most Southern states after 1880",
        "Their numbers fell sharply.",
      ],
      [
        "a decision by the Supreme Court to overturn the Fourteenth Amendment",
        "The Court cannot overturn an amendment.",
      ],
    ],
    "With federal troops gone and courts unwilling to act, states were free to pass such laws.",
    "The “Supreme Court” choice is plausible because the Court did weaken the amendment, but it remained in the Constitution.",
    { kc: ["KC-6.3.II.C"] },
  ),
  mc(
    "q08",
    "promise-and-reality",
    "3.B",
    "Which evidence would best challenge the claim that the South had become industrial by 1900?",
    3,
    "Most Southern workers were still employed in agriculture",
    [
      [
        "Birmingham had become a center of iron and steel",
        "One industrial city would support the claim.",
      ],
      ["Cotton mills had opened in the Carolinas", "This supports the claim."],
      [
        "Henry Grady had spoken to a group of business leaders in New York",
        "A speech does not show what the economy was like.",
      ],
    ],
    "A few industrial cities did not change how most people earned a living.",
    "The “Grady” choice is plausible because it is about the New South, but it shows only a hope.",
  ),
  mc(
    "t01",
    "responses",
    "3.C",
    "Which of the following best describes a difference between the two authors?",
    1,
    "Washington urges cooperation with white Southerners, while Wells expects no fairness from them without pressure",
    [
      [
        "Washington urges Black Southerners to leave the region, while Wells urges them all to stay",
        "Washington urges them to stay.",
      ],
      [
        "Washington calls for armed self-defense, while Wells calls for patience and hard work",
        "Wells is the one who wrote in favor of self-defense.",
      ],
      [
        "Washington writes about lynching, while Wells writes only about farming and schools",
        "Wells writes about violence.",
      ],
    ],
    "Washington speaks of friendly relations. Wells writes that giving up rights for peace “did not remove the trouble.”",
    "The “armed self-defense” choice is plausible because the two do differ on how to respond, but it gives each view to the wrong author.",
    { ...T, r: undefined },
  ),
  mc(
    "t02",
    "responses",
    "2.C",
    "Washington’s audience at the Atlanta Exposition included many white business leaders. This fact is most important because it helps to explain why he",
    2,
    "avoided a direct demand for political rights",
    [
      [
        "described the violence of the period in detail",
        "He does not mention violence in the excerpt.",
      ],
      [
        "criticized the South as a place to do business",
        "He praises the chances that it offers in business.",
      ],
      [
        "advised Black Southerners to move to Northern cities",
        "He advises them to stay.",
      ],
    ],
    "He wanted white support for schools and jobs, and a demand for the vote would have put it at risk.",
    "The “do business” choice is plausible because he speaks about business, but he praises the South on that point.",
    T,
  ),
  mc(
    "t03",
    "jim-crow",
    "4.B",
    "Both excerpts were written in the context of",
    0,
    "the loss of rights that African Americans had gained in Reconstruction",
    [
      [
        "the success of federal efforts to protect the rights of Black voters after 1877",
        "Those efforts had mostly ended.",
      ],
      [
        "the first arrival of enslaved Africans in the British colonies",
        "This was more than two centuries earlier.",
      ],
      [
        "the migration of most Black Southerners to the North by 1890",
        "About nine in ten still lived in the South.",
      ],
    ],
    "In the 1890s, segregation, voting laws, and lynching all increased.",
    "The “federal efforts” choice is plausible because it is about the same issue, but the government had stopped protecting Black voters.",
    T,
  ),
  // Asked only by the shrinking book, and not by any quiz.
  {
    id: "b1",
    s: "responses",
    sub: "1.B",
    lo: "C",
    kc: ["KC-6.3.II.C"],
    q: "In his speech in Atlanta in 1895, Booker T. Washington advised African Americans to",
    right: "gain skills and property first and not demand political rights at once",
    at: 2,
    wrong: [
      [
        "accept the theory that some races are superior to others",
        "He did not accept this theory. He argued that economic progress would lead to respect.",
      ],
      [
        "demand the vote at once through lawsuits and public protest",
        "This is closer to the position that W. E. B. Du Bois took later. Washington paid for lawsuits only in private.",
      ],
      [
        "leave the South and settle in the cities of the North",
        "He urged African Americans to stay and build their lives in the South.",
      ],
    ],
    why: "White leaders praised the speech because it did not call for the vote or an end to segregation.",
    d: "The choice about demanding the vote reverses his public advice, although he supported some lawsuits in secret.",
    near: 1,
  },
]);
