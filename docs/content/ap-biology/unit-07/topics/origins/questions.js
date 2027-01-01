import { bank as build, question, stimulus, table } from "../../../kit.js";

const dates = stimulus(
  table(
    "Some dates in the history of Earth (approximate)",
    ["Billion years ago", "Event"],
    [
      ["4.6", "Earth forms"],
      ["3.9", "Earth is cool enough for life"],
      ["3.5", "Oldest known fossils"],
      ["2.4", "Oxygen begins to build up in the air"],
    ],
  ),
);

export const bank = build("7.12", [
  question(
    "timeline",
    1,
    "easy",
    "About how old is Earth?",
    [
      ["460 million years", "This is ten times too short."],
      ["4.6 billion years", null],
      [
        "46 billion years",
        "This is ten times too long, and longer than the age of the universe.",
      ],
      ["65 million years", "This concerns when the large dinosaurs died out."],
    ],
    "D",
    "Rocks and meteorites both point to about 4.6 billion years.",
    "It is measured in billions, and the number is less than five.",
  ),
  question(
    "timeline",
    1,
    "easy",
    "How old are the earliest known fossils of life?",
    [
      ["About 4.6 billion years", "This is the age of Earth."],
      ["About 1 million years", "This is very recent."],
      ["About 540 million years", "Many animals appear then, but life is far older."],
      ["About 3.5 billion years", null],
    ],
    "A",
    "These are traces of simple cells, such as layered mats made by bacteria.",
    "Life appeared after Earth had cooled, but still very early.",
  ),
  question(
    "rna",
    1,
    "easy",
    "What does the RNA world hypothesis propose?",
    [
      ["RNA was the first genetic material.", null],
      ["RNA came to Earth from another planet.", "The hypothesis does not say this."],
      ["RNA is no longer used by cells.", "All cells use it."],
      ["Early life was made only of proteins.", "It proposes that RNA came first."],
    ],
    "C",
    "RNA may have stored information before DNA did.",
    "The name of the idea indicates which molecule came first.",
  ),
  question(
    "rna",
    1,
    "medium",
    "Why is RNA a better candidate than DNA for the first genetic material?",
    [
      ["It is more stable than DNA, so it would last far longer.", "It is less stable."],
      ["It has two strands.", "It usually has one."],
      ["It can store information and also speed up reactions.", null],
      ["It contains thymine.", "It has uracil in its place."],
    ],
    "A",
    "Some RNA molecules act as catalysts. One type of molecule could have done both jobs before there were proteins.",
    "Before proteins, what could have done the work of enzymes?",
  ),
  question(
    "rna",
    1,
    "medium",
    "Which is one of the assumptions of the RNA world hypothesis?",
    [
      [
        "Proteins were the first catalysts.",
        "The hypothesis says that they were not needed.",
      ],
      ["DNA was copied in cells before RNA was.", "RNA is thought to have come first."],
      ["Cells had nuclei from the beginning.", "The first cells were much simpler."],
      ["RNA was copied by means of base pairing.", null],
    ],
    "B",
    "The three assumptions are that RNA was replicated, that base pairing was needed for this, and that proteins were not the catalysts.",
    "How could one strand of RNA make another?",
  ),
  question(
    "timeline",
    2,
    "medium",
    "Between which two dates did life most likely begin?",
    [
      ["4.6 and 3.9 billion years ago", "Earth was too hot for most of this time."],
      ["3.9 and 3.5 billion years ago", null],
      [
        "After 2.4 billion years ago",
        "By then, some living things were already making oxygen.",
      ],
      ["3.5 and 2.4 billion years ago", "There are fossils from before this."],
    ],
    "C",
    "Before about 3.9 billion years ago, conditions were too hostile. By 3.5, there are fossils.",
    "It must be after one event in the table and before another. Which ones?",
    dates,
  ),
  question(
    "test",
    3,
    "medium",
    "In 1953, researchers placed water, methane, ammonia, and hydrogen in a sealed glass system and passed sparks through it. After a week, they found amino acids. What did this test?",
    [
      ["Whether life can come from nothing", "No living thing was made."],
      [
        "Whether lightning can kill the bacteria that live in water",
        "No bacteria were used.",
      ],
      ["Whether molecules of life could form from simple ones", null],
      ["Whether the early air contained oxygen", "The gases were chosen in advance."],
    ],
    "A",
    "The sparks stood for lightning. The experiment showed that simple substances can give some of the building blocks of life.",
    "What went in, and what came out?",
  ),
  question(
    "test",
    3,
    "hard",
    "In an experiment like the one with sparks, what would be the best control?",
    [
      ["The same gases, with no sparks", null],
      [
        "A flask with living bacteria in it",
        "This would add amino acids from living things.",
      ],
      ["A different flask with no water", "This would change something else."],
      [
        "The same gases, with stronger sparks",
        "This would test the strength of the sparks.",
      ],
    ],
    "B",
    "If amino acids appear without sparks too, they do not come from the energy of the sparks. They might be from something dirty in the glass.",
    "Change only the thing that you are testing.",
  ),
  question(
    "rna",
    6,
    "hard",
    "Ribosomes make proteins, and the part of a ribosome that joins amino acids is made of RNA and not of protein. How does this relate to the RNA world hypothesis?",
    [
      [
        "It shows that proteins came before RNA.",
        "It would then be unusual for RNA to perform this function.",
      ],
      ["It supports the idea, since RNA can act as a catalyst.", null],
      [
        "It is unrelated to the hypothesis, which is about DNA.",
        "It bears directly on what RNA can do.",
      ],
      ["It shows that ribosomes are no longer needed.", "All cells need them."],
    ],
    "C",
    "If RNA joins amino acids even now, it could have acted as a catalyst before there were proteins.",
    "What job is RNA doing here that we usually expect of proteins?",
  ),
  question(
    "timeline",
    6,
    "hard",
    "Rocks from 3.0 billion years ago have almost no rust in them. Rocks from 2.3 billion years ago have thick red bands of it. Rust forms when iron meets oxygen. What does this suggest?",
    [
      [
        "Iron did not exist 3.0 billion years ago.",
        "It was there, dissolved in the sea.",
      ],
      [
        "Animals that breathe oxygen appeared 2.3 billion years ago.",
        "Animals came much later.",
      ],
      [
        "Oxygen in the air fell after 3.0 billion years ago.",
        "More rust points to more oxygen.",
      ],
      ["Living things had begun to release much more oxygen.", null],
    ],
    "A",
    "Photosynthetic bacteria released oxygen. It reacted with iron, and in time it built up in the air.",
    "What gas is needed for rust, and what could have made it?",
  ),
]);
