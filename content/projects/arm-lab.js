site.add({
  id: "arm-lab",
  title: "Robot arm lab",
  kind: "Robotics",
  tagline: "A six-axis arm in 3D: kinematics, trajectories, collision checks and path planning.",
  topics: ["robotics"],
  summary: [
    "Move the arm by joint or by tool, see every joint solution for a target, plan a path around obstacles and teach a short program from a pendant.",
    "The arm uses the dimensions published for the ABB IRB 120. It is not a model made or approved by ABB."
  ],
  skills: ["Robot kinematics", "Trajectory planning", "Collision checking"],
  tech: ["JavaScript", "Three.js"],
  facts: [
    { text: "Forward kinematics and the Jacobian agree with Robotics Toolbox for Python to nine decimal places on 200 poses.", source: "docs/verification.md" },
    { text: "Inverse kinematics solved all of 100,000 random reachable poses.", source: "docs/verification.md" },
    { text: "On 8,000 random straight lines the tool stayed within 0.0001 mm of the line.", source: "docs/verification.md" }
  ],
  limits: ["Simulation only: no real arm was connected."],
  images: [
    { file: "arm-lab.webp", alt: "Six-axis robot arm in a 3D view with joint controls", caption: "The arm and its joints." },
    { file: "arm-lab-target.webp", alt: "Arm reaching for a target with its joint solutions listed", caption: "Joint solutions for one target." },
    { file: "arm-lab-plan.webp", alt: "Planned path of the arm around obstacles", caption: "A path planned around obstacles." }
  ],
  demo: { file: "arm-lab.html", note: "Needs WebGL, which current browsers have." },
  repo: "https://github.com/nguyenhoang041106/arm-lab",
  repoPublic: true
});
