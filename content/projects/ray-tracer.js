site.add({
  id: "ray-tracer",
  title: "Ray tracer",
  kind: "Computer graphics",
  tagline: "Draws scenes from a text file by following light, in Rust.",
  topics: ["software"],
  summary: [
    "It uses the Rust standard library only and writes PNG or PPM pictures."
  ],
  skills: ["Computer graphics"],
  tech: ["Rust"],
  facts: [],
  limits: [
    "Smooth pictures take long: four times the rays give half the grain."
  ],
  images: [
    { file: "ray-tracer.webp", alt: "Ray-traced room with two lamps", caption: "A closed room with two lamps." }
  ],
  demo: null,
  repo: "https://github.com/nguyenhoang041106/ray-tracer",
  repoPublic: true
});
