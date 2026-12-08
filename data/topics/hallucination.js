/* Hallucination: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). The rows of the exhibit are made-up examples of each kind; its source line says so. */
window.VIP_TOPIC({
  id: "hallucination",
  checked: "2026-12-08",
  level: "basics",
  minutes: 5,
  before: ["temperature"],
  oneLine: "A model hallucinates when it states something false with the same confidence as something true, [[because it writes what sounds likely, not what it has checked]].",
  picture: "Picture a well-read guest at a dinner party who never says “I don’t know”. Asked about a book they have not read, they describe a plausible plot, a plausible author and a plausible year, all in the same easy tone as the things they do know. A language model behaves like that guest unless you give it the facts or the permission to say it is unsure.",
  steps: [
    "A model writes one word at a time, each time picking a word that is likely to follow the text so far.",
    "Where its training data held a fact many times, the likeliest words are usually the true ones.",
    "Where it held the fact rarely or never, the model still has to write something, and the likeliest words form an answer that sounds right but is invented.",
    "Training and tests have long rewarded a confident guess over “I don’t know”, so models learned to guess."
  ],
  exhibit: {
    kind: "table",
    caption: "Four common kinds of hallucination, with a made-up example of each and what helps against it",
    columns: ["Kind", "Example", "What helps"],
    point: 1,
    rows: [
      ["A wrong fact", "Naming the wrong year for when a law came into force", "Give the model the source text and ask it to answer only from it"],
      ["An invented source", "Citing a study, a court ruling or a web address that does not exist", "Ask for quotes with the identifier of the document they come from, and check that each one exists"],
      ["A mixed-up detail", "Giving one customer’s contract terms in an answer about another customer", "Keep each document labelled and ask the model to name the label it used"],
      ["A wrong calculation", "Adding up a column of figures and getting a total that is off", "Let the model call a calculator or run code instead of working it out in words"]
    ],
    note: "Invented sources are the most dangerous kind, because a reference looks like proof.",
    source: "Source: the kinds follow the survey by Huang and others (2023); the examples are made up for this page."
  },
  matters: "Hallucinations decide where a model can be trusted on its own. For drafting and brainstorming, an occasional invented detail is cheap to fix. For legal, medical or financial answers, one confident false statement can cause real harm, so those uses need the facts supplied, the sources checked and a person in the loop.",
  watchOut: [
    "Fluent, detailed and confident is not a sign of true. Hallucinations often come with exactly that tone.",
    "A lower temperature makes answers more repeatable, but a model can repeat the same wrong answer every time.",
    "Giving the model documents reduces hallucination a lot but does not end it: a model can still misread or overreach what it was given."
  ],
  deeper: [
    "{{OpenAI}} argued in 2025 that hallucinations persist partly because benchmarks score accuracy alone, so a model that guesses scores better than one that says “I don’t know”. Scoring that penalises confident errors more than abstentions would reward honesty.",
    "Researchers separate hallucinations that contradict the input the model was given from those that contradict facts about the world; the first kind can be checked automatically against the input."
  ],
  terms: [
    ["Grounding", "giving the model the source material and asking it to answer only from that"],
    ["Abstaining", "a model saying it does not know instead of guessing"]
  ],
  related: ["grounding-with-ids", "rag", "hallucination-detection", "faithfulness"],
  sources: [
    ["Huang and others: A survey on hallucination in large language models (2023)", "https://arxiv.org/abs/2311.05232"],
    ["OpenAI: Why language models hallucinate (2025)", "https://openai.com/index/why-language-models-hallucinate/"]
  ]
});
