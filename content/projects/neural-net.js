site.add({
  id: "neural-net",
  title: "Neural net from scratch",
  kind: "Machine learning",
  tagline: "A network that learns handwritten digits while you watch every neuron.",
  topics: ["software"],
  summary: [
    "The forward pass and the backpropagation are written by hand, without a machine learning library. Draw a digit and follow it through the net, or go through one training step slowly."
  ],
  skills: ["Backpropagation", "Data visualisation"],
  tech: ["JavaScript"],
  facts: [
    { text: "After 10 rounds the usual net reads 95.4% and 96.2% of 2,000 unseen digits correctly, in two runs.", source: "README.md" }
  ],
  limits: ["It uses 12,000 of the 70,000 MNIST digits."],
  credit: "The digits come from the MNIST database by Yann LeCun, Corinna Cortes and Christopher J.C. Burges.",
  images: [
    { file: "neural-net.webp", alt: "A drawn digit on its way through the layers of the net", caption: "A drawn 3 on its way through the net." }
  ],
  demo: { file: "neural-net.html", note: "" },
  repo: "https://github.com/nguyenhoang041106/neural-net-live",
  repoPublic: true
});
