/* Self-attention: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). The weights are illustrative; each row adds up to 100 %, which the gates check. */
window.VIP_TOPIC({
  id: "self-attention",
  checked: "2026-12-08",
  level: "intermediate",
  minutes: 5,
  before: ["tokenisation", "embeddings"],
  oneLine: "Self-attention lets every word in a text look back at the words before it and [[decide which of them matter]] for what it means here.",
  picture: "Read “The cat ate because it was hungry.” You know at once that “it” is the cat, not the eating. You looked back over the sentence and weighed each word for how much it explains “it”. Self-attention is a model doing that weighing, for every word, in every layer.",
  steps: [
    "Each word starts as a list of numbers, its embedding, that holds its meaning on its own.",
    "For each word the model asks a question of every earlier word (and of itself): how relevant are you to me? The answer is a score.",
    "The scores of one word are turned into weights that add up to 100 %.",
    "The word’s new meaning is a mix of the earlier words’ meanings, in those proportions. “It” now carries a good part of “cat”.",
    "A language model repeats this in dozens of layers, each with many attention heads that look for different links, such as grammar, names or topic."
  ],
  exhibit: {
    kind: "matrix",
    caption: "How much each word (row) looks at each earlier word (column) in one attention head, in %",
    rowsLabel: "Word being read",
    colsLabel: "Word looked at",
    labels: ["The", "cat", "ate", "because", "it", "was", "hungry"],
    point: [4, 1],
    values: [
      [100],
      [30, 70],
      [10, 55, 35],
      [5, 20, 35, 40],
      [5, 62, 8, 5, 20],
      [3, 30, 5, 7, 40, 15],
      [2, 45, 10, 5, 18, 10, 10]
    ],
    note: "Read along a row: “it” gives 62 % of its attention to “cat”. The empty cells are later words, which a language model may not look at while it writes.",
    source: "Source: illustrative weights made up to show the idea. A trained model has many heads per layer, each with its own pattern, and its weights come from training, not by hand."
  },
  matters: "Self-attention is why language models handle long, tangled sentences, references and context so much better than the systems before them. It is also why longer prompts cost more: every word is compared with every earlier word, so doubling the text roughly quadruples that work.",
  watchOut: [
    "Attention weights are tempting to read as the model’s reasons. They show where one head looked, not why the model answered as it did.",
    "Self-attention alone has no sense of word order. Models add the position of each word separately, before or during attention."
  ],
  deeper: [
    "Each word’s embedding is multiplied by three learned tables to give a query, a key and a value. A word’s score for another word is its query times that word’s key, divided by the square root of the key’s length; a softmax turns the scores into weights, and the output is the weighted sum of the values.",
    "Multi-head attention runs this several times in parallel with different tables and joins the results. The key-value cache keeps the keys and values of earlier words, so they are not worked out again for every new word."
  ],
  terms: [
    ["Embedding", "a list of numbers that stands for the meaning of a word or a text"],
    ["Attention head", "one set of query, key and value tables; a layer has many, each free to learn its own kind of link"]
  ],
  related: ["transformer", "context-window", "kv-cache"],
  sources: [
    ["Vaswani and others: Attention is all you need (2017)", "https://arxiv.org/abs/1706.03762"],
    ["Jay Alammar: The illustrated transformer (2018)", "https://jalammar.github.io/illustrated-transformer/"]
  ]
});
