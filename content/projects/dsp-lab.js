site.add({
  id: "dsp-lab",
  title: "DSP lab",
  kind: "Signal processing",
  tagline: "Make a signal, design a digital filter for it and hear the difference.",
  topics: ["control"],
  summary: [
    "The FFT and the FIR and IIR filter design are written from first principles. Views show the spectrum, spectrogram, gain, phase, group delay, poles and zeros.",
    "A finished filter can be copied as C or Python."
  ],
  skills: ["Digital filters", "Spectral analysis"],
  tech: ["JavaScript"],
  facts: [
    { text: "Thousands of random filter designs were compared with SciPy, and every difference was inside the set limits.", source: "docs/verification.md" }
  ],
  limits: [
    "It does not filter a live microphone signal; it works on recordings of up to 20 seconds and on files."
  ],
  images: [
    { file: "dsp-lab.webp", alt: "Two tones and a lowpass filter with their spectra", caption: "Two tones and a lowpass filter." }
  ],
  demo: { file: "dsp-lab.html", note: "It can play sound. Recording may not work in the offline copy." },
  repo: "https://github.com/nguyenhoang041106/dsp-lab",
  repoPublic: true
});
