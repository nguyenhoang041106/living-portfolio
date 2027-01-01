// Copy this file, give the copy the id of your project (my-project.js), and fill it in.
// Then add the line ["my-project", "large"], to content/list.js.
// Keep the quotation marks and the comma at the end of each line.
// Lines that you do not need can be deleted, except id, title, kind, tagline and topics.
site.add({
  id: "my-project",                  // the same as the file name, without .js
  title: "My project",
  kind: "Real robot",                // two to four words above the title
  tagline: "One sentence that says what it is.",
  topics: ["robotics"],              // one or more of: plc, robotics, control, embedded, software
  summary: [
    "What it does and how, in two or three sentences.",
    "A second paragraph, if it needs one.",
  ],
  role: "TODO: what you did in this project",
  skills: ["Path planning", "Testing on hardware"],
  tech: ["Python", "ESP32"],
  facts: [
    // Only what a visitor can check. source is the file in the repository that shows it.
    { text: "20 of 20 test laps were completed.", source: "README.md" },
  ],
  limits: ["What it cannot do, or where it was not tested."],
  images: [
    // Put the pictures in the images folder. The first one is the picture on the front page.
    // Add  fit: "contain"  to show a picture whole, and  small: true  for a low or square one.
    { file: "my-project.webp", alt: "What the picture shows", caption: "A short line under the picture." },
  ],
  demo: null,                        // or { file: "my-project.html", note: "" } for a file in the demos folder
  repo: "https://github.com/nguyenhoang041106/my-project",   // "" for no link
  repoPublic: false,                 // true once visitors can open it; only then the site links to it
});
