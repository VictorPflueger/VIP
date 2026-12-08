/* Embeddings: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). The map in the exhibit is drawn by hand to show the idea; its source line says so. */
window.VIP_TOPIC({
  id: "embeddings",
  checked: "2026-12-08",
  level: "basics",
  minutes: 5,
  before: ["tokenisation"],
  oneLine: "An embedding turns a word, a sentence or a whole document into a long list of numbers, [[so that texts with similar meaning end up close together]].",
  picture: "Think of a huge library where a librarian shelves every book by what it is about, not by title. Books on cats stand next to books on kittens, cookbooks a few aisles away, and car manuals at the far end. An embedding is the shelf address of a text: two addresses close together mean two texts about similar things.",
  steps: [
    "An embedding model reads a piece of text, from one word up to a few pages.",
    "It returns a fixed number of numbers for it, often between 384 and 3,072. Each number is a position along one direction of a map with that many directions.",
    "The model was trained so that texts used in similar ways get positions close to each other, and unrelated texts land far apart.",
    "To find texts that mean the same as a question, you embed the question too and look for the texts whose positions are closest, usually measured by the angle between them."
  ],
  exhibit: {
    kind: "scatter",
    caption: "Eleven words placed on a map of meaning, squeezed from hundreds of directions into two",
    max: 10,
    point: "kitten",
    points: [
      ["cat", 2.1, 7.6], ["kitten", 2.6, 8.4], ["dog", 3.4, 7.0], ["puppy", 3.9, 7.9],
      ["apple", 7.4, 7.9], ["bread", 7.9, 6.9], ["cheese", 6.9, 6.2],
      ["car", 6.7, 1.9], ["bus", 7.8, 1.1], ["bicycle", 5.2, 2.9], ["train", 8.3, 3.5]
    ],
    groups: [["animals", 3.0, 9.4], ["food", 7.6, 9.2], ["vehicles", 7.0, 4.4]],
    note: "Kitten sits right next to cat and close to puppy, far from bus. Nobody told the model these groups exist: they come from how the words are used.",
    source: "Source: an illustrative map with positions chosen by hand to show the idea. Real embeddings have hundreds or thousands of numbers, and squeezing them into two directions always loses some of the distances."
  },
  matters: "Embeddings let a computer search by meaning instead of by matching letters. A question about “holiday allowance” finds a policy that says “annual leave”. They are the base of retrieval-augmented generation, of recommendation (“readers who liked this also liked”), of grouping similar support tickets and of spotting duplicates.",
  watchOut: [
    "Close in meaning is not the same as correct or relevant. “The bank raised rates” and “the bank did not raise rates” can sit very close together.",
    "Embeddings from two different models live on two different maps. You cannot compare them, and switching models means embedding every text again.",
    "An embedding of a long document is a blur of everything in it, which is why documents are usually cut into smaller chunks first."
  ],
  deeper: [
    "Closeness is usually measured with cosine similarity: the angle between two lists of numbers seen as arrows from the centre of the map. It runs from −1 (opposite) through 0 (unrelated) to 1 (the same direction).",
    "An early, famous result was that the arrows carry relations: the arrow from “man” to “woman” is roughly the same as from “king” to “queen”."
  ],
  terms: [
    ["Vector", "a list of numbers that gives a position on a map with many directions"],
    ["Dimension", "one direction of that map; an embedding with 768 numbers has 768 dimensions"],
    ["Cosine similarity", "a score of how closely two vectors point the same way"]
  ],
  related: ["cosine-similarity", "dimensionality", "rag", "vector-databases"],
  sources: [
    ["Google: Machine learning crash course, embeddings", "https://developers.google.com/machine-learning/crash-course/embeddings"],
    ["Mikolov and others: Efficient estimation of word representations in vector space (2013)", "https://arxiv.org/abs/1301.3781"]
  ]
});
