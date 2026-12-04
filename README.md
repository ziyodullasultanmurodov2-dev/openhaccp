# OpenHACCP Learning Toolkit — Alpha v0.1.0

An independent, offline-first educational hazard-analysis worksheet for food safety students. Version 0.1.0. No affiliation with FAO, Codex, WHO, or any certification body.

## Run

Download or clone the source, extract it, and open `index.html` in a modern browser. Keep `core.js` beside it. No installation, API key, account, or network request is needed for the worksheet. External reference links open only if clicked. Entries are temporary: export CSV before closing or reloading. Browser Print can save the review register as PDF.

## Scope and safety

Identify biological, chemical (including allergen-related), and physical hazards, document candidate controls, and practice an illustrative 3×3 risk matrix. Scores are severity × likelihood; severe impact is always flagged high. These thresholds are design choices for learning, not official Codex thresholds. Lower priority is not a finding of safety. This tool does not determine CCPs, set critical limits, validate control measures, certify compliance, or replace competent professional review. It is not intended for operational food-safety decisions.

## References

- FAO GHP and HACCP Toolbox: https://www.fao.org/good-hygiene-practices-haccp-toolbox/haccp/introduction-to-haccp/en
- FAO, determining critical control points: https://www.fao.org/good-hygiene-practices-haccp-toolbox/haccp/step-7-determining-critical-control-points/

## Tests

With Node.js installed (optional for developers): `node --test tests/core.test.cjs`. These tests cover the pure calculation and export functions, not the entire browser UI. No npm dependencies.

## Contributing

Useful contributions: accessibility feedback, educational examples reviewed by food-safety educators, and accurate translations. Do not submit real confidential facility records or customer information. Include sources for educational claims. Planned features: Russian and Uzbek translations, additional training modules, monitoring templates and reviewed case studies. These are not implemented in this release.

## License

MIT. See LICENSE.
