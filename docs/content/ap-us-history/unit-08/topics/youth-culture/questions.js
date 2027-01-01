// Original practice questions for Topic 8.12.
import { mc, topicBank } from "../../../kit.js";

export const bank = topicBank("8.12", [
  mc(
    "q01",
    "new-left",
    "1.A",
    "Students for a Democratic Society (SDS) was known for",
    0,
    "opposing the war in Vietnam and calling for a more active democracy",
    [
      [
        "supporting the candidate of the Republican Party in 1964",
        "The New Left opposed Goldwater.",
      ],
      ["raising money for the army", "It led protests against the war."],
      [
        "teaching high school students how to find work in large companies",
        "It was critical of such companies.",
      ],
    ],
    "Its Port Huron Statement of 1962 spoke for students who were raised in comfort and uneasy about the world.",
    "The “Republican” choice is plausible because young conservatives were also organizing in these years, but in another group.",
  ),
  mc(
    "q02",
    "new-left",
    "5.B",
    "Which of the following best explains why protests grew on college campuses after 1965?",
    3,
    "More young men were being drafted for the war in Vietnam",
    [
      ["Colleges had stopped accepting women", "More women were enrolling."],
      ["The voting age had been raised", "It was lowered in 1971."],
      [
        "The government had closed most public universities in order to pay for the war",
        "Universities were growing fast.",
      ],
    ],
    "Students could put off the draft for a time, and many felt that the system was unfair.",
    "The “voting age” choice is plausible because the vote was an issue for the young, but they wanted it lowered.",
    { r: "causation" },
  ),
  mc(
    "q03",
    "new-left",
    "1.B",
    "The New Left criticized liberals such as President Johnson for",
    1,
    "doing too little about poverty and racism while fighting an immoral war",
    [
      ["spending too much money on the poor", "This was a conservative complaint."],
      ["being too quick to end the war", "They wanted it ended at once."],
      [
        "trying to change the laws on segregation too fast for the South to accept",
        "They wanted faster change.",
      ],
    ],
    "For the New Left, liberals were part of the problem.",
    "The “spending” choice is plausible because it is a common criticism of the Great Society, but it came from the right.",
    { kc: ["KC-8.2.III.D"] },
  ),
  mc(
    "q04",
    "counterculture",
    "1.B",
    "Members of the counterculture mostly tried to change society by",
    2,
    "living in a new way, with other rules for dress, music, work, and love",
    [
      ["running for seats in the Senate", "Few were interested in elections."],
      ["joining the armed forces", "Many opposed the war."],
      [
        "building new suburbs that would be larger and more comfortable than the ones in which they had been raised",
        "They rejected such places.",
      ],
    ],
    "Some joined communes, and hundreds of thousands went to the Woodstock festival in 1969.",
    "The “Senate” choice is plausible because some young people did work in politics, but the counterculture turned away from it.",
    { kc: ["KC-8.3.II.B.ii"] },
  ),
  mc(
    "q05",
    "counterculture",
    "3.B",
    "Which evidence best supports the claim that the counterculture changed the habits of other Americans?",
    0,
    "By the 1970s, office workers wore longer hair and less formal clothes",
    [
      [
        "Some young people moved to farms to live together",
        "This concerns the counterculture itself.",
      ],
      [
        "Many parents were shocked by the music at Woodstock",
        "This shows a reaction against it.",
      ],
      [
        "Most Americans over the age of forty told pollsters that they disliked hippies in 1969",
        "This shows distance rather than influence.",
      ],
    ],
    "A change outside the group is what the claim needs.",
    "The “farms” choice is plausible because it is a good example of the new way of life, but it does not show an effect on others.",
    { kc: ["KC-8.3.II.B.ii"] },
  ),
  mc(
    "q06",
    "new-left",
    "4.A",
    "The shooting of students at Kent State University in 1970 occurred during protests against",
    3,
    "the sending of American troops into Cambodia",
    [
      ["the attack on Pearl Harbor", "This was in 1941."],
      ["the passage of the Voting Rights Act", "This was in 1965."],
      [
        "the decision to raise the price of tuition at public universities in the state of Ohio",
        "Tuition was not what brought the students out.",
      ],
    ],
    "Students had thought that the war was ending, and then it spread to another country.",
    "The “tuition” choice is plausible because it is about campus life, but the protest was about the war.",
  ),
  mc(
    "q07",
    "counterculture",
    "5.B",
    "One political effect of the protests and the counterculture was that",
    1,
    "many voters turned toward candidates who promised law and order",
    [
      [
        "the war in Vietnam ended within a month of the first march",
        "It went on for years.",
      ],
      ["both parties adopted the ideas of the New Left", "Neither did so as a whole."],
      [
        "voters elected a leader of the student movement as president of the United States in 1968",
        "Richard Nixon won that election.",
      ],
    ],
    "Nixon spoke of a “silent majority” that did not protest.",
    "The “within a month” choice is plausible because the marches did put pressure on leaders, but the change was slow.",
    { r: "causation", kc: ["KC-8.3.II.B.ii"] },
  ),
  mc(
    "q08",
    "counterculture",
    "5.A",
    "The counterculture of the 1960s was most like which earlier group?",
    2,
    "The Beats of the 1950s",
    [
      ["The Progressives of the early 1900s", "They worked through laws and experts."],
      ["The America First Committee", "It was formed to keep the nation out of a war."],
      [
        "The Know-Nothing Party of the 1850s, which wanted to limit the power of immigrants",
        "It had no such aims.",
      ],
    ],
    "Both rejected the middle-class life of their time and looked for freedom in travel, music, and drugs.",
    "The “Progressives” choice is plausible because they were reformers as well, but they wanted to improve society rather than to drop out of it.",
    { r: "comparison" },
  ),
]);
