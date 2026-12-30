import { bank as build, question } from "../../../kit.js";

export const bank = build("3.6", [
  question(
    "eighth",
    1,
    "easy",
    "Which amendment is at issue in most cases on the death penalty?",
    [
      ["First", "It protects expression and religion."],
      ["Second", "It protects the right to bear arms."],
      ["Tenth", "It concerns the powers of the states."],
      ["Eighth", null],
    ],
    "C",
    "It bans “cruel and unusual punishments.”",
    "Which one speaks of punishment?",
  ),
  question(
    "fourth",
    1,
    "easy",
    "What do police usually need before they search the phone of a person they have arrested?",
    [
      ["A warrant", null],
      ["Permission from the phone company", "This does not replace a judge’s approval."],
      [
        "A law passed by Congress for that person",
        "Congress does not approve single searches.",
      ],
      [
        "Nothing, since the person is under arrest",
        "The Court rejected this in Riley v. California.",
      ],
    ],
    "D",
    "In Riley, all nine justices agreed that a phone holds too much private information.",
    "Recall Riley v. California.",
  ),
  question(
    "fourth",
    1,
    "easy",
    "Which is an example of metadata?",
    [
      ["The words spoken in a phone call", "This is content."],
      ["The time and length of a phone call", null],
      ["A photograph that was sent to a friend", "This is content."],
      [
        "A letter that was found in a desk",
        "This is a paper, and its words are content.",
      ],
    ],
    "A",
    "Metadata is information about a message rather than the message itself.",
    "“About” the call, or “in” the call?",
  ),
  question(
    "eighth",
    1,
    "medium",
    "How has the Supreme Court dealt with the death penalty since 1976?",
    [
      ["It has banned the penalty in every state.", "States may still use it."],
      ["It has left every decision to the states, with no limits.", "It has set limits."],
      ["It has allowed the penalty but limited who can receive it.", null],
      [
        "It has required the penalty for the most serious crimes.",
        "States may choose not to have it.",
      ],
    ],
    "B",
    "It cannot be used for people with an intellectual disability or for crimes committed before the age of 18.",
    "Consider Atkins and Roper.",
  ),
  question(
    "weigh",
    1,
    "medium",
    "After a terrorist attack, Congress lets agencies collect more phone records. Which conflict does this raise?",
    [
      ["National security against the privacy of citizens", null],
      [
        "The power of the states against the power of cities",
        "The law is a national one, and cities are not involved.",
      ],
      ["The free exercise of religion against public health", "Neither is at stake."],
      [
        "Freedom of the press against the right to a fair trial",
        "No newspaper or trial is involved.",
      ],
    ],
    "C",
    "Supporters say that the records help to find threats. Critics say that the search covers people who are not suspected of anything.",
    "Who benefits, and who pays?",
  ),
  question(
    "fourth",
    3,
    "medium",
    "A survey finds that 63 percent of adults worry that the government collects too much data, and 58 percent say that it should do whatever is necessary to prevent attacks. (The numbers are hypothetical.) What do the data suggest?",
    [
      [
        "Most adults want all collection of data to stop.",
        "The survey does not ask this.",
      ],
      [
        "Adults care about privacy but not about safety.",
        "More than half chose strong action against attacks.",
      ],
      [
        "Almost no adults hold both views at the same time.",
        "The numbers add to more than 100, so many people must hold both.",
      ],
      ["Many adults value both privacy and safety.", null],
    ],
    "C",
    "Because 63 and 58 add to 121, at least 21 percent of adults hold both views.",
    "Can both numbers be true with no overlap?",
  ),
  question(
    "weigh",
    5,
    "hard",
    "Which argument would best support a law that permits police to use a new tracking tool without a warrant?",
    [
      [
        "The tool is new, and so the Fourth Amendment has nothing to say about it.",
        "Courts have applied the amendment to phones and other new tools.",
      ],
      [
        "The tool gives little private information and helps to stop serious crimes quickly.",
        null,
      ],
      [
        "The tool is used only in poor neighborhoods, where crime is higher.",
        "This would raise a problem of equal protection.",
      ],
      [
        "The tool was paid for by a private company and not by the public.",
        "Who paid does not change whether a search is reasonable.",
      ],
    ],
    "A",
    "It speaks to both sides of the scale: a small cost to privacy and a large gain in safety.",
    "A search is judged by whether it is reasonable.",
  ),
  question(
    "eighth",
    2,
    "hard",
    "In Roper v. Simmons, the Court pointed to the growing number of states that no longer executed people for crimes committed as minors. What does this demonstrate about how it reads the Eighth Amendment?",
    [
      [
        "It allows states to decide what the amendment means.",
        "It used the states as evidence but made the decision itself, for the entire country.",
      ],
      [
        "It believes that the meaning was fixed in 1791.",
        "Practices in 1791 would have allowed this penalty.",
      ],
      ["It treats what is “cruel” as something that can change with society.", null],
      [
        "It thinks that the amendment covers only prisons and jails.",
        "The case was about a sentence rather than about a prison.",
      ],
    ],
    "B",
    "The Court speaks of “evolving standards of decency.”",
    "Why would it count what states do today?",
  ),
]);
