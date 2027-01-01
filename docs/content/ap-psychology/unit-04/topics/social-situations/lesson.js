import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.3", {
  summary: "How social situations influence individual and group behavior.",
  minutes: 15,
  learningGoals: [
    "4.3.A Explain how the social situation affects behavior and mental processes.",
    "4.3.B Explain how being in a group can affect an individual’s behavior and mental processes.",
    "4.3.C Explain how prosocial behavior affects behavior and mental processes.",
  ],
  bigIdea:
    "The situation is stronger than most of us believe. The same person can act bravely, lazily, or cruelly, depending on who is watching and what they expect.",
  context:
    "Topic 4.1 showed that we give too little weight to the situation. This topic shows how much weight it deserves.",
  sections: [
    section(
      "norms-and-influence",
      "To be right, or to be liked.",
      [
        "Social norms are the rules, often unspoken, for how to act in a group or a role. You lower your voice in a library, though no one has told you to.",
        "Normative influence is going along with others in order to be accepted. Informational influence is going along because you think that they know something you do not.",
        {
          type: "image",
          assetId: "psych-line-task",
          caption:
            "A line-matching task like the ones used to study conformity, drawn by Page One.",
          look: {
            ask: "Which line, A, B, or C, matches the standard line? Now imagine that five people before you have all said “A.” What would you say?",
            answer:
              "The answer is B. In Solomon Asch’s studies, actors gave the same wrong answer on some trials. About three-quarters of the participants went along with them at least once. Alone, people almost never made a mistake.",
          },
          alt: "A standard line on the left and three comparison lines on the right. Line A is clearly shorter than the standard, line B is the same length, and line C is clearly longer.",
        },
        "Conformity is changing your behavior or opinion to match a group. People conform more when the group agrees completely, when they feel unsure, and when their answers are public. One person who breaks the agreement makes conformity drop.",
        "Obedience is following the orders of someone in authority. In Stanley Milgram’s studies, many people gave what they believed were painful shocks to a stranger because a researcher told them to continue. They obeyed less when the authority was not in the room or when others refused.",
      ],
      "Normative: to be liked. Informational: to be right. Conformity follows a group, and obedience follows an authority.",
    ),
    section(
      "persuasion",
      "Two routes to a changed mind.",
      [
        "The elaboration likelihood model says that a message can persuade in two ways. On the central route, people think carefully about the facts and the argument. On the peripheral route, they respond to surface features, such as a famous face or a catchy song. Change through the central route usually lasts longer.",
        "The halo effect is a peripheral route. If a person is attractive or admired, we assume that his or her other qualities are good too, and that the product is worth buying.",
        table(
          "Two ways to get a yes",
          ["Technique", "First", "Then", "Why it works"],
          [
            [
              "Foot-in-the-door",
              "A small request that people accept",
              "The larger request that you wanted",
              "People like to act as they did before",
            ],
            [
              "Door-in-the-face",
              "A huge request that people refuse",
              "The smaller request that you wanted",
              "The second request seems reasonable next to the first",
            ],
          ],
        ),
      ],
      "Central: think about the argument. Peripheral: respond to the package.",
    ),
    section(
      "in-groups",
      "What a group does to a person.",
      [
        sort(
          "Which group effect is it?",
          "Match each scene with its name.",
          [
            "Social loafing",
            "Social facilitation",
            "Deindividuation",
            "Groupthink",
            "Group polarization",
          ],
          [
            [
              "Kai does less on a group poster than he would on his own.",
              0,
              "Individual effort drops when the work is shared.",
            ],
            [
              "A skilled pianist plays even better with an audience.",
              1,
              "Being watched improves a task that is easy or well practiced.",
            ],
            [
              "In masks, a crowd shouts things that none of them would say alone.",
              2,
              "People lose their sense of self and of responsibility.",
            ],
            [
              "No one mentions a problem with the plan, because everyone seems to agree.",
              3,
              "The wish for harmony stops people from questioning.",
            ],
            [
              "After talking together, a group that liked an idea likes it much more.",
              4,
              "Discussion makes a shared opinion more extreme.",
            ],
          ],
        ),
        [
          "Being watched does not always help",
          "Social facilitation is for tasks that are easy or well learned. When a task is new or hard, an audience usually makes performance worse.",
        ],
        "The false consensus effect is believing that more people agree with you than really do. A social trap is a situation in which each person does what is best for himself or herself, and everyone ends up worse off, as when all the boats overfish a lake.",
        "Superordinate goals can bring rival groups together. These are goals that no group can reach alone.",
        "Culture matters as well. Individualistic cultures stress personal goals and independence. Collectivistic cultures stress the goals and the harmony of the group. Multiculturalism values the presence of many cultures in one society.",
        "Industrial-organizational (I/O) psychologists study people at work. They look at how to manage and motivate workers, how coworkers treat each other, and what causes burnout, a state of exhaustion from long-lasting stress at work.",
      ],
      "Loafing: less effort. Facilitation: better at easy tasks. Deindividuation: less self-control. Groupthink: no one objects. Polarization: more extreme.",
    ),
    section(
      "helping",
      "When do we help?",
      [
        "Prosocial behavior is behavior that helps others. Altruism is helping without expecting anything in return. The social reciprocity norm says that we should help those who have helped us. The social responsibility norm says that we should help those who need it, even if they can never repay us.",
        "The bystander effect is that a person is less likely to help when other people are present. One reason is diffusion of responsibility: each person thinks that someone else will act.",
        [
          "How to use this in real life",
          "In an emergency, do not call out to the crowd. Point to one person and give a direct request: “You, in the red coat, call for an ambulance.” Then responsibility belongs to someone.",
        ],
      ],
      "More bystanders, less help from each one. Name one person.",
    ),
  ],
  terms: {
    "Social norm": "A rule, often unspoken, for how to act in a group or role.",
    "Normative social influence": "Going along with others in order to be accepted.",
    "Informational social influence":
      "Going along with others because you believe that they know what is right.",
    Conformity: "Changing behavior or opinions to match those of a group.",
    Obedience: "Following the orders of someone in authority.",
    "Elaboration likelihood model":
      "The idea that people are persuaded by a central route (arguments) or a peripheral route (surface features).",
    "Halo effect":
      "Letting one good quality, such as looks, affect your view of a person’s other qualities.",
    "Foot-in-the-door technique":
      "Getting a small yes first in order to get a larger one later.",
    "Door-in-the-face technique":
      "Asking for too much first, so that the request you really want seems small.",
    "Group polarization":
      "The strengthening of a group’s shared opinion through discussion.",
    Groupthink:
      "Poor decisions made because members want harmony more than they want to question a plan.",
    "Diffusion of responsibility":
      "Feeling less responsible because other people are present.",
    "Social loafing": "Making less effort in a group than alone.",
    Deindividuation:
      "A loss of self-awareness and self-control in a group, often when no one can be identified.",
    "Social facilitation":
      "Doing better on easy or well-learned tasks when others are watching.",
    "False consensus effect": "Overestimating how many people agree with you.",
    "Superordinate goal": "A shared goal that groups can reach only by working together.",
    "Social trap":
      "A situation in which acting for short-term personal gain hurts everyone.",
    Altruism: "Helping others without expecting anything in return.",
    "Bystander effect": "Being less likely to help when other people are present.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Conformity or obedience?",
      body: "Ask who is applying the pressure. If it comes from equals, and no one has given an order, it is conformity. If someone with power gives an order, it is obedience.",
      transferQuestion:
        "A new nurse gives a dose that seems too high, because a doctor ordered it by phone. Is this conformity or obedience?",
      feedback: "Obedience. A person in authority gave a direct order.",
    },
  ],
  sourceIds: ["fiveable-unit-4", "albert-unit-4"],
});
