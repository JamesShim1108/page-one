// Essay practice in the AP English Language format (6 points for each essay).
import { essayRows, excerpts, frq } from "../kit.js";

export const writingQuizzes = [
  frq(9, 1, {
    title: "“But I fancy I hear someone say”",
    headline: "Analyze how Douglass answers good advice from the wrong person.",
    kind: "Rhetorical analysis",
    prompt:
      "On July 5, 1852, Frederick Douglass spoke to an antislavery society in Rochester, New York, which had asked him to speak about the Fourth of July. In this passage, he imagines that a listener is giving him advice. Read it carefully. Write an essay that analyzes the rhetorical choices Douglass makes to answer the idea that he should argue more gently.",
    blocks: [excerpts.douglassAudience],
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Name the choices, and say what they achieve.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that you can defend about Douglass’s choices and their purpose. “Douglass uses a counterargument and rhetorical questions” does not earn it.",
          ),
        ],
        answer:
          "Douglass invites his critic to speak and then shows him, one question at a time, that there is nothing left to discuss, so that the listener’s wish for a calmer argument comes to look like a way of not hearing one that is already over.",
        review: ["9.2", "enter", "A voice from the audience"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence from the text, such as Douglass’s own words.",
          some: "Earn the point if you also explain how some of Douglass’s words support your thesis.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports your reasoning, and how more than one choice serves Douglass’s purpose.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example of what it means for this speaker to be asked for proof that he is a man.",
        }),
        answer:
          "The critic in this passage is a very nice person. Douglass has taken care of that. The voice that he “fancies” from the audience does not defend slavery. It wants the cause to “succeed.” It only suggests that he should “argue more, and denounce less,” and “persuade more and rebuke less.” The phrases are balanced, like the voice of someone who has always been able to see both sides. Many of the people in that hall in Rochester must have recognized it as their own. If he had invented a cruel critic, they could have booed along with him. He gives them a kind one, and they have to sit still.\n\nThe answer begins just as politely, with “I submit.” It is a lawyer’s phrase, and he goes on to behave like a lawyer who has been told to present his case. Very well: “What point in the anti-slavery creed would you have me argue?” He asks four questions, and they grow narrower as they go. What point? What branch? And then, without any warning, “Must I undertake to prove that the slave is a man?” The first two are questions that a tired teacher might put to a class. The third is of another kind. It takes the listener’s pleasant advice about style and shows what it asks for in practice. If Douglass is to “argue more,” then this is what he will have to argue. And the man who is being asked to argue it is standing there, in a good coat, speaking better English than anyone else in the room. He never points this out. There is a silence around the question where he might have done so.\n\nHaving asked, he does not argue. He says that the point is “conceded already,” which is the language of a case that has been closed, and the witnesses he calls are the last ones anybody would expect. “The slaveholders themselves acknowledge it in the enactment of laws.” Virginia, he says, has seventy-two crimes for which a Black man may be put to death, and only two of them would bring death to a white man. An ordinary speaker would have used these numbers to show how cruel the law is. Douglass lets us feel the cruelty, and then uses them for something else. You do not make laws for a creature that cannot understand them. Each of the seventy-two is a confession, signed by the state of Virginia, that the slave is “a moral, intellectual, and responsible being.” The better the slaveholders have done their terrible work, the more completely they have proved his case.\n\nIt matters that all of this is an answer to a question about tone. Douglass has been told that he is too angry, and he has replied with statutes and arithmetic. The reply is as calm as anyone could ask. But by the time it is finished, the calm has become harder to bear than shouting. For the listener has got what he wanted, an argument, and it has shown him that he did not need one. He knew that the slave was a man. The laws knew it. What he had really been asking for was to be told it in a voice that would let him go home and have dinner. He has been answered, courteously, and the dinner is spoiled.",
        review: ["9.1", "credit", "What giving in can win"],
      },
    ],
    alternate:
      "You could write about concession itself. The word appears in the passage (“conceded already”), and Douglass turns the usual move upside down. He does not grant a point to his opponents. He finds the point that they have granted to him.",
    errors: [
      "Writing only that the rhetorical questions “make the audience think.” Say what each one leaves the listener unable to say.",
      "Taking the listener for a supporter of slavery. The critic is on Douglass’s side, and that is why the answer stings.",
      "Using the numbers to show that the laws were unfair and stopping there. Ask what he proves with them.",
      "Forgetting who is speaking. He was born in slavery, and he is being asked to prove that slaves are men.",
    ],
  }),
  frq(9, 2, {
    title: "Changing a mind",
    headline: "Take a position on whether arguments actually change people.",
    kind: "Argument",
    prompt:
      "People often say that nobody has ever been argued out of an opinion. Others point to juries, elections, and scientific discoveries as proof that people do change their minds when they hear good reasons. Write an essay that argues your position on the extent to which argument can change people’s minds. Use evidence from your reading, your experience, or your observations.",
    parts: [
      {
        id: "a",
        ask: "Write your thesis. Take a position that someone could dispute.",
        points: [
          essayRows.thesis(
            "Earn the point for a thesis that takes a position on how far argument can change minds. “Some people change their minds, and others do not” does not earn it.",
          ),
        ],
        answer:
          "Argument does change minds, but almost never while the arguing is going on: it leaves something behind, and the mind changes later, by itself, when nobody is there to see it give in.",
        review: ["9.1", "name", "Three answers to “but”"],
      },
      {
        id: "b",
        ask: "Write the rest of your essay. Use at least two paragraphs, each with evidence and commentary.",
        points: essayRows.body({
          evidence:
            "Earn the point if you give specific evidence about people who did or did not change their minds.",
          some: "Earn the point if you also explain how some of the evidence supports your view of people who did or did not change their minds.",
          line: "Earn the point if every claim has specific evidence and your paragraphs build one line of reasoning.",
          consistent:
            "Earn the point if you explain throughout how the evidence supports your reasoning.",
          sophistication:
            "Earn the point if the entire essay shows a deeper understanding, for example by asking what a person loses by admitting that he was wrong.",
        }),
        answer:
          "My uncle and my father have argued about the same dam for sixteen years. I have watched it at every Thanksgiving of my life. My uncle wants it taken down for the sake of the fish, and my father says that the town would flood. Nobody has ever said, “You know, that is a good point.” If you had come for one dinner, you would have gone home certain that arguments are useless, and that pie is the only thing that works.\n\nBut I have been to all of them, and so I have seen something that a guest would miss. When I was seven, my father said that the fish did not matter. When I was twelve, he said that there were other ways to help the fish. Last year, he said that if they built the new wall upstream, then he might think about it. He would be furious if you told him that he had changed his mind. What he has done is to move the furniture while nobody was looking. My uncle did this to him, one November at a time, and has never been told.\n\nIt makes sense that it should happen this way. To change your mind in front of a person who has been trying to change it is to lose, and people would rather be wrong than lose. This is why the people who say that argument never works are half right. They are looking at the wrong moment. They watch the face across the table, and the face says no. A good reason does not go off like a firework. It is more like a stone in a shoe. You can walk quite a long way on it, telling everyone that you feel nothing.\n\nThe strongest objection is not that people are stubborn. It is that they have good reason not to listen, because so much of what is called argument is only an attack. This is true, and it tells us something about which arguments leave a stone behind. In 1852, a listener might have come out of Frederick Douglass’s speech on the Fourth of July feeling angry and unpersuaded. But Douglass had not called him a monster. He had asked him, in effect, what there was left to discuss, and had pointed to the laws of Virginia. An insult can be thrown back, and then you are rid of it. A question goes home with you. I think that this is the real difference between arguing with people and arguing at them.\n\nThere are, of course, places where minds change in public. Juries do it in an afternoon, and scientists do it in print. But we have had to build special rooms for this, with rules, and turns to speak, and a promise that nobody will be laughed at for thinking again. It takes all of that to get twelve people to do in a day what my father has nearly done in sixteen years. So I would tell anyone who has lost an argument at dinner not to be too sure of it. Make your point, make it fairly, and pass the pie. You may have won. It will just be some time before anybody mentions it.",
        review: ["9.2", "fair", "Fight a real opponent"],
      },
    ],
    alternate:
      "You could argue that people are changed by experience far more than by argument. A person who meets a refugee may drop a view that a hundred essays had not touched. You would then need to say what argument is still good for, perhaps for helping us to understand what an experience meant.",
    errors: [
      "Listing famous speeches and stating that they changed the world. Show one mind, and show what moved it.",
      "Answering only yes or no. The prompt asks how far.",
      "Treating people who do not change as stupid. Ask what they have to lose.",
      "Writing an essay on persuasion that never answers the other side.",
    ],
  }),
];
