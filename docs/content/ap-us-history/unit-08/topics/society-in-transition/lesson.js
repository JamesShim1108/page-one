// Original Page One lesson for CED Topic 8.14.
import { order, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("8.14", {
  summary:
    "A president resigned, prices doubled, and helicopters lifted people off a roof in Saigon. By 1980, many Americans were ready for something else.",
  minutes: 9,
  goals: [
    "Explain why trust in government fell in the 1970s.",
    "Explain how the conservative movement grew.",
    "Describe the main social conflicts of the decade.",
  ],
  bigIdea:
    "Scandal, defeat, and inflation shook the faith in government that liberalism had rested on. Conservatives who had been organizing since the 1950s were ready with another answer.",
  context:
    "The conservative turn did not begin with Ronald Reagan. Trace it from Barry Goldwater in 1964 to the election of 1980.",
  sections: [
    section(
      "trust",
      "The end of trust",
      ["PCE", "WXT"],
      [
        order(
          "Watergate",
          "Put the events in order.",
          [
            "Burglars are caught in the offices of the Democratic Party.",
            "Reporters and a Senate committee follow the money.",
            "A witness reveals that the president taped his own conversations.",
            "The Supreme Court orders Nixon to give up the tapes.",
            "Nixon resigns.",
          ],
          "It took from June 1972 to August 1974.",
        ),
        "The economy made things worse. Prices rose fast while growth was slow, a mix that experts had thought was almost impossible. It was called stagflation. Foreign cars and steel took sales from American factories, and mills in the Northeast and Midwest closed. In 1979, Iranian students took fifty-two Americans hostage and held them for 444 days.",
        table(
          "Trust in Washington",
          ["Year", "Share who trusted the federal government most of the time"],
          [
            ["1964", "About 77 percent"],
            ["1974", "About 36 percent"],
            ["1980", "About 26 percent"],
          ],
        ),
      ],
      "Vietnam, Watergate, and inflation broke public confidence.",
    ),
    section(
      "conservatives",
      "The rise of the right",
      ["PCE", "ARC"],
      [
        "In 1964, Barry Goldwater lost forty-four states. His volunteers did not go home. Suburban women, young activists, and business leaders built magazines, mailing lists, and research groups. In 1978, voters in California cut property taxes and set off a tax revolt in other states.",
        "At the same time, evangelical churches were growing fast while older Protestant churches shrank. Many believers were upset by court rulings that ended official prayer in public schools and protected abortion, and by the campaign for the ERA. In 1979, the minister Jerry Falwell founded the Moral Majority to bring them to the polls.",
        sort(
          "Which part of the coalition?",
          "Match each goal with the group that cared about it most.",
          [
            "Business and tax conservatives",
            "Religious conservatives",
            "Cold War conservatives",
          ],
          [
            [
              "Cut taxes and rules on companies.",
              0,
              "They blamed government for the weak economy.",
            ],
            [
              "Bring prayer back to public schools.",
              1,
              "The Court had ruled against it in 1962.",
            ],
            [
              "Build up the armed forces against the Soviet Union.",
              2,
              "They thought that détente had been a mistake.",
            ],
            [
              "Stop the Equal Rights Amendment.",
              1,
              "Phyllis Schlafly led this campaign.",
            ],
          ],
        ),
      ],
      "Three kinds of conservatives came together by 1980.",
    ),
    section(
      "clashes",
      "Clashes at home",
      ["PCE", "SOC"],
      [
        "In 1974, a judge ordered Boston to send children by bus across the city in order to end segregation in its schools. White crowds threw stones at buses that carried Black students. The North, too, had a problem that no law had solved.",
        "Colleges and employers had begun to take race into account in order to open doors that had been closed. Allan Bakke, a white man who was refused by a medical school that kept sixteen places for minority students, sued. In 1978, the Supreme Court said that fixed quotas were illegal but that race could be one factor among many. In 2023, the Court ruled that colleges could not use race in this way at all.",
      ],
      "Busing, affirmative action, and family issues divided the country.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Bridge to Period 9",
      title: "What comes next?",
      body: "In 1980, Ronald Reagan asked voters, “Are you better off than you were four years ago?” He won forty-four states.",
      transferQuestion:
        "Which development of the 1970s do you think did the most to help Reagan win?",
      feedback:
        "You could argue for inflation, which touched every family, for the hostage crisis, or for the new religious voters. A strong answer explains why your choice mattered more than another one, and does not only list them all.",
      links: [
        {
          topicId: "apush-8-9",
          sectionId: "limits",
          label: "Review the limits of the Great Society",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-8", "carter-1979"],
});
