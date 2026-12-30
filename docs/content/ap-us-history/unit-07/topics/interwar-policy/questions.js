// Original practice questions for Topic 7.11. t-numbered items belong to the Unit 7
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.quarantineSpeech };

export const bank = topicBank("7.11", [
  mc(
    "q01",
    "alone-but-active",
    "1.B",
    "Which of the following best describes American foreign policy in the 1920s?",
    0,
    "Active in trade, loans, and treaties, but without lasting alliances",
    [
      [
        "Closed to all contact with other nations",
        "The nation signed treaties and made loans.",
      ],
      [
        "Led by the United States through its seat in the League of Nations",
        "The nation never joined.",
      ],
      [
        "Aimed at winning new colonies in Africa and in the Middle East",
        "It did not seek these.",
      ],
    ],
    "The CED calls this approach “unilateral”: the nation acted when it chose to, and on its own terms.",
    "The “closed” choice is plausible because the period is often called isolationist, but the nation was busy abroad.",
  ),
  mc(
    "q02",
    "alone-but-active",
    "1.A",
    "In the Kellogg-Briand Pact of 1928, nations promised to",
    2,
    "give up war as a tool of policy",
    [
      ["defend one another if attacked", "The pact had no such promise."],
      [
        "limit the number of their battleships",
        "This was the Washington Naval Conference.",
      ],
      [
        "pay for the damage that had been done to France and Belgium in the World War",
        "This was part of the Treaty of Versailles.",
      ],
    ],
    "It had no way to punish a nation that broke its word.",
    "The “battleships” choice is plausible because it is also a treaty for peace, but it dates from 1922.",
  ),
  mc(
    "q03",
    "staying-out",
    "1.A",
    "The Neutrality Acts of the 1930s were meant to",
    3,
    "keep the nation from being drawn into another war",
    [
      ["prepare the army for a war against Japan", "They were meant to avoid war."],
      [
        "help Britain and France by selling them arms at any time",
        "They banned such sales at first.",
      ],
      ["end trade with every nation in Latin America", "They dealt with nations at war."],
    ],
    "Congress wanted to avoid the loans, arms sales, and travel that it blamed for the war in 1917.",
    "The “Britain” choice is plausible because later changes did let the Allies buy arms, but the first acts did not.",
    { kc: ["KC-7.3.II.E"] },
  ),
  mc(
    "q04",
    "staying-out",
    "5.B",
    "Which of the following best explains why so many Americans opposed taking action against Germany in the 1930s?",
    1,
    "They thought that the First World War had been a costly mistake",
    [
      ["They wanted Germany to defeat Britain", "Few Americans did."],
      ["They did not know that Hitler had taken power", "This was widely reported."],
      [
        "They thought that the United States had promised in 1919 to stay out of Europe forever",
        "There was no such promise.",
      ],
    ],
    "A Senate investigation blamed bankers and arms makers for the war, and many readers agreed.",
    "The “promise” choice is plausible because the Senate had refused the League in 1919, but that was not a promise to stay out.",
    { r: "causation", kc: ["KC-7.3.II.E"] },
  ),
  mc(
    "q05",
    "road-to-war",
    "1.B",
    "The Lend-Lease Act of March 1941 showed that the United States",
    0,
    "was helping the Allies while still officially at peace",
    [
      ["had decided to stay strictly neutral", "The act took a side."],
      ["had already declared war on Germany and Japan", "This came in December."],
      [
        "wanted Britain to pay in gold for each shipment of arms before it left port",
        "The act ended this rule.",
      ],
    ],
    "Roosevelt compared it to lending a garden hose to a neighbor whose house is on fire.",
    "The “pay” choice is plausible because “cash and carry” had been the rule, but Britain was running out of money.",
    { kc: ["KC-7.3.II.E"] },
  ),
  mc(
    "q06",
    "road-to-war",
    "5.B",
    "Which American action most angered Japan in the summer of 1941?",
    3,
    "The end of oil sales to Japan",
    [
      ["The purchase of the Philippines", "This occurred in 1898."],
      ["The passage of the Neutrality Act of 1935", "This was six years earlier."],
      [
        "The sale of fifty old destroyers to Britain in return for the use of bases",
        "This was aimed at Germany.",
      ],
    ],
    "Japan depended on American oil, and its leaders chose war over giving up their conquests.",
    "The “destroyers” choice is plausible because it was also a step toward war, but it dealt with the Atlantic.",
    { r: "causation", kc: ["KC-7.3.II.E"] },
  ),
  mc(
    "q07",
    "alone-but-active",
    "3.B",
    "Which evidence best challenges the claim that the United States was isolationist in the 1920s?",
    2,
    "American bankers made large loans to Germany under the Dawes Plan",
    [
      [
        "The Senate refused to join the League of Nations",
        "This is the usual evidence for isolationism.",
      ],
      [
        "Congress set strict limits on immigration from Europe",
        "This closed the door further, and so it fits the claim.",
      ],
      [
        "Many Americans told reporters that they wanted no part in another European war",
        "Such views are what the word isolationist describes.",
      ],
    ],
    "The loans tied the American economy closely to that of Europe.",
    "The “League” choice is plausible because it is the best-known fact on this subject, but it supports the other side.",
  ),
  mc(
    "q08",
    "road-to-war",
    "4.B",
    "The attack on Pearl Harbor was a turning point mainly because it",
    1,
    "ended the debate over whether to enter the war",
    [
      ["began the war in Asia", "Japan had been at war in China since 1937."],
      [
        "destroyed the whole American navy",
        "The aircraft carriers were at sea and survived.",
      ],
      ["led Britain to declare war on Germany", "Britain had been at war since 1939."],
    ],
    "Congress declared war on Japan the next day, with only one vote against.",
    "The “navy” choice is plausible because the losses were heavy, but many of the ships were repaired and the carriers were safe.",
    { kc: ["KC-7.3.II.E"] },
  ),
  mc(
    "t01",
    "staying-out",
    "3.A",
    "In the excerpt, Roosevelt compares war to",
    0,
    "a disease that spreads from place to place",
    [
      ["a fire that burns itself out", "He says that it spreads."],
      ["a debt that must be paid by later generations", "He does not use this image."],
      ["a trial in which nations are judged", "He does not use this image."],
    ],
    "He speaks of an “epidemic of world lawlessness” and of a “quarantine.”",
    "The “fire” choice is plausible because he did use a fire to explain Lend-Lease, but that was in 1940.",
    { ...T, kc: ["KC-7.3.II.E"] },
  ),
  mc(
    "t02",
    "staying-out",
    "4.A",
    "Which event of 1937 most directly led to the speech?",
    3,
    "Japan’s invasion of China",
    [
      ["Germany’s invasion of Poland", "This came in 1939."],
      ["The attack on Pearl Harbor", "This came in 1941."],
      [
        "The Senate’s vote against the Treaty of Versailles after the World War",
        "This came in 1919 and 1920.",
      ],
    ],
    "Japan had begun a full war in China in July, a few months before the speech.",
    "The “Poland” choice is plausible because it is also an act of aggression, but it came two years later.",
    { ...T, kc: ["KC-7.3.II.E"] },
  ),
  mc(
    "t03",
    "staying-out",
    "5.B",
    "Which of the following best explains why the speech did not lead to quick action?",
    2,
    "Most Americans still wanted to stay out of foreign conflicts",
    [
      ["Congress had already voted to send an army to China", "It had not."],
      [
        "The League of Nations had solved the problem by the end of the year",
        "The League failed to do so.",
      ],
      [
        "Roosevelt had lost the election of 1936 by a wide margin",
        "He had won it by a wide margin.",
      ],
    ],
    "The response was so mixed that the president stepped back from the idea.",
    "The “League” choice is plausible because the League did discuss the war in China, but it could not stop it.",
    { ...T, r: "causation", kc: ["KC-7.3.II.E"] },
  ),
]);
