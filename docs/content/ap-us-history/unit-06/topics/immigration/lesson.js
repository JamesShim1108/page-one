// Original Page One lesson for CED Topic 6.8.
import { image, section, sort, table, topicLesson } from "../../../kit.js";

export const lesson = topicLesson("6.8", {
  summary:
    "Between 1880 and 1890 alone, more than five million people arrived. Where they came from, why they left, and the city streets that they made their own.",
  minutes: 9,
  goals: [
    "Explain the push and pull factors behind immigration and migration in the period.",
    "Explain how migration changed the workforce and the cities.",
    "Explain what ethnic neighborhoods gave to the people who lived in them.",
  ],
  bigIdea:
    "Factories needed workers, and people who had few choices at home came to fill the jobs. They rebuilt parts of the lives that they had left, block by block.",
  context:
    "The exam uses the phrase “southern and eastern Europe” often. Know how these immigrants differed from those who had come before 1880, and which parts of the story stayed the same.",
  sections: [
    section(
      "push-and-pull",
      "Push and pull",
      ["MIG", "WXT"],
      [
        table(
          "People on the move",
          ["Group", "Push", "Pull"],
          [
            [
              "Italians, Poles, Slavs",
              "Poverty and lack of land",
              "Jobs in mills, mines, and construction",
            ],
            [
              "Jews from the Russian Empire",
              "Violent attacks called pogroms, and laws against them",
              "Safety, and work in the clothing trade",
            ],
            [
              "Chinese",
              "War and poverty in south China",
              "Railroads, mines, farms, laundries",
            ],
            [
              "Black Southerners",
              "Debt, violence, and lost rights",
              "Southern cities, Kansas, and some Northern jobs",
            ],
            ["Farm families", "Low prices and debt", "City wages"],
          ],
        ),
        "Not everyone planned to stay. Many Italian men worked for a few years and went home with their savings. People called them “birds of passage.”",
      ],
      "Poverty and persecution pushed, and industrial jobs pulled.",
    ),
    section(
      "old-and-new",
      "“Old” and “new” immigrants",
      ["MIG", "SOC"],
      [
        table(
          "Immigrants who arrived in one year",
          ["Year", "Number"],
          [
            ["1870", "387,203"],
            ["1880", "457,257"],
            ["1882", "788,992"],
            ["1890", "455,302"],
            ["1892", "579,663"],
          ],
        ),
        "The numbers, from the Department of Homeland Security, rise and fall with the economy. The change that people noticed most was in where the immigrants came from.",
        sort(
          "Before or after?",
          "Writers of the time called the earlier arrivals “old” immigrants and the later ones “new.”",
          ["“Old” (mostly before 1880)", "“New” (mostly after 1880)"],
          [
            [
              "Irish families who fled the famine",
              0,
              "They came in the 1840s and 1850s.",
            ],
            [
              "German farmers in Wisconsin",
              0,
              "Germans were a large share of the earlier groups.",
            ],
            [
              "Italian workers in New York",
              1,
              "Southern Italy sent many people after 1880.",
            ],
            [
              "Russian Jews on the Lower East Side",
              1,
              "They fled attacks that began in 1881.",
            ],
            [
              "Polish steelworkers in Pittsburgh",
              1,
              "Eastern Europeans filled many jobs in heavy industry.",
            ],
          ],
        ),
        [
          "Careful with the labels",
          "The labels were not neutral. People who called immigrants “new” often meant that they were poorer, Catholic or Jewish, and harder to turn into Americans. The same things had been said about the Irish.",
        ],
      ],
      "After 1880, more people came from southern and eastern Europe and settled in cities.",
    ),
    section(
      "neighborhoods",
      "City neighborhoods",
      ["SOC", "ARC"],
      [
        image(
          "riis-bayard-street",
          "A black-and-white photograph of a small, dark room. Several men lie on the floor and on a shelf-like bunk under blankets. Boots, pots, bags, and a trunk fill the rest of the space.",
          "Jacob Riis, “Lodgers in a Crowded Bayard Street Tenement, Five Cents a Spot,” New York, about 1889.",
          [
            "Riis used flash powder and often entered without warning. How might this affect what the picture shows?",
            "It caught people tired and surprised, and it shows them only as victims of crowding. We do not learn what they thought or what the neighborhood gave them.",
          ],
        ),
        "In Little Italy, Chinatown, or the Polish streets of Chicago, a newcomer could find a job, a church or a synagogue, a newspaper in a familiar language, and a loan from a mutual aid society. The buildings were often tenements: narrow, dark, and crowded, with few toilets and little fresh air.",
        "The same streets were places of music, theater, food, and politics. A culture that came from many countries was being made there.",
      ],
      "Ethnic neighborhoods were crowded and poor, and they also offered help and a culture.",
    ),
  ],
  connections: [
    {
      id: "c1",
      type: "Bridge to Topic 6.9",
      title: "Who should be let in?",
      body: "In 1886, the Statue of Liberty was dedicated in New York Harbor. Four years earlier, Congress had barred Chinese workers from entering the country.",
      transferQuestion:
        "What does the timing of these two events show about American attitudes toward immigration?",
      feedback:
        "The nation celebrated itself as a refuge and closed the door to one group at the same time. Welcome depended on race and on where a person came from. This is good evidence for an argument with complexity.",
      links: [
        {
          topicId: "apush-6-9",
          sectionId: "closing-the-door",
          label: "Go to closing the door",
        },
      ],
    },
  ],
  sourceIds: ["fiveable-apush-unit-6", "riis-1890", "dhs-yearbook"],
});
