// Original Page One lesson for CED Topic 8.12.
import { image, order, section, sort, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.12", {
  summary:
    "By 1968, about half of all Americans were under twenty-eight. Many of them did not like the country that they were about to inherit.",
  minutes: 7,
  goals: [
    "Explain what the New Left wanted and why the antiwar movement grew.",
    "Describe the counterculture and its effects.",
    "Explain the reaction against both.",
  ],
  bigIdea:
    "Young people challenged the war, the universities, and the habits of their parents. Some wanted to change the government, and others wanted to leave the system behind. Both provoked a strong reaction.",
  context:
    "Keep two groups apart. The New Left was political. The counterculture was a way of life. Many people belonged a little to both.",
  sections: [
    section(
      "new-left",
      "The New Left",
      ["PCE", "ARC"],
      [
        image(
          "antiwar-white-house",
          "Young people walk in a line on the sidewalk in front of the White House fence. One sign reads, No more, stop the war. Another reads, Eartha Kitt speaks for the women of America.",
          "Antiwar protesters at the White House, January 1968. Photograph from U.S. News and World Report.",
          [
            "Who was Eartha Kitt, and what do the signs suggest had happened?",
            "She was a singer and actor. At a White House lunch that month, she had told the president’s wife that young people were angry about the war. The signs show how a guest’s remark became news, and how women took part in the protests.",
          ],
        ),
        "In 1962, members of Students for a Democratic Society wrote that they had been “bred in at least modest comfort” and were “looking uncomfortably to the world we inherit.” They wanted a democracy in which people had a real say in decisions. In 1964, students at Berkeley went on strike for the right to hand out political leaflets on campus.",
        order(
          "The protests grow",
          "Put the events in order.",
          [
            "Professors and students hold the first all-night “teach-in” on Vietnam.",
            "Police and protesters fight outside the Democratic convention in Chicago.",
            "About half a million people march against the war in Washington.",
            "National Guard troops kill four students at Kent State.",
            "The draft ends.",
          ],
          "The events run from 1965 to 1973.",
        ),
      ],
      "The draft turned a small student movement into a mass one.",
    ),
    section(
      "counterculture",
      "Dropping out",
      ["ARC", "SOC"],
      [
        "Others wanted a new way to live. They let their hair grow, shared houses and farms, tried drugs, listened to rock, and questioned old rules about sex. In August 1969, about 400,000 people came to a farm near Woodstock, New York, for three days of music.",
        sort(
          "New Left or counterculture?",
          "Decide which one each example fits better.",
          ["New Left", "Counterculture"],
          [
            [
              "Students burn their draft cards in public.",
              0,
              "This was a protest against a government policy.",
            ],
            [
              "Friends start a commune in Vermont.",
              1,
              "They wanted to live by other rules.",
            ],
            [
              "A group writes a statement on democracy.",
              0,
              "The Port Huron Statement was a political program.",
            ],
            [
              "Teenagers trade suits for jeans and beads.",
              1,
              "Clothes became a way to reject the older generation.",
            ],
          ],
        ),
        "Most Americans, including most young ones, did neither. Polls showed that many people disliked the protesters even when they had turned against the war. In 1968, Richard Nixon spoke to those who wanted “law and order.” Later he called them the “silent majority.” Both the freedom and the reaction to it shaped the next fifty years.",
      ],
      "The counterculture changed habits, and the reaction changed politics.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Older rebels",
      body: "In the 1840s, some Americans left ordinary life to found communities such as Brook Farm. In the 1950s, the Beats took to the road.",
      transferQuestion: "Was the counterculture new?",
      feedback:
        "The wish to leave a materialistic society and start again was old. The scale was new. Because of the baby boom, there were more young people than ever before, and television and record companies spread their style within months.",
      links: [
        {
          topicId: "apush-8-5",
          sectionId: "rebels",
          label: "Review the rebels of the 1950s",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8"],
});
