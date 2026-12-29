// AP English Literature topic titles and skills, passed to the shared course kit. The CED
// lists the skills of each unit and gives them no titles, so these titles are Page One's.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";
export { excerpts } from "./excerpts.js";

const kit = courseKit({
  courseId: "lit",
  learn: "Read it closely.",
  topics: {
    1.1: "Character",
    1.2: "Setting",
    1.3: "Plot and Structure",
    1.4: "Narrator and Point of View",
    1.5: "Writing About a Story",
    2.1: "Speaker and Situation",
    2.2: "Lines and Stanzas",
    2.3: "Contrasts and Shifts",
    2.4: "Words That Do More",
    2.5: "Simile and Metaphor",
    2.6: "Writing About a Poem",
    3.1: "Characters and Expectations",
    3.2: "Characters Who Change",
    3.3: "Setting as a World",
    3.4: "Events and Conflicts",
    3.5: "Writing About a Whole Work",
    4.1: "Protagonist and Antagonist",
    4.2: "Mood and Place",
    4.3: "Patterns and Contrasts",
    4.4: "How Close Is the Narrator?",
    4.5: "A Thesis That Leads Somewhere",
    5.1: "The Shape of a Poem",
    5.2: "Too Much and Too Little",
    5.3: "Pictures That Think",
    5.4: "Metaphors That Grow",
    5.5: "Borrowed Stories",
    6.1: "Foils and Contradictions",
    6.2: "When the Story Jumps",
    6.3: "What the Narrator Leaves Out",
    6.4: "More Than an Object",
    6.5: "Room for Complexity",
    7.1: "The Moment of Seeing",
    7.2: "The Group as a Character",
    7.3: "Place and Pace",
    7.4: "Two Accounts",
    7.5: "What Keeps Coming Back",
    8.1: "Where the Pattern Breaks",
    8.2: "Irony and Paradox",
    8.3: "Two Ways to Read It",
    8.4: "Comparisons That Surprise",
    8.5: "Saying Something Larger",
    9.1: "The People Who Stay the Same",
    9.2: "When Events Collide",
    9.3: "Endings That Stay Open",
    9.4: "A Narrator Who Changes",
    9.5: "The Whole Work in Forty Minutes",
  },
  frqStyle: {
    exam: "AP English Literature",
    instructions:
      "Allow about 40 minutes. Read the passage twice, plan for five minutes, and then write. Your thesis goes in the first box and the rest of your essay in the second.",
    placeholder: "Make a point, quote a few words, and say what they show.",
    scaffold: [
      [
        "Offer an interpretation",
        "Your thesis has to say what the passage means and not only what happens.",
      ],
      [
        "Quote a few words at a time",
        "Then say why those words and not others. That is where the points are.",
      ],
      [
        "Do not retell the story",
        "Your reader knows it. If a sentence only says what happened, cut it or explain it.",
      ],
    ],
  },
  skills: {
    1: "character",
    2: "setting",
    3: "structure",
    4: "narration",
    5: "figurative-language",
    6: "comparison",
    7: "literary-argument",
  },
});
export const { lesson, bank, mix, frq } = kit;

export const image = (assetId, alt, caption, look) => ({
  type: "image",
  assetId: `lit-${assetId}`,
  alt,
  caption,
  ...(look ? { look: { ask: look[0], answer: look[1] } } : {}),
});
