/* Top-p sampling: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). The exhibit uses the scores of the temperature topic at temperature 1.0;
   the gates work out the cut and the new shares again. */
window.VIP_TOPIC({
  id: "top-p",
  checked: "2026-12-08",
  level: "basics",
  minutes: 4,
  before: ["temperature"],
  oneLine: "Top-p sampling lets a model choose only among its likeliest next words, [[as many as it takes to reach a share p of the chances]], and drops the long tail of unlikely ones.",
  picture: "Imagine a quiz show where the audience votes on the answer. Instead of drawing from every vote, the host keeps the most popular answers until they hold, say, 90 % of all votes, ignores the rest and draws only among those. On a question where everyone agrees, one answer is left; on an open question, many are.",
  steps: [
    "The model gives every word a chance of coming next, as described under temperature.",
    "It sorts the words from likeliest to least likely and adds up their chances, one word at a time.",
    "As soon as the running total reaches p, for example 0.9 or 90 %, it stops. Every word after that point is dropped.",
    "The chances of the words that are left are scaled up so they add up to 100 % again, and the next word is drawn from them."
  ],
  exhibit: {
    kind: "bars",
    caption: "Chance of each next word after “My favourite drink in the morning is”, in %, at temperature 1.0",
    control: "Top-p",
    unit: "%",
    max: 100,
    axis: ["0", "25", "50", "75", "100"],
    point: "coffee",
    scores: { coffee: 4.0, tea: 3.2, water: 2.0, juice: 1.5, champagne: -0.5 },
    views: [
      { label: "0.5", rows: [["coffee", 100.0], ["tea", 0.0], ["water", 0.0], ["juice", 0.0], ["champagne", 0.0]] },
      { label: "0.8", rows: [["coffee", 69.0], ["tea", 31.0], ["water", 0.0], ["juice", 0.0], ["champagne", 0.0]] },
      { label: "0.9", selected: true, rows: [["coffee", 63.1], ["tea", 28.4], ["water", 8.5], ["juice", 0.0], ["champagne", 0.0]] },
      { label: "1.0", rows: [["coffee", 59.6], ["tea", 26.8], ["water", 8.1], ["juice", 4.9], ["champagne", 0.7]] }
    ],
    note: "Pick a value of p. At 0.9 coffee, tea and water together hold 94.4 %, so juice and champagne are dropped. At 0.5 coffee alone holds enough.",
    source: "Source: an illustrative example with five words and made-up scores (coffee 4.0, tea 3.2, water 2.0, juice 1.5, champagne −0.5), turned into chances with the softmax function at temperature 1.0, as in the temperature topic. A real model scores tens of thousands of words."
  },
  matters: "Top-p keeps answers varied without letting in nonsense. A fixed rule such as “always keep the 40 likeliest words” fails both ways: when the model is sure, it lets in 39 bad words; when many words fit, it cuts good ones. Top-p adapts to how sure the model is at each word, which is why it is a default setting in most model interfaces.",
  watchOut: [
    "Top-p and temperature work on the same chances, so changing both at once makes the effect hard to judge. Providers usually advise changing one of them and leaving the other at its default.",
    "A top-p of 1.0 turns the cut off: every word keeps its chance, however small.",
    "Not every model or interface offers top-p, and some newer reasoning models fix it for you."
  ],
  deeper: [
    "The method was proposed under the name nucleus sampling: the words that are kept form the nucleus of the distribution, the dropped ones its tail.",
    "In this example, at p of 0.9 the three words kept hold 94.4 % of the chances. Each chance is divided by that total, which gives 63.1 %, 28.4 % and 8.5 %."
  ],
  terms: [
    ["Sampling", "drawing the next word at random, weighted by the chances, instead of always taking the likeliest one"],
    ["Tail", "the many unlikely words at the end of the sorted list, each with a tiny chance"]
  ],
  related: ["temperature", "hallucination", "tokenisation"],
  sources: [
    ["Holtzman and others: The curious case of neural text degeneration (2019)", "https://arxiv.org/abs/1904.09751"],
    ["How to generate text: using different decoding methods for language generation with Transformers, Hugging Face (2020)", "https://huggingface.co/blog/how-to-generate"]
  ]
});
