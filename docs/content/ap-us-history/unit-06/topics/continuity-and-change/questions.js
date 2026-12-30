// Original practice questions for Topic 6.14.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("6.14", [
  mc(
    "q01",
    "change",
    "5.A",
    "Which of the following was the most significant change in American business between 1865 and 1898?",
    2,
    "Large corporations came to control whole industries",
    [
      [
        "Small workshops took over most of the nation’s industry",
        "The trend went in the other direction.",
      ],
      [
        "The federal government became the owner of the railroads",
        "Private companies owned them.",
      ],
      ["Tariffs on foreign goods were ended by Congress", "Tariffs remained high."],
    ],
    "Trusts and holding companies joined many firms into one.",
    "The “federal government” choice is plausible because the government did begin to regulate railroads, but it did not own them.",
    { r: "continuity" },
  ),
  mc(
    "q02",
    "continuity",
    "5.A",
    "Which of the following best shows continuity in the South from 1865 to 1898?",
    0,
    "Most Black farmers still worked land that belonged to white owners",
    [
      ["Birmingham grew into a center of iron and steel", "This is a change."],
      [
        "States passed new laws that required segregation on railroads and in schools",
        "The laws were new, though the attitudes were not.",
      ],
      ["Cotton mills opened in the Carolinas and Georgia", "This is a change."],
    ],
    "Sharecropping kept many families dependent on landowners through the entire period.",
    "The “segregation” choice is plausible because it reflects a lasting belief in white supremacy, but the laws themselves were a change.",
    { r: "continuity", kc: ["KC-6.1.II"] },
  ),
  mc(
    "q03",
    "writing-the-essay",
    "3.D",
    "A student argues that industrialization improved the lives of all workers. Which evidence would best modify this claim?",
    3,
    "Real wages rose, but many families still needed the pay of their children",
    [
      [
        "Real wages rose, and many families bought factory-made goods for the first time",
        "This only supports the claim.",
      ],
      [
        "The number of railroads grew in the 1880s",
        "This does not concern workers’ lives.",
      ],
      ["Andrew Carnegie was born in Scotland", "This is not relevant."],
    ],
    "It accepts part of the claim and shows its limits.",
    "The “new goods” choice is plausible because it is about living standards, but it supports the claim and does not modify it.",
  ),
  mc(
    "q04",
    "change",
    "5.A",
    "How did the sources of immigration change during the period?",
    1,
    "More immigrants came from southern and eastern Europe",
    [
      ["More immigrants came from northern and western Europe", "Their share fell."],
      ["Immigration from Europe ended by 1890", "It continued to grow."],
      [
        "Most immigrants came from China after 1882",
        "Congress had barred Chinese laborers.",
      ],
    ],
    "Italians, Poles, and Russian Jews constituted a growing share after 1880.",
    "The “northern and western” choice is plausible because these regions had sent most of the earlier immigrants.",
    { r: "continuity", kc: ["KC-6.2.I"] },
  ),
  mc(
    "q05",
    "continuity",
    "4.B",
    "The debate over tariffs and railroads in the 1880s was a continuity because Americans had long argued about",
    2,
    "how far the government should support business",
    [
      [
        "whether women should be allowed to serve in the Senate",
        "This was not the subject of the debate.",
      ],
      ["whether to rejoin the British Empire", "This was not a serious question."],
      ["how to divide the lands taken from Spain in 1898", "This came later."],
    ],
    "Hamilton and Jefferson, and then Clay and Jackson, had fought over the same question.",
    "The “lands from Spain” choice is plausible because it was also a debate about government power, but it came at the end of the period.",
    { kc: ["KC-6.3.II"] },
  ),
  mc(
    "q06",
    "writing-the-essay",
    "3.A",
    "Which of the following is the strongest thesis for an essay on the extent of change in the lives of American farmers from 1865 to 1898?",
    0,
    "Although machines raised their output, farmers lost control over prices and credit, so they became more dependent on distant markets.",
    [
      [
        "Farmers faced many changes and many continuities between 1865 and 1898, and some of them were important.",
        "It gives no position and no reason.",
      ],
      [
        "Farmers used steel plows, reapers, and threshers in this period.",
        "This is a list of facts.",
      ],
      [
        "Farmers are an important part of the history of every nation.",
        "It does not answer the question.",
      ],
    ],
    "It takes a position on the extent of change and gives a line of reasoning.",
    "The “many changes” choice is plausible because it uses the words of the prompt, but it could be said of any group in any period.",
    { kc: ["KC-6.1.III"] },
  ),
  mc(
    "q07",
    "change",
    "5.B",
    "Which of the following best explains why the role of the federal government in the economy began to change after 1880?",
    1,
    "Railroads and trusts had grown beyond the control of single states",
    [
      ["The states had been abolished by an amendment", "This did not happen."],
      [
        "Business leaders had asked Congress for strict rules on their own companies",
        "Most of them opposed regulation.",
      ],
      ["The number of large companies had fallen sharply", "It had grown."],
    ],
    "Companies that crossed state lines could be regulated only by Congress.",
    "The “business leaders” choice is plausible because a few railroad leaders did accept regulation, but the pressure came from farmers and shippers.",
    { r: "causation", kc: ["KC-6.3.II"] },
  ),
  mc(
    "q08",
    "continuity",
    "5.A",
    "The Black Codes of 1865 and the Jim Crow laws of the 1890s are best described as",
    3,
    "different laws with a similar purpose",
    [
      [
        "the same laws, kept in force without a break",
        "The Black Codes were ended during Reconstruction.",
      ],
      ["laws passed by Congress for the entire nation", "Southern states passed them."],
      ["laws that protected the rights of freed people", "Both limited those rights."],
    ],
    "Both were meant to keep white control over Black Southerners, though Reconstruction came in between.",
    "The “same laws” choice is plausible because the aim was alike, but Reconstruction broke the line between them.",
    { r: "continuity", kc: ["KC-6.2"] },
  ),
]);
