/* Temperature: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). The shares in the exhibit are a softmax of the scores below; the gates check them. */
window.VIP_TOPIC({
  id: "temperature",
  checked: "2026-12-08",
  level: "basics",
  minutes: 4,
  before: ["tokenisation"],
  oneLine: "Temperature sets how adventurous a model is when it picks its next word: [[low keeps to the likeliest word]], high spreads the chances to the rest.",
  picture: "Think of a waiter asked for a recommendation. On a cautious day they name the house favourite every time. On a playful day they still mostly name it, but now and then suggest something else on the menu. Temperature is the setting between those two days.",
  steps: [
    "The model reads your text and gives every word it knows a score for how well it would fit next.",
    "Before the scores become chances, each is divided by the temperature. A small number makes the gaps between scores bigger; a large one makes them smaller.",
    "The divided scores are turned into chances that add up to 100 %.",
    "The model draws the next word at random, weighted by those chances, and starts again for the word after it."
  ],
  exhibit: {
    kind: "bars",
    caption: "Chance of each next word after “My favourite drink in the morning is”, in %",
    control: "Temperature",
    unit: "%",
    max: 100,
    axis: ["0", "25", "50", "75", "100"],
    point: "coffee",
    views: [
      { label: "0.2", rows: [["coffee", 98.2], ["tea", 1.8], ["water", 0.0], ["juice", 0.0], ["champagne", 0.0]] },
      { label: "0.7", rows: [["coffee", 71.1], ["tea", 22.7], ["water", 4.1], ["juice", 2.0], ["champagne", 0.1]] },
      { label: "1.0", selected: true, rows: [["coffee", 59.6], ["tea", 26.8], ["water", 8.1], ["juice", 4.9], ["champagne", 0.7]] },
      { label: "1.5", rows: [["coffee", 47.9], ["tea", 28.1], ["water", 12.6], ["juice", 9.0], ["champagne", 2.4]] }
    ],
    scores: { coffee: 4.0, tea: 3.2, water: 2.0, juice: 1.5, champagne: -0.5 },
    note: "Pick a temperature. At 0.2 the model says coffee almost every time; at 1.5 champagne comes up about once in 40 answers.",
    source: "Source: an illustrative example with five words and made-up scores (coffee 4.0, tea 3.2, water 2.0, juice 1.5, champagne −0.5), turned into chances with the softmax function. A real model scores tens of thousands of words."
  },
  matters: "Temperature is the first setting to reach for when answers feel either repetitive or erratic. For extracting data, classifying or answering from documents, a low temperature gives answers you can repeat and test. For brainstorming, names or varied wording, a higher one gives more range.",
  watchOut: [
    "A temperature of 0 makes the model pick its top word every time, but answers can still differ slightly between runs, because the servers do not always add up the scores in the same order.",
    "A higher temperature does not make a model more creative in any deep sense. It only lets less likely words through, and past a point that means mistakes and nonsense.",
    "Providers allow different ranges, such as 0 to 1 or 0 to 2, so the same number does not mean the same in every product."
  ],
  deeper: [
    "The scores are called logits. The chance of a word is e raised to its logit divided by the temperature, divided by the sum of the same for every word. This is the softmax function.",
    "Temperature is often combined with top-p sampling, which first cuts away the unlikely tail of words and then draws from what is left."
  ],
  terms: [
    ["Token", "the piece of text a model reads and writes one at a time, often a whole word or part of one"],
    ["Softmax", "the formula that turns any list of scores into chances that add up to 100 %"]
  ],
  related: ["top-p", "hallucination", "tokenisation"],
  sources: [
    ["How to generate text: using different decoding methods for language generation with Transformers, Hugging Face (2020)", "https://huggingface.co/blog/how-to-generate"],
    ["Holtzman and others: The curious case of neural text degeneration (2019)", "https://arxiv.org/abs/1904.09751"]
  ]
});
