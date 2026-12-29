// Original Page One lesson for CED Topic 7.6.

import { order } from "../../../../activities.js";

export const lesson = {
  schemaVersion: 1,
  id: "world-7-6",
  unitId: "world-7",
  courseId: "world",
  code: "7.6",
  title: "Causes of World War II",
  period: "c. 1900–present",
  status: "ready",
  order: 6,
  summary:
    "How fascism, the failure of the peace settlement, appeasement, and Japanese expansion led to a second world war.",
  minutes: 9,
  learningGoals: ["Explain the causes and consequences of World War II."],
  bigIdea:
    "Fascist expansion, Japanese imperialism, and the failure of other powers to stop them led to World War II.",
  context:
    "The Depression and the unpopular peace settlement weakened democracies and strengthened extremists.",
  sections: [
    {
      id: "fascism",
      title: "The rise of fascism",
      conceptTitle: "The rise of fascism",
      lenses: ["P", "C"],
      blocks: [
        {
          type: "paragraph",
          text: "Fascism glorified the nation, rejected democracy and communism, and demanded obedience to a single leader. Mussolini took power in Italy in 1922, and Hitler became chancellor of Germany in 1933.",
        },
        {
          type: "paragraph",
          text: "Both regimes used propaganda and violence and promised national greatness through expansion. The Nazis persecuted Jews from the start.",
        },
      ],
      takeaway: "Fascist regimes rejected democracy and pursued expansion by force.",
      sourceIds: ["ced-topic-7-6"],
    },
    {
      id: "road-to-war",
      title: "Appeasement and expansion",
      conceptTitle: "Appeasement and expansion",
      lenses: ["P"],
      blocks: [
        {
          type: "paragraph",
          text: "Britain and France tried appeasement, giving in to some demands to avoid war. At Munich in 1938 they allowed Germany to take the Sudetenland. Germany invaded Poland on September 1, 1939.",
        },
        {
          type: "paragraph",
          text: "In Asia, Japan seized Manchuria in 1931 and invaded China in 1937. After the United States cut off oil, Japan attacked Pearl Harbor on December 7, 1941.",
        },
        {
          type: "callout",
          title: "Cause and effect",
          text: "Fascist and Japanese expansion went unchecked by appeasement, which encouraged further aggression until war broke out.",
        },
        {
          type: "callout",
          title: "Common trap",
          text: "World War II began in Asia before 1939. Japan's war in China started in 1937.",
        },
        order(
          "The road to World War II",
          "Tap the events in the order they happened.",
          [
            "Japan seizes Manchuria",
            "Hitler becomes chancellor of Germany",
            "Japan invades China",
            "Britain and France give in to Hitler at Munich",
            "Germany invades Poland",
          ],
          "The dates are 1931, 1933, 1937, 1938, and 1939. Aggression that went unchecked made the next act more likely.",
        ),
      ],
      takeaway: "Unchecked aggression in Europe and Asia produced a global war.",
      sourceIds: ["ced-topic-7-6"],
    },
  ],
  vocabulary: [],
  connections: [
    {
      id: "c1",
      type: "Within Unit 7",
      title: "From Versailles to war",
      body: "Resentment of the Treaty of Versailles helped the Nazis win support, linking the end of one war to the start of the next.",
      transferQuestion: "How did the outcome of World War I contribute to World War II?",
      feedback: "Name a specific result of the first war and explain its effect.",
      links: [
        {
          topicId: "world-7-5",
          sectionId: "versailles",
          label: "Review the Treaty of Versailles",
        },
      ],
    },
  ],
  sourceIds: ["ced-topic-7-6", "ced"],
};
