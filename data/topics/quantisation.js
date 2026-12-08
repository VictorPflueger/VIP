/* Quantisation: one topic of the Data science & AI tab, written in the explanation system (README.md,
   "The explanation system"). The gates work out the memory figures in the exhibit again. */
window.VIP_TOPIC({
  id: "quantisation",
  checked: "2026-12-08",
  level: "intermediate",
  minutes: 4,
  before: [],
  oneLine: "Quantisation stores a model’s numbers with fewer digits, [[so the same model needs a half or a quarter of the memory]], at a small cost in quality.",
  picture: "Think of a recipe that lists every amount to the milligram. Round each one to the nearest gram and the recipe takes less space to write and is quicker to follow, and the cake still tastes almost the same. Round to the nearest 100 grams and it starts to go wrong. Quantisation is that rounding, for the billions of numbers inside a model.",
  steps: [
    "A trained model is a huge list of numbers, its weights, usually stored with 16 or 32 bits each.",
    "Quantisation maps each weight onto a much shorter scale, such as 8 bits (256 possible values) or 4 bits (16 values), keeping a few scale factors to translate back.",
    "When the model runs, the short numbers are scaled back up for each calculation, close to but not exactly the original values.",
    "Smaller numbers mean less memory and less data to move around, so the model fits on smaller hardware and often answers faster."
  ],
  exhibit: {
    kind: "bars",
    caption: "Memory needed for the weights of a model with 7 billion weights, in gigabytes",
    unit: "GB",
    max: 30,
    axis: ["0", "10", "20", "30"],
    point: "4 bits",
    weights: 7e9,
    rows: [["32 bits", 28], ["16 bits", 14], ["8 bits", 7], ["4 bits", 3.5]],
    note: "At 4 bits the weights take 3.5 GB instead of 28 GB: small enough for a laptop’s graphics memory.",
    source: "Source: worked out as 7 billion weights × bits per weight ÷ 8 bits per byte, with 1 GB as a billion bytes. Running a model needs memory on top of this for the text it is working on."
  },
  matters: "Quantisation is why capable open models run on a laptop, a single graphics card or a phone instead of a data centre. It also cuts the cost of serving a model at scale. Most open models are published in quantised versions, and choosing among them is a trade between memory, speed and quality.",
  watchOut: [
    "Quality drops slowly from 16 to 8 bits and faster below 4 bits. Test the quantised model on your own tasks rather than trusting general benchmark scores.",
    "Some tasks suffer more than others: long reasoning, maths and rare languages tend to lose first.",
    "The weights are only part of the memory a model needs; long conversations need a lot more on top."
  ],
  deeper: [
    "A bit is one binary digit. 16 bits per weight is 2 bytes, so 7 billion weights take 14 billion bytes, or 14 GB.",
    "Quantising after training is the common case. Training with quantisation in mind from the start, called quantisation-aware training, loses less quality at very low bit counts."
  ],
  terms: [
    ["Bit", "one binary digit, 0 or 1; 8 bits make a byte"],
    ["Precision", "how many bits each number gets, and so how finely it can be written"],
    ["Weight", "one of the numbers a model learned in training"]
  ],
  related: ["distillation", "lora", "qlora", "local-models", "gpu-memory"],
  sources: [
    ["Hugging Face: Transformers documentation, quantisation overview", "https://huggingface.co/docs/transformers/main/en/quantization/overview"],
    ["Dettmers and others: QLoRA, efficient finetuning of quantized LLMs (2023)", "https://arxiv.org/abs/2305.14314"]
  ]
});
