// Original Page One lesson for CED Topic 7.10.
import { section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("7.10", {
  summary:
    "Jobs, bank insurance, pensions, and a fight with the Supreme Court. The New Deal did not end the Depression, but it changed what Americans expect from their government.",
  minutes: 10,
  goals: [
    "Sort New Deal programs into relief, recovery, and reform.",
    "Explain the pressure on the New Deal from the left and the right.",
    "Explain its political and economic legacy.",
  ],
  bigIdea:
    "Franklin Roosevelt used the federal government to give relief, restart the economy, and prevent another crash. The New Deal left rules, agencies, and a new Democratic coalition that lasted for decades.",
  context:
    "You do not need to know every agency. Learn two or three well, and be able to say what kind of help each one gave.",
  sections: [
    section(
      "three-rs",
      "Relief, recovery, reform",
      ["PCE", "WXT"],
      [
        sort(
          "What kind of help?",
          "Sort each program by its main purpose.",
          [
            "Relief: help now",
            "Recovery: restart the economy",
            "Reform: prevent another crash",
          ],
          [
            [
              "The CCC hires young men to plant trees and build trails.",
              0,
              "They sent most of their pay home.",
            ],
            [
              "The AAA pays farmers to grow less, so that prices rise.",
              1,
              "Higher prices helped landowners more than tenants.",
            ],
            ["The FDIC insures bank deposits.", 2, "Runs on banks became rare."],
            [
              "The WPA hires millions of people for public projects.",
              0,
              "Writers and artists were hired too.",
            ],
            [
              "The SEC polices the stock market.",
              2,
              "Companies now had to tell the truth about their stock.",
            ],
            [
              "The NRA lets industries set codes for wages and prices.",
              1,
              "The Supreme Court ended it in 1935.",
            ],
          ],
        ),
        "Two laws of 1935 went deepest. The Social Security Act gave pensions to older workers and aid to the unemployed. The Wagner Act protected the right to join a union, and union membership tripled in ten years.",
      ],
      "The programs had three purposes, and the reforms lasted longest.",
    ),
    section(
      "critics",
      "Too much or not enough?",
      ["PCE"],
      [
        table(
          "Pushing from both sides",
          ["Critic", "Complaint"],
          [
            [
              "Huey Long, senator from Louisiana",
              "Not enough: tax the rich, and share the wealth",
            ],
            [
              "Francis Townsend, a retired doctor",
              "Not enough: give every older American a monthly pension",
            ],
            [
              "The American Liberty League",
              "Too much: it threatens property and freedom",
            ],
            ["The Supreme Court", "Too much: some laws go beyond the Constitution"],
          ],
        ),
        "After the Court struck down the NRA and the first AAA, Roosevelt asked Congress in 1937 for power to add up to six justices. Even his allies saw this as an attack on the balance of powers. The plan failed, though the Court soon began to uphold New Deal laws. After 1937, Republicans and Southern Democrats joined to block new programs.",
      ],
      "The left pushed the New Deal further, and conservatives set its limits.",
    ),
    section(
      "legacy",
      "What it left behind",
      ["PCE", "SOC"],
      [
        "Unemployment fell from 25 percent in 1933 to about 14 percent in 1937. Then spending was cut, and it rose again. Full recovery came with the war.",
        "The political change was lasting. Black voters, who had supported the party of Lincoln for sixty years, moved to the Democrats, along with union members, Catholic and Jewish city voters, and many intellectuals. White Southerners stayed, so the party had members who wanted civil rights and members who fought them.",
        [
          "Who was left out",
          "Social Security at first did not cover farm workers or household servants. This left out most Black workers in the South. Federal housing programs refused to back loans in Black neighborhoods.",
        ],
      ],
      "It did not end the Depression, and it changed the role of government.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "Then and now",
      body: "Social Security, bank insurance, the forty-hour week, and the minimum wage all date from the New Deal.",
      transferQuestion:
        "What does the survival of these programs suggest about the effect of the New Deal?",
      feedback:
        "It suggests that the reforms changed what people expected. Later presidents of both parties argued over the size of such programs, but few tried to end them. This is evidence for a claim about lasting change.",
      links: [
        {
          topicId: "apush-7-4",
          sectionId: "national-laws",
          label: "Compare the Progressives",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-7", "fdr-1937-inaugural"],
});
