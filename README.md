# CSY Lab Classroom — GitHub Pages

A static Google-Classroom-inspired course portal for CSY lab experiment notes.

## Publish on GitHub Pages
1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root (keep `index.html`, `assets/`, `experiments/`, `docs/`, and `downloads/` together).
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for the Pages URL and open it.

The homepage has `Download all expts`; individual experiment cards provide individual text downloads. Docs has individual files and an all-documents ZIP.

## Content integrity
- The consolidated report lists Experiments 2–9; Experiment 1 (Kali installation) is excluded. Experiment 10 adds the separate SEToolkit lab handout and clearly distinguishes its described workflow from the Meterpreter evidence in the output report.
- Missing source scripts are not represented as recovered originals. Experiment 8 includes a newly authored safe localhost-only simulator; Experiment 9 includes new safe API templates.
- Report-backed observations and limitations are identified in the text guides.
- Slowloris, APT, malware, and SEToolkit awareness demonstrations are restricted to localhost/owned isolated lab systems. The SEToolkit guide deliberately omits payload generation/delivery and credential-harvesting steps.
