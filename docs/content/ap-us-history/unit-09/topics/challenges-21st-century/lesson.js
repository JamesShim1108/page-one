// Original Page One lesson for CED Topic 9.6.
import { order, section, sort, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("9.6", {
  summary:
    "On a clear Tuesday morning in September 2001, nineteen men with box cutters changed American foreign policy for a generation.",
  minutes: 8,
  goals: [
    "Explain how the attacks of 2001 changed American policy abroad.",
    "Explain the debate over security and civil liberties.",
    "Explain the economic and environmental challenges of the century so far.",
  ],
  bigIdea:
    "The attacks of September 11 led to two long wars and new powers for the government. A financial crisis and a changing climate raised further questions. The United States remained the world’s leading power through all of them.",
  context:
    "Many of these events are recent and disputed. On the exam, describe what happened and what each side argued. You do not have to take a side.",
  sections: [
    section(
      "war-on-terror",
      "War on terror",
      ["WOR"],
      [
        "On September 11, 2001, members of Al Qaeda took over four airplanes. Two hit the World Trade Center in New York, one hit the Pentagon, and one crashed in Pennsylvania after passengers fought back. Almost 3,000 people were killed.",
        order(
          "What followed",
          "Put the events in order.",
          [
            "American forces attack Afghanistan, where Al Qaeda is based.",
            "Congress creates the Department of Homeland Security.",
            "The United States invades Iraq.",
            "American forces kill Osama bin Laden in Pakistan.",
            "The last American troops leave Afghanistan.",
          ],
          "The years are 2001, 2002, 2003, 2011, and 2021.",
        ),
        "The war in Iraq was far more disputed than the war in Afghanistan. President George W. Bush said that Iraq was hiding weapons of mass destruction. None were found. Removing its ruler, Saddam Hussein, took three weeks. The violence that followed lasted for years and killed about 4,500 Americans and well over 100,000 Iraqis.",
      ],
      "The attacks led to two long wars, one of them deeply disputed.",
    ),
    section(
      "liberty",
      "Safety and freedom",
      ["PCE", "NAT"],
      [
        sort(
          "Two sides of the debate",
          "Decide which side would be more likely to make each argument.",
          ["Security first", "Liberty first"],
          [
            [
              "“The government must be able to follow a suspect from phone to phone.”",
              0,
              "The PATRIOT Act of 2001 allowed this.",
            ],
            [
              "“No one should be held for years without a trial.”",
              1,
              "Critics said this about the prison at Guantánamo Bay.",
            ],
            [
              "“Harsh questioning may save thousands of lives.”",
              0,
              "Officials defended methods that others called torture.",
            ],
            [
              "“Muslims should not be watched because of their faith.”",
              1,
              "Attacks on Muslims, and on people taken for Muslims, rose sharply after 2001.",
            ],
          ],
        ),
        "In 2013, a contractor named Edward Snowden revealed that the government had been collecting the phone records of millions of Americans. Congress later put limits on the practice.",
      ],
      "Americans again asked how much freedom to trade for safety.",
    ),
    section(
      "economy-climate",
      "Crash and climate",
      ["WXT", "GEO"],
      [
        "In 2008, house prices fell, and loans that should never have been made went bad. Large banks were close to failing. The government lent and spent hundreds of billions of dollars to stop a second Great Depression. About 8.7 million jobs were lost, and unemployment reached 10 percent. Congress passed new rules for banks in 2010. Voters in 2008 had elected Barack Obama, the first Black president.",
        "Scientists also warned that burning coal, oil, and gas was warming the planet. Some leaders wanted limits and new sources of energy. Others feared the cost, or doubted that the United States should act before other nations did. Wars in the Middle East gave both sides an argument for depending less on foreign oil.",
      ],
      "A financial crisis and climate change tested the economy and politics.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Skill practice",
      title: "A pattern across a century",
      body: "The Sedition Act of 1918, Executive Order 9066 of 1942, the loyalty checks of 1947, and the PATRIOT Act of 2001 all came at times of fear.",
      transferQuestion:
        "What is alike in these four, and what is one important difference?",
      feedback:
        "In each case, the government limited rights in the name of safety, and later many people thought that it had gone too far. A difference is who was affected. The order of 1942 imprisoned a whole group by ancestry. After 2001, President Bush said in public that Muslims were not the enemy, though many of them still faced suspicion.",
      links: [
        {
          topicId: "apush-7-12",
          sectionId: "incarceration",
          label: "Review incarceration in World War II",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-9", "bush-2001"],
});
