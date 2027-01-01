site.add({
  id: "lidar-slam",
  title: "LiDAR SLAM",
  kind: "Mapping and localisation",
  tagline: "Builds a map from laser scans while working out where the robot is, in C++20.",
  topics: ["robotics", "software"],
  summary: [
    "The program matches each laser scan to the map, recognises places it has been before and corrects the whole path when it does. It uses the C++ standard library only.",
    "In the demo the same engine runs in the browser: let the robot explore, make its wheels worse while it drives, or replay four minutes of a real museum walk."
  ],
  skills: ["Mobile robot localisation", "Optimisation", "C++"],
  tech: ["C++20"],
  facts: [
    { text: "In a simulated 390 m office run, the median position error was 4.8 cm, against 8.64 m from the wheels alone.", source: "README.md" },
    { text: "A public recording from the Deutsches Museum (2.2 km, 32 minutes) was mapped in 104 seconds on one processor core.", source: "README.md" }
  ],
  limits: [
    "Long bare corridors are hard for it, and it can miss a place it has seen before.",
    "The public recordings have no ground truth, so their accuracy is not known."
  ],
  credit: "The museum data comes from the Cartographer recordings of the Deutsches Museum, copyright 2016 The Cartographer Authors, Apache License 2.0.",
  images: [
    { file: "lidar-slam.webp", alt: "Map of a building made from laser scans", caption: "A map made from laser scans." },
    { file: "lidar-slam-hall.webp", alt: "Map before and after the path is corrected", caption: "What the correction changes." }
  ],
  demo: { file: "lidar-slam.html", note: "About 6 MB." },
  repo: "https://github.com/nguyenhoang041106/lidar-slam",
  repoPublic: true
});
