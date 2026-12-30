// Prose fiction analysis practice in the AP English Literature format (6 points for each essay).
import { excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "Ten years of water",
    headline: "Explain what the years of work do to Mathilde.",
    kind: "Prose fiction analysis",
    prompt:
      "The passage below is from Guy de Maupassant’s “The Diamond Necklace” (1884). Mathilde, the wife of a poor clerk, has lost a necklace that she borrowed for a ball, and she and her husband must pay for a new one. Read the passage carefully. Then, in a well-written essay, analyze how Maupassant uses literary elements and techniques to convey the complexity of Mathilde’s change.",
    blocks: [excerpts.necklaceAfter],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of the change that you can defend. “Mathilde goes from rich to poor” does not earn it, and neither does a list of techniques.",
          ],
        ],
        answer:
          "Maupassant describes ten years of work as a loss of everything that Mathilde admired in herself, but he gives her verbs in place of jewels, so that the woman who has been ruined is also, for the first time, a woman who does things.",
        review: ["4.5", "leads", "A thesis with a direction"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about the way the work changes her, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about the way the work changes her.",
          ],
          [
            "A line of reasoning",
            "Earn the point if every claim has specific evidence, and your paragraphs build one line of reasoning.",
          ],
          [
            "Consistent commentary",
            "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one technique adds to the meaning.",
          ],
          [
            "Sophistication",
            "Earn the point if the entire essay shows a deeper understanding, for example by exploring whether the last lines take away the strength that the rest of the passage has given her.",
          ],
        ],
        answer:
          "The first thing that Maupassant gives Mathilde is a list of chores, and the list is all verbs. She “washed the dishes,” “washed the soiled linen,” “carried the slops down,” and “carried up the water.” There are no feelings in these sentences. Nobody asks how she is. After a while, the reader stops waiting to hear, and simply climbs the stairs with her, “stopping for breath at every landing.” The sentence stops for breath as well. But it always starts again, and so does she.\n\nAt first, the details measure what she is losing. The narrator sets her “dainty fingers and rosy nails” against “greasy pots and pans,” as if a painting had been used to wipe a stove. These adjectives belong to her old idea of herself, and the pots do not care about it. By the end of the paragraph, the adjectives have gone, and something else has come into view. She is out in the street, “bargaining, meeting with impertinence, defending her miserable money, sou by sou.” “Defending” is a soldier’s word. This is a small war, over tiny coins, and she is fighting it herself. It is difficult to imagine that she could have done so in the days when she was waiting to be noticed.\n\nWhen ten years have gone by, in the space of one short sentence, the narrator looks at her again. She is “strong and hard and rough.” The three words are joined by “and,” with no comma to help us decide which of them is praise. Her hair is “frowsy,” and her hands are “red.” And she “talked loud while washing the floor with great swishes of water.” It is meant to be an ugly picture, and yet it is the most alive that anyone is in the entire passage. The water is flying, and the voice fills the room. A lady would have been quieter. She has been turned into the type of woman whom she would once have pitied, and the type of woman whom she would once have pitied turns out to have a good deal of noise in her.\n\nThen comes a “But.” When she is alone, she sits by the window and thinks of the ball “where she had been so beautiful and so admired.” So the old dream has not been scrubbed away. It has only been given shorter hours. The questions that follow, “Who knows? who knows?” are the first idle words that she has had time for. They might make us sad, since they show that she still believes that her real life was one evening long. But they come from a woman who is sitting down because the work is done. “How small a thing is needed to make or ruin us!” she thinks, and does not see that she has used two verbs. We have watched the ruin. The passage leaves us to wonder, while she looks out of the window, whether we have not been watching the other thing, as well.",
        review: ["4.3", "function", "Past the end of the fairy tale"],
      },
    ],
    alternate:
      "You could argue the darker case: that the strength is only what is left when everything else has been taken, and that the woman at the window knows it. The “But” would then be the most important word in the passage.",
    errors: [
      "Telling the entire story of the necklace. Your reader has the passage.",
      "Calling the change “negative” or “positive” and stopping. The prompt asks for complexity.",
      "Naming imagery without stating what the image makes us feel about her.",
      "Omitting the window. The passage does not end with the work.",
    ],
  }),
  frq(4, 2, {
    title: "The mark on the wall",
    headline: "Explain what a woman in a chair is doing.",
    kind: "Prose fiction analysis",
    prompt:
      "The passage below is from the opening of Virginia Woolf’s “The Mark on the Wall” (1917). Read the passage carefully. Then, in a well-written essay, analyze how Woolf uses literary elements and techniques to convey the narrator’s complex relationship with the mark.",
    blocks: [excerpts.woolfMark],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Offer an interpretation, and not only a list of techniques.",
        points: [
          [
            "Thesis",
            "Earn the point for an interpretation of how the narrator feels about the mark. “The narrator is curious about the mark” does not earn it, because the prompt has already told us that the relationship is complex.",
          ],
        ],
        answer:
          "Woolf’s narrator is grateful to the mark for being there and careful not to find out what it is, because an answer would end the only thing that she really wants from it, which is a place for her mind to start.",
        review: ["4.4", "stream", "Following a mind around the room"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: [
          [
            "Evidence",
            "Earn the point if you give specific evidence about the narrator and the mark, such as quoted words.",
          ],
          [
            "Some commentary",
            "Earn the point if you also explain how some of the evidence relates to your thesis about the narrator and the mark.",
          ],
          [
            "A line of reasoning",
            "Earn the point if every claim has specific evidence, and your paragraphs build one line of reasoning.",
          ],
          [
            "Consistent commentary",
            "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one technique adds to the meaning.",
          ],
          [
            "Sophistication",
            "Earn the point if the entire essay shows a deeper understanding, for example by considering what the narrator’s way of thinking suggests about how much anyone can know.",
          ],
        ],
        answer:
          "The passage begins with a date, and the date begins with “Perhaps.” The narrator is trying to fix the moment when she saw the mark, as a witness might, and her very first word lets go of it. From then on, the passage keeps making this gesture. It reaches for something solid and then opens its hand.\n\nBefore she sees the mark, her mind is somewhere that it has been many times. She looks at the coals, and red becomes a flag, and the flag becomes “the cavalcade of red knights riding up the side of the black rock.” It is a fine picture, and she is tired of it. “It is an old fancy, an automatic fancy, made as a child perhaps.” The repetition of “fancy” is a little impatient, like someone turning over in bed. So the mark comes “rather to my relief.” It is not beautiful. It is “a small round mark, black upon the white wall.” But it is new, and it does not yet mean anything. She greets it as we might greet a stranger at a party where we have already heard all the stories.\n\nHer thoughts then “swarm upon” it, “as ants carry a blade of straw so feverishly, and then leave it.” The comparison is not flattering. It makes her mind small, busy, and not very faithful. And she proves it at once. She decides that the mark was made by a nail, and uses the nail to hang up a whole miniature. A few lines later, she says, “I don’t believe it was made by a nail after all.” She has not learned anything between the two sentences. She has not moved. The nail was not a theory so much as a toy, and she has finished with it.\n\nThis is why the one practical idea in the passage is so funny. “I might get up.” It would take three steps. She turns the idea down with a show of logic: even if she looked, “ten to one I shouldn’t be able to say for certain; because once a thing’s done, no one ever knows how it happened.” As a reason for not crossing a room, it is ridiculous. As a remark about life, it may be true. Woolf lets it be both. The narrator is making an excuse, and behind the excuse there is a real doubt. If we cannot know who drove in a nail, what is the use of dates, or of fixing anything? But she does not sound unhappy about it. She sounds like a person who has found a good chair. The mark has given her mind somewhere to stand, and in return she does it the courtesy of not asking its name.",
        review: ["4.4", "trust", "What he shows by accident"],
      },
    ],
    alternate:
      "You could argue that the passage is about control. The old fancy of the knights comes by itself, and the narrator does not like that. With the mark, she can start and stop as she pleases, and her refusal to get up is the first real decision that she makes.",
    errors: [
      "Writing that nothing happens. Explain what happens in her mind, and in what order.",
      "Using the phrase “stream of consciousness” as if it explained the passage. Show one thought leading to the next.",
      "Solving the mystery of the mark. The passage does not, and that matters.",
      "Treating the ants as a sign that she dislikes insects.",
    ],
  }),
];
