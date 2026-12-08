/* Low-rank adaptation (LoRA): one topic of the Data science & AI tab, written in the explanation system
   (README.md, "The explanation system"). The gates work out the parameter counts in the exhibit again. */
window.VIP_TOPIC({
  id: "lora",
  checked: "2026-12-08",
  level: "intermediate",
  minutes: 5,
  before: ["fine-tuning"],
  oneLine: "Low-rank adaptation (LoRA) teaches a model a new task by [[training two small add-on tables instead of changing its billions of weights]].",
  picture: "Think of a printed reference book that needs updating for your company. Reprinting the whole book is slow and expensive. Instead you stick a few thin notes onto the pages that matter. The book stays as it was, the notes change how it reads, and you can peel them off or swap in another set for another team. LoRA works with such notes.",
  steps: [
    "A model is made of large tables of numbers, called weight matrices. Fine-tuning normally adjusts every number in them.",
    "LoRA freezes those tables. Next to each chosen table it adds two thin ones: one tall and narrow, one short and wide.",
    "Multiplied together, the two thin tables give a change of the same size as the big table, but they hold only a tiny share of its numbers. Only they are trained.",
    "After training, the change can be added into the big table once, so the model runs as fast as before, or kept separate and swapped per task."
  ],
  exhibit: {
    kind: "bars",
    caption: "Numbers to train for one weight matrix of 4,096 × 4,096",
    digits: 0,
    max: 20000000,
    axis: ["0", "10 million", "20 million"],
    point: "LoRA, rank 8",
    matrix: 4096,
    rows: [["Full fine-tuning", 16777216], ["LoRA, rank 16", 131072], ["LoRA, rank 8", 65536], ["LoRA, rank 4", 32768]],
    note: "At rank 8, LoRA trains 65,536 numbers instead of 16,777,216: 0.39 % of them, or 1 in 256.",
    source: "Source: worked out for a matrix of 4,096 × 4,096 numbers, a common size in models with about 7 billion weights. Full fine-tuning trains 4,096 × 4,096 numbers; LoRA at rank r trains 2 × 4,096 × r."
  },
  matters: "LoRA made fine-tuning affordable. Because so few numbers are trained, it needs far less graphics memory and time, and the result is a file of a few megabytes instead of a full copy of the model. One base model can serve many teams, each with its own small adapter. Its authors reported 10,000 times fewer trainable weights and a third of the memory for their largest test model.",
  watchOut: [
    "LoRA changes how a model behaves and writes, not what it knows. To teach it your facts, retrieval-augmented generation usually works better.",
    "A rank that is too small can miss what the task needs; one that is too large brings back the cost. Ranks between 8 and 64 are a common start.",
    "An adapter only fits the exact base model it was trained on."
  ],
  deeper: [
    "The rank is the width of the two thin tables. A change of rank r can only point in r independent directions, and the method rests on the finding that fine-tuning changes need few directions.",
    "{{QLoRA}} combines LoRA with a base model stored at 4 bits per weight, which let its authors fine-tune a model with 65 billion weights on a single graphics card with 48 gigabytes of memory."
  ],
  terms: [
    ["Weight", "one of the numbers a model learned in training"],
    ["Adapter", "the two small trained tables, saved apart from the model"],
    ["Rank", "the width of the thin tables, which sets how much the adapter can change"]
  ],
  related: ["qlora", "fine-tuning", "quantisation", "fine-tune-vs-prompt"],
  sources: [
    ["Hu and others: LoRA, low-rank adaptation of large language models (2021)", "https://arxiv.org/abs/2106.09685"],
    ["Hugging Face: PEFT documentation, LoRA", "https://huggingface.co/docs/peft/main/en/conceptual_guides/lora"],
    ["Dettmers and others: QLoRA, efficient finetuning of quantized LLMs (2023)", "https://arxiv.org/abs/2305.14314"]
  ]
});
